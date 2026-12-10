import { CELESTIAL_BODIES } from './data/inwardData.js';
import { InwardSolarScene } from './scene/InwardSolarScene.js';
import { SectionDrawer } from './ui/SectionDrawer.js';
import { HudController } from './ui/HudController.js';

function bootstrap() {
  const canvas = document.getElementById('inward-canvas');
  const labelsContainer = document.getElementById('orbit-labels');
  const orbitBarContainer = document.getElementById('hud-orbit-bar');
  const drawerEl = document.getElementById('section-drawer');
  const drawerContentEl = document.getElementById('drawer-content');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const brandHomeBtn = document.getElementById('brand-home-btn');
  const topRightBadge = document.getElementById('top-right-badge');
  const loadingVeil = document.getElementById('loading-veil');

  let scene = null;
  let hud = null;

  const drawer = new SectionDrawer(drawerEl, drawerContentEl, drawerCloseBtn, () => {
    hud.setActive(null);
  });

  const selectSection = (id) => {
    const bodyData = CELESTIAL_BODIES.find((b) => b.id === id);
    if (!bodyData) return;

    hud.setActive(id);
    scene.focusBody(id);
    drawer.open(bodyData);
  };

  const hideVeil = () => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        loadingVeil.classList.add('is-hidden');
      }, 220);
    });
  };

  try {
    hud = new HudController({
      bodies: CELESTIAL_BODIES,
      labelsContainer,
      orbitBarContainer,
      onSelect: selectSection
    });

    scene = new InwardSolarScene(canvas, CELESTIAL_BODIES, {
      onSelectBody: (id) => selectSection(id),
      onFrameProject: (projections) => hud.updateLabelPositions(projections)
    });

    brandHomeBtn.addEventListener('click', () => selectSection('inward'));
    brandHomeBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectSection('inward');
      }
    });

    if (topRightBadge) {
      topRightBadge.addEventListener('click', () => selectSection('tue'));
    }
  } catch (err) {
    console.error('Failed to initialize Inward scene:', err);
  } finally {
    hideVeil();
  }
}

bootstrap();
