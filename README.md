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

## Editing the link page

To add or reorder links, edit `links` in `src/index.md`. Each entry needs a `name`, a `url` and an `image` filename, including its extension, from `src/images/links/`. The text below the front matter is the short bio.

- For a full-width project link, add an optional `description`.
- For a compact gold button, use `style: shortcut`.
- For a square cover, use `style: cover` and add a short `caption`. The name becomes the cover's alt text.

Edit the social profile URLs and site description in `src/_data/site_metadata.yml`. This file also holds the Search Console verification. The profile buttons are in `src/_components/socials.liquid`.

The styles live in `frontend/styles/index.css`. The theme and share controls use `src/_components/navbar.js`. The site URL, social preview image and plugins are configured in `config/initializers.rb`. If the public URL changes, regenerate `src/images/share.png` for the new address.

`src/_data/google_analytics.rb` controls the Google Analytics ID and when visits are counted.

## TimeMint API

```sh
cd timemint-api
npm install
npm start
```

`GET /slot/:id.json` returns the metadata for a minted slot. Set `PORT` and `RPC_URL` to change the port (3001) and the Arbitrum One endpoint.

## Deployment

Render builds and publishes both the site and the API on every push to `main`. Google Analytics is only added to the live build, never to pull request previews or local builds.
