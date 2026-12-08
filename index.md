---
layout: default
footer: false
title: Prenosné planetárium | Vesmír prichádza k vám
---

<main class="hero hero--landing" aria-labelledby="page-title">
  <div class="hero__veil" aria-hidden="true"></div>

  <div class="hero__content">
    <header class="brand">
      <img class="brand__logo" src="{{ '/assets/images/logo.webp' | relative_url }}" alt="Prenosné planetárium" />
      <div class="brand__contact">
        <a class="brand__tel-btn" href="tel:+421900000000"><span class="brand__icon brand__icon--phone">☎</span> +421 900 000 000</a>
        <a class="brand__mail-btn" href="mailto:info@example.com"><span class="brand__icon brand__icon--envelope">✉</span> info@example.com</a>
      </div>
    </header>

    <div class="hero__copy">
      <p class="eyebrow">Vesmír prichádza k vám</p>
      <h1 id="page-title">Vesmírny zážitok<br />pre malých aj veľkých <em>objaviteľov</em></h1>
    </div>

    <nav class="choices" aria-label="Vyberte si zážitok">
      <a class="choice choice--turquoise choice__trigger" href="{{ '/planetarium/' | relative_url }}">
        <span class="choice__title">Prenosné<br />planetárium</span>
        <span class="choice__icon" aria-hidden="true">›</span>
      </a>

      <a class="choice choice--pink choice__trigger" href="{{ '/vesmirny-areal/' | relative_url }}">
        <span class="choice__title">Vesmírny<br />areál</span>
        <span class="choice__icon" aria-hidden="true">›</span>
      </a>
    </nav>
  </div>
</main>
