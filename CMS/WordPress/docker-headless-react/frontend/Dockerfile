# Byg-trin
FROM node:20-alpine AS byg
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Produktions-trin med Nginx
FROM nginx:alpine
COPY --from=byg /app/dist /usr/share/nginx/html
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]