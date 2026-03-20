FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source
COPY . .

# Build (se necessário, para produção)

FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/backend ./backend

# Create public directory
RUN mkdir -p backend/public

ENV NODE_ENV=production
ENV PORT=3002

EXPOSE 3002

CMD ["node", "backend/src/server.js"]
