FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN apk add --no-cache netcat-openbsd

RUN chmod +x start.sh

EXPOSE 3000

CMD ["./start.sh"]