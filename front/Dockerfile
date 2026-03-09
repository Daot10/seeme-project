# dockerfile pour le front en react

# Stage 1: Builder 
FROM node:20-alpine AS build
WORKDIR /app 
COPY . .

# Build de react
RUN yarn install && yarn build 


# Stage 2: use nginx as the production server 
FROM nginx:alpine AS production
# Copy of /app/build in the build to nginx folder /usr/share/nginx/html
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
