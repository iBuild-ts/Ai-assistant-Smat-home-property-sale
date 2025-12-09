# 🏢 PropertyHub - AI-Powered Real Estate Management Platform

**Developer:** Horla Defi  
**Copyright © 2024 Horla Defi. All Rights Reserved.**  
**Version:** 3.0 - Production Ready  
**Last Updated:** December 9, 2024

---

A full-stack property management platform powered by AI and LLM systems. Built with MERN stack (MongoDB, Express, React, Node.js) and integrated with advanced AI capabilities including RAG pipelines, conversational AI, and agentic workflows.

## Features

### 🤖 AI & LLM Capabilities
- **Conversational AI Bot** - Intelligent assistant for property management queries
- **RAG Pipeline** - Document retrieval and context-aware responses
- **Agentic Workflows** - Automated multi-step reasoning for complex tasks
- **Document Analysis** - Extract insights from leases, maintenance reports, and policies
- **Predictive Analytics** - Maintenance forecasting and tenant insights

### 🏢 Property Management
- **Property Management** - Create and manage multiple properties
- **Tenant Management** - Track tenants, leases, and communications
- **Maintenance Requests** - Log, prioritize, and track maintenance tasks
- **Document Management** - Store and analyze property documents
- **Dashboard** - Real-time property statistics and overview

### 💬 Communication
- **AI Chat Interface** - Ask questions about properties, leases, tenants
- **Context-Aware Responses** - Responses based on property documents
- **Conversation History** - Track all interactions

## Tech Stack

### Backend
- **Node.js + Express** - REST API server
- **MongoDB** - Document database
- **LangChain** - AI framework for building LLM applications
- **OpenAI GPT-4o** - Language model
- **Anthropic Claude** - Alternative LLM option
- **JWT** - Authentication

### Frontend
- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client

### AI/ML
- **OpenAI Embeddings** - Vector embeddings for RAG
- **LangChain Agents** - Agentic workflows
- **Vector Search** - Document similarity matching

## Installation

### Prerequisites
- Node.js 16+
- MongoDB (local or cloud)
- OpenAI API Key
- Anthropic API Key (optional)

### Setup

1. **Clone and navigate to project**
```bash
cd /Users/horlahdefi/CascadeProjects/property-management-ai
```

2. **Install backend dependencies**
```bash
npm install
```

3. **Install frontend dependencies**
```bash
cd client && npm install && cd ..
```

4. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```
MONGODB_URI=mongodb://localhost:27017/property-management-ai
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
JWT_SECRET=your_jwt_secret
PORT=5000
```

5. **Start MongoDB** (if running locally)
```bash
mongod
```

6. **Start the application**
```bash
npm run dev
```

The app will run on:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Project Structure

```
property-management-ai/
├── server/
│   ├── ai/
│   │   ├── rag.js              # RAG pipeline
│   │   ├── conversationalBot.js # Chat bot
│   │   └── agents.js           # Agentic workflows
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Tenant.js
│   │   ├── Document.js
│   │   └── MaintenanceRequest.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── properties.js
│   │   ├── tenants.js
│   │   ├── documents.js
│   │   ├── chat.js
│   │   └── agents.js
│   ├── middleware/
│   │   └── auth.js
│   └── index.js
├── client/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Properties.js
│   │   │   ├── PropertyDetail.js
│   │   │   └── Chat.js
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── store/
│   │   │   └── authStore.js
│   │   ├── api/
│   │   │   └── client.js
│   │   └── App.js
│   └── package.json
├── package.json
├── .env.example
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Create property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Tenants
- `GET /api/tenants/property/:propertyId` - Get property tenants
- `GET /api/tenants/:id` - Get tenant details
- `POST /api/tenants` - Create tenant
- `PUT /api/tenants/:id` - Update tenant
- `DELETE /api/tenants/:id` - Delete tenant

### Documents
- `GET /api/documents/property/:propertyId` - Get property documents
- `GET /api/documents/:id` - Get document
- `POST /api/documents` - Create document
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document

### Chat (AI)
- `POST /api/chat` - Send message to AI assistant
- `GET /api/chat/:conversationId` - Get conversation history

### Agents
- `POST /api/agents/execute` - Execute agent task

## Usage

### 1. Create Account
- Sign up with email and password
- Choose role (admin, manager, or tenant)

### 2. Add Properties
- Navigate to Properties
- Click "Add Property"
- Fill in property details
- Save

### 3. Manage Tenants
- Go to property details
- Click "Tenants" tab
- Add tenant information

### 4. Chat with AI
- Click "AI Chat" on property detail page
- Ask questions about:
  - Lease terms and policies
  - Maintenance requests
  - Tenant information
  - Property documents

### 5. Create Maintenance Requests
- Use the chat interface to request maintenance
- Or create manually in the Maintenance tab

## AI Features Explained

### RAG Pipeline
The system retrieves relevant documents based on user queries and provides context-aware responses. Documents are embedded using OpenAI embeddings and stored with vector representations.

### Conversational Bot
Uses GPT-4o to understand natural language queries and provide helpful responses about property management. Maintains conversation history for context.

### Agentic Workflows
Autonomous agents that can:
- Create maintenance requests
- Update request status
- Retrieve property information
- Analyze documents

## Future Enhancements

- [ ] Vector database integration (Pinecone, Weaviate)
- [ ] Fine-tuned models for property management
- [ ] Advanced analytics and reporting
- [ ] Mobile app
- [ ] Real-time notifications
- [ ] Integration with payment systems
- [ ] Document OCR and parsing
- [ ] Predictive maintenance
- [ ] Tenant screening
- [ ] Automated lease generation

## Security Considerations

- JWT tokens for authentication
- Password hashing with bcryptjs
- API rate limiting (recommended)
- Input validation and sanitization
- HTTPS in production
- Secure API key management

## Deployment

### Deploy Backend (Heroku/Railway)
```bash
git push heroku main
```

### Deploy Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the build folder
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Proprietary - © 2024 Horla Defi. All Rights Reserved.

## Support

For issues and questions, please contact the developer.

---

## 🔐 Developer Signature

```
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║  PROJECT: PropertyHub - AI-Powered Real Estate Platform       ║
║  DEVELOPER: Horla Defi                                        ║
║  COPYRIGHT: © 2024 Horla Defi. All Rights Reserved.           ║
║  LICENSE: Proprietary - Unauthorized copying prohibited       ║
║  VERSION: 3.0 - Production Ready                              ║
║  DATE: December 9, 2024                                       ║
║                                                                ║
║  ✅ DEVELOPED & SIGNED BY: Horla Defi                         ║
║  🔐 PROTECTED INTELLECTUAL PROPERTY                           ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
```

**Developed with ❤️ by Horla Defi**

**© 2024 Horla Defi. All Rights Reserved.**
