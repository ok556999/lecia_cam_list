import type * as THREE from 'three';

/**
 * 所有相機 3D 模型皆須實作此統一介面，
 * 讓 StudioScene、CameraRig 與互動控制台可在不耦合特定機種的情況下控制任意 Leica 模型。
 */
export interface CameraModelController {
  readonly id: string;
  readonly group: THREE.Group;
  /** 設定鏡頭光圈值（例如 2.0 ~ 16），驅動內部光圈葉片開合與光圈環旋轉 */
  setAperture?(fStop: number): void;
  /** 設定機背翻轉螢幕角度（度數 0 ~ 85） */
  setLcdTilt?(degrees: number): void;
  /** 每幀更新（細微光影或機構平滑補間） */
  update?(delta: number, elapsed: number): void;
  /** 切換相機型號時完整釋放 GPU 幾何、材質與貼圖資源 */
  dispose(): void;
}
