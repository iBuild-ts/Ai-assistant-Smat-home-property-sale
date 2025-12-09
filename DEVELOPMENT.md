# Development Guide

Complete guide for developing and extending the Property Management AI system.

## Development Environment Setup

### Prerequisites
- Node.js 16+ (check with `node -v`)
- npm 8+ (check with `npm -v`)
- MongoDB 4.4+ (local or Atlas)
- Git
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone repository
cd /Users/horlahdefi/CascadeProjects/property-management-ai

# Install backend dependencies
npm install

# Install frontend dependencies
cd client && npm install && cd ..

# Setup environment
cp .env.example .env
```

### Environment Variables

Create `.env` file with:
```
# MongoDB
MONGODB_URI=mongodb://localhost:27017/property-management-ai

# API Keys
OPENAI_API_KEY=sk-your-key-here
ANTHROPIC_API_KEY=claude-key-here
PINECONE_API_KEY=your-pinecone-key
PINECONE_ENVIRONMENT=your-environment

# JWT
JWT_SECRET=your-super-secret-key-change-in-production

# Server
PORT=5000
NODE_ENV=development
```

## Running the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

This runs:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### Backend Only
```bash
npm run server
```

### Frontend Only
```bash
cd client && npm start
```

## Project Structure Deep Dive

### Backend Architecture

```
server/
├── ai/                    # AI/LLM modules
│   ├── rag.js            # RAG pipeline
│   ├── conversationalBot.js
│   └── agents.js         # Agentic workflows
├── models/               # MongoDB schemas
├── routes/               # API endpoints
├── middleware/           # Express middleware
└── index.js             # Entry point
```

### Frontend Architecture

```
client/src/
├── pages/                # Page components
│   ├── Login.js
│   ├── Dashboard.js
│   ├── Properties.js
│   ├── PropertyDetail.js
│   └── Chat.js
├── components/           # Reusable components
├── store/               # Zustand state
├── api/                 # API client
└── App.js              # Root component
```

## Database Schema

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin|manager|tenant),
  company: String,
  createdAt: Date
}
```

### Property Schema
```javascript
{
  name: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  propertyType: String (apartment|house|commercial|mixed),
  units: Number,
  owner: ObjectId (User),
  tenants: [ObjectId],
  documents: [ObjectId],
  maintenanceRequests: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Tenant Schema
```javascript
{
  name: String,
  email: String,
  phone: String,
  property: ObjectId,
  unit: String,
  leaseStart: Date,
  leaseEnd: Date,
  status: String (active|inactive|pending),
  documents: [ObjectId],
  maintenanceRequests: [ObjectId],
  createdAt: Date
}
```

### Document Schema
```javascript
{
  title: String,
  type: String (lease|maintenance|inspection|policy|other),
  content: String,
  fileUrl: String,
  property: ObjectId,
  tenant: ObjectId,
  vectorId: String,
  embedding: [Number],
  createdAt: Date,
  updatedAt: Date
}
```

### MaintenanceRequest Schema
```javascript
{
  title: String,
  description: String,
  property: ObjectId,
  tenant: ObjectId,
  priority: String (low|medium|high|urgent),
  status: String (open|in_progress|completed|cancelled),
  category: String (plumbing|electrical|hvac|appliance|structural|other),
  createdAt: Date,
  updatedAt: Date,
  completedAt: Date,
  notes: String
}
```

## Adding New Features

### Adding a New API Endpoint

1. **Create Route Handler**
```javascript
// server/routes/newFeature.js
const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    // Your logic here
    res.json({ data: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

2. **Register Route in server/index.js**
```javascript
app.use('/api/newFeature', require('./routes/newFeature'));
```

3. **Test with cURL**
```bash
curl -X GET http://localhost:5000/api/newFeature \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Adding a New React Page

1. **Create Page Component**
```javascript
// client/src/pages/NewPage.js
import React, { useState, useEffect } from 'react';
import client from '../api/client';

function NewPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await client.get('/newFeature');
      setData(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Your content */}
    </div>
  );
}

export default NewPage;
```

2. **Add Route in App.js**
```javascript
import NewPage from './pages/NewPage';

// In Routes:
<Route path="/newpage" element={<NewPage />} />
```

3. **Add Navigation Link in Navbar.js**
```javascript
<Link to="/newpage" className="hover:text-blue-200">
  New Feature
</Link>
```

### Adding AI Functionality

1. **Create AI Module**
```javascript
// server/ai/newAIFeature.js
const { ChatOpenAI } = require('langchain/chat_models/openai');

class NewAIFeature {
  constructor() {
    this.chat = new ChatOpenAI({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: 'gpt-4o'
    });
  }

  async process(input) {
    // Your AI logic
  }
}

module.exports = new NewAIFeature();
```

2. **Create Route Handler**
```javascript
// server/routes/aiFeature.js
const express = require('express');
const aiFeature = require('../ai/newAIFeature');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const result = await aiFeature.process(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

## Testing

### Manual Testing

1. **Test Authentication**
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass123"}'
```

2. **Test Properties API**
```bash
# Create property
curl -X POST http://localhost:5000/api/properties \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Property","address":"123 Main","units":5}'

# Get properties
curl -X GET http://localhost:5000/api/properties \
  -H "Authorization: Bearer TOKEN"
```

3. **Test Chat API**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello","propertyId":"PROPERTY_ID"}'
```

### Automated Testing (Future)

```bash
# Install testing libraries
npm install --save-dev jest supertest

# Run tests
npm test
```

## Debugging

### Backend Debugging

1. **Enable Debug Logging**
```javascript
// In server/index.js
const debug = require('debug')('app:*');

app.use((req, res, next) => {
  debug(`${req.method} ${req.path}`);
  next();
});
```

2. **VS Code Debugger**
Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Program",
      "program": "${workspaceFolder}/server/index.js",
      "restart": true,
      "console": "integratedTerminal"
    }
  ]
}
```

### Frontend Debugging

1. **React DevTools**
   - Install React DevTools browser extension
   - Inspect components in browser

2. **Console Logging**
```javascript
console.log('Debug:', data);
console.error('Error:', error);
console.table(arrayData);
```

3. **Network Tab**
   - Open DevTools → Network
   - Monitor API calls
   - Check response status and data

## Performance Optimization

### Backend Optimization

1. **Database Indexing**
```javascript
// In models
userSchema.index({ email: 1 });
propertySchema.index({ owner: 1 });
```

2. **Caching**
```javascript
const redis = require('redis');
const client = redis.createClient();

// Cache property data
const cachedProperty = await client.get(`property:${id}`);
```

3. **Pagination**
```javascript
const limit = 10;
const skip = (page - 1) * limit;
const properties = await Property.find().skip(skip).limit(limit);
```

### Frontend Optimization

1. **Code Splitting**
```javascript
import { lazy, Suspense } from 'react';
const Chat = lazy(() => import('./pages/Chat'));

<Suspense fallback={<Loading />}>
  <Chat />
</Suspense>
```

2. **Memoization**
```javascript
import { memo } from 'react';

const PropertyCard = memo(({ property }) => {
  return <div>{property.name}</div>;
});
```

3. **Image Optimization**
```javascript
// Use WebP format
// Lazy load images
// Compress images
```

## Common Issues & Solutions

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB
```bash
mongod
```

### API Key Error
```
Error: Invalid API key
```
**Solution**: Check `.env` file has correct keys

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Check CORS configuration in `server/index.js`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Kill process or change PORT in `.env`

## Code Style & Best Practices

### JavaScript Style Guide

```javascript
// ✅ Good
const getUserById = async (id) => {
  try {
    const user = await User.findById(id);
    return user;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

// ❌ Bad
function getUser(id) {
  return User.findById(id);
}
```

### React Best Practices

```javascript
// ✅ Good
function MyComponent() {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    fetchData();
  }, []);
  
  return <div>{data.length}</div>;
}

// ❌ Bad
function MyComponent() {
  const data = [];
  fetchData(); // Infinite loop!
  return <div>{data.length}</div>;
}
```

### Error Handling

```javascript
// ✅ Good
try {
  const result = await operation();
  return result;
} catch (error) {
  console.error('Operation failed:', error.message);
  res.status(500).json({ error: 'Internal server error' });
}

// ❌ Bad
const result = await operation();
return result;
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request on GitHub
```

## Deployment Checklist

- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] API endpoints tested
- [ ] Frontend builds successfully
- [ ] No security vulnerabilities
- [ ] Performance optimized
- [ ] Documentation updated

## Resources

- [Node.js Docs](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [React Documentation](https://react.dev/)
- [LangChain Docs](https://python.langchain.com/)
- [OpenAI API Docs](https://platform.openai.com/docs/)

## Getting Help

1. Check README.md for overview
2. Review API_REFERENCE.md for endpoints
3. Check QUICKSTART.md for setup
4. Search GitHub issues
5. Ask in discussions

---

Happy developing! 🚀
