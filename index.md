---
layout: default
title: Prenosné planetárium | Vesmír prichádza k vám
---

<main>
  <section class="landing-hero" aria-labelledby="page-title">
    <div class="landing-hero__inner">
      <header class="landing-header">
        <img class="landing-header__logo" src="{{ '/assets/images/logo.webp' | relative_url }}" alt="Prenosné planetárium" />
        <span class="landing-header__note">Zážitky pod hviezdami<br />priamo u vás</span>
      </header>

      <div class="landing-hero__copy">
        <p class="eyebrow">Vesmír prichádza k vám <span aria-hidden="true">✦</span></p>
        <h1 id="page-title">Vesmírny zážitok pre malých aj veľkých <em>objaviteľov</em></h1>
        <p class="landing-hero__intro">Vyberte si, ako spolu objavíme vesmír.</p>
      </div>

      <nav class="choices" aria-label="Vyberte si zážitok">
        <a class="choice choice--turquoise" href="{{ '/planetarium/' | relative_url }}">
          <span class="choice__number">01 / POD HVIEZDAMI</span>
          <span class="choice__title">Prenosné planetárium</span>
          <span class="choice__description">Vesmírna kupola a premietanie priamo u vás.</span>
          <span class="choice__arrow" aria-hidden="true">↗</span>
        </a>
        <a class="choice choice--pink" href="{{ '/vesmirny-areal/' | relative_url }}">
          <span class="choice__number">02 / OBJAVUJEME SPOLU</span>
          <span class="choice__title">Vesmírny areál</span>
          <span class="choice__description">Tvorivé aktivity pre vaše podujatie.</span>
          <span class="choice__arrow" aria-hidden="true">↗</span>
        </a>
      </nav>
    </div>
  </section>

  <section class="contact-band" aria-label="Kontakt">
    <div class="container contact-band__inner">
      <div><p class="section-kicker">Máte otázku?</p><h2>Poďme sa porozprávať.</h2><p class="sample-note">Kontaktné údaje sú ukážkové.</p></div>
      <div class="contact-band__actions">
        <a class="button button--navy" href="mailto:info@example.com">Napíšte nám <span aria-hidden="true">↗</span></a>
        <a class="text-link" href="tel:+421900000000">+421 900 000 000</a>
      </div>
    </div>
  </section>
</main>
