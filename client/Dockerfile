# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Install deps
COPY package.json package-lock.json* ./
RUN npm ci

# Copy sources
COPY . .

# Build production assets
RUN npm run build

# ---- runtime stage ----
FROM nginx:alpine

# Copy build output to nginx
COPY --from=build /app/dist/ /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

