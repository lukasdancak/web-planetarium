# Prenosné planetárium

Static Jekyll site for the Prenosné planetárium website. The shared footer for service pages is in `_includes/footer.html`.

## Homepage specification

The homepage is a single hero section with a logo link to the homepage, phone and email contacts in the header, and exactly two experience links: one to Prenosné planetárium and one to Vesmírny areál. It has no menu, additional sections or footer; subpages retain their menu. The hero should fit within the viewport without scrolling on common screen sizes and orientations; compact layouts may hide supplementary copy, but the logo, headline and both links must remain visible and legible. Allow scrolling rather than clipping content at extreme sizes or when text is enlarged.

## Run locally

Requires Ruby and Bundler:

```sh
bundle install
bundle exec jekyll serve
```

Open <http://127.0.0.1:4000>.

## GitHub Pages

[Open the live site](https://lukasdancak.github.io/web-planetarium/).

Push to `main` to trigger `.github/workflows/pages.yml`. GitHub Actions builds the Jekyll source and deploys the generated site to GitHub Pages.

The `client/` folder contains private source material and is Git-ignored and excluded from the generated site. Only optimized images used by the pages are in `assets/images/`.
