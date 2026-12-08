FROM node:18-alpine
WORKDIR /app
COPY . .
ENV HOST_IP=0.0.0.0
EXPOSE 8090 8443
CMD ["node", "backend/backend.js"]
