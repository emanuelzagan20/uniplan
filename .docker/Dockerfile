FROM node:24.22.1-alpine3.24

WORKDIR /app
RUN corepack enable

# The Node image already provides the non-root "node" user (UID 1000).
USER node
