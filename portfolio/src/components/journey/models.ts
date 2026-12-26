import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

type Point = [number, number, number];
const half = Math.PI / 2;
const ink = 0x15334a,
  white = 0xfff5dc,
  teal = 0x14777b,
  wood = 0x98502e,
  gold = 0xf4b339,
  red = 0xd64b25;
const greens = [0x347839, 0x98b534, 0x14603f, 0x54972f];

// Bake the static parts of each miniature into a single vertex-coloured mesh.
class Kit {
  private parts: T.BufferGeometry[] = [];
  add(geo: T.BufferGeometry, hex: number, pos: Point, rot: Point = [0, 0, 0]) {
    const part = geo.index ? geo.toNonIndexed() : geo;
    part
      .applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)))
      .translate(...pos);
    const color = new T.Color(hex);
    const count = part.getAttribute("position").count;
    const rgb = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) color.toArray(rgb, i * 3);
    part.setAttribute("color", new T.BufferAttribute(rgb, 3));
    part.deleteAttribute("uv");
    this.parts.push(part);
  }
  box(size: Point, hex: number, pos: Point, r = 0, rot?: Point) {
    this.add(
      r ? new RoundedBoxGeometry(...size, 1, r) : new T.BoxGeometry(...size),
      hex,
      pos,
      rot,
    );
  }
  ball(size: Point, hex: number, pos: Point, rot?: Point) {
    this.add(new T.SphereGeometry(1, 12, 9).scale(...size), hex, pos, rot);
  }
  cylinder(
    radius: number,
    h: number,
    hex: number,
    pos: Point,
    rot?: Point,
    bottom = radius,
    n = 32,
  ) {
    this.add(new T.CylinderGeometry(radius, bottom, h, n), hex, pos, rot);
  }
  rod(a: Point, b: Point, r: number, hex: number) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b);
    const delta = end.clone().sub(start);
    const shaft = new T.CylinderGeometry(r, r, delta.length(), 8);
    shaft.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        delta.normalize(),
      ),
    );
    this.add(shaft, hex, start.lerp(end, 0.5).toArray());
  }
  ring(r: number, t: number, color: number, pos: Point, rot?: Point) {
    this.add(new T.TorusGeometry(r, t, 10, 64), color, pos, rot);
  }
  bake() {
    const geometry = mergeGeometries(this.parts);
    for (const part of this.parts) part.dispose();
    this.parts = [];
    const mesh = new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.8,
        side: T.DoubleSide,
      }),
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }
}
function plinth(surface: number, rim: number) {
  const k = new Kit();
  k.cylinder(2.94, 0.16, ink, [0, -0.38, 0], undefined, 2.8, 96);
  k.cylinder(3, 0.29, rim, [0, -0.195, 0], undefined, 2.94, 96);
  k.cylinder(3, 0.08, surface, [0, -0.04, 0], undefined, 3, 96);
  k.ring(2.953, 0.022, gold, [0, -0.327, 0], [half, 0, 0]);
  return k;
}

function* palm(k: Kit, x: number, z: number, h: number, lean: number) {
  const trunk = (t: number): Point => [
    x + lean * (t * 1.7 - t * t * 0.7),
    0.12 + t * h,
    z + 0.23 * t * t,
  ];
  for (let j = 0; j < 13; j++)
    k.rod(
      trunk(j / 13),
      trunk((j + 1) / 13),
      0.096 - (0.038 * j) / 13,
      j % 3 === 0 ? 0x91542b : 0x71432d,
    );
  const [cx, cy, cz] = trunk(1);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      l = h * (0.36 + 0.055 * Math.sin(i)),
      lift = i % 3 === 0 ? 1.15 : 0.56;
    yield;
    // Each frond has a curved spine and a row of tapered leaflets on either side.
    const spine = (t: number, side = 0, drop = 0): Point => [
      cx + l * (t * Math.cos(a) - side * Math.sin(a)),
      cy + l * (lift * t - 1.04 * t * t - drop),
      cz + l * (t * Math.sin(a) + side * Math.cos(a)),
    ];
    for (let j = 0; j < 9; j++) {
      const t = j / 9,
        w = 0.145 * Math.sin(Math.PI * (t + 0.05));
      k.rod(spine(t), spine(t + 1 / 9), 0.013, 0x688d25);
      for (const s of [-1, 1]) {
        const vertices = [
          ...spine(t - 0.02),
          ...spine(t + 0.14),
          ...spine(t + 0.14, s * w, 0.08),
          ...spine(t + 0.23, s * w * 0.87, 0.11),
        ];
        const geo = new T.BufferGeometry();
        geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
        geo.setIndex([0, 1, 2, 2, 1, 3]);
        geo.computeVertexNormals();
        k.add(geo, greens[(i + (s === 1 ? 1 : 0)) % 4], [0, 0, 0]);
      }
    }
  }
  for (let i = 0; i < 4; i++)
    k.ball([0.105, 0.125, 0.105], 0xc5821f, [
      cx + 0.115 * Math.cos(i * half),
      cy - 0.1,
      cz + 0.115 * Math.sin(i * half),
    ]);
}

function* backwaters() {
  const k = plinth(0x47caca, 0x198d99);
  k.ball([2.66, 0.27, 1.26], 0x99b946, [0, 0.005, -1.17]);
  yield* palm(k, -2, -0.68, 2.8, -0.19);
  yield* palm(k, -1.64, -1.13, 2.25, 0.39);
  yield* palm(k, 1.64, -1.04, 2.95, 0.42);
  for (let i = 0; i < 24; i++) {
    const a = i * 2.4;
    k.ball([0.32, 0.21 + (i % 4) * 0.06, 0.3], greens[i % 4], [
      2.08 * Math.cos(a),
      0.16,
      -1.2 + 0.64 * Math.sin(a),
    ]);
  }
  yield;
  // A tiled verandah on the far bank.
  k.box([1.88, 1.03, 1.08], white, [0.08, 0.79, -1.16]);
  for (const side of [-1, 1]) {
    k.box([2.36, 0.12, 0.96], red, [0.08, 1.48, -1.16 + 0.41 * side], 0, [
      side * 0.49,
      0,
      0,
    ]);
    for (let i = 0; i < 23; i++)
      k.rod(
        [i * 0.1 - 1.02, 1.77, -1.16],
        [i * 0.1 - 1.02, 1.32, -1.16 + side * 0.86],
        0.036,
        i % 2 ? 0xff7138 : 0xdb5022,
      );
    k.box([0.38, 0.47, 0.06], teal, [0.08 + 0.57 * side, 0.83, -0.607]);
    k.rod(
      [0.08 + 0.92 * side, 0.24, -0.43],
      [0.08 + 0.92 * side, 1.31, -0.43],
      0.048,
      wood,
    );
  }
  k.box([0.4, 0.84, 0.05], wood, [0.08, 0.69, -0.604]);
  k.box([2.04, 0.16, 1.42], 0xd79357, [0.08, 0.24, -1]);
  for (let i = 0; i < 58; i++) {
    const x = Math.sin(i * 143.84) * 2.7,
      z = 0.08 + ((i * 73) % 57) / 21;
    if (x * x + z * z < 7.45)
      k.ball(
        [0.07 + (i % 4) * 0.048, 0.009, 0.022],
        i % 3 ? 0xb2f5de : 0x228d9c,
        [x, 0.012, z],
      );
  }
  yield;
  const bank = k.bake();
  yield;
  const b = new Kit();
  // Kettuvallam with a swept wooden hull and ribbed, arched coir roof.
  b.ball([2.02, 0.28, 0.54], 0x452720, [0, 0.12, 0]);
  b.ball([1.89, 0.13, 0.54], 0xbf6d2d, [0, 0.26, 0]);
  for (const s of [-1, 1]) {
    b.rod([s * 1.47, 0.16, 0], [s * 2.13, 0.55, 0], 0.08, 0x562a20);
    b.rod([s * 2.08, 0.49, 0], [s * 2.19, 0.75, 0], 0.055, 0x562a20);
    b.ball([0.065, 0.065, 0.065], gold, [s * 2.19, 0.75, 0]);
  }
  b.box([2.36, 0.56, 0.86], 0xe5a342, [-0.19, 0.6, 0], 0.05);
  for (let i = 0; i < 5; i++) {
    for (const s of [-1, 1]) {
      b.box([0.37, 0.35, 0.04], ink, [-1.1 + i * 0.45, 0.64, s * 0.432], 0.02);
      b.box([0.032, 0.35, 0.05], wood, [-1.1 + i * 0.45, 0.64, s * 0.44]);
    }
  }
  b.add(
    new T.CylinderGeometry(0.52, 0.52, 2.88, 28, 1, false, 0, Math.PI),
    0xf7b950,
    [-0.09, 0.86, 0],
    [0, 0, half],
  );
  for (let i = 0; i <= 14; i++)
    b.add(
      new T.TorusGeometry(0.524, 0.019, 6, 24, Math.PI),
      0x994e23,
      [-1.53 + i * 0.205, 0.86, 0],
      [0, half, 0],
    );
  for (const s of [-1, 1])
    b.rod([1.27, 0.33, s * 0.29], [1.27, 0.88, s * 0.29], 0.027, wood);
  yield;
  const boat = b.bake();
  boat.position.set(0, 0, 1.02);
  return { base: bank, detail: boat };
}

function* radiology() {
  const k = plinth(0x9cdbda, teal);
  // Open bore, inner lining and scanner controls.
  const center: Point = [-0.24, 1.48, -0.77];
  k.box([2.92, 0.77, 1.08], 0xe3f2ed, [-0.24, 0.39, -0.77], 0.16);
  k.ring(1.09, 0.49, 0xfcf7e7, center);
  k.ring(1.09, 0.48, 0xb5d6de, [-0.24, 1.48, -1.06]);
  k.ring(0.825, 0.125, 0x0d728b, [-0.24, 1.48, -0.36]);
  k.ring(0.74, 0.04, 0x38eae6, [-0.24, 1.48, -0.274]);
  k.box([0.44, 0.22, 0.1], ink, [-0.24, 2.72, -0.36], 0.04);
  k.box([0.28, 0.054, 0.06], 0x7df4ca, [-0.24, 2.72, -0.3]);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      k.cylinder(
        0.056,
        0.09,
        [teal, red, gold][i],
        [-0.24 + s * 1.24, 1.34 + i * 0.16, -0.296],
        [half, 0, 0],
      );
  }
  yield;
  k.box([0.87, 0.14, 1.55], ink, [-0.24, 0.09, 1.32], 0.065);
  k.box([0.66, 0.67, 1.32], 0xfbf6e8, [-0.24, 0.46, 1.32], 0.1);
  k.box([0.95, 0.17, 2.84], 0xf4fafa, [-0.24, 0.82, 0.93], 0.07);
  k.box([0.85, 0.13, 2.68], 0x3585ac, [-0.24, 0.95, 0.93], 0.06);
  k.box([0.62, 0.14, 0.42], white, [-0.24, 1.06, 0.14], 0.08);
  // Side monitor with an illustrative trace.
  k.box([1.04, 0.12, 0.77], ink, [1.88, 0.065, 0.43], 0.035);
  k.cylinder(0.072, 1.26, teal, [1.88, 0.66, 0.43]);
  k.box([1.18, 0.86, 0.14], ink, [1.88, 1.5, 0.43], 0.07);
  k.box([1.02, 0.68, 0.02], 0x174964, [1.88, 1.5, 0.506]);
  const trace = [0, 0, 0.05, 0, 0, -0.085, 0.25, -0.18, 0.05, 0, 0, 0.06, 0, 0];
  for (let i = 0; i < trace.length - 1; i++)
    k.rod(
      [1.425 + i * 0.07, 1.5 + trace[i], 0.53],
      [1.495 + i * 0.07, 1.5 + trace[i + 1], 0.53],
      0.014,
      0x5effb9,
    );
  const b = new Kit();
  b.ring(0.55, 0.027, 0x31ece7, [0, 0, 0]);
  yield;
  const beam = b.bake();
  beam.position.set(-0.24, 1.48, -0.12);
  return { base: k.bake(), detail: beam };
}

function* study() {
  const k = plinth(0xffcf79, 0xd07138);
  for (const x of [-1.87, 1.87])
    for (const z of [-1.21, 0.88])
      k.rod([x, 0, z], [x * 0.94, 1.12, z * 0.92], 0.096, wood);
  k.box([4.33, 0.18, 2.67], 0xc06a32, [0, 1.1, -0.15], 0.09);
  k.box([4.32, 0.1, 2.65], 0xffbf69, [0, 1.2, -0.15], 0.045);
  // Laptop and keyboard.
  k.box([1.92, 0.1, 1.26], ink, [-0.12, 1.32, 0], 0.06);
  k.box([1.88, 0.05, 1.22], 0x9ac7ce, [-0.12, 1.37, 0], 0.03);
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 4; j++)
      k.box([0.143, 0.02, 0.107], ink, [
        -0.86 + i * 0.167,
        1.403,
        -0.46 + j * 0.14,
      ]);
  yield;
  k.box([0.52, 0.02, 0.26], 0x6095ac, [-0.12, 1.405, 0.36]);
  k.box([1.92, 1.32, 0.12], ink, [-0.12, 2.01, -0.65], 0.07, [-0.12, 0, 0]);
  k.box(
    [1.75, 1.15, 0.03],
    0xfff7de,
    [-0.12, 2.01, -0.585],
    0.02,
    [-0.12, 0, 0],
  );
  k.box([0.31, 1.15, 0.03], teal, [-0.84, 2.01, -0.56], 0, [-0.12, 0, 0]);
  for (let i = 0; i < 6; i++)
    k.box(
      [i % 3 === 1 ? 0.67 : 1.06, 0.058, 0.03],
      i % 3 ? 0x61808d : red,
      [-0.08, 2.4 - i * 0.147, -0.585 + i * 0.018],
      0.01,
    );
  for (let i = 0; i < 3; i++) {
    const x = 1.45 - i * 0.045;
    k.box(
      [0.86, 0.184, 0.87],
      [teal, red, 0x355890][i],
      [x, 1.34 + i * 0.19, -0.44],
      0.025,
    );
    k.box([0.8, 0.12, 0.88], white, [x + 0.025, 1.34 + i * 0.19, -0.433]);
  }
  yield;
  k.cylinder(0.27, 0.42, red, [-1.57, 1.46, -0.79], undefined, 0.205);
  k.cylinder(0.247, 0.03, wood, [-1.57, 1.675, -0.79]);
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4;
    k.ball(
      [0.11, 0.37, 0.085],
      greens[i % 4],
      [
        -1.57 + 0.19 * Math.cos(a),
        1.91 + (i % 3) * 0.087,
        -0.79 + 0.19 * Math.sin(a),
      ],
      [0, -a, -0.74],
    );
  }
  k.cylinder(0.195, 0.36, teal, [1.46, 1.43, 0.64]);
  k.cylinder(0.163, 0.02, wood, [1.46, 1.61, 0.64]);
  k.ring(0.115, 0.035, teal, [1.665, 1.46, 0.64]);
  k.box([0.72, 0.06, 0.92], white, [-1.49, 1.29, 0.5], 0.02, [0, -0.2, 0]);
  const b = new Kit();
  b.rod([-0.38, 0, 0], [0.33, 0, 0], 0.045, gold);
  b.rod([0.33, 0, 0], [0.42, 0, 0], 0.045, red);
  b.cylinder(0.046, 0.13, ink, [-0.44, 0, 0], [0, 0, -half], 0);
  yield;
  const pencil = b.bake();
  pencil.position.set(-1.52, 1.39, 0.52);
  pencil.rotation.y = -1.24;
  return { base: k.bake(), detail: pencil };
}

export const buildModels = [backwaters, radiology, study];
