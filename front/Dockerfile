# dockerfile pour le front en reactJs

# Stage 1: Builder
FROM node:20-alpine AS build
WORKDIR /app
COPY . .

# Définir la variable du build
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Build de react
RUN yarn install && yarn build



# Stage 2: use nginx as the production server
FROM nginx:alpine AS production

# Copy React build output to nginx html folder
COPY --from=build /app/build /usr/share/nginx/html

# Copy custom nginx config (reverse proxy)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]