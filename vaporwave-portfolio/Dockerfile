FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm install
COPY . .
RUN mkdir -p /app/.home && chown -R node:node /app
USER node
ENV HOME=/app/.home NEXT_TELEMETRY_DISABLED=1
EXPOSE 3000
CMD ["bash", "-c", "npm install && npm run dev -- --hostname 0.0.0.0 -p 3000"]
