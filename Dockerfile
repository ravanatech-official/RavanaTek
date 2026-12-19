# Ravana Tech local dev server only — production is zero-cost static Firebase Hosting.
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund && npm cache clean --force
COPY server.js ./
COPY public-build ./public-build
ENV NODE_ENV=production
ENV HOST=127.0.0.1
ENV PORT=8080
EXPOSE 8080
USER node
CMD ["node", "server.js"]
