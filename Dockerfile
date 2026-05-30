FROM node:22-alpine AS builder

WORKDIR /src
COPY repo/package*.json ./
RUN npm ci || npm install
COPY repo/ ./
RUN npm run build || npx vite build

FROM nginx:alpine

WORKDIR /app
RUN apk add --no-cache git && \
    rm /etc/nginx/conf.d/default.conf && \
    printf 'server { listen 80; server_name _; root /usr/share/nginx/html; index index.html; location / { try_files $uri $uri/ /index.html; } }' > /etc/nginx/conf.d/default.conf
COPY repo/ ./
RUN git init && \
    git config user.email "docker.local" && git config user.name "Docker Builder" && \
    git add . && git commit -m "Initial project state"
COPY --from=builder /src/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
