FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --omit=dev

COPY server.js ./
COPY *.html ./
COPY styles.css script.js ./

ENV PORT=5000

EXPOSE 5000

USER node

CMD ["node", "server.js"]
