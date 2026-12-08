# syntax=docker/dockerfile:1
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM node:22-alpine AS runtime
ENV NODE_ENV=production PORT=8080 HOST=0.0.0.0
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
# Swagger reads JSDoc from route sources at runtime, so keep them next to dist
COPY src ./src
RUN mkdir -p uploads && chown -R node:node /app
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/health || exit 1
# Apply pending migrations, then start. Set RUN_MIGRATIONS=false to skip.
CMD ["sh", "-c", "[ \"$RUN_MIGRATIONS\" = \"false\" ] || node dist/scripts/migrate.js; exec node dist/server.js"]
