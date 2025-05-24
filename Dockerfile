FROM node:18-alpine

WORKDIR /usr/src/app

RUN apk add --no-cache python3 make g++ git

COPY package*.json ./

RUN npm ci --verbose || npm install

COPY . .

ENV PORT=5001 \
    NODE_ENV=production \
    REDIS_URL=redis://redis:6379

EXPOSE 5001

HEALTHCHECK --interval=30s --timeout=3s \
  CMD node -e "require('http').get('http://localhost:5001/health', res => process.exit(res.statusCode === 200 ? 0 : 1))" || exit 1

CMD ["node", "app.js"]