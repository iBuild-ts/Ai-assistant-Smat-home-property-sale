# Quick Start Guide

Get your Property Management AI system up and running in 5 minutes!

## 1. Prerequisites
- Node.js 16+ installed
- MongoDB running locally or cloud connection
- OpenAI API key (get from https://platform.openai.com)

## 2. Setup (2 minutes)

```bash
# Navigate to project
cd /Users/horlahdefi/CascadeProjects/property-management-ai

# Install dependencies
npm install
cd client && npm install && cd ..

# Create .env file
cp .env.example .env
```

## 3. Configure API Keys

Edit `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/property-management-ai
OPENAI_API_KEY=sk-your-key-here
JWT_SECRET=your-secret-key-here
PORT=5000
```

## 4. Start the App (1 minute)

```bash
npm run dev
```

This starts:
- Backend API on http://localhost:5000
- Frontend on http://localhost:3000

## 5. First Steps

1. **Sign Up**
   - Go to http://localhost:3000
   - Create account with email/password
   - Choose "manager" role

2. **Create a Property**
   - Click "Properties" in navbar
   - Click "Add Property"
   - Fill in details (name, address, units, etc.)
   - Save

3. **Chat with AI**
   - Go back to Dashboard
   - Click on your property
   - Click "AI Chat" tab
   - Ask: "What are the key terms in my lease?"

## 6. Test Data

Try these queries in the AI chat:
- "Create a maintenance request for a broken AC unit"
- "What's the status of maintenance requests?"
- "Tell me about this property"
- "How many tenants do we have?"

## 7. Add Sample Documents

1. Go to property details
2. Click "Documents" tab
3. Upload a lease or maintenance report
4. Ask AI about it in chat

## Troubleshooting

### MongoDB Connection Error
```bash
# Start MongoDB locally
mongod
```

### API Key Error
- Check `.env` file has correct OPENAI_API_KEY
- Get key from https://platform.openai.com/api-keys

### Port Already in Use
```bash
# Change PORT in .env
PORT=5001
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Deploy Backend** - Use Heroku, Railway, or AWS
2. **Deploy Frontend** - Use Vercel or Netlify
3. **Add More Features** - See README.md for enhancement ideas
4. **Integrate Payments** - Add Stripe for rent collection
5. **Mobile App** - Build React Native version

## Key Files to Understand

- `server/ai/conversationalBot.js` - AI chat logic
- `server/ai/rag.js` - Document retrieval
- `server/ai/agents.js` - Automated workflows
- `client/pages/Chat.js` - Chat UI
- `server/models/` - Database schemas

## API Examples

### Create Property
```bash
curl -X POST http://localhost:5000/api/properties \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Downtown Apartments",
    "address": "123 Main St",
    "city": "Tampa",
    "state": "FL",
    "units": 10
  }'
```

### Chat with AI
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What maintenance requests do we have?",
    "propertyId": "PROPERTY_ID"
  }'
```

## Support

Check README.md for detailed documentation and API reference.

Happy property managing! 🏢✨
