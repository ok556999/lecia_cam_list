import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { CameraModelController } from './models/types';
import { createCameraModel } from './models/modelRegistry';

export type LightingPreset = 'darkroom' | 'gallery' | 'rim';

export class StudioScene {
  public readonly scene = new THREE.Scene();
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;

  private readonly container: HTMLElement;
  private readonly clock = new THREE.Clock();
  private readonly pmremGenerator: THREE.PMREMGenerator;
  private readonly envRT: THREE.WebGLRenderTarget;

  private readonly keyLight: THREE.DirectionalLight;
  private readonly fillLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.SpotLight;
  private readonly backRimLight: THREE.DirectionalLight;
  private readonly accentLight: THREE.PointLight;
  private readonly ambientLight: THREE.AmbientLight;

  private activeModel: CameraModelController | null = null;
  private animationFrameId = 0;
  private onTickCallback: ((delta: number, elapsed: number) => void) | null = null;

  constructor(container: HTMLElement) {
    this.container = container;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    this.camera.position.set(2.65, 1.05, 4.15);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // Custom Leica Product Photography Softbox Environment for authentic metallic sheen
    const envScene = new RoomEnvironment();
    const softboxMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const topSoftbox = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), softboxMat);
    topSoftbox.position.set(0, 7.5, 1.5);
    topSoftbox.rotation.x = Math.PI / 2;
    envScene.add(topSoftbox);

    const leftStrip = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 12), softboxMat);
    leftStrip.position.set(-7.5, 2.5, 2);
    leftStrip.rotation.y = Math.PI / 2;
    envScene.add(leftStrip);

    const rightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 12),
      new THREE.MeshBasicMaterial({ color: 0xffe8cc })
    );
    rightStrip.position.set(7.5, 2.5, 2);
    rightStrip.rotation.y = -Math.PI / 2;
    envScene.add(rightStrip);

    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmremGenerator.fromScene(envScene, 0.03);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.88;
    envScene.dispose();

    // ── Studio Lighting Rig ──
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
    this.scene.add(this.ambientLight);

    this.keyLight = new THREE.DirectionalLight(0xfff9f0, 2.6);
    this.keyLight.position.set(4.5, 5.4, 4.4);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.bias = -0.0004;
    this.scene.add(this.keyLight);

    this.fillLight = new THREE.DirectionalLight(0xc8d9f0, 1.05);
    this.fillLight.position.set(-4.8, 2.2, 3.2);
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.SpotLight(0xffe0b2, 4.0, 18, Math.PI * 0.35, 0.65, 1.2);
    this.rimLight.position.set(-2.5, 3.6, -4.5);
    this.scene.add(this.rimLight);

    this.backRimLight = new THREE.DirectionalLight(0xe2ecff, 1.1);
    this.backRimLight.position.set(2.2, 2.8, -4.8);
    this.scene.add(this.backRimLight);

    this.accentLight = new THREE.PointLight(0xe20613, 0.75, 8, 2);
    this.accentLight.position.set(2.4, -0.8, 2.2);
    this.scene.add(this.accentLight);

    // Subtle dark museum pedestal floor shadow catcher
    const floorGeo = new THREE.CircleGeometry(6, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.88,
      metalness: 0.15,
      transparent: true,
      opacity: 0.65
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.15;
    floor.receiveShadow = true;
    this.scene.add(floor);

    this.setLightingPreset('darkroom');
    window.addEventListener('resize', this.handleResize);
    this.startLoop();
  }

  public loadModel(cameraId: string): CameraModelController {
    if (this.activeModel) {
      this.scene.remove(this.activeModel.group);
      this.activeModel.dispose();
      this.activeModel = null;
    }

    const model = createCameraModel(cameraId);
    this.activeModel = model;
    this.scene.add(model.group);
    return model;
  }

  public getModel(): CameraModelController | null {
    return this.activeModel;
  }

  public setLightingPreset(preset: LightingPreset): void {
    switch (preset) {
      case 'darkroom':
        this.scene.environmentIntensity = 0.85;
        this.ambientLight.intensity = 0.24;
        this.keyLight.color.setHex(0xfff7ec);
        this.keyLight.intensity = 2.6;
        this.fillLight.color.setHex(0xb4cae8);
        this.fillLight.intensity = 0.95;
        this.rimLight.color.setHex(0xf5c87a);
        this.rimLight.intensity = 4.2;
        this.backRimLight.intensity = 1.1;
        this.accentLight.intensity = 0.7;
        break;
      case 'gallery':
        this.scene.environmentIntensity = 1.35;
        this.ambientLight.intensity = 0.62;
        this.keyLight.color.setHex(0xffffff);
        this.keyLight.intensity = 2.9;
        this.fillLight.color.setHex(0xf4f7fb);
        this.fillLight.intensity = 1.8;
        this.rimLight.color.setHex(0xffffff);
        this.rimLight.intensity = 2.5;
        this.backRimLight.intensity = 1.4;
        this.accentLight.intensity = 0.12;
        break;
      case 'rim':
        this.scene.environmentIntensity = 0.52;
        this.ambientLight.intensity = 0.12;
        this.keyLight.color.setHex(0xd8e8ff);
        this.keyLight.intensity = 1.2;
        this.fillLight.color.setHex(0x5272a8);
        this.fillLight.intensity = 1.25;
        this.rimLight.color.setHex(0xffd27d);
        this.rimLight.intensity = 7.5;
        this.backRimLight.intensity = 2.0;
        this.accentLight.intensity = 1.35;
        break;
    }
  }

  public setOnTick(cb: (delta: number, elapsed: number) => void): void {
    this.onTickCallback = cb;
  }

  private handleResize = (): void => {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private startLoop(): void {
    const tick = () => {
      this.animationFrameId = requestAnimationFrame(tick);
      const delta = Math.min(this.clock.getDelta(), 0.05);
      const elapsed = this.clock.elapsedTime;

      this.activeModel?.update?.(delta, elapsed);
      this.onTickCallback?.(delta, elapsed);
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  public dispose(): void {
    cancelAnimationFrame(this.animationFrameId);
    window.removeEventListener('resize', this.handleResize);
    if (this.activeModel) {
      this.scene.remove(this.activeModel.group);
      this.activeModel.dispose();
    }
    this.envRT.dispose();
    this.pmremGenerator.dispose();
    this.renderer.dispose();
  }
}
