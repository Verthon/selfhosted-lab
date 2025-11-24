FROM node:24-alpine

RUN npm install -g pnpm

WORKDIR /app

COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .

# Create data directory for SQLite
RUN mkdir -p /app/data

# Seed database on build (adjust path)
RUN pnpm exec tsx src/db/init.ts

EXPOSE 8080

CMD ["pnpm", "start"]