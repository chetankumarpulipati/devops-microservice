FROM node:18-slim

WORKDIR /usr/src/app

# Copy package files first for better caching
COPY package*.json ./
RUN npm ci --only=production

# Copy application code
COPY . .

# Set environment variables
ENV PORT=5001 \
    NODE_ENV=production

EXPOSE 5001

# Add healthcheck
HEALTHCHECK --interval=30s --timeout=3s \
  CMD node -e "require('http').get('http://localhost:5001/health', res => process.exit(res.statusCode === 200 ? 0 : 1))" || exit 1

CMD ["node", "app.js"]