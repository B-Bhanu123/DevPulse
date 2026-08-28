# DevPulse Enterprise Platform Docker Container Spec
FROM node:18-alpine

WORKDIR /app

# Copy dependency manifests
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application source code
COPY . .

# Expose server port
EXPOSE 3000

# Entry point command
CMD ["npm", "start"]
