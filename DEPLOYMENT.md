# Deployment Guide

Deploy your Property Management AI system to production.

## Backend Deployment (Node.js + Express)

### Option 1: Heroku

1. **Install Heroku CLI**
```bash
brew tap heroku/brew && brew install heroku
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Create Heroku App**
```bash
heroku create your-app-name
```

4. **Set Environment Variables**
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set OPENAI_API_KEY=your_openai_key
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set NODE_ENV=production
```

5. **Deploy**
```bash
git push heroku main
```

### Option 2: Railway

1. **Connect GitHub**
   - Go to railway.app
   - Connect your GitHub account
   - Select this repository

2. **Add MongoDB Plugin**
   - Click "Add Plugin"
   - Select MongoDB
   - Railway creates connection string automatically

3. **Set Environment Variables**
   - Go to Variables tab
   - Add OPENAI_API_KEY, JWT_SECRET, etc.

4. **Deploy**
   - Railway auto-deploys on push to main

### Option 3: AWS (EC2 + RDS)

1. **Launch EC2 Instance**
   - Ubuntu 20.04 LTS
   - t3.micro (free tier eligible)
   - Security group: Allow ports 80, 443, 5000

2. **Install Dependencies**
```bash
sudo apt update
sudo apt install nodejs npm mongodb
```

3. **Clone Repository**
```bash
git clone your-repo-url
cd property-management-ai
npm install
```

4. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with production values
```

5. **Start with PM2**
```bash
npm install -g pm2
pm2 start server/index.js --name "prop-mgmt-api"
pm2 startup
pm2 save
```

## Frontend Deployment (React)

### Option 1: Vercel

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
cd client
vercel
```

3. **Configure Environment**
   - Set `REACT_APP_API_URL` to your backend URL
   - Vercel dashboard → Settings → Environment Variables

### Option 2: Netlify

1. **Build Frontend**
```bash
cd client
npm run build
```

2. **Deploy**
   - Drag & drop `build` folder to netlify.com
   - Or connect GitHub for auto-deploy

3. **Configure**
   - Site settings → Build & deploy
   - Set environment variables
   - Add `_redirects` file for React Router:
```
/* /index.html 200
```

### Option 3: AWS S3 + CloudFront

1. **Build**
```bash
cd client
npm run build
```

2. **Create S3 Bucket**
```bash
aws s3 mb s3://your-bucket-name
```

3. **Upload**
```bash
aws s3 sync build/ s3://your-bucket-name
```

4. **Create CloudFront Distribution**
   - Origin: S3 bucket
   - Default root object: index.html
   - Error pages: Route to index.html

## Database Deployment

### MongoDB Atlas (Recommended)

1. **Create Account**
   - Go to mongodb.com/cloud
   - Sign up free

2. **Create Cluster**
   - Choose free tier
   - Select region
   - Create cluster

3. **Get Connection String**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string

4. **Update .env**
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/property-management-ai
```

### Self-Hosted MongoDB

1. **Install MongoDB**
```bash
# Ubuntu
sudo apt-get install -y mongodb-org

# macOS
brew tap mongodb/brew
brew install mongodb-community
```

2. **Start Service**
```bash
sudo systemctl start mongod
```

3. **Create Database**
```bash
mongosh
> use property-management-ai
> db.createUser({user: "admin", pwd: "password", roles: ["dbOwner"]})
```

## Production Checklist

- [ ] Environment variables configured
- [ ] MongoDB connection tested
- [ ] API keys secured (not in code)
- [ ] HTTPS enabled
- [ ] CORS configured for frontend domain
- [ ] Database backups enabled
- [ ] Error logging setup
- [ ] Rate limiting enabled
- [ ] Input validation in place
- [ ] Security headers configured

## Monitoring & Logging

### Backend Logging
```bash
npm install winston
```

### Error Tracking
```bash
npm install @sentry/node
```

### Performance Monitoring
- Use New Relic or DataDog
- Monitor API response times
- Track database performance

## Scaling Tips

1. **Use Redis** for caching and sessions
2. **Implement CDN** for static assets
3. **Database indexing** for frequently queried fields
4. **Load balancing** for multiple server instances
5. **Vector DB** (Pinecone) for RAG at scale

## SSL/HTTPS

### Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --standalone -d yourdomain.com

# Auto-renew
sudo systemctl enable certbot.timer
```

## Troubleshooting

### Backend Won't Start
```bash
# Check logs
heroku logs --tail
# or
pm2 logs
```

### Frontend Not Loading
- Check REACT_APP_API_URL environment variable
- Verify CORS settings on backend
- Check browser console for errors

### Database Connection Issues
- Verify connection string
- Check IP whitelist (MongoDB Atlas)
- Ensure credentials are correct

### API Timeouts
- Increase timeout settings
- Optimize database queries
- Add caching layer

## Cost Estimation

- **Heroku**: $7-50/month (free tier available)
- **Railway**: $5-50/month
- **AWS**: $10-100/month
- **MongoDB Atlas**: Free-$100/month
- **Vercel**: Free-$50/month
- **Netlify**: Free-$50/month

## Next Steps

1. Set up CI/CD pipeline (GitHub Actions)
2. Implement automated testing
3. Set up monitoring and alerts
4. Plan for scaling
5. Implement backup strategy

---

For more help, check the README.md or open an issue on GitHub.
