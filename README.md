# Vedant Chaudhari — Personal Portfolio

[View the live portfolio](https://personal-website-mauve-one-84.vercel.app/) · [Full project and maintenance guide](docs/PROJECT_GUIDE.md)

A responsive React + Vite portfolio featuring selected projects, skills, education and certifications. The public site is self-contained; no database service is required to view it.

## Edit portfolio content

Edit `client/src/api/portfolio-data.json`. Add or revise records there, and put any intentionally public images and credential files in `client/public/`. Never store contact submissions, database exports, passwords or private records in this repository.

## Run locally

```sh
cd client
npm ci
npm run dev
```

Build with `npm run build`. The contact action opens a draft in the visitor's email app; it does not send or store messages on the website. The `server/` directory is retained as legacy backend source and is not required by the portfolio frontend.
