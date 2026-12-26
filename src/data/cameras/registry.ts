import type { CameraProduct } from './types';
import { leicaQ343 } from './q3-43';
import {
  leicaQ328,
  leicaQ328MetalGray,
  leicaQ328Monochrome,
  leicaQ343DanielArsham,
  leicaQ343F1,
  leicaQ343Monochrom
} from './q3-variants';

/**
 * 中央相機註冊表（Camera Registry）
 * 收錄全部 7 款 Leica Q3 系列機種；未來新增其他機種只需加入此陣列與 modelRegistry 即可。
 */
export const CAMERA_REGISTRY: readonly CameraProduct[] = [
  leicaQ343,
  leicaQ328,
  leicaQ328Monochrome,
  leicaQ328MetalGray,
  leicaQ343F1,
  leicaQ343Monochrom,
  leicaQ343DanielArsham
];

export const DEFAULT_CAMERA_ID = leicaQ343.id;

export function getCameraById(id: string): CameraProduct {
  return CAMERA_REGISTRY.find((cam) => cam.id === id) ?? CAMERA_REGISTRY[0];
}
