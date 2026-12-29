// The export contains closed cross-sections, before bevels. Expand each ring
// once into faces, construction lines and view-independent surface samples.
const FRAME_COUNT = 160;
const STRIDE = 8;
type Vec = [number, number, number];

export function readModel(raw: ArrayBuffer, compact: boolean) {
  const camera = new Float32Array(raw, 0, FRAME_COUNT * 10);
  const bytes = new DataView(raw);
  let offset = camera.byteLength;
  const faces: number[] = [],
    edges: number[] = [],
    dots: number[] = [];
  const blades = [
    [-1, 0],
    [-1, 0],
    [-1, 0],
  ];
  let seed = 22498;
  const random = () =>
    ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;

  while (offset < raw.byteLength) {
    const kind = bytes.getUint8(offset),
      step = bytes.getUint8(offset + 1);
    const count = bytes.getUint16(offset + 2, true),
      order = bytes.getUint16(offset + 4, true);
    offset += 6;
    const points: Vec[] = [];
    const center = [0, 0, 0];
    for (let i = 0; i < count; i++) {
      const point: Vec = [
        bytes.getInt16(offset, true) * 0.001,
        bytes.getInt16(offset + 2, true) * 0.001,
        bytes.getInt16(offset + 4, true) * 0.001,
      ];
      for (let k = 0; k < 3; k++) center[k] += point[k] / count;
      points.push(point);
      offset += 6;
    }
    // These records form one contiguous range per pass in the Blender export.
    if (kind === 7)
      [faces, edges, dots].forEach((list, k) => {
        if (blades[k][0] < 0) blades[k][0] = list.length / STRIDE;
      });
    const attribute = kind === 7 ? order : random();
    function put(list: number[], v: Vec) {
      list.push(
        v[0],
        v[1],
        v[2],
        center[0],
        center[1],
        center[2],
        kind,
        attribute,
      );
    }
    if (kind === 8) {
      for (const pt of points) put(dots, pt);
      continue;
    }
    if (kind === 4 && Math.abs(center[0]) > 15) continue;
    if (
      kind === 2 &&
      center[2] > 10 &&
      center[2] < 14 &&
      order === 0 &&
      attribute < 0.66
    )
      continue;
    function edge(a: number, b: number) {
      put(edges, points[a]);
      put(edges, points[b]);
    }
    function triangle(a: number, b: number, c: number) {
      put(faces, points[a]);
      put(faces, points[b]);
      put(faces, points[c]);
    }
    function sample(a: number, b: number, c: number) {
      const p = points[a],
        q = points[b],
        r = points[c];
      const x = q[0] - p[0],
        y = q[1] - p[1],
        z = q[2] - p[2];
      const u = r[0] - p[0],
        v = r[1] - p[1],
        w = r[2] - p[2];
      const density =
        kind === 7
          ? 84
          : kind === 6
            ? 51
            : kind === 4
              ? 12
              : kind === 8
                ? 1
                : 17;
      const area = Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u);
      const samples = Math.floor(
        Math.min(320, area * density) * (compact ? 0.45 : 1) + random(),
      );
      for (let j = 0; j < samples; j++) {
        const g = random(),
          h = random();
        put(dots, [
          p[0] + g * x + h * u,
          p[1] + g * y + h * v,
          p[2] + g * z + h * w,
        ]);
      }
    }
    for (let i = 0; i < count - step; i += step) {
      for (let j = 0; j < step; j++) {
        const a = i + j,
          b = i + ((j + 1) % step),
          c = b + step,
          d = a + step;
        triangle(a, b, c);
        triangle(a, c, d);
        if (
          (kind === 6 && j === 0) ||
          (kind === 7 && i === 8) ||
          (kind === 4 && j === 0) ||
          (![4, 6, 7].includes(kind) && (j === 0 || j === 1))
        )
          sample(a, b, d);
        if (kind === 6) {
          if (j === 0 || j === 3) edge(a, d);
          if (i % (step * 12) === 0) edge(a, b);
        } else if (kind === 7) {
          if (i === step) edge(a, b);
          if (j % 2 === 1) edge(a, d);
        } else if (kind !== 4) {
          edge(a, b);
          edge(a, d);
          edge(c, d);
        }
      }
    }
    const end = count - step;
    for (let j = 1; j < step - 1; j++) {
      triangle(0, j + 1, j);
      triangle(end, end + j, end + j + 1);
    }
    if (kind === 4 || kind === 7) {
      sample(end, end + 1, end + step - 1);
      if (kind === 4) {
        edge(end, end + 1);
        edge(end, end + 3);
      }
    }
    if (kind === 7)
      [faces, edges, dots].forEach((list, k) => {
        blades[k][1] = list.length / STRIDE - blades[k][0];
      });
  }
  // One interleaved buffer, three draw calls. No mesh mutation on scroll.
  const buffer = new Float32Array(faces.length + edges.length + dots.length);
  buffer.set(faces);
  buffer.set(edges, faces.length);
  buffer.set(dots, faces.length + edges.length);
  return {
    buffer,
    camera,
    blades,
    counts: [
      faces.length / STRIDE,
      edges.length / STRIDE,
      dots.length / STRIDE,
    ],
  };
}
