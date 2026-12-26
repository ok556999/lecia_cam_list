import * as THREE from 'three';
import type { CameraModelController } from './types';
import {
  createApertureRingTexture,
  createBottomPlateTexture,
  createCarbonFiberTexture,
  createDpadTexture,
  createEngravingTexture,
  createFocusScaleTexture,
  createLcdScreenTexture,
  createLeatherTextures,
  createLeicaLogoTexture,
  createLensFrontTextTexture,
  createRearButtonTexture,
  createShutterDialTexture,
  type LeatherStyle
} from '../Textures';

export interface LeicaQ3VariantConfig {
  id: string;
  focalLength: '28' | '43';
  minAperture: number;
  lensFrontText: string;
  hotShoeText: string;
  hudName: string;
  lensBadge: string;
  isMonochrome: boolean;
  /** Body & metal finishes */
  bodyColor: number;
  topPlateColor: number;
  lensColor: number;
  lensFocusTabColor: number;
  dialColor: number;
  /** Leatherette finish */
  leatherStyle: LeatherStyle;
  /** Logo badge on front */
  logoVariant: 'red' | 'stone' | 'none';
  /** Engraving & scale colors */
  scaleBgHex: string;
  scalePrimaryColor: string;
  scaleAccentColor: string;
  scaleGrooveColor: string;
  apertureAutoColor: string;
  dialBgHex: string;
  dialInnerHex: string;
  dialTextHex: string;
  rearButtonBgHex: string;
  rearButtonTextHex: string;
  rearWetzlarColor: string | null;
  bottomTextColor: string;
  /** Special edition features */
  topPlateSpecialText?: 'MONOCHROM' | 'F1';
  hasFormula1CarbonKit?: boolean;
}

/**
 * 參數化高擬真 Leica Q3 全系列 3D 模型（支援全部 7 款 Q3 28 / Q3 43 / Monochrom / Metal Gray / Formula 1 / Daniel Arsham）
 */
export class LeicaQ3Model implements CameraModelController {
  public readonly id: string;
  public readonly group = new THREE.Group();

  private readonly cfg: LeicaQ3VariantConfig;
  private readonly disposables: Array<{ dispose: () => void }> = [];
  private readonly apertureBlades: THREE.Mesh[] = [];
  private apertureRingGroup!: THREE.Group;
  private lcdPivot!: THREE.Group;

  private targetAperture: number;
  private currentAperture: number;
  private targetLcdTiltDeg = 0;
  private currentLcdTiltDeg = 0;

  constructor(config: LeicaQ3VariantConfig) {
    this.cfg = config;
    this.id = config.id;
    this.targetAperture = config.minAperture;
    this.currentAperture = config.minAperture;
    this.group.name = `Leica_${config.id}`;
    this.buildModel();
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private createPillShape(width: number, depth: number): THREE.Shape {
    const r = depth / 2;
    const straight = Math.max(0.01, width - depth);
    const halfS = straight / 2;
    const shape = new THREE.Shape();
    shape.absarc(halfS, 0, r, -Math.PI / 2, Math.PI / 2, false);
    shape.absarc(-halfS, 0, r, Math.PI / 2, (Math.PI * 3) / 2, false);
    shape.closePath();
    return shape;
  }

  private createFrontLeatherWrapShape(width: number, depth: number): THREE.Shape {
    const r = depth / 2;
    const halfS = (width - depth) / 2;
    const shape = new THREE.Shape();
    shape.moveTo(-halfS - r, 0);
    shape.absarc(-halfS, 0, r, Math.PI, (Math.PI * 3) / 2, false);
    shape.lineTo(halfS, -r);
    shape.absarc(halfS, 0, r, -Math.PI / 2, 0, false);
    shape.lineTo(halfS + r - 0.06, 0);
    shape.lineTo(-halfS - r + 0.06, 0);
    shape.closePath();
    return shape;
  }

  private createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
    const shape = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);
    return shape;
  }

  private buildModel(): void {
    const c = this.cfg;

    // ── PBR Materials ──────────────────────────────────────────────────
    const matBody = this.track(
      new THREE.MeshPhysicalMaterial({
        color: c.bodyColor,
        metalness: 0.78,
        roughness: 0.34,
        clearcoat: 0.14,
        clearcoatRoughness: 0.4
      })
    );

    const matTopPlate = this.track(
      new THREE.MeshPhysicalMaterial({
        color: c.topPlateColor,
        metalness: 0.84,
        roughness: 0.28,
        clearcoat: 0.18,
        clearcoatRoughness: 0.3
      })
    );

    const matLensMetal = this.track(
      new THREE.MeshPhysicalMaterial({
        color: c.lensColor,
        metalness: 0.86,
        roughness: 0.25,
        clearcoat: 0.2,
        clearcoatRoughness: 0.26
      })
    );

    const matFocusTab = this.track(
      new THREE.MeshPhysicalMaterial({
        color: c.lensFocusTabColor,
        metalness: 0.76,
        roughness: 0.34
      })
    );

    const matDialMetal = this.track(
      new THREE.MeshPhysicalMaterial({
        color: c.dialColor,
        metalness: 0.86,
        roughness: 0.26
      })
    );

    const matRubber = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1c1d21,
        metalness: 0.08,
        roughness: 0.78
      })
    );

    const matBrushedSilver = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xd6dae2,
        metalness: 0.95,
        roughness: 0.2
      })
    );

    const matLeicaRed = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe20613,
        metalness: 0.35,
        roughness: 0.25,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1
      })
    );

    const matGoldContact = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xd4a64a,
        metalness: 0.95,
        roughness: 0.22
      })
    );

    const leatherTex = createLeatherTextures(c.leatherStyle);
    this.track(leatherTex.map);
    this.track(leatherTex.bumpMap);
    this.track(leatherTex.roughnessMap);

    const matLeather = this.track(
      new THREE.MeshStandardMaterial({
        map: leatherTex.map,
        bumpMap: leatherTex.bumpMap,
        bumpScale: c.leatherStyle === 'microvelour-black' ? 0.006 : 0.022,
        roughnessMap: leatherTex.roughnessMap,
        roughness: c.leatherStyle === 'microvelour-black' ? 0.92 : 0.78,
        metalness: 0.06
      })
    );

    // ── 1. Main Magnesium Pill Body ────────────────────────────────────
    const bodyW = 2.60;
    const bodyD = 0.72;
    const mainBodyH = 1.44;
    const bodyBottomY = -0.76;

    const pillShape = this.createPillShape(bodyW, bodyD);
    const bodyGeo = this.track(
      new THREE.ExtrudeGeometry(pillShape, {
        depth: mainBodyH,
        bevelEnabled: true,
        bevelThickness: 0.022,
        bevelSize: 0.018,
        bevelSegments: 5,
        curveSegments: 48
      })
    );
    bodyGeo.rotateX(-Math.PI / 2);
    bodyGeo.translate(0, bodyBottomY + 0.04, 0);
    const bodyMesh = new THREE.Mesh(bodyGeo, matBody);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    this.group.add(bodyMesh);

    // Front-only leatherette wrap
    const leatherWrapShape = this.createFrontLeatherWrapShape(bodyW + 0.022, bodyD + 0.024);
    const leatherGeo = this.track(
      new THREE.ExtrudeGeometry(leatherWrapShape, {
        depth: 1.24,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 2,
        curveSegments: 48
      })
    );
    leatherGeo.rotateX(-Math.PI / 2);
    leatherGeo.translate(0, bodyBottomY + 0.08, 0);
    const leatherMesh = new THREE.Mesh(leatherGeo, matLeather);
    leatherMesh.castShadow = true;
    leatherMesh.receiveShadow = true;
    this.group.add(leatherMesh);

    // Stepped Top Plate (+X half)
    const stepR = bodyD / 2;
    const stepShape = new THREE.Shape();
    stepShape.moveTo(-0.14, -stepR);
    stepShape.lineTo(bodyW / 2 - stepR, -stepR);
    stepShape.absarc(bodyW / 2 - stepR, 0, stepR, -Math.PI / 2, Math.PI / 2, false);
    stepShape.lineTo(-0.14, stepR);
    stepShape.closePath();

    const topStepGeo = this.track(
      new THREE.ExtrudeGeometry(stepShape, {
        depth: 0.095,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 3,
        curveSegments: 40
      })
    );
    topStepGeo.rotateX(-Math.PI / 2);
    topStepGeo.translate(0, bodyBottomY + mainBodyH + 0.045, 0);
    const topStepMesh = new THREE.Mesh(topStepGeo, matTopPlate);
    topStepMesh.castShadow = true;
    this.group.add(topStepMesh);

    // Subtle top plate seam line
    const topSeam = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(bodyW - 0.14, 0.006, bodyD + 0.036)),
      this.track(new THREE.MeshBasicMaterial({ color: 0x050507 }))
    );
    topSeam.position.set(0, bodyBottomY + 1.33, 0);
    this.group.add(topSeam);

    // ── 2. Front Signature Details (Logo, AF Window, Strap Lugs, Port Door) ──
    const redDotZ = bodyD / 2 + 0.022;

    if (c.logoVariant !== 'none') {
      const logoRim = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.118, 0.122, 0.02, 48)).rotateX(Math.PI / 2),
        matTopPlate
      );
      logoRim.position.set(0.92, 0.56, redDotZ);
      this.group.add(logoRim);

      const logoTex = this.track(createLeicaLogoTexture(c.logoVariant));
      const matLogo = this.track(
        new THREE.MeshPhysicalMaterial({
          map: logoTex,
          roughness: c.logoVariant === 'stone' ? 0.42 : 0.16,
          metalness: c.logoVariant === 'stone' ? 0.35 : 0.08,
          clearcoat: c.logoVariant === 'stone' ? 0.25 : 1.0,
          clearcoatRoughness: 0.08
        })
      );
      const logoFace = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.112, 0.112, 0.018, 48)).rotateX(Math.PI / 2),
        matLogo
      );
      logoFace.position.set(0.92, 0.56, redDotZ + 0.006);
      this.group.add(logoFace);
    }

    // Front AF assist lamp
    const afOuter = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.11, 0.072, 0.03)),
      matTopPlate
    );
    afOuter.position.set(-0.42, 0.52, redDotZ - 0.004);
    this.group.add(afOuter);

    const afGlass = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.08, 0.048, 0.022)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: 0xc28a4e,
          emissive: 0x2a1806,
          roughness: 0.1,
          metalness: 0.3,
          clearcoat: 1.0
        })
      )
    );
    afGlass.position.set(-0.42, 0.52, redDotZ + 0.006);
    this.group.add(afGlass);

    // Silver Strap Lugs
    [-1, 1].forEach((side) => {
      const lugGroup = new THREE.Group();
      lugGroup.position.set(side * (bodyW / 2 + 0.02), 0.42, 0.02);

      lugGroup.add(
        new THREE.Mesh(
          this.track(new THREE.CylinderGeometry(0.095, 0.105, 0.06, 28)).rotateZ(Math.PI / 2),
          matBrushedSilver
        )
      );

      const eyelet = new THREE.Mesh(
        this.track(new THREE.TorusGeometry(0.068, 0.024, 14, 28)),
        matBrushedSilver
      );
      eyelet.position.x = side * 0.055;
      lugGroup.add(eyelet);

      this.group.add(lugGroup);
    });

    // Left-side USB-C / HDMI Port Door (+X side)
    const doorShape = this.createRoundedRectShape(0.24, 0.68, 0.035);
    const portDoorGeo = this.track(
      new THREE.ExtrudeGeometry(doorShape, {
        depth: 0.025,
        bevelEnabled: true,
        bevelThickness: 0.006,
        bevelSize: 0.006,
        bevelSegments: 2
      })
    );
    portDoorGeo.rotateY(Math.PI / 2);
    const portDoor = new THREE.Mesh(portDoorGeo, matBody);
    portDoor.position.set(bodyW / 2 + 0.004, -0.14, -0.14);
    this.group.add(portDoor);

    // ── 3. Precision LatheGeometry Lens Assembly (28mm f/1.7 or 43mm f/2) ──
    const lensGroup = new THREE.Group();
    lensGroup.position.set(0.16, -0.05, bodyD / 2 + 0.01);
    this.group.add(lensGroup);

    const lathePoints: THREE.Vector2[] = [
      new THREE.Vector2(0.70, 0.0),
      new THREE.Vector2(0.70, 0.24),
      new THREE.Vector2(0.68, 0.26),
      new THREE.Vector2(0.68, 0.62),
      new THREE.Vector2(0.665, 0.64),
      new THREE.Vector2(0.665, 0.86),
      new THREE.Vector2(0.652, 0.88),
      new THREE.Vector2(0.652, 1.12),
      new THREE.Vector2(0.625, 1.19),
      new THREE.Vector2(0.56, 1.21),
      new THREE.Vector2(0.54, 1.17),
      new THREE.Vector2(0.32, 1.17),
      new THREE.Vector2(0.32, 0.82)
    ];
    const lensShellGeo = this.track(new THREE.LatheGeometry(lathePoints, 96));
    lensShellGeo.rotateX(Math.PI / 2);
    const lensShell = new THREE.Mesh(lensShellGeo, matLensMetal);
    lensShell.castShadow = true;
    lensShell.receiveShadow = true;
    lensGroup.add(lensShell);

    // Focus/DOF/MACRO engraved sleeve
    const focusTex = this.track(
      createFocusScaleTexture({
        focalLength: c.focalLength,
        bgHex: c.scaleBgHex,
        primaryColor: c.scalePrimaryColor,
        accentColor: c.scaleAccentColor,
        grooveColor: c.scaleGrooveColor
      })
    );
    const matFocusScale = this.track(
      new THREE.MeshPhysicalMaterial({
        map: focusTex,
        metalness: 0.72,
        roughness: 0.3,
        clearcoat: 0.14
      })
    );
    const focusBarrelGeo = this.track(new THREE.CylinderGeometry(0.684, 0.688, 0.58, 96, 1, true));
    focusBarrelGeo.rotateX(Math.PI / 2);
    focusBarrelGeo.rotateZ(Math.PI);
    const focusBarrel = new THREE.Mesh(focusBarrelGeo, matFocusScale);
    focusBarrel.position.z = 0.34;
    lensGroup.add(focusBarrel);

    // MACRO grip pads on left & right of lens base
    [-1, 1].forEach((side) => {
      const padGroup = new THREE.Group();
      padGroup.position.set(side * 0.675, 0, 0.22);
      for (let i = -4; i <= 4; i++) {
        const bar = new THREE.Mesh(
          this.track(new THREE.BoxGeometry(0.028, 0.014, 0.22)),
          matLensMetal
        );
        bar.position.y = i * 0.026;
        padGroup.add(bar);
      }
      lensGroup.add(padGroup);
    });

    // 110-tooth Knurled Focus Ring
    const focusKnurlGroup = new THREE.Group();
    focusKnurlGroup.position.z = 0.74;
    lensGroup.add(focusKnurlGroup);

    const fRibGeo = this.track(new THREE.BoxGeometry(0.012, 0.022, 0.19));
    for (let i = 0; i < 110; i++) {
      const a = (i / 110) * Math.PI * 2;
      const rib = new THREE.Mesh(fRibGeo, matLensMetal);
      rib.position.set(Math.cos(a) * 0.674, Math.sin(a) * 0.674, 0);
      rib.rotation.z = a + Math.PI / 2;
      focusKnurlGroup.add(rib);
    }

    // Sculpted Focus Tab with AF/MF lock button
    const tabGroup = new THREE.Group();
    tabGroup.position.set(-0.49, -0.49, 0.75);
    tabGroup.rotation.z = Math.PI / 4;

    tabGroup.add(new THREE.Mesh(this.track(new THREE.BoxGeometry(0.18, 0.22, 0.32)), matFocusTab));
    const tabLockBtn = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.11, 0.06, 0.11)),
      matRubber
    );
    tabLockBtn.position.set(-0.04, -0.095, 0.02);
    tabGroup.add(tabLockBtn);
    for (let i = 0; i < 4; i++) {
      const groove = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.186, 0.012, 0.16)),
        matFocusTab
      );
      groove.position.set(0, 0.055 + i * 0.02, -0.06);
      tabGroup.add(groove);
    }
    lensGroup.add(tabGroup);

    // Rotatable Aperture Ring Group
    this.apertureRingGroup = new THREE.Group();
    this.apertureRingGroup.position.z = 1.00;
    lensGroup.add(this.apertureRingGroup);

    const apertureTex = this.track(
      createApertureRingTexture({
        focalLength: c.focalLength,
        bgHex: c.scaleBgHex,
        textHex: c.scalePrimaryColor,
        autoColor: c.apertureAutoColor
      })
    );
    const matApertureRing = this.track(
      new THREE.MeshPhysicalMaterial({
        map: apertureTex,
        metalness: 0.78,
        roughness: 0.28,
        clearcoat: 0.16
      })
    );
    const apRingGeo = this.track(new THREE.CylinderGeometry(0.657, 0.658, 0.19, 96, 1, true));
    apRingGeo.rotateX(Math.PI / 2);
    apRingGeo.rotateZ(Math.PI);
    this.apertureRingGroup.add(new THREE.Mesh(apRingGeo, matApertureRing));

    const apRibGeo = this.track(new THREE.BoxGeometry(0.011, 0.02, 0.09));
    for (let i = 0; i < 110; i++) {
      const a = (i / 110) * Math.PI * 2;
      const rib = new THREE.Mesh(apRibGeo, matLensMetal);
      rib.position.set(Math.cos(a) * 0.662, Math.sin(a) * 0.662, -0.055);
      rib.rotation.z = a + Math.PI / 2;
      this.apertureRingGroup.add(rib);
    }

    // Front Engraved Nameplate Ring (always crisp anodized black inner bezel like real Leica!)
    const frontTextTex = this.track(createLensFrontTextTexture(c.lensFrontText));
    const frontPlate = new THREE.Mesh(
      this.track(new THREE.RingGeometry(0.32, 0.562, 96)),
      this.track(
        new THREE.MeshStandardMaterial({
          map: frontTextTex,
          metalness: 0.45,
          roughness: 0.36
        })
      )
    );
    frontPlate.position.z = 1.174;
    lensGroup.add(frontPlate);

    // Optical baffles & deep multi-coated element
    [
      { rIn: 0.30, rOut: 0.34, z: 1.11 },
      { rIn: 0.27, rOut: 0.31, z: 1.04 }
    ].forEach(({ rIn, rOut, z }) => {
      const baffle = new THREE.Mesh(
        this.track(new THREE.RingGeometry(rIn, rOut, 64)),
        this.track(new THREE.MeshStandardMaterial({ color: 0x090a0c, roughness: 0.8, metalness: 0.2 }))
      );
      baffle.position.z = z;
      lensGroup.add(baffle);
    });

    const innerOptic = new THREE.Mesh(
      this.track(new THREE.SphereGeometry(0.34, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.3)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: 0x091b22,
          emissive: 0x041218,
          metalness: 0.4,
          roughness: 0.08,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04
        })
      )
    );
    innerOptic.rotateX(Math.PI / 2);
    innerOptic.position.z = 0.56;
    lensGroup.add(innerOptic);

    // 9 Overlapping Matte-Metal Aperture Blades
    const bladeMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x101114,
        metalness: 0.62,
        roughness: 0.48,
        side: THREE.DoubleSide
      })
    );
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(0.285, 0.04);
    bladeShape.lineTo(0.245, 0.175);
    bladeShape.lineTo(-0.02, 0.115);
    bladeShape.closePath();
    const bladeGeo = this.track(new THREE.ShapeGeometry(bladeShape));

    const bladeCount = 9;
    const pivotRadius = 0.292;
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const bladePivot = new THREE.Group();
      bladePivot.position.set(
        Math.cos(angle) * pivotRadius,
        Math.sin(angle) * pivotRadius,
        0.96 + i * 0.0014
      );
      bladePivot.rotation.z = angle + Math.PI * 0.68;

      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      bladePivot.add(blade);
      lensGroup.add(bladePivot);
      this.apertureBlades.push(blade);
    }

    // Convex Front Optical Glass
    const frontGlassGeo = this.track(
      new THREE.SphereGeometry(0.48, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.25)
    );
    frontGlassGeo.rotateX(Math.PI / 2);
    const frontGlass = new THREE.Mesh(
      frontGlassGeo,
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: 0x10252f,
          metalness: 0.04,
          roughness: 0.03,
          transmission: 0.86,
          transparent: true,
          opacity: 0.94,
          ior: 1.56,
          thickness: 0.28,
          clearcoat: 1.0,
          clearcoatRoughness: 0.03,
          envMapIntensity: 2.5
        })
      )
    );
    frontGlass.position.z = 0.68;
    lensGroup.add(frontGlass);

    // ── 4. Top Plate Controls ──────────────────────────────────────────
    const lowTopY = bodyBottomY + mainBodyH + 0.05;
    const highTopY = lowTopY + 0.105;

    // 72-tooth Knurled Shutter Speed Dial
    const shutterDialGroup = new THREE.Group();
    shutterDialGroup.position.set(-0.44, lowTopY + 0.065, -0.02);
    this.group.add(shutterDialGroup);

    const shutterTex = this.track(
      createShutterDialTexture({
        bgHex: c.dialBgHex,
        innerHex: c.dialInnerHex,
        textHex: c.dialTextHex,
        autoColor: c.apertureAutoColor
      })
    );
    shutterDialGroup.add(
      new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.245, 0.245, 0.13, 64)), [
        matDialMetal,
        this.track(new THREE.MeshStandardMaterial({ map: shutterTex, metalness: 0.68, roughness: 0.3 })),
        matDialMetal
      ])
    );
    const dRibGeo = this.track(new THREE.BoxGeometry(0.011, 0.115, 0.018));
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const tooth = new THREE.Mesh(dRibGeo, matDialMetal);
      tooth.position.set(Math.cos(a) * 0.247, 0, Math.sin(a) * 0.247);
      tooth.rotation.y = -a;
      shutterDialGroup.add(tooth);
    }

    // Shutter Release Button + Power Lever Collar
    const releaseGroup = new THREE.Group();
    releaseGroup.position.set(-0.84, lowTopY + 0.055, 0.12);
    this.group.add(releaseGroup);

    releaseGroup.add(
      new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.15, 0.165, 0.10, 40)), matDialMetal)
    );
    const powerLever = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.08, 0.085, 0.12)),
      matDialMetal
    );
    powerLever.position.set(0, 0.005, 0.14);
    releaseGroup.add(powerLever);

    if (c.hasFormula1CarbonKit) {
      // Formula 1 Red Anodized Soft-Release Shutter Button with Carbon-Fiber top inlay!
      const redStem = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 24)),
        matLeicaRed
      );
      redStem.position.y = 0.06;
      releaseGroup.add(redStem);

      const redCap = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.135, 0.12, 0.048, 36)),
        matLeicaRed
      );
      redCap.position.y = 0.125;
      releaseGroup.add(redCap);

      const carbonInlayTex = this.track(createCarbonFiberTexture(2, 2));
      const carbonCap = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.108, 0.108, 0.01, 32)),
        this.track(new THREE.MeshPhysicalMaterial({ map: carbonInlayTex, roughness: 0.25, clearcoat: 1.0 }))
      );
      carbonCap.position.y = 0.15;
      releaseGroup.add(carbonCap);
    } else {
      const silverBtn = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.092, 0.098, 0.13, 36)),
        matBrushedSilver
      );
      silverBtn.position.y = 0.025;
      releaseGroup.add(silverBtn);

      const threadHole = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.024, 0.024, 0.02, 20)),
        this.track(new THREE.MeshBasicMaterial({ color: 0x050507 }))
      );
      threadHole.position.y = 0.086;
      releaseGroup.add(threadHole);
    }

    // Rear-right Knurled Thumb Dial
    const thumbGroup = new THREE.Group();
    thumbGroup.position.set(-1.12, lowTopY + 0.022, -0.09);
    this.group.add(thumbGroup);

    thumbGroup.add(
      new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.155, 0.162, 0.06, 40)), matDialMetal)
    );
    thumbGroup.add(
      new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.108, 0.108, 0.072, 36)), matBody)
    );
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const tooth = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.01, 0.055, 0.016)),
        matDialMetal
      );
      tooth.position.set(Math.cos(a) * 0.158, 0, Math.sin(a) * 0.158);
      tooth.rotation.y = -a;
      thumbGroup.add(tooth);
    }

    // Hot Shoe
    const hotShoeGroup = new THREE.Group();
    hotShoeGroup.position.set(0.06, highTopY + 0.02, -0.08);
    this.group.add(hotShoeGroup);

    if (c.hasFormula1CarbonKit) {
      const shoeCarbonTex = this.track(createCarbonFiberTexture(2, 2));
      hotShoeGroup.add(
        new THREE.Mesh(
          this.track(new THREE.BoxGeometry(0.38, 0.044, 0.36)),
          this.track(new THREE.MeshPhysicalMaterial({ map: shoeCarbonTex, roughness: 0.28, clearcoat: 0.9 }))
        )
      );
    } else {
      hotShoeGroup.add(
        new THREE.Mesh(this.track(new THREE.BoxGeometry(0.38, 0.04, 0.36)), matBody)
      );
    }
    [-0.175, 0.175].forEach((rx) => {
      const rail = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.045, 0.05, 0.36)),
        matTopPlate
      );
      rail.position.set(rx, 0.015, 0);
      hotShoeGroup.add(rail);
    });

    const shoeTextTex = this.track(
      createEngravingTexture([c.hotShoeText], 256, 64, 28, 'center', c.scalePrimaryColor)
    );
    const shoeLabel = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(0.28, 0.07)),
      this.track(new THREE.MeshBasicMaterial({ map: shoeTextTex, transparent: true }))
    );
    shoeLabel.rotation.x = -Math.PI / 2;
    shoeLabel.rotation.z = Math.PI / 2;
    shoeLabel.position.set(0.17, 0.044, 0);
    hotShoeGroup.add(shoeLabel);

    // Optional Top Plate Special Engraving (MONOCHROM or Formula 1® F1)
    if (c.topPlateSpecialText === 'MONOCHROM') {
      const monoTex = this.track(createEngravingTexture(['MONOCHROM'], 384, 64, 28, 'center', '#3a3d44'));
      const monoPlane = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(0.34, 0.06)),
        this.track(new THREE.MeshBasicMaterial({ map: monoTex, transparent: true }))
      );
      monoPlane.rotation.x = -Math.PI / 2;
      monoPlane.position.set(0.12, highTopY + 0.006, 0.27);
      this.group.add(monoPlane);
    } else if (c.topPlateSpecialText === 'F1') {
      const f1Tex = this.track(createEngravingTexture(['F1®'], 256, 128, 86, 'center', '#32353c'));
      const f1Plane = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(0.46, 0.22)),
        this.track(new THREE.MeshBasicMaterial({ map: f1Tex, transparent: true }))
      );
      f1Plane.rotation.x = -Math.PI / 2;
      f1Plane.position.set(0.84, highTopY + 0.006, 0.0);
      this.group.add(f1Plane);
    }

    // Stereo Microphone 2×2 Perforations
    const micMat = this.track(new THREE.MeshBasicMaterial({ color: 0x050507 }));
    const micHoleGeo = this.track(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 10));
    [0.01, 0.24].forEach((mx) => {
      for (let r = 0; r < 2; r++) {
        for (let col = 0; col < 2; col++) {
          const hole = new THREE.Mesh(micHoleGeo, micMat);
          hole.position.set(mx + col * 0.026, highTopY + 0.004, 0.19 + r * 0.026);
          this.group.add(hole);
        }
      }
    });

    // ── 5. Rear Panel (EVF Eyecup, Tilting LCD, Buttons) ───────────────
    const rearZ = -bodyD / 2 - 0.018;

    // Formula 1 Carbon-Fiber Rear Trim Strip (behind Wetzlar / FN buttons)
    if (c.hasFormula1CarbonKit) {
      const rearCarbonTex = this.track(createCarbonFiberTexture(6, 1.5));
      const rearStrip = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(1.52, 0.24, 0.032)),
        this.track(new THREE.MeshPhysicalMaterial({ map: rearCarbonTex, roughness: 0.26, clearcoat: 0.9 }))
      );
      rearStrip.position.set(-0.26, 0.56, rearZ - 0.008);
      this.group.add(rearStrip);
    }

    // OLED EVF Eyecup
    const evfGroup = new THREE.Group();
    evfGroup.position.set(0.84, 0.56, rearZ);
    this.group.add(evfGroup);

    const eyecupGeo = this.track(
      new THREE.ExtrudeGeometry(this.createRoundedRectShape(0.68, 0.42, 0.14), {
        depth: 0.20,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 4
      })
    );
    eyecupGeo.rotateY(Math.PI);
    const eyecupMesh = new THREE.Mesh(eyecupGeo, matRubber);
    eyecupMesh.castShadow = true;
    evfGroup.add(eyecupMesh);

    const evfRecess = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.46, 0.27, 0.04)),
      this.track(new THREE.MeshStandardMaterial({ color: 0x07080a, roughness: 0.7 }))
    );
    evfRecess.position.set(0, 0, -0.205);
    evfGroup.add(evfRecess);

    const evfGlass = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(0.40, 0.23)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: 0x163844,
          emissive: 0x06161c,
          metalness: 0.2,
          roughness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04
        })
      )
    );
    evfGlass.rotation.y = Math.PI;
    evfGlass.position.set(0, 0, -0.228);
    evfGroup.add(evfGlass);

    // Diopter Dial
    const diopterDial = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.075, 0.075, 0.055, 28)).rotateX(Math.PI / 2),
      matDialMetal
    );
    diopterDial.position.set(0.36, 0.56, rearZ - 0.022);
    this.group.add(diopterDial);

    // Rear "LEICA CAMERA / WETZLAR GERMANY" engraving (omitted on minimalist Daniel Arsham)
    if (c.rearWetzlarColor) {
      const wetzlarTex = this.track(
        createEngravingTexture(['LEICA CAMERA', 'WETZLAR GERMANY'], 512, 128, 28, 'left', c.rearWetzlarColor)
      );
      const wetzlarPlane = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(0.56, 0.14)),
        this.track(new THREE.MeshBasicMaterial({ map: wetzlarTex, transparent: true }))
      );
      wetzlarPlane.rotation.y = Math.PI;
      wetzlarPlane.position.set(0.02, 0.56, rearZ - (c.hasFormula1CarbonKit ? 0.026 : 0.008));
      this.group.add(wetzlarPlane);
    }

    // Two Rear FN Buttons (FN2 is bright Leica Red on Formula 1 Edition!)
    [-0.36, -0.58].forEach((fx, idx) => {
      const fnMat = c.hasFormula1CarbonKit && idx === 1 ? matLeicaRed : matDialMetal;
      const fnBtn = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.058, 0.062, 0.036, 24)).rotateX(Math.PI / 2),
        fnMat
      );
      fnBtn.position.set(fx, 0.56, rearZ - (c.hasFormula1CarbonKit ? 0.024 : 0.012));
      this.group.add(fnBtn);
    });

    // Recessed LCD Well + Tilting 3" LCD Assembly
    const lcdWell = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.66, 1.12, 0.04)),
      this.track(new THREE.MeshStandardMaterial({ color: 0x0a0b0e, roughness: 0.7 }))
    );
    lcdWell.position.set(0.28, -0.15, rearZ - 0.002);
    this.group.add(lcdWell);

    this.lcdPivot = new THREE.Group();
    this.lcdPivot.position.set(0.28, -0.71, rearZ - 0.022);
    this.group.add(this.lcdPivot);

    const lcdFrameGeo = this.track(
      new THREE.ExtrudeGeometry(this.createRoundedRectShape(1.68, 1.12, 0.045), {
        depth: 0.068,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 2
      })
    );
    lcdFrameGeo.rotateY(Math.PI);
    const lcdFrame = new THREE.Mesh(lcdFrameGeo, matBody);
    lcdFrame.position.set(0, 0.56, 0.008);
    this.lcdPivot.add(lcdFrame);

    const lcdBezel = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(1.56, 1.02)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: 0x090a0d,
          roughness: 0.06,
          metalness: 0.1,
          clearcoat: 1.0
        })
      )
    );
    lcdBezel.rotation.y = Math.PI;
    lcdBezel.position.set(0, 0.56, -0.069);
    this.lcdPivot.add(lcdBezel);

    const lcdTex = this.track(
      createLcdScreenTexture({
        hudName: c.hudName,
        lensBadge: c.lensBadge,
        minStopLabel: `F${c.minAperture.toFixed(1)}`,
        isMonochrome: c.isMonochrome,
        accentHex: c.scaleAccentColor
      })
    );
    const lcdGlass = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(1.42, 0.92)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          map: lcdTex,
          emissiveMap: lcdTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.34,
          roughness: 0.1,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06
        })
      )
    );
    lcdGlass.rotation.y = Math.PI;
    lcdGlass.position.set(0, 0.56, -0.072);
    this.lcdPivot.add(lcdGlass);

    // Rear Right-Hand Controls (Thumb Rest + PLAY + 4-Way D-Pad + MENU)
    const btnX = -0.84;

    const thumbRest = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.14, 0.14, 0.36, 24, 1, true, 0, Math.PI)),
      matTopPlate
    );
    thumbRest.position.set(btnX, 0.38, rearZ + 0.02);
    thumbRest.rotation.y = Math.PI;
    this.group.add(thumbRest);

    const playTex = this.track(
      createRearButtonTexture('PLAY', c.rearButtonBgHex, c.rearButtonTextHex)
    );
    const playBtn = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.22, 0.145, 0.04)), [
      matDialMetal,
      matDialMetal,
      matDialMetal,
      matDialMetal,
      matDialMetal,
      this.track(new THREE.MeshStandardMaterial({ map: playTex, roughness: 0.35 }))
    ]);
    playBtn.position.set(btnX, -0.01, rearZ - 0.012);
    this.group.add(playBtn);

    const dpadTex = this.track(createDpadTexture(c.rearButtonBgHex, c.rearButtonTextHex));
    const dpadGeo = this.track(new THREE.CylinderGeometry(0.165, 0.172, 0.042, 40));
    dpadGeo.rotateX(-Math.PI / 2);
    const dpad = new THREE.Mesh(dpadGeo, [
      matDialMetal,
      this.track(new THREE.MeshStandardMaterial({ map: dpadTex, roughness: 0.32 })),
      matDialMetal
    ]);
    dpad.position.set(btnX, -0.27, rearZ - 0.012);
    this.group.add(dpad);

    const menuTex = this.track(
      createRearButtonTexture('MENU', c.rearButtonBgHex, c.rearButtonTextHex)
    );
    const menuBtn = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.22, 0.145, 0.04)), [
      matDialMetal,
      matDialMetal,
      matDialMetal,
      matDialMetal,
      matDialMetal,
      this.track(new THREE.MeshStandardMaterial({ map: menuTex, roughness: 0.35 }))
    ]);
    menuBtn.position.set(btnX, -0.53, rearZ - 0.012);
    this.group.add(menuBtn);

    // ── 6. Formula 1® Carbon-Fiber Front Handgrip & Extended Baseplate ──
    if (c.hasFormula1CarbonKit) {
      const gripBaseGeo = this.track(
        new THREE.ExtrudeGeometry(this.createPillShape(bodyW + 0.04, bodyD + 0.04), {
          depth: 0.16,
          bevelEnabled: true,
          bevelThickness: 0.014,
          bevelSize: 0.012,
          bevelSegments: 3,
          curveSegments: 40
        })
      );
      gripBaseGeo.rotateX(-Math.PI / 2);
      gripBaseGeo.translate(0, bodyBottomY - 0.14, 0);
      this.group.add(new THREE.Mesh(gripBaseGeo, matTopPlate));

      // Sculpted Carbon-Fiber Ergonomic Front Handgrip on -X side
      const gripCarbonTex = this.track(createCarbonFiberTexture(3, 5));
      const matCarbonGrip = this.track(
        new THREE.MeshPhysicalMaterial({
          map: gripCarbonTex,
          roughness: 0.24,
          metalness: 0.22,
          clearcoat: 1.0,
          clearcoatRoughness: 0.12
        })
      );
      const gripGeo = this.track(new THREE.CylinderGeometry(0.24, 0.25, 1.32, 32));
      const carbonGrip = new THREE.Mesh(gripGeo, matCarbonGrip);
      carbonGrip.scale.set(1.15, 1, 0.92);
      carbonGrip.position.set(-1.05, -0.22, bodyD / 2 + 0.16);
      carbonGrip.castShadow = true;
      this.group.add(carbonGrip);

      // Silver tripod/accessory socket on side of carbon grip
      const gripMount = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.068, 0.068, 0.04, 24)).rotateZ(Math.PI / 2),
        matBrushedSilver
      );
      gripMount.position.set(-1.32, -0.14, bodyD / 2 + 0.16);
      this.group.add(gripMount);
    }

    // ── 7. Bottom Baseplate Details ────────────────────────────────────
    const baseY = c.hasFormula1CarbonKit ? bodyBottomY - 0.155 : bodyBottomY + 0.016;

    const bottomTex = this.track(createBottomPlateTexture(c.bottomTextColor));
    const bottomDecal = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(2.38, 0.64)),
      this.track(new THREE.MeshBasicMaterial({ map: bottomTex, transparent: true }))
    );
    bottomDecal.rotation.x = Math.PI / 2;
    bottomDecal.position.set(0, baseY - 0.002, 0);
    this.group.add(bottomDecal);

    const tripodOuter = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.088, 0.088, 0.022, 32)),
      matBrushedSilver
    );
    tripodOuter.position.set(0.26, baseY, 0.02);
    this.group.add(tripodOuter);

    const tripodInner = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.052, 0.052, 0.026, 24)),
      this.track(new THREE.MeshBasicMaterial({ color: 0x050507 }))
    );
    tripodInner.position.set(0.26, baseY - 0.001, 0.02);
    this.group.add(tripodInner);

    if (!c.hasFormula1CarbonKit) {
      const latch = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.11, 0.024, 0.28)),
        matBrushedSilver
      );
      latch.position.set(-0.22, baseY, 0.02);
      this.group.add(latch);

      [-0.06, 0, 0.06].forEach((pz) => {
        const pin = new THREE.Mesh(
          this.track(new THREE.CylinderGeometry(0.022, 0.022, 0.022, 16)),
          matGoldContact
        );
        pin.position.set(1.06, baseY, pz);
        this.group.add(pin);
      });
    }

    this.applyApertureVisual(this.currentAperture);
    this.applyLcdTiltVisual(this.currentLcdTiltDeg);
  }

  public setAperture(fStop: number): void {
    this.targetAperture = THREE.MathUtils.clamp(fStop, this.cfg.minAperture, 16.0);
  }

  public setLcdTilt(degrees: number): void {
    this.targetLcdTiltDeg = THREE.MathUtils.clamp(degrees, 0, 85);
  }

  private applyApertureVisual(fStop: number): void {
    const min = this.cfg.minAperture;
    const t = THREE.MathUtils.clamp(
      (Math.log2(fStop) - Math.log2(min)) / (Math.log2(16) - Math.log2(min)),
      0,
      1
    );

    const bladeRotation = THREE.MathUtils.lerp(0.04, 0.56, t);
    for (const blade of this.apertureBlades) {
      blade.rotation.z = bladeRotation;
    }

    if (this.apertureRingGroup) {
      this.apertureRingGroup.rotation.z = t * 0.62;
    }
  }

  private applyLcdTiltVisual(degrees: number): void {
    if (this.lcdPivot) {
      this.lcdPivot.rotation.x = THREE.MathUtils.degToRad(degrees);
    }
  }

  public update(delta: number, elapsed: number): void {
    const smooth = 1 - Math.exp(-8 * delta);

    if (Math.abs(this.targetAperture - this.currentAperture) > 0.002) {
      this.currentAperture = THREE.MathUtils.lerp(this.currentAperture, this.targetAperture, smooth);
      this.applyApertureVisual(this.currentAperture);
    }

    if (Math.abs(this.targetLcdTiltDeg - this.currentLcdTiltDeg) > 0.02) {
      this.currentLcdTiltDeg = THREE.MathUtils.lerp(
        this.currentLcdTiltDeg,
        this.targetLcdTiltDeg,
        smooth
      );
      this.applyLcdTiltVisual(this.currentLcdTiltDeg);
    }

    this.group.position.y = Math.sin(elapsed * 0.85) * 0.018;
  }

  public dispose(): void {
    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables.length = 0;
  }
}
