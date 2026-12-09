---
layout: default
footer: false
title: Prenosné planetárium | Vesmír prichádza k vám
---

<main>
  <section class="landing-hero" aria-labelledby="page-title">
    <div class="landing-hero__inner">
      <header class="landing-header">
        <a href="{{ '/' | relative_url }}" aria-label="Prenosné planetárium – úvod">
          <img class="landing-header__logo" src="{{ '/assets/images/logo.webp' | relative_url }}" alt="" />
        </a>
        <span class="landing-header__note">Zážitky pod hviezdami<br />priamo u Vás</span>
        {% include menu.html %}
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
</main>
