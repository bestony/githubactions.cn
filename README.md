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
