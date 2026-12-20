# Keeping the old address working

Qadam moved from `https://said26998.github.io/qadam-sat/` to `https://qadam-sat.github.io/`.
GitHub does not forward a Pages site when its repository moves, so the old address needs its own tiny site.

These files are that site. They go in a public repository named **`said26998.github.io`** in the
`Said26998` account (your personal Pages site), so the old address keeps the `qadam-sat/` folder:

- `qadam-sat/index.html`, `qadam-sat/ielts/`, `qadam-sat/english/`, `qadam-sat/ai-tutor.html`: forward to the same
  page at the new address, keeping `?…` and `#…`.
- `404.html`: forwards any other `/qadam-sat/…` address too.
- `qadam-sat/sw.js`: phones that installed the app at the old address keep an offline copy. This file replaces the old
  offline helper, deletes the saved copy and sends the open app to the new address.
- `qadam-sat/manifest.webmanifest`: points the home-screen icon's start page at the new address.

A personal site repository (rather than a new repository called `qadam-sat`) keeps GitHub's own forwarding from
`github.com/Said26998/qadam-sat` to the moved repository, so old git remotes and download links keep working.
