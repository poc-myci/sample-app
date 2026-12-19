FROM node:26.14-alpine
WORKDIR /app
COPY package.json ./
COPY src ./src
# The user node, as a number: Kubernetes cannot tell from a name that it is not root.
USER 1000
CMD ["node", "src/main.js"]
