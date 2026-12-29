import { letteringUrl } from "../deliverables";
import type { Section } from "../site-spec";

// Contours are triangulated and bevelled offline. The web and Blender
// readers share the same position, normal, finish and triangle stream.
export async function loadWord(section: Section, signal: AbortSignal) {
  const res = await fetch(letteringUrl("/type/" + section + ".bin", section), {
    signal,
    cache: "no-cache",
  });
  if (!res.ok || !res.body) throw Error("Missing type mesh");
  const stream = res.body.pipeThrough(new DecompressionStream("gzip"));
  const raw = await new Response(stream).arrayBuffer();
  const counts = new Uint32Array(raw, 0, 2);
  const points = new Int16Array(raw, 8, counts[0] * 5);
  const triangles = new Uint16Array(raw, 8 + points.byteLength, counts[1]);
  const vertices = new Float32Array(counts[0] * 3);
  let halfHeight = 0;
  for (let i = 0; i < counts[0]; i++) {
    for (let j = 0; j < 3; j++) vertices[i * 3 + j] = points[i * 5 + j] / 31000;
    halfHeight = Math.max(halfHeight, Math.abs(vertices[i * 3 + 1]));
  }
  return { points, triangles, halfHeight, vertices };
}

export function destinations(
  { vertices: v, triangles: tri }: Awaited<ReturnType<typeof loadWord>>,
  count: number,
) {
  // Distribute the original sculpture samples over actual surface area.
  const weights = new Float32Array(tri.length / 3);
  let area = 0;
  for (let i = 0; i < tri.length; i += 3) {
    const a = 3 * tri[i],
      b = 3 * tri[i + 1],
      c = 3 * tri[i + 2];
    const bx = v[b] - v[a],
      by = v[b + 1] - v[a + 1],
      bz = v[b + 2] - v[a + 2];
    const cx = v[c] - v[a],
      cy = v[c + 1] - v[a + 1],
      cz = v[c + 2] - v[a + 2];
    area += Math.hypot(by * cz - bz * cy, bz * cx - bx * cz, bx * cy - by * cx);
    weights[i / 3] = area;
  }
  let seed = 3723;
  const random = () =>
    ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
  let t = 0;
  const result = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const threshold = (area * (i + random())) / count;
    while (t < weights.length - 1 && weights[t] < threshold) t++;
    const a = 3 * tri[3 * t],
      b = 3 * tri[3 * t + 1],
      c = 3 * tri[3 * t + 2];
    const u = Math.sqrt(random()),
      r = u * random();
    for (let j = 0; j < 3; j++)
      result[i * 4 + j] =
        (1 - u) * v[a + j] + (u - r) * v[b + j] + r * v[c + j];
    result[i * 4 + 3] = random();
  }
  return result;
}
