# Dockerfile
# Build a tiny image using Node 20 on Alpine Linux
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy package files (kept for future growth even without deps)
COPY package*.json ./

# Install production dependencies (none currently)
RUN npm install --omit=dev

# Copy app source
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Run the web server
CMD ["node", "server.js"]
