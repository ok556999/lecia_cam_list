import type { CameraPhoto } from '../data/cameras/types';

export class GalleryModal {
  private readonly modal: HTMLElement;
  private readonly titleEl: HTMLElement;
  private readonly imgEl: HTMLImageElement;
  private readonly captionEl: HTMLElement;
  private readonly thumbsEl: HTMLElement;

  private photos: CameraPhoto[] = [];
  private activeIndex = 0;

  constructor() {
    this.modal = document.getElementById('gallery-modal')!;
    this.titleEl = document.getElementById('gallery-title')!;
    this.imgEl = document.getElementById('gallery-main-img') as HTMLImageElement;
    this.captionEl = document.getElementById('gallery-caption')!;
    this.thumbsEl = document.getElementById('gallery-thumbs')!;

    document.getElementById('gallery-backdrop')?.addEventListener('click', () => this.close());
    document.getElementById('gallery-close')?.addEventListener('click', () => this.close());
    document.getElementById('gallery-prev')?.addEventListener('click', () => this.step(-1));
    document.getElementById('gallery-next')?.addEventListener('click', () => this.step(1));

    window.addEventListener('keydown', (e) => {
      if (!this.modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowLeft') this.step(-1);
      if (e.key === 'ArrowRight') this.step(1);
    });
  }

  public setProductPhotos(productName: string, photos: CameraPhoto[]): void {
    this.photos = photos;
    this.titleEl.textContent = `${productName} 實機六視角`;
    this.thumbsEl.innerHTML = photos
      .map(
        (photo, idx) => `
        <button type="button" class="gallery-thumb" data-idx="${idx}">
          <img src="${photo.src}" alt="${photo.labelZh}" loading="lazy" />
          <span>${photo.labelZh}</span>
        </button>
      `
      )
      .join('');

    this.thumbsEl.querySelectorAll<HTMLButtonElement>('.gallery-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.showIndex(Number(btn.dataset.idx ?? 0));
      });
    });

    if (photos.length > 0) {
      this.showIndex(0);
    }
  }

  public open(index = 0): void {
    if (this.photos.length === 0) return;
    this.showIndex(index);
    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  public close(): void {
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  private step(delta: number): void {
    if (this.photos.length === 0) return;
    const next = (this.activeIndex + delta + this.photos.length) % this.photos.length;
    this.showIndex(next);
  }

  private showIndex(index: number): void {
    this.activeIndex = index;
    const photo = this.photos[index];
    if (!photo) return;

    this.imgEl.src = photo.src;
    this.imgEl.alt = `${photo.labelZh} (${photo.labelEn})`;
    this.captionEl.textContent = photo.caption;

    this.thumbsEl.querySelectorAll<HTMLButtonElement>('.gallery-thumb').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === index);
    });
  }
}
