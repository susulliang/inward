/**
 * Custom inline Space Age + Street SVG graphics for each section.
 */
const SECTION_GRAPHICS = {
  sun: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="46" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" />
      <circle cx="60" cy="60" r="28" fill="rgba(255,255,255,0.65)" stroke="currentColor" stroke-width="1.8" />
      <ellipse cx="60" cy="60" rx="52" ry="18" transform="rotate(-18 60 60)" stroke="currentColor" stroke-width="1.6" />
      <circle cx="98" cy="46" r="5" fill="currentColor" />
      <circle cx="60" cy="60" r="5" fill="currentColor" />
    </svg>
  `,
  parties: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="42" stroke="currentColor" stroke-width="2" />
      <circle cx="60" cy="60" r="28" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" />
      <circle cx="60" cy="60" r="10" fill="rgba(255,255,255,0.8)" stroke="currentColor" stroke-width="1.8" />
      <path d="M20 88 L46 66 L54 74 L30 96 Z" stroke="currentColor" stroke-width="1.6" fill="rgba(255,255,255,0.5)" />
      <circle cx="92" cy="28" r="6" fill="currentColor" />
    </svg>
  `,
  healings: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="44" stroke="currentColor" stroke-width="1.3" opacity="0.5" />
      <circle cx="60" cy="60" r="31" stroke="currentColor" stroke-width="1.5" opacity="0.75" />
      <circle cx="60" cy="60" r="18" fill="rgba(255,255,255,0.7)" stroke="currentColor" stroke-width="1.8" />
      <path d="M60 12 V26 M60 94 V108 M12 60 H26 M94 60 H108" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  `,
  socials: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="44" cy="54" r="24" fill="rgba(255,255,255,0.55)" stroke="currentColor" stroke-width="1.8" />
      <circle cx="76" cy="66" r="24" fill="rgba(207,225,236,0.55)" stroke="currentColor" stroke-width="1.8" />
      <circle cx="44" cy="54" r="4" fill="currentColor" />
      <circle cx="76" cy="66" r="4" fill="currentColor" />
      <line x1="22" y1="98" x2="98" y2="22" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 4" />
    </svg>
  `,
  elixirs: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M38 28 H82 L68 62 V94 H52 V62 L38 28 Z" fill="rgba(255,255,255,0.65)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
      <line x1="44" y1="94" x2="76" y2="94" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <circle cx="60" cy="44" r="5" stroke="currentColor" stroke-width="1.4" />
      <circle cx="84" cy="20" r="4" fill="currentColor" />
    </svg>
  `
};

export class SectionDrawer {
  constructor(drawerEl, contentEl, closeBtnEl, onClose = () => {}) {
    this.drawerEl = drawerEl;
    this.contentEl = contentEl;
    this.closeBtnEl = closeBtnEl;
    this.onClose = onClose;
    this.bookedIds = new Set();

    this.closeBtnEl.addEventListener('click', () => this.close());
  }

  open(bodyData) {
    if (!bodyData) return;

    const isBooked = this.bookedIds.has(bodyData.id);
    const graphic = SECTION_GRAPHICS[bodyData.graphicType] || SECTION_GRAPHICS.sun;

    const itemsHtml = bodyData.items
      .map(
        (item) => `
        <div class="drawer-item">
          <div>
            <div class="drawer-item-title">${item.title}</div>
            <div class="drawer-item-sub">${item.sub}</div>
          </div>
          <span class="drawer-item-badge">${item.badge}</span>
        </div>
      `
      )
      .join('');

    this.contentEl.innerHTML = `
      <div class="drawer-kicker">${bodyData.kicker}</div>
      <h2 class="drawer-title">${bodyData.name}</h2>
      <p class="drawer-tagline">${bodyData.tagline}</p>

      <div class="drawer-graphic-card">
        ${graphic}
        <div class="drawer-graphic-meta">
          <div>${bodyData.coordinates}</div>
          <div>${bodyData.hours}</div>
          <div>LOW ABV // SPACE AGE</div>
        </div>
      </div>

      <p class="drawer-body">${bodyData.description}</p>

      <div class="drawer-section-label">${bodyData.itemsTitle}</div>
      <div class="drawer-list">${itemsHtml}</div>

      <button type="button" class="drawer-cta ${isBooked ? 'is-booked' : ''}" id="drawer-action-btn">
        ${isBooked ? 'CONFIRMED IN ORBIT ✓' : bodyData.ctaLabel}
      </button>
    `;

    const actionBtn = this.contentEl.querySelector('#drawer-action-btn');
    actionBtn.addEventListener('click', () => {
      if (this.bookedIds.has(bodyData.id)) {
        this.bookedIds.delete(bodyData.id);
        actionBtn.classList.remove('is-booked');
        actionBtn.textContent = bodyData.ctaLabel;
      } else {
        this.bookedIds.add(bodyData.id);
        actionBtn.classList.add('is-booked');
        actionBtn.textContent = 'CONFIRMED IN ORBIT ✓';
      }
    });

    this.drawerEl.classList.remove('drawer-closed');
    this.drawerEl.classList.add('drawer-open');
    this.drawerEl.setAttribute('aria-hidden', 'false');
  }

  close() {
    this.drawerEl.classList.remove('drawer-open');
    this.drawerEl.classList.add('drawer-closed');
    this.drawerEl.setAttribute('aria-hidden', 'true');
    this.onClose();
  }
}
