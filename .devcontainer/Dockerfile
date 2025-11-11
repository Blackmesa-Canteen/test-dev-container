FROM mcr.microsoft.com/devcontainers/typescript-node:20-bookworm

ENV PNPM_HOME=/home/node/.pnpm
ENV PATH="$PNPM_HOME:$PATH"
ENV SHELL=/usr/bin/bash

ENV DB_HOST=postgres
ENV DB_PORT=5432
ENV DB_NAME=bookdb
ENV DB_USER=postgres
ENV DB_PASSWORD=postgres

# Install basic dev tools
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    bash \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /home/node

RUN corepack enable && corepack prepare pnpm@latest --activate

USER node

RUN corepack use pnpm@latest && pnpm setup

RUN pnpm install

USER root