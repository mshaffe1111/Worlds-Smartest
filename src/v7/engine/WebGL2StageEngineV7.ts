// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (v7.0 Gold Master)
// `src/v7/engine/WebGL2StageEngineV7.ts`
// Ultra-HD 1966 "IN LIVING COLOR" Hardware WebGL2 Soundstage & Mobile-First Camera
//  - Direct hardware-antialiased `this.renderer.render(this.scene, this.camera)`
//    (ZERO multisampled EffectComposer FBO black-frame drops on Windows D3D11!)
//  - High-DPI `Math.min(window.devicePixelRatio, 2.5)` crispness + AgX tone mapping
//  - Live OBB-based `fitBoardToViewport(vw, vh)` across Phone Portrait, Tablet
//    Portrait, Tablet Landscape & Desktop making THE GAME BOARD the 80% focal star!
//  - Split-Uniform Card Dimming `setCardApertureOpen(open)` (-55% / 0.45 in 150ms,
//    0px CSS blur, Row-C Glint / Solenoid Spark / Fresnel Lamp stay at 100% HDR!)
// ============================================================================

import * as THREE from 'three';
import type {
  BroadcastSettingsV7,
  CoupRegimeIdV7,
  CrowdMoodV9,
  ReactiveSignIdV9,
  SeasonIdV7,
  StageEngineContract,
  StageWorldIdV7,
  StageWorldSpecV7,
} from '../contracts_v7';
import {
  createLivingColorBroadcastIbl,
  disposeObject3DTree,
  HdrSolenoidSparkBurst,
} from './HorologicalCAD';
import {
  type BuiltStageWorldV7,
  type ChallengerStandeePoseV11,
  type GrantStandeePoseV11,
  type StandeeDiagnosticsV11,
  buildStageWorldV7,
  SEASON_STAGE_OVERRIDES_V9,
  STAGE_WORLD_SPECS_V7,
} from './StageWorldsV7';

// ----------------------------------------------------------------------------
// 1. Public Engine Interfaces & Telemetry Contracts
// ----------------------------------------------------------------------------

export interface WebGL2StageEngineConfigV7 {
  container: HTMLElement;
  initialStageId?: StageWorldIdV7;
  preserveDrawingBuffer?: boolean;
  reducedMotion?: boolean;
}

export type StageInteractiveHitV7 = { kind: 'ROW_C_GLINT' };

export interface FrustumFitResultV7 {
  readonly width: number;
  readonly height: number;
  readonly aspect: number;
  readonly fovDeg: number;
  readonly pitchDeg: number;
  readonly cameraPos: readonly [number, number, number];
  readonly lookAtTarget: readonly [number, number, number];
  readonly boardScreenBoundsPct: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
}

export type QualityTierV14 = 'HIGH' | 'BALANCED' | 'MOBILE_COOL';

export interface QualityGovernorStateV14 {
  readonly mode: 'AUTO';
  readonly tier: QualityTierV14;
  readonly dprScale: number;
  readonly particleScale: number;
  readonly shadowsEnabled: boolean;
  readonly avgFps: number;
  readonly windowSamples: number;
}

export interface StageEngineTelemetryV7 {
  readonly fps: number;
  readonly effectiveDpr: number;
  readonly isWebGL2: boolean;
  readonly activeStageId: StageWorldIdV7;
  readonly activeSeason: SeasonIdV7;
  readonly activeCoupRegime: CoupRegimeIdV7;
  readonly cameraPitchDeg: number;
  readonly cameraY: number;
  readonly apertureDimFactor: number;
  readonly cardApertureOpen: boolean;
  readonly bloomThreshold: number;
  readonly bloomStrength: number;
  readonly userZoom: number;
  readonly drawCalls: number;
  readonly triangles: number;
  readonly qualityTier: QualityTierV14;
}

export type StageFrameListenerV7 = (dtSec: number, elapsedSec: number) => void;

// Helper to construct oriented raked board fallback hull points (zero phantom AABB air corners!)
function buildRakedFallbackHull(
  halfW: number,
  halfD: number,
  yMin: number,
  yMax: number,
  pivotY: number,
  rakeRad: number,
): ReadonlyArray<readonly [number, number, number]> {
  const cosR = Math.cos(rakeRad);
  const sinR = Math.sin(rakeRad);
  const pts: Array<[number, number, number]> = [];
  for (const lx of [-halfW, 0, halfW]) {
    for (const ly of [yMin, yMax]) {
      for (const lz of [-halfD, 0, halfD]) {
        const wy = pivotY + ly * cosR - lz * sinR;
        const wz = ly * sinR + lz * cosR;
        pts.push([lx, wy, wz]);
      }
    }
  }
  return pts;
}

export type StudioCameraZoneV10 =
  | 'HUB_WIDE'
  | 'CENTER_TOTE'
  | 'LEFT_APPARATUS'
  | 'RIGHT_SHOWCASE';

const CANONICAL_BOARD_HULL_POINTS = buildRakedFallbackHull(2.15, 1.28, -0.05, 0.28, 1.54, 1.431);
const PORTRAIT_TILE_PLAYFIELD_HULL_POINTS = buildRakedFallbackHull(
  1.22,
  1.42,
  -0.05,
  0.24,
  1.84,
  1.448,
);

// ----------------------------------------------------------------------------
// 2. `WebGL2StageEngineV7` Implementation
// ----------------------------------------------------------------------------

export class WebGL2StageEngineV7 implements StageEngineContract {
  public readonly container: HTMLElement;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly raycaster: THREE.Raycaster;
  public readonly boardMount: THREE.Group;
  public readonly toyMount: THREE.Group;
  public readonly trophyMount: THREE.Group;
  public sharedEnvMap: THREE.Texture;

  private readonly sharedEnvRT: THREE.WebGLRenderTarget;
  private readonly solenoidSparks: HdrSolenoidSparkBurst;

  // Authentic 300-Footcandle 1966 Living Color Studio Lighting Rig (Warm Key + Cool/Warm Dual Rim Separation!)
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;
  private readonly warmRimLight: THREE.DirectionalLight;
  private readonly fillLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly ambientLight: THREE.AmbientLight;

  private baseKeyIntensity = 1.88;
  private baseRimIntensity = 1.28;
  private baseWarmRimIntensity = 0.92;
  private baseFillIntensity = 0.36;
  private baseHemiIntensity = 0.34;
  private baseAmbientIntensity = 0.14;
  private baseEnvIntensity = 0.84;

  // Split-Uniform Card Aperture State (150ms ramp: 1.0 <-> 0.45)
  private cardApertureOpen = false;
  private currentApertureDim = 1.0;
  private targetApertureDim = 1.0;

  private activeStageId: StageWorldIdV7;
  private activeSeason: SeasonIdV7 = 1;
  private activeStageWorld: BuiltStageWorldV7 | null = null;
  private activeCameraZone: StudioCameraZoneV10 = 'HUB_WIDE';
  private lastFitResult: FrustumFitResultV7 | null = null;
  private baseCameraPos = new THREE.Vector3(0, 1.85, 5.2);
  private baseLookAt = new THREE.Vector3(0, 1.48, 0.0);
  private targetZoneCamPos = new THREE.Vector3(0, 1.85, 5.2);
  private targetZoneLookAt = new THREE.Vector3(0, 1.48, 0.0);
  private targetZoneFovDeg = 44;
  private zoneTransitionInitialized = false;
  private activeWingOverlayMode:
    | 'NONE'
    | 'BIG_WHEEL'
    | 'GREMLIN'
    | 'PLINKO'
    | 'CURTAINS'
    | 'BARGAIN'
    | 'SHOWROOM' = 'NONE';
  private readonly currentLookTarget = new THREE.Vector3(0, 1.48, 0.0);
  private solvedDistance = 5.2;
  private currentPitchDeg = 5.8;
  private reducedMotion = false;

  // Interactive User Camera Zoom (0.75x .. 2.40x) & Smooth Drag-to-Pan Offsets
  private targetUserZoom = 1.0;
  private currentUserZoom = 1.0;
  private targetPanX = 0.0;
  private targetPanZ = 0.0;
  private currentPanX = 0.0;
  private currentPanZ = 0.0;

  // Seasickness-Free 1966 RCA TK-41 Studio Pedestal Motion (±0.03m 0.18Hz idle breathe + ~4% damped focus push-in)
  private isPhonePortraitViewport = false;
  private targetFocusX = 0.0;
  private targetFocusZ = 0.0;
  private targetFocusZoomBoost = 0.0;
  private currentFocusX = 0.0;
  private currentFocusZ = 0.0;
  private currentFocusZoomBoost = 0.0;

  private readonly pointerNdc = new THREE.Vector2();
  private readonly frameListeners = new Set<StageFrameListenerV7>();
  private readonly resizeObserver: ResizeObserver | null = null;
  private readonly onWindowResizeBound: () => void;
  private readonly onContextLostBound: (ev: Event) => void;

  private rafId: number | null = null;
  private lastNowMs = 0;
  private elapsedSec = 0;
  private fpsAccumSec = 0;
  private fpsFrames = 0;
  private currentFps = 60;
  private lastCanvasCssW = 0;
  private lastCanvasCssH = 0;
  private lastAppliedDpr = 0;
  private lastBoardMountVisible = true;
  private isDisposed = false;

  // Auto-Quality Governor (`AUTO` default — 60fps desktop, cool >=30fps mobile floor)
  private qualityTier: QualityTierV14 = 'HIGH';
  private govEmaFps = 60;
  private govLowFpsSec = 0;
  private govHighFpsSec = 0;
  private govWindowSamples = 0;

  constructor(config: WebGL2StageEngineConfigV7) {
    this.container = config.container;
    this.activeStageId = config.initialStageId ?? 'STAGE_01_IBC_DAYTIME_FUNK';
    this.reducedMotion = config.reducedMotion ?? false;

    // 1. Hardware WebGL2 Renderer w/ Ultra-HD DPR <= 2.5 Cap, AgX Living Color & 2048px Shadows
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: config.preserveDrawingBuffer ?? false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initialDpr = this.computeSafeDpr();
    this.renderer.setPixelRatio(initialDpr);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.touchAction = 'none';
    this.renderer.domElement.style.filter = 'none';
    this.container.appendChild(this.renderer.domElement);

    this.onContextLostBound = (ev: Event) => {
      ev.preventDefault();
      this.stop();
    };
    this.renderer.domElement.addEventListener('webglcontextlost', this.onContextLostBound);

    // 2. Scene, PerspectiveCamera & Raycaster
    this.scene = new THREE.Scene();
    this.raycaster = new THREE.Raycaster();

    const initW = Math.max(
      1,
      this.container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1280),
    );
    const initH = Math.max(
      1,
      this.container.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 800),
    );
    this.camera = new THREE.PerspectiveCamera(44, initW / initH, 0.15, 65);

    // 3. Shared 256px 1966 Living Color Broadcast PMREM IBL (ZERO dark muddy brown!)
    this.sharedEnvRT = createLivingColorBroadcastIbl(this.renderer);
    this.sharedEnvMap = this.sharedEnvRT.texture;
    this.scene.environment = this.sharedEnvMap;
    this.scene.environmentIntensity = this.baseEnvIntensity;

    // 4. Table-Fitted 2048x2048 Key Shadow Light + 1966 Living Color Studio Fill/Rim Rig
    this.keyLight = new THREE.DirectionalLight(0xfff0d6, this.baseKeyIntensity);
    this.keyLight.position.set(2.8, 7.8, 4.6);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 1.2;
    this.keyLight.shadow.camera.far = 18.0;
    this.keyLight.shadow.camera.left = -3.6;
    this.keyLight.shadow.camera.right = 3.6;
    this.keyLight.shadow.camera.top = 3.6;
    this.keyLight.shadow.camera.bottom = -3.6;
    this.keyLight.shadow.bias = -0.0003;
    this.keyLight.shadow.normalBias = 0.032;
    this.scene.add(this.keyLight, this.keyLight.target);
    this.keyLight.target.position.set(0, 0.6, 0);

    this.rimLight = new THREE.DirectionalLight(0x00bcd0, this.baseRimIntensity);
    this.rimLight.position.set(-4.6, 5.4, -5.8);
    this.scene.add(this.rimLight);

    // Opposite warm golden studio kicker rim (Pixar warm/cool cross-key studio contrast!)
    this.warmRimLight = new THREE.DirectionalLight(0xffb84d, this.baseWarmRimIntensity);
    this.warmRimLight.position.set(4.8, 4.9, -5.4);
    this.scene.add(this.warmRimLight);

    this.fillLight = new THREE.DirectionalLight(0xb8e0ff, this.baseFillIntensity);
    this.fillLight.position.set(-4.2, 4.4, 4.6);
    this.scene.add(this.fillLight);

    // Warm studio overhead over warm American Walnut bounce (ZERO dark-navy mud!)
    this.hemiLight = new THREE.HemisphereLight(0xfff6e5, 0x6b442a, this.baseHemiIntensity);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight(0x66503c, this.baseAmbientIntensity);
    this.scene.add(this.ambientLight);

    // 5. Canonical Subsystem Mounts + Exempt HDR Solenoid Spark Emitter
    this.boardMount = new THREE.Group();
    this.boardMount.name = 'V7_BoardMount';
    this.toyMount = new THREE.Group();
    this.toyMount.name = 'V7_ToyMount';
    this.trophyMount = new THREE.Group();
    this.trophyMount.name = 'V7_TrophyMount';
    this.scene.add(this.boardMount, this.toyMount, this.trophyMount);

    this.solenoidSparks = new HdrSolenoidSparkBurst(240);
    this.solenoidSparks.setPixelRatio(initialDpr);
    this.scene.add(this.solenoidSparks.points);

    // 6. Build Initial Grounded Soundstage & Auto-Fit Frustum
    //    (Zero EffectComposer / UnrealBloomPass FBO allocations — pure rock-solid 4x MSAA direct render!)
    this.setStageWorld(this.activeStageId);
    this.resize(initW, initH);

    // 8. Responsive Resize Listeners
    this.onWindowResizeBound = () => {
      if (this.isDisposed) return;
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      this.resize(w, h);
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.onWindowResizeBound);
    }
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.onWindowResizeBound());
      this.resizeObserver.observe(this.container);
    }
  }

  private isCompactMobileViewport(): boolean {
    const w = this.lastCanvasCssW || (typeof window !== 'undefined' ? window.innerWidth : 1280);
    return w <= 520;
  }

  private getQualityDprScale(): number {
    return this.qualityTier === 'HIGH' ? 1.0 : this.qualityTier === 'BALANCED' ? 0.82 : 0.68;
  }

  private getQualityParticleScale(): number {
    return this.qualityTier === 'HIGH' ? 1.0 : this.qualityTier === 'BALANCED' ? 0.7 : 0.45;
  }

  private computeSafeDpr(): number {
    const raw = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const baseCap = this.isCompactMobileViewport() ? Math.min(2.0, raw) : Math.min(2.5, raw);
    return Math.min(2.5, Math.max(1.0, baseCap * this.getQualityDprScale()));
  }

  private stepQualityGovernor(dt: number): void {
    if (dt <= 0 || this.rafId === null) return;
    const sampleDt = Math.min(dt, 0.25);
    const instFps = 1 / Math.max(0.004, sampleDt);
    this.govEmaFps =
      this.govWindowSamples === 0 ? instFps : this.govEmaFps * 0.92 + instFps * 0.08;
    this.govWindowSamples = Math.min(360, this.govWindowSamples + 1);
    if (this.govWindowSamples < 24) return;

    let nextTier: QualityTierV14 = this.qualityTier;
    if (this.qualityTier === 'HIGH' && this.govEmaFps < 44) {
      this.govLowFpsSec += sampleDt;
      this.govHighFpsSec = 0;
      if (this.govLowFpsSec >= 1.5) {
        nextTier = 'BALANCED';
      }
    } else if (this.qualityTier === 'BALANCED' && this.govEmaFps < 32) {
      this.govLowFpsSec += sampleDt;
      this.govHighFpsSec = 0;
      if (this.govLowFpsSec >= 1.5) {
        nextTier = 'MOBILE_COOL';
      }
    } else if (this.qualityTier === 'MOBILE_COOL' && this.govEmaFps >= 54) {
      this.govHighFpsSec += sampleDt;
      this.govLowFpsSec = 0;
      if (this.govHighFpsSec >= 4.0) {
        nextTier = 'BALANCED';
      }
    } else if (this.qualityTier === 'BALANCED' && this.govEmaFps >= 57) {
      this.govHighFpsSec += sampleDt;
      this.govLowFpsSec = 0;
      if (this.govHighFpsSec >= 4.0) {
        nextTier = 'HIGH';
      }
    } else {
      this.govLowFpsSec = Math.max(0, this.govLowFpsSec - sampleDt * 0.5);
      this.govHighFpsSec = Math.max(0, this.govHighFpsSec - sampleDt * 0.5);
    }

    if (nextTier !== this.qualityTier) {
      this.qualityTier = nextTier;
      this.govLowFpsSec = 0;
      this.govHighFpsSec = 0;
      const shadowsOn = nextTier !== 'MOBILE_COOL';
      if (this.renderer.shadowMap.enabled !== shadowsOn) {
        this.renderer.shadowMap.enabled = shadowsOn;
        this.renderer.shadowMap.needsUpdate = true;
      }
      const nextDpr = this.computeSafeDpr();
      if (Math.abs(nextDpr - this.lastAppliedDpr) > 0.01) {
        this.lastAppliedDpr = nextDpr;
        this.renderer.setPixelRatio(nextDpr);
        this.solenoidSparks.setPixelRatio(nextDpr);
      }
    }
  }

  public getQualityTier(): QualityTierV14 {
    return this.qualityTier;
  }

  public getQualityGovernorState(): QualityGovernorStateV14 {
    return {
      mode: 'AUTO',
      tier: this.qualityTier,
      dprScale: this.getQualityDprScale(),
      particleScale: this.getQualityParticleScale(),
      shadowsEnabled: this.renderer.shadowMap.enabled,
      avgFps: Math.round(this.govEmaFps),
      windowSamples: this.govWindowSamples,
    };
  }

  // --------------------------------------------------------------------------
  // Live Oriented Bounding Box Extraction (Zero Phantom AABB Air Corners!)
  // --------------------------------------------------------------------------

  private collectBoardHullPoints(isPortrait: boolean): {
    points: Array<[number, number, number]>;
    centerY: number;
    centerZ: number;
  } {
    const fallback = isPortrait
      ? PORTRAIT_TILE_PLAYFIELD_HULL_POINTS
      : CANONICAL_BOARD_HULL_POINTS;

    if (this.boardMount.children.length === 0) {
      return {
        points: fallback.map((p) => [p[0], p[1], p[2]]),
        centerY: isPortrait ? 1.72 : 1.47,
        centerZ: 0.0,
      };
    }

    this.boardMount.updateWorldMatrix(true, true);

    const chassis =
      this.boardMount.getObjectByName('RakedContraptionChassis_22Deg') ??
      this.boardMount.children[0];
    const playfield =
      this.boardMount.getObjectByName('TilePlayfieldOrBalanceBeam') ?? chassis;

    const invChassis = new THREE.Matrix4().copy(chassis.matrixWorld).invert();
    const localBox = new THREE.Box3();
    const tempMeshBox = new THREE.Box3();
    const meshToChassis = new THREE.Matrix4();
    let meshCount = 0;

    playfield.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || !mesh.visible || !mesh.geometry) return;
      if (!mesh.geometry.boundingBox) {
        mesh.geometry.computeBoundingBox();
      }
      if (!mesh.geometry.boundingBox || mesh.geometry.boundingBox.isEmpty()) return;
      meshToChassis.multiplyMatrices(invChassis, mesh.matrixWorld);
      tempMeshBox.copy(mesh.geometry.boundingBox).applyMatrix4(meshToChassis);
      localBox.union(tempMeshBox);
      meshCount++;
    });

    if (meshCount === 0 || localBox.isEmpty()) {
      return {
        points: fallback.map((p) => [p[0], p[1], p[2]]),
        centerY: isPortrait ? 1.72 : 1.47,
        centerZ: 0.0,
      };
    }

    // Clamp tightly around the actual playable tile deck!
    // In Portrait, zero extra horizontal pad lets the decorative cabinet rails kiss the viewport edges
    // while ALL playable tile faces fill ~90% of phone width (>= 108px per tile on 390px phones!)
    const padX = isPortrait ? 0.0 : 0.12;
    const padZ = isPortrait ? 0.135 : 0.18;
    const minX = THREE.MathUtils.clamp(localBox.min.x - padX, isPortrait ? -1.52 : -2.42, -0.65);
    const maxX = THREE.MathUtils.clamp(localBox.max.x + padX, 0.65, isPortrait ? 1.52 : 2.42);
    const minY = THREE.MathUtils.clamp(localBox.min.y - 0.04, -0.14, 0.12);
    const maxY = THREE.MathUtils.clamp(localBox.max.y + 0.02, 0.18, 0.48);
    const minZ = THREE.MathUtils.clamp(localBox.min.z - padZ, isPortrait ? -2.05 : -1.58, -0.5);
    const maxZ = THREE.MathUtils.clamp(localBox.max.z + padZ, 0.5, isPortrait ? 2.05 : 1.58);

    const midX = (minX + maxX) * 0.5;
    const midZ = (minZ + maxZ) * 0.5;
    const v = new THREE.Vector3();
    const points: Array<[number, number, number]> = [];
    for (const lx of [minX, midX, maxX]) {
      for (const ly of [minY, maxY]) {
        for (const lz of [minZ, midZ, maxZ]) {
          v.set(lx, ly, lz).applyMatrix4(chassis.matrixWorld);
          points.push([v.x, v.y, v.z]);
        }
      }
    }

    const centerWorld = new THREE.Vector3(midX, (minY + maxY) * 0.5, midZ).applyMatrix4(
      chassis.matrixWorld,
    );
    return { points, centerY: centerWorld.y, centerZ: centerWorld.z };
  }

  // --------------------------------------------------------------------------
  // Mobile, Tablet & Desktop Board-as-Star Frustum Auto-Fitter
  // --------------------------------------------------------------------------

  /**
   * Frames the raked 3D Tote Board as the giant 80% focal star across:
   *  - Phone Portrait (`aspect < 0.72`: 390x844, 390x660, 430x932)
   *  - Tablet Portrait (`0.72 <= aspect < 1.0`: 768x1024, 820x1180)
   *  - Tablet Landscape (`1.0 <= aspect < 1.45`: 1024x768)
   *  - Desktop & Mobile Landscape (`aspect >= 1.45`: 1440x900, 1920x1080, 844x390)
   * while cleanly crowning the upper edge with the glowing 1966 marquee & pillars!
   */
  public fitBoardToViewport(width: number, height: number): FrustumFitResultV7 {
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    const aspect = w / h;

    const isPortrait = aspect < 1.0;
    const isPhonePortrait = aspect < 0.72;
    const isTabletPortrait = aspect >= 0.72 && aspect < 1.0;
    const isTabletLandscape = aspect >= 1.0 && aspect < 1.45;
    const isWidePhoneLandscape = aspect > 1.85 && h <= 500;

    this.lastBoardMountVisible = this.boardMount.visible;
    const effectiveZone: StudioCameraZoneV10 = !this.boardMount.visible
      ? 'HUB_WIDE'
      : this.activeCameraZone;

    this.activeStageWorld?.setBoardActive?.(this.boardMount.visible && effectiveZone !== 'HUB_WIDE');
    this.activeStageWorld?.setActiveCameraZone?.(effectiveZone);

    const hull = this.collectBoardHullPoints(isPortrait);
    const points = hull.points;

    let pitchDeg: number;
    let fovDeg: number;
    let maxAllowedNdcX: number;
    let topReservedPx: number;
    let bottomReservedPx: number;
    let topSafePct: number;
    let bottomSafePct: number;
    let targetCenterYPct: number;

    if (isPhonePortrait) {
      const isCompactPortrait = h <= 710;
      pitchDeg = 6.2;
      fovDeg = THREE.MathUtils.clamp(39.0 - (aspect - 0.46) * 4.0, 37.0, 40.0);
      maxAllowedNdcX = 0.956;
      topReservedPx = isCompactPortrait ? 46 : 48;
      bottomReservedPx = isCompactPortrait ? 92 : 102;
      topSafePct = Math.max(isCompactPortrait ? 0.212 : 0.198, (topReservedPx + 92) / h);
      bottomSafePct = Math.max(isCompactPortrait ? 0.14 : 0.122, bottomReservedPx / h);
      targetCenterYPct = (topSafePct + (1 - bottomSafePct)) * 0.5 + 0.006;
    } else if (isTabletPortrait) {
      pitchDeg = 5.8;
      fovDeg = 40.5;
      maxAllowedNdcX = 0.938;
      topReservedPx = 50;
      bottomReservedPx = 94;
      topSafePct = Math.max(0.205, (topReservedPx + 128) / h);
      bottomSafePct = Math.max(0.095, bottomReservedPx / h);
      targetCenterYPct = 0.548;
    } else if (isTabletLandscape) {
      pitchDeg = 5.4;
      fovDeg = 43.0;
      maxAllowedNdcX = 0.91;
      topReservedPx = 50;
      bottomReservedPx = 44;
      topSafePct = Math.max(0.215, (topReservedPx + 112) / h);
      bottomSafePct = Math.max(0.06, bottomReservedPx / h);
      targetCenterYPct = 0.578;
    } else if (isWidePhoneLandscape) {
      pitchDeg = 6.0;
      fovDeg = 40.5;
      maxAllowedNdcX = 0.915;
      topReservedPx = 44;
      bottomReservedPx = 38;
      topSafePct = Math.max(0.255, (topReservedPx + 54) / h);
      bottomSafePct = Math.max(0.095, bottomReservedPx / h);
      targetCenterYPct = 0.578;
    } else {
      // Desktop Widescreen (`1440x900`, `1920x1080`) — Heroic Straight-On Upright Tote Monolith!
      pitchDeg = 5.2;
      fovDeg = THREE.MathUtils.clamp(45.0 - (aspect - 1.6) * 2.2, 42.5, 46.0);
      maxAllowedNdcX = 0.855;
      topReservedPx = 50;
      bottomReservedPx = 46;
      topSafePct = Math.max(0.228, (topReservedPx + 144) / h);
      bottomSafePct = Math.max(0.058, bottomReservedPx / h);
      targetCenterYPct = 0.585;
    }

    const maxAllowedNdcY = 1 - 2 * topSafePct;
    const minAllowedNdcY = -1 + 2 * bottomSafePct;

    const theta = THREE.MathUtils.degToRad(pitchDeg);
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5));

    const projectHull = (camY: number, camZ: number) => {
      let minNdcX = Infinity;
      let maxNdcX = -Infinity;
      let minNdcY = Infinity;
      let maxNdcY = -Infinity;

      for (let i = 0; i < points.length; i++) {
        const [px, py, pz] = points[i];
        const d = camZ - pz;
        const hDiff = camY - py;
        const zEye = Math.max(0.35, d * cosT + hDiff * sinT);
        const yEye = d * sinT - hDiff * cosT;
        const ndcX = px / (zEye * tanHalfFov * aspect);
        const ndcY = yEye / (zEye * tanHalfFov);
        if (ndcX < minNdcX) minNdcX = ndcX;
        if (ndcX > maxNdcX) maxNdcX = ndcX;
        if (ndcY < minNdcY) minNdcY = ndcY;
        if (ndcY > maxNdcY) maxNdcY = ndcY;
      }
      return { minNdcX, maxNdcX, minNdcY, maxNdcY };
    };

    const anchorY = hull.centerY;
    const anchorZ = hull.centerZ;

    let loDist = 1.85;
    let hiDist = 15.0;
    for (let iter = 0; iter < 30; iter++) {
      const midDist = (loDist + hiDist) * 0.5;
      const testCamY = Math.max(0.85, anchorY + midDist * sinT);
      const testCamZ = anchorZ + midDist * cosT;
      const b = projectHull(testCamY, testCamZ);

      const fitsWidth = Math.max(Math.abs(b.minNdcX), Math.abs(b.maxNdcX)) <= maxAllowedNdcX;
      const fitsTop = b.maxNdcY <= maxAllowedNdcY;
      const fitsBottom = b.minNdcY >= minAllowedNdcY;

      if (fitsWidth && fitsTop && fitsBottom) {
        hiDist = midDist;
      } else {
        loDist = midDist;
      }
    }

    const dist = hiDist;
    let finalCamY = Math.max(0.85, anchorY + dist * sinT);
    let finalCamZ = anchorZ + dist * cosT;
    let bounds = projectHull(finalCamY, finalCamZ);

    const desiredCenterNdcY = 1 - 2 * targetCenterYPct;
    for (let pass = 0; pass < 4; pass++) {
      const currentCenterNdcY = (bounds.maxNdcY + bounds.minNdcY) * 0.5;
      const deltaNdcY = desiredCenterNdcY - currentCenterNdcY;
      if (Math.abs(deltaNdcY) < 0.01) break;
      const shiftPerp = -deltaNdcY * dist * tanHalfFov * 0.62;
      const candY = Math.max(0.85, finalCamY + shiftPerp * cosT);
      const candZ = finalCamZ - shiftPerp * sinT;
      const candBounds = projectHull(candY, candZ);
      if (
        candBounds.maxNdcY <= maxAllowedNdcY + 0.008 &&
        candBounds.minNdcY >= minAllowedNdcY - 0.008 &&
        Math.max(Math.abs(candBounds.minNdcX), Math.abs(candBounds.maxNdcX)) <= maxAllowedNdcX + 0.008
      ) {
        finalCamY = candY;
        finalCamZ = candZ;
        bounds = candBounds;
      }
    }

    const centerLookY = finalCamY - dist * sinT;
    const centerLookZ = finalCamZ - dist * cosT;

    // Position roof-mounted ON THE AIR + twin red rotary beacons (`z = -0.14`) strictly between topHudRect and boardRect!
    // Note: `solvedSignY` sets the BASE of `OnTheAirLivingColorCrown` (all ~40..96px of sign + beacons extend UPWARD).
    const boardMinYPct = (0.5 - bounds.maxNdcY * 0.5) * 100;
    const topHudPct = (topReservedPx / h) * 100;
    const signClearancePx = isPhonePortrait
      ? h <= 700
        ? 52
        : 60
      : isWidePhoneLandscape
        ? 30
        : isTabletPortrait
          ? 96
          : isTabletLandscape
            ? 114
            : 124;
    const minSignCenterPx = topReservedPx + signClearancePx;
    const minSignYPct = (minSignCenterPx / h) * 100;
    const idealSignYPct = THREE.MathUtils.clamp(
      Math.max(minSignYPct, topHudPct + (boardMinYPct - topHudPct) * 0.65),
      minSignYPct,
      Math.max(minSignYPct + 0.5, boardMinYPct + 6.5),
    );
    const targetSignNdcY = 1 - 2 * (idealSignYPct / 100);
    const signZ = -0.14;
    const dSign = finalCamZ - signZ;
    const kSign = targetSignNdcY * tanHalfFov;
    const denom = Math.max(0.25, cosT + kSign * sinT);
    const hDiffSign = (dSign * (sinT - kSign * cosT)) / denom;
    const solvedSignY = finalCamY - hDiffSign;

    const wingZ = -5.2;
    const wingEyeZ = Math.max(2.0, (finalCamZ - wingZ) * cosT + (finalCamY - 1.8) * sinT);
    const wingHalfSpanX = Math.max(6.2, wingEyeZ * tanHalfFov * aspect * 0.985);
    this.activeStageWorld?.setWingSpanX(wingHalfSpanX, wingZ);
    this.activeStageWorld?.setPortraitFraming?.(isPortrait, aspect, h);
    this.activeStageWorld?.setMarqueeCrownY?.(solvedSignY);

    // Aspect-Adaptive Frustum Solver for `HUB_WIDE`, `LEFT_APPARATUS`, and `RIGHT_SHOWCASE` (Zero 9:16 Clipping!)
    const solveZoneCameraPose = (opts: {
      anchorX: number;
      anchorY: number;
      anchorZ: number;
      normalX: number;
      normalZ: number;
      halfW: number;
      halfH: number;
      vFovDeg: number;
      topSafe: number;
      bottomSafe: number;
      fillMargin: number;
      eyeOffsetY: number;
    }) => {
      const usableH = Math.max(0.45, 1 - opts.topSafe - opts.bottomSafe);
      const tanV = Math.tan(THREE.MathUtils.degToRad(opts.vFovDeg * 0.5));
      const tanH = tanV * Math.max(0.36, aspect);
      const zDist = Math.max(
        opts.halfH / (tanV * usableH * opts.fillMargin),
        opts.halfW / (tanH * opts.fillMargin),
      );
      const verticalBias = (opts.bottomSafe - opts.topSafe) * zDist * tanV;
      const nLen = Math.hypot(opts.normalX, opts.normalZ) || 1;
      const nx = opts.normalX / nLen;
      const nz = opts.normalZ / nLen;
      const lx = opts.anchorX;
      const ly = opts.anchorY - verticalBias;
      const lz = opts.anchorZ;
      return {
        camX: lx + nx * zDist,
        camY: ly + opts.eyeOffsetY,
        camZ: lz + nz * zDist,
        lookX: lx,
        lookY: ly,
        lookZ: lz,
        fov: opts.vFovDeg,
      };
    };

    let zoneCamX = 0;
    let zoneCamY = finalCamY;
    let zoneCamZ = finalCamZ;
    let zoneLookX = 0;
    let zoneLookY = centerLookY;
    let zoneLookZ = centerLookZ;
    let zoneFov = fovDeg;

    if (effectiveZone === 'HUB_WIDE') {
      const hubPose = solveZoneCameraPose({
        anchorX: 0,
        anchorY: isPhonePortrait ? 2.62 : isTabletPortrait ? 2.64 : 2.58,
        anchorZ: -0.32,
        normalX: 0,
        normalZ: 1,
        halfW: isPhonePortrait ? 2.74 : isTabletPortrait ? 3.42 : isTabletLandscape ? 6.96 : 7.06,
        halfH: isPhonePortrait ? 3.02 : isTabletPortrait ? 2.96 : 2.92,
        vFovDeg: isPhonePortrait ? 46 : isTabletPortrait ? 44 : 42,
        topSafe: 0.045,
        bottomSafe: isPhonePortrait ? (h <= 700 ? 0.255 : 0.215) : 0.135,
        fillMargin: 0.94,
        eyeOffsetY: 0.24,
      });
      zoneCamX = hubPose.camX;
      zoneCamY = hubPose.camY;
      zoneCamZ = hubPose.camZ;
      zoneLookX = hubPose.lookX;
      zoneLookY = hubPose.lookY;
      zoneLookZ = hubPose.lookZ;
      zoneFov = hubPose.fov;
    } else if (effectiveZone === 'LEFT_APPARATUS') {
      const leftPose = solveZoneCameraPose({
        anchorX: -5.45,
        anchorY: isPhonePortrait ? 1.48 : 1.62,
        anchorZ: -1.72,
        normalX: Math.sin(0.66),
        normalZ: Math.cos(0.66),
        halfW: 2.22,
        halfH: 1.68,
        vFovDeg: isPhonePortrait ? 44 : 40,
        topSafe: isPhonePortrait ? 0.02 : 0.06,
        bottomSafe: isPhonePortrait ? 0.44 : 0.08,
        fillMargin: 0.93,
        eyeOffsetY: 0.26,
      });
      zoneCamX = leftPose.camX;
      zoneCamY = leftPose.camY;
      zoneCamZ = leftPose.camZ;
      zoneLookX = leftPose.lookX;
      zoneLookY = leftPose.lookY;
      zoneLookZ = leftPose.lookZ;
      zoneFov = leftPose.fov;
    } else if (effectiveZone === 'RIGHT_SHOWCASE') {
      const rightPose = solveZoneCameraPose({
        anchorX: 5.45,
        anchorY: isPhonePortrait ? 1.48 : 1.62,
        anchorZ: -1.72,
        normalX: -Math.sin(0.66),
        normalZ: Math.cos(0.66),
        halfW: 2.32,
        halfH: 1.72,
        vFovDeg: isPhonePortrait ? 44 : 40,
        topSafe: isPhonePortrait ? 0.02 : 0.06,
        bottomSafe: isPhonePortrait ? 0.44 : 0.08,
        fillMargin: 0.93,
        eyeOffsetY: 0.26,
      });
      zoneCamX = rightPose.camX;
      zoneCamY = rightPose.camY;
      zoneCamZ = rightPose.camZ;
      zoneLookX = rightPose.lookX;
      zoneLookY = rightPose.lookY;
      zoneLookZ = rightPose.lookZ;
      zoneFov = rightPose.fov;
    }

    this.currentPitchDeg = Number(
      THREE.MathUtils.radToDeg(
        Math.atan2(zoneCamY - zoneLookY, Math.max(0.4, Math.hypot(zoneCamX - zoneLookX, zoneCamZ - zoneLookZ))),
      ).toFixed(2),
    );
    this.solvedDistance = Math.hypot(zoneCamX - zoneLookX, zoneCamY - zoneLookY, zoneCamZ - zoneLookZ);
    this.isPhonePortraitViewport = isPhonePortrait;
    this.targetZoneCamPos.set(zoneCamX, zoneCamY, zoneCamZ);
    this.targetZoneLookAt.set(zoneLookX, zoneLookY, zoneLookZ);
    this.targetZoneFovDeg = zoneFov;

    const viewportChanged =
      !this.lastFitResult || this.lastFitResult.width !== w || this.lastFitResult.height !== h;
    if (!this.zoneTransitionInitialized || this.reducedMotion || viewportChanged) {
      this.zoneTransitionInitialized = true;
      this.baseCameraPos.copy(this.targetZoneCamPos);
      this.baseLookAt.copy(this.targetZoneLookAt);
      this.camera.fov = zoneFov;
    }

    this.camera.aspect = aspect;
    this.applyZoomAndPanToCamera();

    this.activeStageWorld?.setCameraParallax?.(
      this.camera.position,
      this.currentLookTarget,
      this.camera.fov,
      this.camera.aspect,
    );

    const fitResult: FrustumFitResultV7 = {
      width: w,
      height: h,
      aspect,
      fovDeg: zoneFov,
      pitchDeg: this.currentPitchDeg,
      cameraPos: [zoneCamX, zoneCamY, zoneCamZ],
      lookAtTarget: [zoneLookX, zoneLookY, zoneLookZ],
      boardScreenBoundsPct:
        effectiveZone === 'HUB_WIDE'
          ? { minX: 10, maxX: 90, minY: 25, maxY: 85 }
          : {
              minX: Number(((bounds.minNdcX * 0.5 + 0.5) * 100).toFixed(1)),
              maxX: Number(((bounds.maxNdcX * 0.5 + 0.5) * 100).toFixed(1)),
              minY: Number(((0.5 - bounds.maxNdcY * 0.5) * 100).toFixed(1)),
              maxY: Number(((0.5 - bounds.minNdcY * 0.5) * 100).toFixed(1)),
            },
    };
    this.lastFitResult = fitResult;
    return fitResult;
  }

  public setStudioCameraZone(zone: StudioCameraZoneV10, immediate = false): void {
    const prevZone = this.activeCameraZone;
    this.activeCameraZone = zone;
    if (zone === 'HUB_WIDE' || zone === 'CENTER_TOTE') {
      this.activeWingOverlayMode = 'NONE';
    }
    if (zone === 'HUB_WIDE') {
      this.setCoupRegime('NONE');
    }
    this.activeStageWorld?.setActiveCameraZone?.(zone);
    const w = Math.max(1, this.lastCanvasCssW || this.container.clientWidth || 1280);
    const h = Math.max(1, this.lastCanvasCssH || this.container.clientHeight || 800);
    this.fitBoardToViewport(w, h);
    if (immediate || this.reducedMotion) {
      this.baseCameraPos.copy(this.targetZoneCamPos);
      this.baseLookAt.copy(this.targetZoneLookAt);
      this.camera.fov = this.targetZoneFovDeg;
      this.applyZoomAndPanToCamera();
    } else if (prevZone === 'HUB_WIDE' && zone === 'CENTER_TOTE') {
      // Broadcast pedestal crane-in lead: jump 68% into close-up + smooth 32% settle over ~180ms!
      this.baseCameraPos.lerp(this.targetZoneCamPos, 0.68);
      this.baseLookAt.lerp(this.targetZoneLookAt, 0.68);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.targetZoneFovDeg, 0.68);
      this.applyZoomAndPanToCamera();
    }
  }

  public getStudioCameraZone(): StudioCameraZoneV10 {
    return this.activeCameraZone;
  }

  public spinLeftWingWheel(boostRadPerSec = 9.5): void {
    this.activeStageWorld?.spinLeftWingWheel?.(boostRadPerSec);
  }

  public setActiveWingOverlayMode(
    mode: 'NONE' | 'BIG_WHEEL' | 'GREMLIN' | 'PLINKO' | 'CURTAINS' | 'BARGAIN' | 'SHOWROOM',
  ): void {
    this.activeWingOverlayMode = mode;
    this.activeStageWorld?.setActiveWingOverlayMode?.(mode);
  }

  public setPodiumMatchState(
    playerCash: number,
    rivalCash: number,
    rivalName?: string,
    rivalPortraitAsset?: string,
    isHubMode?: boolean,
    activeTurnSide?: 'PLAYER' | 'RIVAL' | 'BOTH',
  ): void {
    this.activeStageWorld?.setPodiumMatchState?.(
      playerCash,
      rivalCash,
      rivalName,
      rivalPortraitAsset,
      isHubMode,
      activeTurnSide,
    );
  }

  public setStageCharacterPoses(
    grantPose: GrantStandeePoseV11,
    challengerPose: ChallengerStandeePoseV11,
    holdSec?: number,
  ): void {
    this.activeStageWorld?.setStageCharacterPoses?.(grantPose, challengerPose, holdSec);
  }

  public triggerStageCelebrationWave(durationSec = 2.4): void {
    this.activeStageWorld?.triggerStageCelebrationWave?.(durationSec);
  }

  public getStandeeDiagnosticsV11(): StandeeDiagnosticsV11 | null {
    return this.activeStageWorld?.getStandeeDiagnosticsV11?.() ?? null;
  }

  public refreshContestantProfileV12(): void {
    this.activeStageWorld?.refreshContestantProfileV12?.();
    this.renderFrameNow(0);
  }

  public getLastFrustumFit(): FrustumFitResultV7 | null {
    return this.lastFitResult;
  }

  // --------------------------------------------------------------------------
  // Interactive User Camera Zoom (`0.75x .. 2.40x`) & Smooth Drag-to-Pan
  // --------------------------------------------------------------------------

  public setUserZoom(zoom: number): number {
    this.targetUserZoom = THREE.MathUtils.clamp(zoom, 0.75, 2.4);
    if (this.targetUserZoom <= 1.01 && this.targetUserZoom >= 0.99) {
      this.targetPanX = 0;
      this.targetPanZ = 0;
    } else {
      this.clampPanTargets();
    }
    return this.targetUserZoom;
  }

  public adjustUserZoom(delta: number): number {
    return this.setUserZoom(Number((this.targetUserZoom + delta).toFixed(2)));
  }

  public getUserZoom(): number {
    return this.targetUserZoom;
  }

  public resetCameraZoomAndPan(): number {
    this.targetUserZoom = 1.0;
    this.targetPanX = 0;
    this.targetPanZ = 0;
    return 1.0;
  }

  /**
   * Subtle, seasickness-free RCA TK-41 Studio Pedestal Camera Push-In (~4% default)
   * toward an active clue tile, TV twist, or Rival turn. Bypassed when `reducedMotion === true`.
   */
  public focusBoardPoint(worldX = 0, worldZ = 0, zoomBoost = 0.04): void {
    if (this.reducedMotion) {
      this.targetFocusX = 0;
      this.targetFocusZ = 0;
      this.targetFocusZoomBoost = 0;
      return;
    }
    const maxShiftX = this.isPhonePortraitViewport ? 0.08 : 0.24;
    const maxShiftZ = this.isPhonePortraitViewport ? 0.08 : 0.2;
    this.targetFocusX = THREE.MathUtils.clamp(worldX * 0.16, -maxShiftX, maxShiftX);
    this.targetFocusZ = THREE.MathUtils.clamp(worldZ * 0.14, -maxShiftZ, maxShiftZ);
    this.targetFocusZoomBoost = THREE.MathUtils.clamp(zoomBoost, -0.04, 0.08);
  }

  public clearBoardFocus(): void {
    this.targetFocusX = 0;
    this.targetFocusZ = 0;
    this.targetFocusZoomBoost = 0;
  }

  public resetBoardFocus(): void {
    this.clearBoardFocus();
  }

  public panBoardCameraByPixels(deltaPxX: number, deltaPxY: number): void {
    const w = Math.max(1, this.container.clientWidth || 390);
    const h = Math.max(1, this.container.clientHeight || 660);
    const effectiveDist = this.solvedDistance / Math.max(0.75, this.currentUserZoom);
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const worldHeight = 2 * effectiveDist * Math.tan(fovRad * 0.5);
    const worldWidth = worldHeight * (w / h);

    this.targetPanX -= (deltaPxX / w) * worldWidth * 0.95;
    this.targetPanZ -= (deltaPxY / h) * worldHeight * 1.15;
    this.clampPanTargets();
  }

  private clampPanTargets(): void {
    const maxPanX = this.targetUserZoom < 1.0 ? 0.65 : 1.85;
    const maxPanZ = this.targetUserZoom < 1.0 ? 0.45 : 1.12;
    this.targetPanX = THREE.MathUtils.clamp(this.targetPanX, -maxPanX, maxPanX);
    this.targetPanZ = THREE.MathUtils.clamp(this.targetPanZ, -maxPanZ, maxPanZ);
  }

  private applyZoomAndPanToCamera(): void {
    const effectiveZoom = Math.max(
      0.75,
      this.currentUserZoom * (1 + (this.reducedMotion ? 0 : this.currentFocusZoomBoost)),
    );
    const dir = new THREE.Vector3().subVectors(this.baseCameraPos, this.baseLookAt);
    const scaledDir = dir.multiplyScalar(1 / effectiveZoom);

    // Subtle 1966 RCA TK-41 hydraulic pedestal idle breathing + gentle HUB_WIDE soundstage sweep on mobile!
    let breatheX = 0;
    let breatheY = 0;
    if (!this.reducedMotion && this.elapsedSec > 0) {
      const isHub = this.activeCameraZone === 'HUB_WIDE';
      const amp = isHub
        ? this.isPhonePortraitViewport
          ? 0.56
          : 0.28
        : this.isPhonePortraitViewport
          ? 0.012
          : 0.028;
      const omega = isHub ? Math.PI * 2 * 0.055 : Math.PI * 2 * 0.18;
      breatheX = Math.sin(this.elapsedSec * omega) * amp;
      breatheY = Math.cos(this.elapsedSec * omega * 0.86) * (isHub ? 0.045 : amp * 0.65);
    }

    const focusX = this.reducedMotion ? 0 : this.currentFocusX;
    const focusZ = this.reducedMotion ? 0 : this.currentFocusZ;

    const lookX = this.baseLookAt.x + this.currentPanX + focusX;
    const lookY = this.baseLookAt.y;
    const lookZ = this.baseLookAt.z + this.currentPanZ + focusZ;

    this.camera.position.set(
      lookX + scaledDir.x + breatheX,
      Math.max(0.85, lookY + scaledDir.y + breatheY),
      lookZ + scaledDir.z,
    );
    this.currentLookTarget.set(lookX + breatheX * 0.35, lookY, lookZ);
    this.camera.lookAt(this.currentLookTarget);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();

    // Track directional key shadow frustum with active studio zone so Stage-Left & Stage-Right wings cast crisp shadows!
    this.keyLight.target.position.set(this.baseLookAt.x, 0.8, this.baseLookAt.z);
    this.keyLight.target.updateMatrixWorld();
    this.keyLight.position.set(this.baseLookAt.x + 2.8, 7.8, this.baseLookAt.z + 4.6);
  }

  // --------------------------------------------------------------------------
  // Stage Switching, Coup Regimes & Split-Uniform Card Dimming
  // --------------------------------------------------------------------------

  public setStageWorld(
    stageId: StageWorldIdV7,
    season: SeasonIdV7 = 1,
    targetZone?: StudioCameraZoneV10,
  ): StageWorldSpecV7 {
    if (targetZone) {
      this.activeCameraZone = targetZone;
    }
    const nextSeason: SeasonIdV7 = season === 2 || season === 3 || season === 4 ? season : 1;
    if (
      this.activeStageWorld &&
      this.activeStageId === stageId &&
      this.activeSeason === nextSeason
    ) {
      if (this.activeCameraZone === 'HUB_WIDE') {
        this.setCoupRegime('NONE');
      }
      this.activeStageWorld.setReducedMotion?.(this.reducedMotion);
      this.activeStageWorld.setApertureDimFactor(this.currentApertureDim);
      this.activeStageWorld.setBoardActive?.(
        this.boardMount.visible && this.activeCameraZone !== 'HUB_WIDE',
      );
      this.activeStageWorld.setActiveCameraZone?.(this.activeCameraZone);
      if (this.lastFitResult) {
        this.fitBoardToViewport(this.lastFitResult.width, this.lastFitResult.height);
      }
      this.applySceneLightDimming();
      return this.activeStageWorld.spec;
    }

    const prevRegime =
      this.activeCameraZone === 'HUB_WIDE'
        ? 'NONE'
        : (this.activeStageWorld?.getActiveCoupRegime() ?? 'NONE');
    if (this.activeStageWorld) {
      this.scene.remove(this.activeStageWorld.root);
      this.activeStageWorld.dispose();
      this.activeStageWorld = null;
    }

    this.activeStageId = stageId;
    this.activeSeason = nextSeason;
    const built = buildStageWorldV7(stageId, this.sharedEnvMap, this.activeSeason, () => {
      if (!this.isDisposed) {
        this.renderFrameNow(0);
      }
    });
    const spec = built.spec;
    built.setReducedMotion?.(this.reducedMotion);
    this.activeStageWorld = built;
    this.scene.add(built.root);

    // Sync scene backdrop & 1966 Living Color warm/cool dual-rim lighting rig cleanly!
    this.scene.background = new THREE.Color(spec.cycBaseHex);
    this.keyLight.color.setHex(spec.keyLightHex);
    this.rimLight.color.setHex(spec.coveLightHex);
    this.warmRimLight.color.set(spec.trimAccentHex);
    this.hemiLight.groundColor.setHex(spec.floorBaseHex).lerp(new THREE.Color(spec.cycBaseHex), 0.35);
    this.ambientLight.color.setHex(spec.cycBaseHex).lerp(new THREE.Color(0xfff0d4), 0.35);

    built.setApertureDimFactor(this.currentApertureDim);
    built.setBoardActive?.(this.boardMount.visible && this.activeCameraZone !== 'HUB_WIDE');
    built.setActiveCameraZone?.(this.activeCameraZone);
    if (this.activeCameraZone === 'HUB_WIDE') {
      built.setCoupRegime('NONE');
    } else if (prevRegime !== 'NONE') {
      built.setCoupRegime(prevRegime);
    }

    if (this.lastFitResult) {
      this.fitBoardToViewport(this.lastFitResult.width, this.lastFitResult.height);
    }

    this.applySceneLightDimming();
    return spec;
  }

  public getSeasonId(): SeasonIdV7 {
    return this.activeSeason;
  }

  public getActiveStageWorld(): BuiltStageWorldV7 | null {
    return this.activeStageWorld;
  }

  public setCoupRegime(regime: CoupRegimeIdV7): void {
    this.activeStageWorld?.setCoupRegime(regime);
    if (regime === 'REGIME_B_BELLAMY_UHF') {
      this.scene.background = new THREE.Color(0x4a2440);
    } else if (regime === 'REGIME_C_VERA_FORENSIC') {
      this.scene.background = new THREE.Color(0x544434);
    } else if (regime === 'REGIME_A_ROZ_PHARMA') {
      this.scene.background = new THREE.Color(0x006c78);
    } else {
      const cycHex =
        this.activeSeason === 1
          ? STAGE_WORLD_SPECS_V7[this.activeStageId].cycBaseHex
          : SEASON_STAGE_OVERRIDES_V9[this.activeSeason].cycBaseHex;
      this.scene.background = new THREE.Color(cycHex);
    }
  }

  /**
   * Split-Uniform Card Dimming:
   * Smoothly tweens stage & board lighting exposure `-55%` (`0.45`) in `150ms`
   * (`0px` CSS blur!) while keeping Row-C Glint, Solenoid Spark, and Fresnel Lamp
   * at `100%` HDR luminance!
   */
  public setCardApertureOpen(open: boolean): void {
    this.cardApertureOpen = open;
    this.targetApertureDim = open ? 0.45 : 1.0;
    if (open && !this.reducedMotion && this.targetFocusZoomBoost < 0.01) {
      this.targetFocusZoomBoost = 0.038;
    } else if (!open) {
      this.clearBoardFocus();
    }
  }

  private applySceneLightDimming(): void {
    const d = this.currentApertureDim;
    this.keyLight.intensity = this.baseKeyIntensity * d;
    this.rimLight.intensity = this.baseRimIntensity * d;
    this.warmRimLight.intensity = this.baseWarmRimIntensity * d;
    this.fillLight.intensity = this.baseFillIntensity * d;
    this.hemiLight.intensity = this.baseHemiIntensity * d;
    this.ambientLight.intensity = this.baseAmbientIntensity * d;
    this.scene.environmentIntensity = this.baseEnvIntensity * d;
    this.activeStageWorld?.setApertureDimFactor(d);
  }

  // --------------------------------------------------------------------------
  // Live Booth Cheat Tells & VIP Jury Controls
  // --------------------------------------------------------------------------

  public triggerRowCGlint(active: boolean): void {
    this.activeStageWorld?.triggerRowCGlint(active);
  }

  public triggerFresnelTell(isRubySpite = false): void {
    this.activeStageWorld?.triggerFresnelTell(isRubySpite);
  }

  public setVipJuryState(boonActive: boolean, baneActive: boolean): void {
    this.activeStageWorld?.setVipJuryState(boonActive, baneActive);
  }

  public triggerSolenoidSpark(
    origin: THREE.Vector3 | [number, number, number],
    count = 28,
  ): void {
    const scaledCount = Math.max(4, Math.round(count * this.getQualityParticleScale()));
    this.solenoidSparks.emit(origin, scaledCount);
  }

  /**
   * Blinks the upper-proscenium 3D backlit `APPLAUSE` studio lightbox sign in warm
   * neon amber & crimson on streaks, cheers, Secret Squares, and jackpots!
   */
  public triggerStudioApplauseSign(durationSec = 2.4): void {
    this.setReactiveSignState('APPLAUSE', true, Math.max(0.6, durationSec) * 1000);
  }

  public setReactiveSignState(
    signId: ReactiveSignIdV9,
    active: boolean,
    durationMs?: number,
  ): void {
    this.activeStageWorld?.setReactiveSignState(signId, active, durationMs);
  }

  public getStudioSignStates(): Partial<Record<ReactiveSignIdV9, boolean>> {
    return (
      this.activeStageWorld?.getStudioSignStates() ?? {
        ON_THE_AIR: true,
        APPLAUSE: false,
        LAUGH: false,
        JACKPOT: false,
      }
    );
  }

  public setCrowdMood(mood: CrowdMoodV9, durationMs?: number): void {
    this.activeStageWorld?.setCrowdMood(mood, durationMs);
  }

  public getCrowdMood(): CrowdMoodV9 {
    return this.activeStageWorld?.getCrowdMood() ?? 'IDLE';
  }

  // --------------------------------------------------------------------------
  // Pointer Raycasting (`pickInteractiveTarget`)
  // --------------------------------------------------------------------------

  public pickInteractiveTarget(
    clientX: number,
    clientY: number,
  ): StageInteractiveHitV7 | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const rowCCollider = this.activeStageWorld?.getRowCColliderMesh();
    if (rowCCollider) {
      const hits = this.raycaster.intersectObject(rowCCollider, false);
      if (hits.length > 0) {
        return { kind: 'ROW_C_GLINT' };
      }
    }
    return null;
  }

  public raycastObjects(
    clientX: number,
    clientY: number,
    targets: THREE.Object3D[],
    recursive = true,
  ): THREE.Intersection[] {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return [];
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    return this.raycaster.intersectObjects(targets, recursive);
  }

  // --------------------------------------------------------------------------
  // Resize, Settings, Frame Loop & Telemetry
  // --------------------------------------------------------------------------

  public applySettings(settings: Partial<BroadcastSettingsV7>): void {
    if (typeof settings.reducedMotion === 'boolean') {
      this.reducedMotion = settings.reducedMotion;
      this.activeStageWorld?.setReducedMotion?.(this.reducedMotion);
      if (this.reducedMotion) {
        this.clearBoardFocus();
        this.currentFocusX = 0;
        this.currentFocusZ = 0;
        this.currentFocusZoomBoost = 0;
        this.applyZoomAndPanToCamera();
      }
    }
  }

  public resize(width: number, height: number): void {
    if (this.isDisposed || this.renderer.getContext()?.isContextLost?.()) return;
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    const dpr = this.computeSafeDpr();

    this.lastCanvasCssW = w;
    this.lastCanvasCssH = h;
    this.lastAppliedDpr = dpr;

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.renderer.setViewport(0, 0, w, h);
    this.renderer.setScissorTest(false);
    this.solenoidSparks.setPixelRatio(dpr);

    this.fitBoardToViewport(w, h);
  }

  public addFrameListener(listener: StageFrameListenerV7): () => void {
    this.frameListeners.add(listener);
    return () => {
      this.frameListeners.delete(listener);
    };
  }

  public start(): void {
    if (this.isDisposed || this.rafId !== null) return;
    this.lastNowMs = performance.now();
    const loop = (nowMs: number) => {
      if (this.isDisposed) return;
      this.rafId = requestAnimationFrame(loop);
      const rawDt = Math.max(0.001, (nowMs - this.lastNowMs) * 0.001);
      this.lastNowMs = nowMs;
      this.renderFrameNow(rawDt);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  public stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public renderFrameNow(dtSec = 1 / 60): void {
    if (this.isDisposed || this.renderer.getContext()?.isContextLost?.()) return;

    // Synchronous pre-render DPR & viewport guard prevents any `3x3` tiled frame across DPR / resize switches!
    const curW = Math.max(
      1,
      Math.floor(
        this.container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : this.lastCanvasCssW || 1),
      ),
    );
    const curH = Math.max(
      1,
      Math.floor(
        this.container.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : this.lastCanvasCssH || 1),
      ),
    );
    const curDpr = this.computeSafeDpr();
    if (
      curW !== this.lastCanvasCssW ||
      curH !== this.lastCanvasCssH ||
      Math.abs(curDpr - this.lastAppliedDpr) > 0.001
    ) {
      this.resize(curW, curH);
    } else if (this.boardMount.visible !== this.lastBoardMountVisible) {
      this.fitBoardToViewport(curW, curH);
    }

    const rawDt = Math.max(0, dtSec);
    const dt = Math.min(0.05, rawDt);
    this.elapsedSec += dt;

    this.fpsAccumSec += Math.min(0.25, rawDt);
    this.fpsFrames++;
    if (this.fpsAccumSec >= 0.5) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccumSec);
      this.fpsAccumSec = 0;
      this.fpsFrames = 0;
    }
    this.stepQualityGovernor(rawDt);

    if (Math.abs(this.currentApertureDim - this.targetApertureDim) > 0.0005) {
      const maxStep = (0.55 / 0.15) * (dt > 0 ? dt : 1 / 60);
      if (this.currentApertureDim < this.targetApertureDim) {
        this.currentApertureDim = Math.min(this.targetApertureDim, this.currentApertureDim + maxStep);
      } else {
        this.currentApertureDim = Math.max(this.targetApertureDim, this.currentApertureDim - maxStep);
      }
      this.applySceneLightDimming();
    }

    // Auto-bridge celebration & focus cues emitted by InteractiveBoard3DControllerV7 on boardMount.userData
    const boardUd = this.boardMount.userData as {
      __wsApplausePulseSec?: number;
      __wsFocusHint?: { x: number; z: number; zoomBoost: number; clear?: boolean } | null;
    };
    if (boardUd.__wsApplausePulseSec && boardUd.__wsApplausePulseSec > 0) {
      const dur = boardUd.__wsApplausePulseSec;
      boardUd.__wsApplausePulseSec = 0;
      this.triggerStudioApplauseSign(dur);
    }
    if (boardUd.__wsFocusHint) {
      const hint = boardUd.__wsFocusHint;
      boardUd.__wsFocusHint = null;
      if (hint.clear) {
        if (!this.cardApertureOpen) this.clearBoardFocus();
      } else {
        this.focusBoardPoint(hint.x, hint.z, hint.zoomBoost);
      }
    }

    const frameDt = dt > 0 ? dt : 1 / 60;
    const zoneRate = this.activeCameraZone === 'CENTER_TOTE' ? 18.0 : 8.2;
    const zoneAlpha = this.reducedMotion ? 1.0 : 1 - Math.exp(-frameDt * zoneRate);
    let zoneMoving = false;
    if (this.baseCameraPos.distanceToSquared(this.targetZoneCamPos) > 1e-6) {
      this.baseCameraPos.lerp(this.targetZoneCamPos, zoneAlpha);
      zoneMoving = true;
    } else {
      this.baseCameraPos.copy(this.targetZoneCamPos);
    }
    if (this.baseLookAt.distanceToSquared(this.targetZoneLookAt) > 1e-6) {
      this.baseLookAt.lerp(this.targetZoneLookAt, zoneAlpha);
      zoneMoving = true;
    } else {
      this.baseLookAt.copy(this.targetZoneLookAt);
    }
    if (Math.abs(this.camera.fov - this.targetZoneFovDeg) > 1e-3) {
      this.camera.fov += (this.targetZoneFovDeg - this.camera.fov) * zoneAlpha;
      zoneMoving = true;
    } else {
      this.camera.fov = this.targetZoneFovDeg;
    }

    const lerpAlpha = Math.min(1, frameDt * 14);
    const focusAlpha = 1 - Math.exp(-frameDt * 5.8);
    this.currentUserZoom += (this.targetUserZoom - this.currentUserZoom) * lerpAlpha;
    this.currentPanX += (this.targetPanX - this.currentPanX) * lerpAlpha;
    this.currentPanZ += (this.targetPanZ - this.currentPanZ) * lerpAlpha;
    this.currentFocusX += (this.targetFocusX - this.currentFocusX) * focusAlpha;
    this.currentFocusZ += (this.targetFocusZ - this.currentFocusZ) * focusAlpha;
    this.currentFocusZoomBoost +=
      (this.targetFocusZoomBoost - this.currentFocusZoomBoost) * focusAlpha;

    if (
      zoneMoving ||
      !this.reducedMotion ||
      Math.abs(this.currentUserZoom - this.targetUserZoom) > 0.0002 ||
      Math.abs(this.currentPanX - this.targetPanX) > 0.0002 ||
      Math.abs(this.currentPanZ - this.targetPanZ) > 0.0002 ||
      Math.abs(this.currentFocusZoomBoost) > 0.0002
    ) {
      this.applyZoomAndPanToCamera();
    }

    this.activeStageWorld?.setCameraParallax?.(
      this.camera.position,
      this.currentLookTarget,
      this.camera.fov,
      this.camera.aspect,
    );
    this.activeStageWorld?.update(dt, this.elapsedSec);
    this.solenoidSparks.update(dt);

    for (const listener of this.frameListeners) {
      listener(dt, this.elapsedSec);
    }

    if (this.isDisposed || this.renderer.getContext()?.isContextLost?.()) return;

    // Direct hardware WebGL2 4x MSAA render -> zero EffectComposer FBO [0,0,0] drops or bloom strobes!
    // Suppress Center Tote Board during active Wing overlays so its side rails/reels never poke into wing close-ups.
    const suppressBoardForWingOverlay =
      this.activeWingOverlayMode !== 'NONE' &&
      (this.activeCameraZone === 'LEFT_APPARATUS' || this.activeCameraZone === 'RIGHT_SHOWCASE');
    const prevBoardVis = this.boardMount.visible;
    if (suppressBoardForWingOverlay) {
      this.boardMount.visible = false;
    }
    this.renderer.render(this.scene, this.camera);
    this.boardMount.visible = prevBoardVis;
  }

  public getTelemetry(): StageEngineTelemetryV7 {
    return {
      fps: this.currentFps,
      effectiveDpr: this.renderer.getPixelRatio(),
      isWebGL2: this.renderer.capabilities.isWebGL2,
      activeStageId: this.activeStageId,
      activeSeason: this.activeSeason,
      activeCoupRegime: this.activeStageWorld?.getActiveCoupRegime() ?? 'NONE',
      cameraPitchDeg: this.currentPitchDeg,
      cameraY: Number(this.camera.position.y.toFixed(3)),
      apertureDimFactor: Number(this.currentApertureDim.toFixed(3)),
      cardApertureOpen: this.cardApertureOpen,
      bloomThreshold: 1.15,
      bloomStrength: 0.4,
      userZoom: Number(this.currentUserZoom.toFixed(2)),
      drawCalls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
      qualityTier: this.qualityTier,
    };
  }

  public getMemoryTelemetry(): { geometries: number; textures: number; programs: number } {
    return {
      geometries: this.renderer.info.memory.geometries,
      textures: this.renderer.info.memory.textures,
      programs: this.renderer.info.programs?.length ?? 0,
    };
  }

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;
    this.stop();

    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onWindowResizeBound);
    }
    this.resizeObserver?.disconnect();
    this.frameListeners.clear();
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLostBound);

    if (this.activeStageWorld) {
      this.scene.remove(this.activeStageWorld.root);
      this.activeStageWorld.dispose();
      this.activeStageWorld = null;
    }

    this.solenoidSparks.dispose();
    disposeObject3DTree(this.boardMount);
    disposeObject3DTree(this.toyMount);
    disposeObject3DTree(this.trophyMount);

    this.sharedEnvRT.dispose();

    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
