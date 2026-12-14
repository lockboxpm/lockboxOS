# Build stage
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Public-only build arguments (never pass GEMINI_API_KEY or secret keys at build time)
ARG STRIPE_PUBLISHABLE_KEY
ARG PRINTFUL_STORE_ID=17464534
ENV STRIPE_PUBLISHABLE_KEY=$STRIPE_PUBLISHABLE_KEY
ENV PRINTFUL_STORE_ID=$PRINTFUL_STORE_ID

# Build frontend & fail closed if any API secret pattern ever leaks into dist/
RUN npm run build && \
    ! grep -rnE "AIza[0-9A-Za-z_-]{35}|sk_live_[0-9A-Za-z]{20,}|sk-ant-|sk-proj-|lockbox2024" dist/

# Production runtime stage
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.js ./server.js
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["node", "server.js"]
