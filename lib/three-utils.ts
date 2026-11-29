import * as THREE from "three";

export function createWoodMaterial(color: number = 0x3d362e) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
    metalness: 0.05,
    flatShading: false,
  });
}

export function createMetalMaterial(color: number = 0x7a7268) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.3,
    metalness: 0.85,
  });
}

export function createFabricMaterial(color: number, roughness = 0.9) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
}

export function createHangerGeometry() {
  const group = new THREE.Group();

  // Main hanger curve
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 0, 0),
    new THREE.Vector3(-0.15, 0.02, 0),
    new THREE.Vector3(-0.08, 0.05, 0),
    new THREE.Vector3(0, 0.06, 0),
    new THREE.Vector3(0.08, 0.05, 0),
    new THREE.Vector3(0.15, 0.02, 0),
    new THREE.Vector3(0.18, 0, 0),
  ]);

  const tubeGeometry = new THREE.TubeGeometry(curve, 32, 0.006, 8, false);
  group.add(new THREE.Mesh(tubeGeometry));

  // Hook
  const hookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.06, 0),
    new THREE.Vector3(0, 0.1, 0),
    new THREE.Vector3(0.02, 0.12, 0),
    new THREE.Vector3(0.04, 0.11, 0),
  ]);
  const hookGeometry = new THREE.TubeGeometry(hookCurve, 16, 0.005, 8, false);
  group.add(new THREE.Mesh(hookGeometry));

  // Cross bar (for pants)
  const crossBarGeometry = new THREE.CylinderGeometry(0.004, 0.004, 0.12, 8);
  crossBarGeometry.rotateZ(Math.PI / 2);
  const crossBar = new THREE.Mesh(crossBarGeometry);
  crossBar.position.set(0, -0.02, 0);
  group.add(crossBar);

  // Shoulder notches
  const notchGeometry = new THREE.ConeGeometry(0.008, 0.015, 4);
  notchGeometry.rotateX(-Math.PI / 2);
  [-0.14, 0.14].forEach((x) => {
    const notch = new THREE.Mesh(notchGeometry);
    notch.position.set(x, 0.01, 0);
    group.add(notch);
  });

  return group;
}

export function createClothingGeometry(type: "shirt" | "dress" | "jacket" | "pants" | "tshirt" | "undergarment" | "jewelry" | "saree" | "suit") {
  const group = new THREE.Group();

  switch (type) {
    case "shirt": {
      // Body
      const bodyGeometry = new THREE.BoxGeometry(0.28, 0.3, 0.06);
      const body = new THREE.Mesh(bodyGeometry);
      body.position.y = -0.05;
      group.add(body);

      // Sleeves
      const sleeveGeometry = new THREE.BoxGeometry(0.06, 0.22, 0.05);
      [-0.17, 0.17].forEach((x) => {
        const sleeve = new THREE.Mesh(sleeveGeometry);
        sleeve.position.set(x, -0.1, 0);
        sleeve.rotation.z = Math.PI / 6;
        group.add(sleeve);
      });

      // Collar
      const collarGeometry = new THREE.BoxGeometry(0.12, 0.02, 0.07);
      const collar = new THREE.Mesh(collarGeometry);
      collar.position.set(0, 0.12, 0.02);
      group.add(collar);
      break;
    }

    case "dress": {
      // Bodice
      const bodiceGeometry = new THREE.BoxGeometry(0.24, 0.2, 0.05);
      const bodice = new THREE.Mesh(bodiceGeometry);
      bodice.position.y = 0.1;
      group.add(bodice);

      // Skirt (flared)
      const skirtGeometry = new THREE.ConeGeometry(0.28, 0.5, 8, 1, true);
      const skirt = new THREE.Mesh(skirtGeometry);
      skirt.position.y = -0.15;
      group.add(skirt);

      // Straps
      const strapGeometry = new THREE.BoxGeometry(0.02, 0.12, 0.03);
      [-0.09, 0.09].forEach((x) => {
        const strap = new THREE.Mesh(strapGeometry);
        strap.position.set(x, 0.18, 0.01);
        group.add(strap);
      });
      break;
    }

    case "jacket": {
      // Body (boxier)
      const bodyGeometry = new THREE.BoxGeometry(0.32, 0.38, 0.07);
      const body = new THREE.Mesh(bodyGeometry);
      body.position.y = -0.02;
      group.add(body);

      // Sleeves
      const sleeveGeometry = new THREE.BoxGeometry(0.07, 0.3, 0.06);
      [-0.195, 0.195].forEach((x) => {
        const sleeve = new THREE.Mesh(sleeveGeometry);
        sleeve.position.set(x, -0.08, 0);
        sleeve.rotation.z = Math.PI / 8;
        group.add(sleeve);
      });

      // Lapels
      const lapelGeometry = new THREE.BoxGeometry(0.08, 0.18, 0.02);
      [-0.12, 0.12].forEach((x) => {
        const lapel = new THREE.Mesh(lapelGeometry);
        lapel.position.set(x, 0.05, 0.04);
        lapel.rotation.y = x > 0 ? -0.3 : 0.3;
        group.add(lapel);
      });
      break;
    }

    case "pants": {
      // Waist
      const waistGeometry = new THREE.BoxGeometry(0.2, 0.06, 0.05);
      const waist = new THREE.Mesh(waistGeometry);
      waist.position.y = 0.18;
      group.add(waist);

      // Legs
      const legGeometry = new THREE.BoxGeometry(0.09, 0.45, 0.05);
      [-0.055, 0.055].forEach((x) => {
        const leg = new THREE.Mesh(legGeometry);
        leg.position.set(x, -0.08, 0);
        group.add(leg);
      });
      break;
    }

    case "tshirt": {
      // Body (relaxed fit)
      const bodyGeometry = new THREE.BoxGeometry(0.3, 0.35, 0.06);
      const body = new THREE.Mesh(bodyGeometry);
      body.position.y = -0.02;
      group.add(body);

      // Sleeves (short)
      const sleeveGeometry = new THREE.BoxGeometry(0.06, 0.14, 0.05);
      [-0.18, 0.18].forEach((x) => {
        const sleeve = new THREE.Mesh(sleeveGeometry);
        sleeve.position.set(x, 0.08, 0);
        group.add(sleeve);
      });

      // Crew neck
      const neckGeometry = new THREE.TorusGeometry(0.08, 0.015, 8, 16);
      const neck = new THREE.Mesh(neckGeometry);
      neck.position.set(0, 0.17, 0.02);
      neck.rotation.x = Math.PI / 2;
      group.add(neck);
      break;
    }

    case "undergarment": {
      // Bralette/brief shape - delicate
      const group = new THREE.Group();

      // Bralette cups
      const cupGeometry = new THREE.SphereGeometry(0.07, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
      [-0.07, 0.07].forEach((x) => {
        const cup = new THREE.Mesh(cupGeometry);
        cup.position.set(x, 0.02, 0.02);
        cup.rotation.x = -Math.PI / 2;
        cup.scale.set(1, 0.7, 0.5);
        group.add(cup);
      });

      // Band
      const bandGeometry = new THREE.TorusGeometry(0.1, 0.01, 8, 16);
      const band = new THREE.Mesh(bandGeometry);
      band.position.set(0, -0.04, 0);
      band.rotation.x = Math.PI / 2;
      group.add(band);

      // Straps
      const strapGeometry = new THREE.BoxGeometry(0.01, 0.08, 0.01);
      [-0.07, 0.07].forEach((x) => {
        const strap = new THREE.Mesh(strapGeometry);
        strap.position.set(x, 0.05, 0.01);
        group.add(strap);
      });

      return group;
    }

    case "jewelry": {
      // Necklace displayed on a bust form
      const group = new THREE.Group();

      // Simple bust form
      const bustGeometry = new THREE.ConeGeometry(0.12, 0.25, 16);
      const bust = new THREE.Mesh(bustGeometry);
      bust.position.y = -0.05;
      group.add(bust);

      // Necklace chains (multiple layers)
      const chainGeometry = new THREE.TorusGeometry(0.1, 0.003, 8, 32);
      [0.08, 0.11, 0.14].forEach((radius, i) => {
        const chain = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.002 + i * 0.001, 8, 32),
          new THREE.MeshStandardMaterial({ color: 0xc9a841, roughness: 0.2, metalness: 0.9 })
        );
        chain.position.y = 0.06 + i * 0.02;
        chain.rotation.x = Math.PI / 2;
        group.add(chain);
      });

      // Pendant
      const pendantGeometry = new THREE.SphereGeometry(0.015, 8, 8);
      const pendant = new THREE.Mesh(pendantGeometry);
      pendant.position.set(0, 0.02, 0.1);
      group.add(pendant);

      return group;
    }

    case "saree": {
      // Saree draped on a form
      const group = new THREE.Group();

      // Pleated portion (front)
      const pleatGeometry = new THREE.BoxGeometry(0.18, 0.4, 0.03);
      for (let i = 0; i < 6; i++) {
        const pleat = new THREE.Mesh(pleatGeometry);
        pleat.position.set(0, 0.1 - i * 0.07, 0.02 + i * 0.005);
        pleat.rotation.x = -0.1;
        group.add(pleat);
      }

      // Pallu (draped over shoulder)
      const palluGeometry = new THREE.BoxGeometry(0.25, 0.3, 0.02);
      const pallu = new THREE.Mesh(palluGeometry);
      pallu.position.set(-0.15, 0.25, 0);
      pallu.rotation.z = -0.3;
      pallu.rotation.y = 0.2;
      group.add(pallu);

      // Blouse suggestion (simple form)
      const blouseGeometry = new THREE.BoxGeometry(0.2, 0.15, 0.05);
      const blouse = new THREE.Mesh(blouseGeometry);
      blouse.position.set(0, 0.32, 0.01);
      group.add(blouse);

      return group;
    }

    case "suit": {
      // Jacket on hanger
      const group = new THREE.Group();

      // Jacket body
      const jacketBody = new THREE.BoxGeometry(0.34, 0.38, 0.07);
      const jacket = new THREE.Mesh(jacketBody);
      jacket.position.y = 0.02;
      group.add(jacket);

      // Sleeves
      const sleeveGeometry = new THREE.BoxGeometry(0.07, 0.32, 0.06);
      [-0.205, 0.205].forEach((x) => {
        const sleeve = new THREE.Mesh(sleeveGeometry);
        sleeve.position.set(x, -0.06, 0);
        sleeve.rotation.z = Math.PI / 8;
        group.add(sleeve);
      });

      // Lapels
      const lapelGeometry = new THREE.BoxGeometry(0.09, 0.2, 0.02);
      [-0.13, 0.13].forEach((x) => {
        const lapel = new THREE.Mesh(lapelGeometry);
        lapel.position.set(x, 0.1, 0.04);
        lapel.rotation.y = x > 0 ? -0.35 : 0.35;
        group.add(lapel);
      });

      // Trousers (folded over hanger bar)
      const trouserGeometry = new THREE.BoxGeometry(0.28, 0.08, 0.12);
      const trousers = new THREE.Mesh(trouserGeometry);
      trousers.position.set(0, -0.2, 0);
      group.add(trousers);

      return group;
    }
  }

  return group;
}

export function createRackFrameGeometry(config: {
  width: number;
  height: number;
  depth: number;
}) {
  const { width, height, depth } = config;
  const group = new THREE.Group();
  const thickness = 0.04;

  // Vertical posts (4 corners)
  const postGeometry = new THREE.BoxGeometry(thickness, height, thickness);
  const positions = [
    [-width / 2, 0, -depth / 2],
    [width / 2, 0, -depth / 2],
    [-width / 2, 0, depth / 2],
    [width / 2, 0, depth / 2],
  ];

  positions.forEach(([x, y, z]) => {
    const post = new THREE.Mesh(postGeometry);
    post.position.set(x, y + height / 2, z);
    group.add(post);
  });

  // Top horizontal bars (front/back)
  const topBarGeometry = new THREE.BoxGeometry(width, thickness, thickness);
  [-depth / 2, depth / 2].forEach((z) => {
    const bar = new THREE.Mesh(topBarGeometry);
    bar.position.set(0, height - thickness / 2, z);
    group.add(bar);
  });

  // Side horizontal bars (top)
  const sideBarGeometry = new THREE.BoxGeometry(thickness, thickness, depth);
  [-width / 2, width / 2].forEach((x) => {
    const bar = new THREE.Mesh(sideBarGeometry);
    bar.position.set(x, height - thickness / 2, 0);
    group.add(bar);
  });

  // Bottom shelf
  const shelfGeometry = new THREE.BoxGeometry(width - thickness * 2, thickness, depth - thickness * 2);
  const shelf = new THREE.Mesh(shelfGeometry);
  shelf.position.set(0, thickness / 2, 0);
  group.add(shelf);

  // Middle support bars (front/back)
  const midHeight = height * 0.5;
  const midBarGeometry = new THREE.BoxGeometry(width, thickness * 0.6, thickness * 0.6);
  [-depth / 2, depth / 2].forEach((z) => {
    const bar = new THREE.Mesh(midBarGeometry);
    bar.position.set(0, midHeight, z);
    group.add(bar);
  });

  return group;
}

export function createGroundPlane(size: number = 10) {
  const geometry = new THREE.PlaneGeometry(size, size);
  return geometry;
}

export function createShadowMesh() {
  const geometry = new THREE.PlaneGeometry(0.5, 0.15);
  const material = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.001;
  return mesh;
}