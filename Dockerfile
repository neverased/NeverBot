FROM node:26.15.1 AS base
WORKDIR /app

FROM base AS dependencies
COPY package.json ./
RUN npm install --global "$(node -p "require('./package.json').packageManager")"
COPY pnpm-lock.yaml pnpm-workspace.yaml ./

FROM dependencies AS prod-deps
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --store-dir=/pnpm/store --prod --frozen-lockfile

FROM dependencies AS build
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --store-dir=/pnpm/store --frozen-lockfile
COPY nest-cli.json tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN pnpm run build

FROM base AS runtime
ENV NODE_ENV=production
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json CHANGELOG.md ./
EXPOSE 3500
USER node
CMD ["node", "dist/main"]
