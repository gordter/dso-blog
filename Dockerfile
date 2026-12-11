FROM node:26-alpine as builder

WORKDIR /app

ARG BLOG_ENABLED=false
ARG DEPLOYMENT_URL="https://gordter.github.io"
ARG DEPLOYMENT_BRANCH="main"
ARG GITHUB_ORG="gordter"
ARG GITHUB_PROJECT="docusaurus"

COPY . $WORKDIR

RUN npm ci && npm run build

FROM nginx:latest as runner

COPY --from=builder /app/build /usr/share/nginx/html