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
  tue: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="44" stroke="currentColor" stroke-width="1.8" />
      <ellipse cx="60" cy="60" rx="40" ry="18" stroke="currentColor" stroke-width="1.4" />
      <ellipse cx="60" cy="60" rx="28" ry="12" stroke="currentColor" stroke-width="1.3" />
      <circle cx="60" cy="60" r="6" fill="currentColor" />
    </svg>
  `,
  wed: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="42" stroke="currentColor" stroke-width="1.8" />
      <circle cx="60" cy="60" r="24" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" />
      <circle cx="60" cy="60" r="8" fill="rgba(255,255,255,0.8)" stroke="currentColor" stroke-width="1.8" />
      <path d="M84 26 L70 56" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <circle cx="84" cy="26" r="4" fill="currentColor" />
    </svg>
  `,
  thu: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="30" width="80" height="54" rx="8" fill="rgba(255,255,255,0.6)" stroke="currentColor" stroke-width="1.8" />
      <polygon points="52,45 52,69 74,57" fill="currentColor" />
      <line x1="36" y1="94" x2="84" y2="94" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  `,
  fri: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="42" stroke="currentColor" stroke-width="2" />
      <circle cx="60" cy="60" r="28" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" />
      <circle cx="60" cy="60" r="10" fill="rgba(255,255,255,0.8)" stroke="currentColor" stroke-width="1.8" />
      <path d="M20 88 L46 66 L54 74 L30 96 Z" stroke="currentColor" stroke-width="1.6" fill="rgba(255,255,255,0.5)" />
      <circle cx="92" cy="28" r="6" fill="currentColor" />
    </svg>
  `,
  sat: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="38" width="84" height="44" rx="8" fill="rgba(255,255,255,0.6)" stroke="currentColor" stroke-width="1.8" />
      <circle cx="40" cy="60" r="14" stroke="currentColor" stroke-width="1.6" />
      <circle cx="80" cy="60" r="14" stroke="currentColor" stroke-width="1.6" />
      <circle cx="40" cy="60" r="3.5" fill="currentColor" />
      <circle cx="80" cy="60" r="3.5" fill="currentColor" />
    </svg>
  `,
  sun_day: `
    <svg class="drawer-graphic-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="44" cy="54" r="24" fill="rgba(255,255,255,0.55)" stroke="currentColor" stroke-width="1.8" />
      <circle cx="76" cy="66" r="24" fill="rgba(207,225,236,0.55)" stroke="currentColor" stroke-width="1.8" />
      <circle cx="44" cy="54" r="4" fill="currentColor" />
      <circle cx="76" cy="66" r="4" fill="currentColor" />
      <line x1="22" y1="98" x2="98" y2="22" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 4" />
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
          <div>INWARD // CHENGDU</div>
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
