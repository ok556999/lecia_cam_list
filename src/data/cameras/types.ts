export type Vec3Tuple = [number, number, number];

export interface CameraPose {
  position: Vec3Tuple;
  target: Vec3Tuple;
  /** Optional aperture f-stop target for this scroll chapter (2.0 = wide open, 16 = stopped down) */
  aperture?: number;
  /** Optional LCD screen tilt in degrees (0 = flush, 85 = tilted up) */
  lcdTilt?: number;
}

export interface StudioViewpoint {
  id: 'front' | 'back' | 'top' | 'bottom' | 'left' | 'right';
  labelZh: string;
  labelEn: string;
  position: Vec3Tuple;
  target: Vec3Tuple;
}

export interface CameraPhoto {
  id: StudioViewpoint['id'];
  labelZh: string;
  labelEn: string;
  src: string;
  caption: string;
}

export interface SpecItem {
  category: string;
  titleZh: string;
  valueEn: string;
  detailZh: string;
}

export interface ResolutionOption {
  mp: string;
  label: string;
  dimensions: string;
  highlight: string;
}

export interface CameraProduct {
  id: string;
  name: string;
  series: string;
  accentColor: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    metrics: Array<{ label: string; value: string }>;
  };
  chapters: {
    optics: {
      eyebrow: string;
      title: string;
      description: string;
      highlights: Array<{ label: string; value: string }>;
    };
    sensor: {
      eyebrow: string;
      title: string;
      description: string;
      resolutions: ResolutionOption[];
      videoSpecs: Array<{ label: string; value: string }>;
    };
    craft: {
      eyebrow: string;
      title: string;
      description: string;
      highlights: Array<{ label: string; value: string }>;
    };
    studio: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };
  specs: SpecItem[];
  photos: CameraPhoto[];
  chapterPoses: {
    hero: CameraPose;
    optics: CameraPose;
    sensor: CameraPose;
    craft: CameraPose;
    studio: CameraPose;
    specs: CameraPose;
  };
  viewpoints: StudioViewpoint[];
  capabilities: {
    hasApertureControl: boolean;
    hasTiltingLcd: boolean;
  };
}
