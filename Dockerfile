FROM node:24-alpine
ARG VERSION=1.5.2
WORKDIR /app
RUN npm init -y >/dev/null && npm i --silent --ignore-scripts zip-lib@$VERSION yazl
COPY poc.js .
USER node
CMD ["node", "poc.js"]
