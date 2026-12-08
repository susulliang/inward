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
  const toggleOrbitBtn = document.getElementById('toggle-orbit-btn');
  const resetCamBtn = document.getElementById('reset-cam-btn');
  const brandHomeBtn = document.getElementById('brand-home-btn');
  const loadingVeil = document.getElementById('loading-veil');

  let scene = null;
  let hud = null;
  let isPaused = false;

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

  toggleOrbitBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    scene.setOrbitPaused(isPaused);
    toggleOrbitBtn.classList.toggle('is-active', isPaused);
    toggleOrbitBtn.querySelector('.btn-label').textContent = isPaused
      ? 'RESUME ORBIT'
      : 'PAUSE ORBIT';
  });

  resetCamBtn.addEventListener('click', () => {
    drawer.close();
    scene.resetCamera();
    hud.setActive(null);
  });

  brandHomeBtn.addEventListener('click', () => selectSection('inward'));
  brandHomeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectSection('inward');
    }
  });

  // Fade out loading veil once scene is ready
  requestAnimationFrame(() => {
    setTimeout(() => {
      loadingVeil.classList.add('is-hidden');
    }, 320);
  });
}

bootstrap();
