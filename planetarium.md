---
layout: default
permalink: /planetarium/
title: Ako funguje prenosné planetárium
---

{% include detail-header.html %}
<main class="detail-page">
  <header class="detail-hero detail-hero--planetarium">
    <div class="container detail-hero__inner">
      <p class="eyebrow">PRE ŠKOLY AJ PODUJATIA <span aria-hidden="true">✦</span></p>
      <h1>Ako funguje <em>prenosné planetárium?</em></h1>
      <p>Vesmírny zážitok pod kupolou, ktorú prinesieme priamo k Vám.</p>
    </div>
  </header>

  <section class="facts-section" aria-label="Planetárium v skratke">
    <div class="container facts">
      <div class="fact"><strong>30 min</strong><span>približná inštalácia</span></div>
      <div class="fact"><strong>5 × 5 m</strong><span>rozmery kupoly, výška 2,8 m</span></div>
      <div class="fact"><strong>25–30</strong><span>detí na jedno premietanie</span></div>
      <div class="fact"><strong>~ 30 min</strong><span>trvanie programu</span></div>
    </div>
  </section>

  <section class="detail-section detail-section--cream" aria-labelledby="how-title">
    <div class="container">
      <div class="section-heading"><div><p class="section-kicker">Takto to funguje</p><h2 id="how-title">Od príchodu až po hviezdy</h2></div><span class="section-heading__star" aria-hidden="true">✳</span></div>
      <div class="steps-grid">
        <article class="step"><h3>Prinášame ho k Vám</h3><p>Celé planetárium privezieme a pripravíme priamo na mieste. Inštalácia trvá približne 30 minút.</p></article>
        <article class="step"><h3>Pripravíme vesmírnu kupolu</h3><p>Kupola má rozmery približne 5 × 5 metrov a výšku 2,8 metra.</p></article>
        <article class="step"><h3>Premietame po skupinkách</h3><p>Jedno premietanie je vhodné približne pre 25–30 detí. Jeden program trvá približne 30 minút. Dĺžku programu však vieme prispôsobiť Vašim požiadavkám.</p></article>
        <article class="step"><h3>Program vedie lektor</h3><p>Deti uvedie do témy a počas zážitku program dopĺňa podľa veku, záujmu a atmosféry.</p></article>
      </div>
    </div>
  </section>

  <section class="detail-section detail-section--white" aria-labelledby="programs-title">
    <div class="container">
      <div class="section-heading"><div><p class="section-kicker">Ponuka programov</p><h2 id="programs-title">Vyberte si vesmírne dobrodružstvo</h2><p class="programs-intro">Otvorte si ponuku pre vekovú skupinu, ktorá Vás zaujíma.</p></div></div>
      <div class="program-groups">
        {% for group in site.data.programs %}
        {% assign group_images = site.data.program_images[group.id] %}
        <details class="program-group" name="program-groups">
          <summary class="program-group__summary">
            <span class="program-group__heading"><span class="program-group__label">{{ group.label | escape }}</span><span class="program-group__count">{{ group.programs.size }} programov</span></span>
            <span class="program-group__toggle" aria-hidden="true"></span>
          </summary>
          <div class="program-group__content">
            <div class="program-grid">
              {% for program in group.programs %}
              {% assign image = group_images[program.title] %}
              <article class="program-card">
                {% if image %}<img src="{{ image | relative_url }}" alt="" loading="lazy" width="800" height="449" />{% endif %}
                <div class="program-card__copy"><h3>{{ program.title | escape }}</h3><p>{{ program.description | escape }}</p></div>
              </article>
              {% endfor %}
            </div>
          </div>
        </details>
        {% endfor %}
      </div>
    </div>
  </section>

  <section class="detail-section detail-section--mint" aria-labelledby="practical-title">
    <div class="container practical">
      <div class="practical__copy"><p class="section-kicker">Praktické informácie</p><h2 id="practical-title">Čo potrebujete zabezpečiť?</h2><p>Stačí vhodná trieda, telocvičňa alebo iný priestor a prístup k elektrickej zásuvke. O dopravu, techniku, inštaláciu aj samotné premietanie sa postaráme my.</p><p>Planetárium radi prinesieme aj menším skupinám. Cenové podmienky pripravujeme individuálne podľa počtu detí a miesta konania.</p></div>
      <div class="practical__image"><img src="{{ '/assets/images/client-provided/planetarium-15-26.webp' | relative_url }}" alt="Prenosné planetárium na detskom podujatí" /></div>
    </div>
  </section>

  <section class="contact-cta" aria-labelledby="contact-title">
    <div class="container contact-cta__inner"><div><p class="eyebrow">Vesmír prichádza k Vám</p><h2 id="contact-title">Prinesieme hviezdy aj k Vám?</h2><p>Napíšte nám a porozprávame sa o Vašich predstavách.</p></div></div>
  </section>
</main>
<script src="{{ '/js/program-groups.js' | relative_url }}" defer></script>
