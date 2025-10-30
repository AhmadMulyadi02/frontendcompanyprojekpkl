# Deployment Guide

Panduan lengkap untuk deploy frontend dan backend ke production.

---

## Frontend Deployment (Vercel)

### Step 1: Prepare Repository

\`\`\`bash
# Ensure all changes are committed
git status
git add .
git commit -m "Prepare for deployment"
git push origin main
\`\`\`

### Step 2: Connect to Vercel

1. Go to https://vercel.com
2. Sign up or login with GitHub account
3. Click "New Project"
4. Select your GitHub repository
5. Configure project settings:
   - Framework: Next.js
   - Root Directory: ./
   - Build Command: npm run build
   - Output Directory: .next

### Step 3: Set Environment Variables

In Vercel Dashboard:
1. Go to Settings → Environment Variables
2. Add variables:
   - `NEXT_PUBLIC_API_URL`: https://api.gawaimutu.com/api
   - `NEXT_PUBLIC_SITE_URL`: https://gawaimutu.com

### Step 4: Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Verify deployment at provided URL
4. Setup custom domain (if needed)

### Step 5: Configure Custom Domain

1. Go to Settings → Domains
2. Add your domain
3. Update DNS records as instructed
4. Wait for DNS propagation (up to 48 hours)

---

## Backend Deployment (Render)

### Step 1: Prepare Repository

\`\`\`bash
# Create backend repository
mkdir backend
cd backend
git init
git add .
git commit -m "Initial backend commit"
\`\`\`

### Step 2: Create Render Account

1. Go to https://render.com
2. Sign up with GitHub
3. Connect GitHub account

### Step 3: Create Web Service

1. Click "New +"
2. Select "Web Service"
3. Connect your backend repository
4. Configure:
   - Name: gawai-mutu-api
   - Environment: Node
   - Build Command: npm install
   - Start Command: npm start
   - Plan: Free (or paid for production)

### Step 4: Set Environment Variables

In Render Dashboard:
1. Go to Environment
2. Add variables:
   - `NODE_ENV`: production
   - `DATABASE_URL`: mysql://user:password@host:port/database
   - `JWT_SECRET`: your_secret_key
   - `CORS_ORIGIN`: https://gawaimutu.com
   - `SMTP_HOST`: smtp.gmail.com
   - `SMTP_USER`: your_email@gmail.com
   - `SMTP_PASS`: your_app_password

### Step 5: Deploy

1. Click "Create Web Service"
2. Wait for build and deployment
3. Verify API is running at provided URL
4. Test endpoints with Postman

### Step 6: Setup Custom Domain

1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records
4. Wait for SSL certificate

---

## Database Deployment (Neon or PlanetScale)

### Option 1: Neon (PostgreSQL)

1. Go to https://neon.tech
2. Sign up and create account
3. Create new project
4. Get connection string
5. Update `DATABASE_URL` in backend environment variables

### Option 2: PlanetScale (MySQL)

1. Go to https://planetscale.com
2. Sign up and create account
3. Create new database
4. Get connection string
5. Update `DATABASE_URL` in backend environment variables

---

## Post-Deployment Checklist

### Frontend

- [ ] Verify all pages load correctly
- [ ] Test responsive design on mobile
- [ ] Test all links and navigation
- [ ] Verify images load correctly
- [ ] Test contact form submission
- [ ] Check SEO metadata
- [ ] Verify analytics tracking
- [ ] Test performance with Lighthouse

### Backend

- [ ] Verify all API endpoints work
- [ ] Test authentication
- [ ] Test database connections
- [ ] Verify CORS configuration
- [ ] Test error handling
- [ ] Monitor logs for errors
- [ ] Test with production data
- [ ] Verify backups are working

### Integration

- [ ] Test frontend-backend communication
- [ ] Verify API responses match frontend expectations
- [ ] Test form submissions end-to-end
- [ ] Test data loading and display
- [ ] Verify error handling
- [ ] Test admin dashboard

---

## Monitoring & Maintenance

### Setup Monitoring

1. **Error Tracking**: Sentry
   - Go to https://sentry.io
   - Create project
   - Add SDK to frontend and backend

2. **Performance Monitoring**: New Relic or DataDog
   - Setup APM monitoring
   - Monitor API response times
   - Monitor database performance

3. **Uptime Monitoring**: UptimeRobot
   - Go to https://uptimerobot.com
   - Add monitoring for frontend and backend
   - Setup alerts

### Regular Maintenance

- [ ] Review logs weekly
- [ ] Update dependencies monthly
- [ ] Backup database daily
- [ ] Monitor performance metrics
- [ ] Review security updates
- [ ] Test disaster recovery

---

## Troubleshooting

### Frontend Issues

**Issue**: Build fails on Vercel
- Check build logs
- Verify environment variables
- Check for TypeScript errors
- Verify all dependencies are installed

**Issue**: API calls failing
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check CORS configuration on backend
- Verify backend is running
- Check network tab in browser DevTools

### Backend Issues

**Issue**: Database connection fails
- Verify `DATABASE_URL` is correct
- Check database is running
- Verify credentials
- Check firewall rules

**Issue**: API endpoints returning 500
- Check server logs
- Verify database queries
- Check for missing environment variables
- Verify request format

---

## Rollback Procedure

### Frontend (Vercel)

1. Go to Deployments
2. Find previous successful deployment
3. Click "Redeploy"
4. Verify deployment

### Backend (Render)

1. Go to Deploys
2. Find previous successful deployment
3. Click "Redeploy"
4. Verify API is working

---

## Performance Optimization

### Frontend

- Enable caching headers
- Optimize images
- Minify CSS/JS
- Use CDN for static assets
- Implement lazy loading

### Backend

- Add database indexes
- Implement caching
- Optimize queries
- Use connection pooling
- Implement rate limiting

---

## Security Checklist

- [ ] Enable HTTPS
- [ ] Setup firewall rules
- [ ] Implement rate limiting
- [ ] Setup DDoS protection
- [ ] Regular security audits
- [ ] Keep dependencies updated
- [ ] Implement logging and monitoring
- [ ] Setup backup and disaster recovery

---

**Last Updated**: January 2024
**Version**: 1.0
