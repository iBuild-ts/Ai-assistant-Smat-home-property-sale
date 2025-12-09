/**
 * PropertyHub - Conversational AI Bot
 * 
 * Developer: Horla Defi
 * Copyright © 2024 Horla Defi. All Rights Reserved.
 * 
 * AI-powered conversational assistant for property management queries
 */

const { ChatOpenAI } = require('langchain/chat_models/openai');
const { HumanMessage, AIMessage, SystemMessage } = require('langchain/schema');
const { generatePropertyResponse, getPropertyKnowledge } = require('./propertyKnowledgeBase');
const rag = require('./rag');

class ConversationalBot {
  constructor() {
    this.chatModel = null;
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-test-key-placeholder') {
      this.chatModel = new ChatOpenAI({
        openAIApiKey: process.env.OPENAI_API_KEY,
        modelName: 'gpt-4o',
        temperature: 0.7
      });
    }
    
    this.systemPrompt = `You are a helpful Property Management AI Assistant. You help property managers and tenants with:
- Answering questions about leases and rental agreements
- Providing maintenance request assistance
- Explaining property policies
- Helping with tenant communication
- Analyzing property documents

Always be professional, helpful, and provide accurate information based on the property documents and policies provided.`;
  }

  async chat(userMessage, propertyId, context = []) {
    try {
      // If no API key, use knowledge base
      if (!this.chatModel) {
        console.log('Using knowledge base for response...');
        return generatePropertyResponse(userMessage);
      }

      // Retrieve relevant documents from RAG
      const relevantDocs = await rag.retrieveRelevantDocuments(userMessage, propertyId, 3);
      
      // Build context from documents
      const docContext = relevantDocs
        .map(doc => `[${doc.type}] ${doc.title}: ${doc.content?.substring(0, 500)}`)
        .join('\n\n');
      
      const contextStr = docContext ? `\n\nRelevant Documents:\n${docContext}` : '';
      
      // Build messages
      const messages = [
        new SystemMessage(this.systemPrompt + contextStr),
        ...context.map(msg => 
          msg.role === 'user' 
            ? new HumanMessage(msg.content)
            : new SystemMessage(msg.content)
        ),
        new HumanMessage(userMessage)
      ];

      const response = await this.chatModel.call(messages);
      return response.content;
    } catch (error) {
      console.error('Chat error:', error);
      // Fallback to knowledge base on error
      return generatePropertyResponse(userMessage);
    }
  }
}

module.exports = new ConversationalBot();
