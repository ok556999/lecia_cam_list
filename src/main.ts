import './styles/main.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAMERA_REGISTRY, DEFAULT_CAMERA_ID, getCameraById } from './data/cameras/registry';
import type { CameraProduct } from './data/cameras/types';
import { StudioScene } from './scene/StudioScene';
import { CameraRig } from './scene/CameraRig';
import { renderCameraPage, renderModelSelector } from './ui/PageRenderer';
import { bindStudioControls } from './ui/StudioControls';
import { GalleryModal } from './ui/GalleryModal';

gsap.registerPlugin(ScrollTrigger);

function getCameraIdFromHash(): string {
  const match = window.location.hash.match(/^#\/([^/?#]+)/);
  return match?.[1] ?? DEFAULT_CAMERA_ID;
}

class LeicaShowcaseApp {
  private readonly studioScene: StudioScene;
  private readonly cameraRig: CameraRig;
  private readonly galleryModal: GalleryModal;
  private readonly appRoot: HTMLElement;
  private readonly modelSelectorEl: HTMLElement;

  private activeProduct: CameraProduct;
  private scrollTriggers: ScrollTrigger[] = [];

  constructor() {
    const webglContainer = document.getElementById('webgl-container')!;
    this.appRoot = document.getElementById('app-root')!;
    this.modelSelectorEl = document.getElementById('model-selector')!;

    this.studioScene = new StudioScene(webglContainer);
    this.cameraRig = new CameraRig(this.studioScene.camera, this.studioScene.renderer.domElement);
    this.galleryModal = new GalleryModal();

    this.studioScene.setOnTick(() => {
      this.cameraRig.update();
    });

    this.activeProduct = getCameraById(getCameraIdFromHash());
    this.bindGlobalHeaderActions();
    this.mountProduct(this.activeProduct);

    window.addEventListener('hashchange', () => {
      const nextId = getCameraIdFromHash();
      if (nextId !== this.activeProduct.id) {
        const nextProduct = getCameraById(nextId);
        this.mountProduct(nextProduct);
      }
    });
  }

  private bindGlobalHeaderActions(): void {
    document.getElementById('btn-open-gallery')?.addEventListener('click', () => {
      this.galleryModal.open(0);
    });

    document.getElementById('btn-jump-studio')?.addEventListener('click', () => {
      document.getElementById('chapter-studio')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.querySelectorAll<HTMLElement>('[data-scroll-target]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const targetId = el.dataset.scrollTarget;
        if (!targetId) return;
        e.preventDefault();
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  private clearScrollTriggers(): void {
    for (const st of this.scrollTriggers) {
      st.kill();
    }
    this.scrollTriggers = [];
  }

  private mountProduct(product: CameraProduct): void {
    this.activeProduct = product;
    this.clearScrollTriggers();

    // 1. Update model selector & render page
    renderModelSelector(this.modelSelectorEl, CAMERA_REGISTRY, product.id, (selectedId) => {
      window.location.hash = `#/${selectedId}`;
    });
    renderCameraPage(this.appRoot, product);

    // Re-bind in-page smooth scroll buttons
    this.appRoot.querySelectorAll<HTMLElement>('[data-scroll-target]').forEach((el) => {
      el.addEventListener('click', () => {
        const targetId = el.dataset.scrollTarget;
        if (targetId) {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // 2. Load 3D camera model & set hero initial pose
    const model = this.studioScene.loadModel(product.id);
    this.cameraRig.setInteractive(false);
    document.body.classList.remove('is-studio-interactive');
    this.cameraRig.setImmediatePose(product.chapterPoses.hero);
    model.setAperture?.(product.chapterPoses.hero.aperture ?? 2.0);
    model.setLcdTilt?.(product.chapterPoses.hero.lcdTilt ?? 0);

    // 3. Configure 6-angle photo gallery & 360° studio controls
    this.galleryModal.setProductPhotos(product.name, product.photos);
    bindStudioControls({
      root: this.appRoot,
      product,
      studioScene: this.studioScene,
      cameraRig: this.cameraRig,
      onOpenGallery: () => this.galleryModal.open(0)
    });

    // 4. Setup GSAP ScrollTrigger camera choreography across all chapters
    this.setupScrollChoreography(product);
    window.scrollTo({ top: 0 });
  }

  private setupScrollChoreography(product: CameraProduct): void {
    const chapterOrder: Array<keyof CameraProduct['chapterPoses']> = [
      'hero',
      'optics',
      'sensor',
      'craft',
      'studio',
      'specs'
    ];

    const navLinks = document.querySelectorAll<HTMLAnchorElement>('.header-nav .nav-link');

    chapterOrder.forEach((chapterKey) => {
      const sectionEl = document.getElementById(`chapter-${chapterKey}`);
      if (!sectionEl) return;

      const pose = product.chapterPoses[chapterKey];

      const activateChapter = () => {
        const isStudio = chapterKey === 'studio';
        this.cameraRig.setInteractive(isStudio);
        document.body.classList.toggle('is-studio-interactive', isStudio);
        this.cameraRig.animateTo(pose.position, pose.target, 1.1);

        const model = this.studioScene.getModel();
        if (!isStudio && model) {
          if (pose.aperture !== undefined) model.setAperture?.(pose.aperture);
          if (pose.lcdTilt !== undefined) model.setLcdTilt?.(pose.lcdTilt);
        }

        // Highlight active nav item
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.scrollTarget === `chapter-${chapterKey}`);
        });
      };

      const st = ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: activateChapter,
        onEnterBack: activateChapter
      });

      this.scrollTriggers.push(st);
    });

    ScrollTrigger.refresh();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new LeicaShowcaseApp();
});
