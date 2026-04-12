FROM node:20-alpine

RUN apk add --no-cache curl netcat-openbsd

WORKDIR /app

COPY --from=ghcr.io/blaxel-ai/sandbox:latest /sandbox-api /usr/local/bin/sandbox-api

COPY package.json /app/package.json
COPY server.js /app/server.js
COPY run-demo.sh /app/run-demo.sh
COPY public /app/public
COPY data /app/data

RUN chmod +x /app/run-demo.sh

EXPOSE 3000

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
