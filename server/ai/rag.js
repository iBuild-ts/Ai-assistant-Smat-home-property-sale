const { OpenAIEmbeddings } = require('langchain/embeddings/openai');
const { Document: LangChainDoc } = require('langchain/document');
const Document = require('../models/Document');

class RAGPipeline {
  constructor() {
    this.embeddings = null;
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-test-key-placeholder') {
      this.embeddings = new OpenAIEmbeddings({
        openAIApiKey: process.env.OPENAI_API_KEY
      });
    }
  }

  // Create embeddings for documents
  async embedDocument(content) {
    try {
      if (!this.embeddings) {
        console.warn('OpenAI API key not configured. Using mock embeddings.');
        return Array(1536).fill(0.1); // Mock embedding
      }
      const embedding = await this.embeddings.embedQuery(content);
      return embedding;
    } catch (error) {
      console.error('Embedding error:', error);
      return Array(1536).fill(0.1); // Return mock on error
    }
  }

  // Store document with embedding
  async storeDocument(docData) {
    try {
      const embedding = await this.embedDocument(docData.content);
      const doc = new Document({
        ...docData,
        embedding
      });
      await doc.save();
      return doc;
    } catch (error) {
      console.error('Store document error:', error);
      throw error;
    }
  }

  // Retrieve relevant documents
  async retrieveRelevantDocuments(query, propertyId, limit = 5) {
    try {
      const queryEmbedding = await this.embedDocument(query);
      
      // Simple similarity search (in production, use vector DB like Pinecone)
      const documents = await Document.find({ property: propertyId });
      
      const scored = documents.map(doc => ({
        doc,
        score: this.cosineSimilarity(queryEmbedding, doc.embedding || [])
      }));
      
      return scored
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(item => item.doc);
    } catch (error) {
      console.error('Retrieve documents error:', error);
      throw error;
    }
  }

  // Cosine similarity
  cosineSimilarity(a, b) {
    if (!a || !b || a.length === 0 || b.length === 0) return 0;
    
    const dotProduct = a.reduce((sum, val, i) => sum + val * (b[i] || 0), 0);
    const normA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const normB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    
    return normA && normB ? dotProduct / (normA * normB) : 0;
  }
}

module.exports = new RAGPipeline();
