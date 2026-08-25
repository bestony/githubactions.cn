# Rspress website

## Setup

Install the dependencies:

```bash
npm install
```

## Get started

Start the dev server:

```bash
npm run dev
```

Build the website for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Rspress plugins

The site is configured with the following Rspress plugins:

- Client-side redirects
- `llms.txt`, `llms-full.txt`, and route Markdown files for LLM tooling
- `sitemap.xml` with absolute URLs for `https://githubactions.cn`
- Reading-time indicators above document content
- Back-to-top button after scrolling down the page
- Open Sans as the default site font
- Centered Markdown images
- Third-party embed and script components
- Optional Google Analytics integration

Google Analytics is enabled only when `GA_MEASUREMENT_ID` is set. This keeps local builds and deployments without an analytics property valid:

```bash
GA_MEASUREMENT_ID=G-XXXXXXXXXX npm run build
```

For a Docker build, pass the same value as a build argument. The GitHub Actions workflow reads the repository variable named `GA_MEASUREMENT_ID` and passes it to the image build:

```bash
docker build --build-arg GA_MEASUREMENT_ID=G-XXXXXXXXXX -t githubactions.cn .
```

The dedicated Google Analytics plugin owns global page-view tracking. The third-party plugin remains available for optimized YouTube, Google Maps, Twitter/X, Google Tag Manager, and custom script components without injecting a second analytics tracker.

## Docker

Build and run the site locally as a Docker container:

```bash
docker build -t githubactions.cn .
docker run --rm --name githubactions-cn -p 8080:80 githubactions.cn
```

Open <http://localhost:8080> after the container starts.

The GitHub Actions workflow in `.github/workflows/docker-image.yml` builds and publishes the image to GitHub Container Registry on pushes to `main`, version tags matching `v*.*.*`, and manual workflow runs.

Pull the latest published image with:

```bash
docker pull ghcr.io/bestony/githubactions.cn:latest
docker run --rm --name githubactions-cn -p 8080:80 ghcr.io/bestony/githubactions.cn:latest
```
