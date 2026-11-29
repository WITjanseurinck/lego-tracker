# Buildthatset: statische Astro-site, geserveerd door nginx. Klaar voor Coolify (build pack: Dockerfile, poort 80).
# Build-variabelen (in Coolify als build variable aanvinken): SITE_URL, GTM_ID, NOINDEX, AMAZON_TAG_BE.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG SITE_URL
ARG GTM_ID
ARG NOINDEX
ARG AMAZON_TAG_BE
ENV SITE_URL=$SITE_URL GTM_ID=$GTM_ID NOINDEX=$NOINDEX AMAZON_TAG_BE=$AMAZON_TAG_BE
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx-hash.conf /etc/nginx/conf.d/00-hash.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
# De redirect-map hoort bij nginx en hoeft niet publiek te staan.
RUN mv /usr/share/nginx/html/set-redirects.conf /etc/nginx/conf.d/set-redirects.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
