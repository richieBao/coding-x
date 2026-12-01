# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Homepage releases

The homepage lists published documents from the App Dev. and Asset sidebars, newest commit first. Documents without Git history use their local modification time. Use `homepage: false` in the front matter to omit a page from the homepage.

Each card uses `static/img/programming.svg` by default. To give a release its own image, add the file under `static/img/` and set `homepage_image: /img/your-image.webp` in the release document's front matter.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
