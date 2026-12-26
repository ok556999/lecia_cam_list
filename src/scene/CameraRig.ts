import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';
import type { CameraPose, Vec3Tuple } from '../data/cameras/types';

export class CameraRig {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly controls: OrbitControls;
  private readonly lookAtTarget = new THREE.Vector3(0, 0, 0);
  private interactiveEnabled = false;
  private activeTween: gsap.core.Timeline | null = null;

  constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 2.3;
    this.controls.maxDistance = 7.5;
    this.controls.enabled = false;
  }

  public setInteractive(enabled: boolean): void {
    this.interactiveEnabled = enabled;
    this.controls.enabled = enabled;
    if (enabled) {
      this.controls.target.copy(this.lookAtTarget);
      this.controls.update();
    }
  }

  public isInteractive(): boolean {
    return this.interactiveEnabled;
  }

  public setImmediatePose(pose: CameraPose): void {
    this.activeTween?.kill();
    this.camera.position.set(...pose.position);
    this.lookAtTarget.set(...pose.target);
    this.controls.target.copy(this.lookAtTarget);
    this.camera.lookAt(this.lookAtTarget);
  }

  public animateTo(position: Vec3Tuple, target: Vec3Tuple, duration = 1.15): void {
    this.activeTween?.kill();

    const tl = gsap.timeline({
      defaults: { duration, ease: 'power3.inOut' }
    });

    tl.to(
      this.camera.position,
      {
        x: position[0],
        y: position[1],
        z: position[2]
      },
      0
    ).to(
      this.lookAtTarget,
      {
        x: target[0],
        y: target[1],
        z: target[2],
        onUpdate: () => {
          this.controls.target.copy(this.lookAtTarget);
          this.camera.lookAt(this.lookAtTarget);
        }
      },
      0
    );

    this.activeTween = tl;
  }

  public update(): void {
    if (this.interactiveEnabled) {
      this.controls.update();
      this.lookAtTarget.copy(this.controls.target);
    } else {
      this.camera.lookAt(this.lookAtTarget);
    }
  }

  public dispose(): void {
    this.activeTween?.kill();
    this.controls.dispose();
  }
}
