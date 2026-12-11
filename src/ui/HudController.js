/**
 * Manages the 3D-projected floating orbit labels.
 */
export class HudController {
  constructor({ bodies, labelsContainer, onSelect }) {
    this.bodies = bodies;
    this.labelsContainer = labelsContainer;
    this.onSelect = onSelect;

    this.labelElements = new Map();
    this.activeId = null;

    this._buildFloatingLabels();
  }

  _buildFloatingLabels() {
    this.bodies.forEach((body) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `orbit-label ${body.isSun ? 'is-sun' : ''}`;
      btn.dataset.id = body.id;
      btn.innerHTML = body.isSun
        ? `<img src="./src/assets/inward-logo.png" alt="${body.name}" class="sun-label-logo" />`
        : `
          <span class="orbit-label-dot" style="background:${body.colorHex};"></span>
          <span class="orbit-label-text">${body.label || body.name}</span>
        `;
      btn.addEventListener('click', () => this.onSelect(body.id));

      this.labelsContainer.appendChild(btn);
      this.labelElements.set(body.id, btn);
    });
  }

  setActive(id) {
    this.activeId = id;

    this.labelElements.forEach((el, key) => {
      el.classList.toggle('is-selected', key === id);
    });
  }

  updateLabelPositions(projections) {
    for (const proj of projections) {
      const el = this.labelElements.get(proj.id);
      if (!el) continue;

      if (!proj.isVisible) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
      } else {
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
        el.style.transform = `translate3d(${proj.x.toFixed(1)}px, ${proj.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
    }
  }
}
