FROM --platform=$BUILDPLATFORM node:24-alpine AS build-stage
WORKDIR /app
COPY package.json yarn.lock ./
RUN --mount=type=secret,id=ca_bundle if [ -f /run/secrets/ca_bundle ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca_bundle; fi && yarn install --frozen-lockfile --non-interactive
COPY index.html vite.config.js ./
COPY public ./public
COPY src ./src
ARG VITE_APP_GA
RUN yarn build

FROM nginx:stable-alpine
COPY --from=build-stage /app/dist /usr/share/nginx/html
EXPOSE 80
