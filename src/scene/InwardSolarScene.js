import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  createMilkyMoonTexture,
  createSoftGlowTexture,
  createPlanetSurfaceTexture,
  createMistCloudTexture
} from './proceduralTextures.js';

/**
 * InwardSolarScene
 * Renders the Photo 1 milky-off-white & light-sky-blue Space Age aesthetic
 * combined with Photo 2's tilted concentric orbital mechanics.
 */
export class InwardSolarScene {
  constructor(canvas, bodies, callbacks = {}) {
    this.canvas = canvas;
    this.bodies = bodies;
    this.onSelectBody = callbacks.onSelectBody || (() => {});
    this.onHoverBody = callbacks.onHoverBody || (() => {});
    this.onFrameProject = callbacks.onFrameProject || (() => {});

    this.isOrbitPaused = false;
    this.selectedId = null;
    this.hoveredId = null;
    this.clock = new THREE.Clock();
    this.elapsedOrbitTime = 0;

    this.bodyEntries = [];
    this.interactiveMeshes = [];

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-99, -99);
    this.pointerDownPos = { x: 0, y: 0 };

    // Camera tween state (pull back on portrait mobile so all orbits fit)
    const isPortrait = window.innerWidth < window.innerHeight;
    this.defaultCamPos = new THREE.Vector3(0, isPortrait ? 11 : 8.5, isPortrait ? 26 : 19.5);
    this.defaultTarget = new THREE.Vector3(0, 0, 0);
    this.tweenTargetPos = null;
    this.tweenLookAt = null;

    this._initRenderer();
    this._initScene();
    this._initLights();
    this._initBackgroundMoon();
    this._initAtmosphericMist();
    this._initDaytimeMotes();
    this._initSolarSystem();
    this._initControls();
    this._bindEvents();

    this.animate();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.16;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0e1e2c, 0.02);

    this.camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );
    this.camera.position.copy(this.defaultCamPos);

    // Tilted master group for Photo 2's angled orbital plane
    this.solarGroup = new THREE.Group();
    this.solarGroup.rotation.x = 0.22;
    this.solarGroup.rotation.z = -0.06;
    this.scene.add(this.solarGroup);
  }

  _initLights() {
    const hemiLight = new THREE.HemisphereLight(0xfdf7ec, 0x2c465c, 1.3);
    this.scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffdf8, 1.8);
    keyLight.position.set(12, 18, 14);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9cc8e6, 0.85);
    rimLight.position.set(-14, -6, -12);
    this.scene.add(rimLight);
  }

  _initBackgroundMoon() {
    // Giant pale milky moon in upper-left background (Photo 1 signature)
    const moonGeo = new THREE.SphereGeometry(18, 64, 64);
    const moonMat = new THREE.MeshStandardMaterial({
      map: createMilkyMoonTexture(),
      roughness: 0.92,
      metalness: 0.02,
      transparent: true,
      opacity: 0.82
    });
    this.bgMoon = new THREE.Mesh(moonGeo, moonMat);
    this.bgMoon.position.set(-22, 17, -42);
    this.scene.add(this.bgMoon);
  }

  _initAtmosphericMist() {
    const mistTex = createMistCloudTexture();
    this.mistGroup = new THREE.Group();
    this.mistSprites = [];

    for (let i = 0; i < 24; i++) {
      const mat = new THREE.SpriteMaterial({
        map: mistTex,
        color: i % 2 === 0 ? 0xbcd6e6 : 0x8fb2c9,
        transparent: true,
        opacity: 0.08 + Math.random() * 0.09,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(mat);
      const angle = (i / 24) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 4 + Math.random() * 17;
      sprite.position.set(
        Math.cos(angle) * dist,
        (Math.random() - 0.5) * 6.5,
        Math.sin(angle) * dist - 2
      );
      const scale = 9 + Math.random() * 11;
      sprite.scale.set(scale * 1.45, scale, 1);
      sprite.userData.driftSpeed = (Math.random() - 0.5) * 0.04;
      sprite.userData.baseY = sprite.position.y;
      sprite.userData.phase = Math.random() * Math.PI * 2;
      this.mistGroup.add(sprite);
      this.mistSprites.push(sprite);
    }

    this.scene.add(this.mistGroup);
  }

  _initDaytimeMotes() {
    // Subtle sunlit dust motes / bubbles instead of dark space stars
    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Keep motes out of the Sun's halo region so the glow stays clean
      let x, y, z;
      do {
        x = (Math.random() - 0.5) * 46;
        y = (Math.random() - 0.5) * 26;
        z = (Math.random() - 0.5) * 36;
      } while (Math.hypot(x, z) < 10.5);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xfaf8f3,
      size: 0.12,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });

    this.motes = new THREE.Points(geo, mat);
    this.scene.add(this.motes);
  }

  _initSolarSystem() {
    const glowTex = createSoftGlowTexture('rgba(250, 248, 243, 0.92)', 'rgba(186, 216, 234, 0.36)');
    const sunGlowTex = createSoftGlowTexture('rgba(255, 244, 224, 0.98)', 'rgba(255, 174, 102, 0.48)');

    this.bodies.forEach((body, index) => {
      const orbitPivot = new THREE.Group();
      orbitPivot.rotation.z = body.orbitTilt || 0;
      this.solarGroup.add(orbitPivot);

      // Concentric orbital ring (Photo 2 mechanic in milky-white/chrome)
      if (!body.isSun && body.orbitRadius > 0) {
        const ringPoints = [];
        const segments = 128;
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          ringPoints.push(
            new THREE.Vector3(
              Math.cos(theta) * body.orbitRadius,
              0,
              Math.sin(theta) * body.orbitRadius
            )
          );
        }
        const orbitGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
        const orbitMat = new THREE.LineBasicMaterial({
          color: 0xf7f5ef,
          transparent: true,
          opacity: 0.52
        });
        const orbitLine = new THREE.Line(orbitGeo, orbitMat);
        orbitPivot.add(orbitLine);
      }

      // Celestial body container
      const bodyGroup = new THREE.Group();
      orbitPivot.add(bodyGroup);

      let mesh;
      let basePositions;
      if (body.isSun) {
        // Organic breathing Sun core with warm self-illuminating orangish glow
        const sunGeo = new THREE.IcosahedronGeometry(body.radius, 5);
        basePositions = sunGeo.attributes.position.array.slice();

        const sunMat = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(body.colorHex),
          emissive: new THREE.Color('#ff8a3d'),
          emissiveIntensity: 2.6,
          roughness: 0.16,
          metalness: 0.05,
          clearcoat: 0.85,
          clearcoatRoughness: 0.15,
          iridescence: 0.3,
          iridescenceIOR: 1.35,
          fog: false
        });
        mesh = new THREE.Mesh(sunGeo, sunMat);

        // distance = 0 → no falloff: the Sun lights the scene equally at any view distance
        const sunLight = new THREE.PointLight(0xffbe86, 2.8, 0, 1.0);
        bodyGroup.add(sunLight);
      } else {
        // Subdivided icosahedron so every planet morphs organically like the Sun
        const planetGeo = new THREE.IcosahedronGeometry(body.radius, 4);
        basePositions = planetGeo.attributes.position.array.slice();

        const planetMat = new THREE.MeshPhysicalMaterial({
          map: createPlanetSurfaceTexture(body.colorHex, body.accentHex),
          emissive: new THREE.Color(body.accentHex),
          emissiveIntensity: 0.85,
          roughness: 0.22,
          metalness: 0.12,
          clearcoat: 0.75,
          clearcoatRoughness: 0.14
        });
        mesh = new THREE.Mesh(planetGeo, planetMat);
      }

      mesh.userData.bodyId = body.id;
      bodyGroup.add(mesh);
      this.interactiveMeshes.push(mesh);

      // Optional chrome Space Age ring (echoing Photo 1's stainless steel accents)
      if (body.chromeRing) {
        const chromeGeo = new THREE.TorusGeometry(body.radius * 1.48, 0.032, 16, 80);
        const chromeMat = new THREE.MeshStandardMaterial({
          color: 0xe6ecef,
          metalness: 0.92,
          roughness: 0.14
        });
        const chromeRing = new THREE.Mesh(chromeGeo, chromeMat);
        chromeRing.rotation.x = Math.PI * 0.42;
        chromeRing.rotation.y = 0.25;
        bodyGroup.add(chromeRing);
      }

      // Double-layered atmospheric glow around Sun & planets
      const activeGlowTex = body.isSun ? sunGlowTex : glowTex;
      const innerGlowMat = new THREE.SpriteMaterial({
        map: activeGlowTex,
        color: new THREE.Color(body.isSun ? '#ffe3bd' : body.accentHex),
        transparent: true,
        opacity: body.isSun ? 1.0 : 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      });
      const halo = new THREE.Sprite(innerGlowMat);
      const haloScale = body.radius * (body.isSun ? 4.8 : 3.6);
      halo.scale.set(haloScale, haloScale, 1);
      bodyGroup.add(halo);

      const outerCoronaMat = new THREE.SpriteMaterial({
        map: activeGlowTex,
        color: new THREE.Color(body.isSun ? '#ff9a55' : body.colorHex),
        transparent: true,
        opacity: body.isSun ? 0.72 : 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      });
      const outerCorona = new THREE.Sprite(outerCoronaMat);
      const coronaScale = body.radius * (body.isSun ? 7.8 : 5.6);
      outerCorona.scale.set(coronaScale, coronaScale, 1);
      bodyGroup.add(outerCorona);

      this.bodyEntries.push({
        data: body,
        orbitPivot,
        bodyGroup,
        mesh,
        halo,
        outerCorona,
        haloBaseScale: haloScale,
        coronaBaseScale: coronaScale,
        basePositions,
        morphAmp: body.isSun ? 0.1 : 0.075 + (index % 3) * 0.016,
        morphSpeed: body.isSun ? 1.55 : 1.25 + index * 0.24,
        morphPhase: index * 1.45,
        angle: body.initialAngle || 0
      });
    });
  }

  _initControls() {
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 6.5;
    this.controls.maxDistance = 38;
    this.controls.maxPolarAngle = Math.PI * 0.72;
    this.controls.minPolarAngle = Math.PI * 0.18;
  }

  _bindEvents() {
    this._onResize = () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };

    this._onPointerMove = (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this._checkHover();
    };

    this._onPointerDown = (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      // Cancel active camera tween if user grabs controls
      this.tweenTargetPos = null;
      this.tweenLookAt = null;
    };

    this._onPointerUp = (e) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Was a drag, not a click

      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.interactiveMeshes, false);

      if (hits.length > 0) {
        const hitId = hits[0].object.userData.bodyId;
        this.focusBody(hitId);
        this.onSelectBody(hitId);
      }
    };

    window.addEventListener('resize', this._onResize);
    this.canvas.addEventListener('pointermove', this._onPointerMove);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    this.canvas.addEventListener('pointerup', this._onPointerUp);
  }

  _checkHover() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveMeshes, false);
    const nextHover = hits.length > 0 ? hits[0].object.userData.bodyId : null;

    if (nextHover !== this.hoveredId) {
      this.hoveredId = nextHover;
      this.canvas.style.cursor = nextHover ? 'pointer' : 'grab';
      this.onHoverBody(nextHover);
    }
  }

  focusBody(id) {
    this.selectedId = id;
    const entry = this.bodyEntries.find((b) => b.data.id === id);
    if (!entry) return;

    const worldPos = new THREE.Vector3();
    entry.bodyGroup.getWorldPosition(worldPos);

    const offset = entry.data.isSun
      ? new THREE.Vector3(0, 4.5, 11.5)
      : new THREE.Vector3(2.2, 2.6, 6.2);

    this.tweenLookAt = worldPos.clone();
    this.tweenTargetPos = worldPos.clone().add(offset);
  }

  resetCamera() {
    this.selectedId = null;
    this.tweenTargetPos = this.defaultCamPos.clone();
    this.tweenLookAt = this.defaultTarget.clone();
  }

  setOrbitPaused(paused) {
    this.isOrbitPaused = paused;
  }

  _animateOrganicMorphs(time) {
    for (const entry of this.bodyEntries) {
      const { mesh, basePositions, data, morphAmp, morphSpeed, morphPhase } = entry;
      if (!basePositions) continue;

      const posAttr = mesh.geometry.attributes.position;
      const invRadius = 1 / (data.radius || 1);
      const t = time * morphSpeed + morphPhase;

      for (let i = 0; i < posAttr.count; i++) {
        const ix = i * 3;
        const vx = basePositions[ix];
        const vy = basePositions[ix + 1];
        const vz = basePositions[ix + 2];

        // Normalize by radius so morphing proportions stay organic across all planet sizes
        const nx = vx * invRadius * 2.5;
        const ny = vy * invRadius * 2.5;
        const nz = vz * invRadius * 2.5;

        const wave =
          Math.sin(nx + t * 1.2) *
          Math.cos(ny + t * 0.9) *
          Math.sin(nz + t * 1.05);
        const scale = 1 + wave * morphAmp;

        posAttr.array[ix] = vx * scale;
        posAttr.array[ix + 1] = vy * scale;
        posAttr.array[ix + 2] = vz * scale;
      }

      posAttr.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
    }
  }

  _projectLabels() {
    const projections = [];
    const tempVec = new THREE.Vector3();
    const halfW = window.innerWidth * 0.5;
    const halfH = window.innerHeight * 0.5;

    for (const entry of this.bodyEntries) {
      entry.bodyGroup.getWorldPosition(tempVec);
      tempVec.y += entry.data.radius + 0.55;
      tempVec.project(this.camera);

      const isVisible = tempVec.z < 1;
      const x = tempVec.x * halfW + halfW;
      const y = -tempVec.y * halfH + halfH;

      projections.push({
        id: entry.data.id,
        x,
        y,
        isVisible
      });
    }

    this.onFrameProject(projections);
  }

  animate = () => {
    this._rafId = requestAnimationFrame(this.animate);

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const totalTime = this.clock.elapsedTime;

    if (!this.isOrbitPaused) {
      this.elapsedOrbitTime += delta;
    }

    // Update organic morphing for Sun & all planets
    this._animateOrganicMorphs(totalTime);

    // Update orbiting bodies
    for (const entry of this.bodyEntries) {
      const { data, bodyGroup, mesh, halo, outerCorona, haloBaseScale, coronaBaseScale } = entry;
      if (!data.isSun && data.orbitRadius > 0) {
        const theta = data.initialAngle + this.elapsedOrbitTime * data.orbitSpeed;
        bodyGroup.position.set(
          Math.cos(theta) * data.orbitRadius,
          0,
          Math.sin(theta) * data.orbitRadius
        );
      }

      // Gentle axial spin
      mesh.rotation.y += delta * (data.isSun ? 0.14 : 0.35);

      // Sharper breathing pulse on the Sun's self-illuminating glow
      if (data.isSun && halo && outerCorona) {
        const pulse = 1 + Math.sin(totalTime * 2.3) * 0.07;
        halo.scale.set(haloBaseScale * pulse, haloBaseScale * pulse, 1);
        outerCorona.scale.set(coronaBaseScale * pulse, coronaBaseScale * pulse, 1);
      }

      // Subtle hover/select scale
      const isHighlighted =
        this.hoveredId === data.id || this.selectedId === data.id;
      const targetScale = isHighlighted ? 1.16 : 1.0;
      bodyGroup.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.18
      );
    }

    // Slow drift for daytime motes, mist & background moon
    if (this.motes) {
      this.motes.rotation.y += delta * 0.015;
    }
    if (this.mistGroup) {
      this.mistGroup.rotation.y -= delta * 0.012;
      for (const sprite of this.mistSprites) {
        sprite.position.y =
          sprite.userData.baseY +
          Math.sin(totalTime * 0.35 + sprite.userData.phase) * 0.45;
      }
    }
    if (this.bgMoon) {
      this.bgMoon.rotation.y += delta * 0.008;
    }

    // Smooth camera focus tweening
    if (this.tweenTargetPos && this.tweenLookAt) {
      this.camera.position.lerp(this.tweenTargetPos, 0.065);
      this.controls.target.lerp(this.tweenLookAt, 0.065);

      if (this.camera.position.distanceTo(this.tweenTargetPos) < 0.08) {
        this.tweenTargetPos = null;
        this.tweenLookAt = null;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this._projectLabels();
  };

  dispose() {
    cancelAnimationFrame(this._rafId);
    window.removeEventListener('resize', this._onResize);
    this.canvas.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    this.canvas.removeEventListener('pointerup', this._onPointerUp);
    this.controls.dispose();
    this.renderer.dispose();
  }
}
