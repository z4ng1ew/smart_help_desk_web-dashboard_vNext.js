
FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --only=production

COPY . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/.next .next
COPY --from=builder /app/package.json package.json
COPY --from=builder /app/package-lock.json package-lock.json

RUN npm ci --omit=dev && \
    npm cache clean --force

RUN adduser --disabled-password --gecos '' nodeuser
USER nodeuser
WORKDIR /app

EXPOSE 3000
CMD ["npm", "run", "start"]