# Stage 1: Builder 
FROM node:20-alpine AS builder 
WORKDIR /app 
COPY package*.json ./ 
RUN npm ci --only=production 
COPY . .

# Stage 2: Production Runner
FROM node:20-alpine AS runner
WORKDIR /app

# Set environment variable
ENV NODE_ENV=production

# Copy only necessary files from the builder stage
COPY --from=builder /app ./

EXPOSE 3000

CMD [ "npm", "start" ]