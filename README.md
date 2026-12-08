# Prenosné planetárium

Static Jekyll site for the Prenosné planetárium website. The landing page has two links to dedicated service pages, and the shared footer is in `_includes/footer.html`.

## Run locally

Requires Ruby and Bundler:

```sh
bundle install
bundle exec jekyll serve
```

Open <http://127.0.0.1:4000>.

## GitHub Pages

Push to `main` to trigger `.github/workflows/pages.yml`. GitHub Actions builds the Jekyll source and deploys the generated site to GitHub Pages.

The `client/` folder contains private source material and is Git-ignored and excluded from the generated site. Only optimized images used by the pages are in `assets/images/`.
