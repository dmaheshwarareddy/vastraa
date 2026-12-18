# Vastraa Collections

A responsive React + Vite product catalogue website with WhatsApp enquiry ordering.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Publish on GitHub Pages

1. Push this project to the `vastraa` GitHub repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Add a workflow at `.github/workflows/deploy.yml` using the file included in this project.
5. Every push to `main` will build and deploy the site.

The WhatsApp number and social links are in `src/main.jsx`. Update them if needed.
