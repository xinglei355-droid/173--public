FROM node:22-bookworm

WORKDIR /app

COPY repo/ ./

RUN if [ ! -d .git ]; then git init && git config user.email docker@example.com && git config user.name docker && git add . && git commit -m "Initial repo state"; fi

RUN printf "node_modules/\n*/node_modules/\ndist/\n.vite/\n" >> .git/info/exclude

RUN rm -rf node_modules && npm install && git checkout -- package-lock.json

EXPOSE 24894

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "24894"]
