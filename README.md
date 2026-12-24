# hummusonrails.com

The link page at [www.hummusonrails.com](https://www.hummusonrails.com/), built with [Bridgetown](https://www.bridgetownrb.com/), Tailwind CSS and esbuild.

`timemint-api/` is a separate Express service that serves the metadata for TimeMint NFTs on Arbitrum.

## Prerequisites

- Ruby 3.4.13 (`.ruby-version`)
- Node 24 (`.node-version`)
- [Yarn](https://classic.yarnpkg.com/) 1

## Install

```sh
bundle install && yarn install
```

## Commands

```sh
# run the site locally at http://localhost:4000
yarn start

# build the site for production into output/
yarn deploy

# open the site in a Ruby console
bundle exec bridgetown console
```

## Where things are

- `src/index.md`: the links
- `src/_data/site_metadata.yml`: title, description, social handles and the Search Console verification
- `src/_data/google_analytics.rb`: the Google Analytics ID and when visits are counted
- `config/initializers.rb`: site settings and plugins
- `frontend/`: styles and JavaScript

## TimeMint API

```sh
cd timemint-api
npm install
npm start
```

`GET /slot/:id.json` returns the metadata for a minted slot. Set `PORT` and `RPC_URL` to change the port (3001) and the Arbitrum One endpoint.

## Deployment

Render builds and publishes both the site and the API on every push to `main`. Google Analytics is only added to the live build, never to pull request previews or local builds.
