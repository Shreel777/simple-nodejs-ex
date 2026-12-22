
FROM node:20-alpine

WORKDIR /usr/src/app

COPY package.json .

RUN npm install --omit=dev

COPY server.js .

EXPOSE 4444

CMD ["npm", "start"]

