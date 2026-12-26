import type { CameraProduct } from '../data/cameras/types';
import type { CameraRig } from '../scene/CameraRig';
import type { LightingPreset, StudioScene } from '../scene/StudioScene';

export interface StudioControlsOptions {
  root: HTMLElement;
  product: CameraProduct;
  studioScene: StudioScene;
  cameraRig: CameraRig;
  onOpenGallery: () => void;
}

export function bindStudioControls(opts: StudioControlsOptions): void {
  const { root, product, studioScene, cameraRig, onOpenGallery } = opts;

  // 1. Six-angle viewpoint buttons
  const vpButtons = root.querySelectorAll<HTMLButtonElement>('#viewpoint-pills .pill-btn');
  vpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.viewpoint;
      const vp = product.viewpoints.find((v) => v.id === id);
      if (!vp) return;

      vpButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      cameraRig.setInteractive(true);
      cameraRig.animateTo(vp.position, vp.target, 0.9);
    });
  });

  // 2. Aperture slider
  const apertureSlider = root.querySelector<HTMLInputElement>('#slider-aperture');
  const apertureReadout = root.querySelector<HTMLElement>('#aperture-readout');
  apertureSlider?.addEventListener('input', () => {
    const val = Number(apertureSlider.value);
    if (apertureReadout) {
      apertureReadout.textContent = `f/${val.toFixed(1)}`;
    }
    studioScene.getModel()?.setAperture?.(val);
  });

  // 3. Tilting LCD slider
  const lcdSlider = root.querySelector<HTMLInputElement>('#slider-lcd');
  const lcdReadout = root.querySelector<HTMLElement>('#lcd-readout');
  lcdSlider?.addEventListener('input', () => {
    const deg = Number(lcdSlider.value);
    if (lcdReadout) {
      lcdReadout.textContent = `${deg}°`;
    }
    studioScene.getModel()?.setLcdTilt?.(deg);
  });

  // 4. Lighting presets
  const lightButtons = root.querySelectorAll<HTMLButtonElement>('#lighting-pills .pill-btn');
  lightButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.light as LightingPreset | undefined;
      if (!preset) return;
      lightButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      studioScene.setLightingPreset(preset);
    });
  });

  // 5. Gallery open buttons inside page
  root.querySelector('#btn-studio-gallery')?.addEventListener('click', onOpenGallery);
  root.querySelector('#btn-specs-gallery')?.addEventListener('click', onOpenGallery);
}
