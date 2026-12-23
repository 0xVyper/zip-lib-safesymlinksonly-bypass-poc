FROM node:24-alpine
WORKDIR /app
RUN npm i --silent zip-lib@1.5.2 yazl
COPY poc.js .
CMD ["node","poc.js"]
