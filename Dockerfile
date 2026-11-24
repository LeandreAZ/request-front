# 1) build de l'appli avec node
FROM node:22-alpine AS build

WORKDIR /app

# pas de hooks git dans le conteneur
ENV HUSKY=0
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# vite écrit l'adresse de l'api dans le build, donc faut la donner ici et pas au lancement
ARG VITE_API_URL=http://localhost:8000
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# 2) apache qui sert juste le dossier dist
FROM httpd:2.4-alpine

COPY docker/apache.conf /usr/local/apache2/conf/extra/app.conf
RUN echo "Include conf/extra/app.conf" >> /usr/local/apache2/conf/httpd.conf

COPY --from=build /app/dist /usr/local/apache2/htdocs/

EXPOSE 80
