import { readModel } from "./section-model";
import { vertex, fragment } from "./section-shaders";

const rad = Math.PI / 180;
const bound = (t: number) => Math.max(0, Math.min(t, 1));
const ease = (t: number) => {
  const v = bound(t);
  return v * v * (3 - 2 * v);
};
const mix = (a: number, b: number, v: number) => a + (b - a) * v;

// Horizontal orbit, distance from the central axis, elevation, bank,
// lens and principal point. Switch to the themed model above the lobby.
const orbit = [
  [24.14, 5.63, -0.86, 1.8, 18.6, -0.085],
  [53, 8.75, 1.66, -7, 19, -0.195],
  [92, 10.55, 5.53, -13, 18.4, -0.212],
  [157, 7.3, 3.6, 8, 18, -0.1],
];
function track(u: number) {
  const t = Math.min(orbit.length - 1, u * (14 / 6));
  const i = Math.min(orbit.length - 2, Math.floor(t)),
    f = t - i;
  return orbit[i].map((b, j) => {
    const a = orbit[Math.max(0, i - 1)][j],
      c = orbit[i + 1][j],
      d = orbit[Math.min(orbit.length - 1, i + 2)][j];
    return (
      mix(b, c, ease(f)) + 0.5 * f * (1 - f) * ((1 - f) * (c - a) - f * (d - b))
    );
  });
}

export type SectionView = {
  draw: (
    index: number,
    travel: number,
    mx: number,
    my: number,
    phone: boolean,
    smallVideo: boolean,
  ) => void;
  dispose: () => void;
};

export async function createView(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
): Promise<SectionView> {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
  if (!gl) throw Error("No hardware view");
  const response = await fetch("/atrium/section.bin", { signal });
  if (!response.ok) throw Error("Missing cross sections");
  const data = await response.arrayBuffer();
  if (signal.aborted) throw Error("Page closed");
  const { buffer, camera, counts, blades } = readModel(data, innerWidth < 740);
  const program = gl.createProgram()!;
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader) ?? "Shader");
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program) ?? "Program");
  gl.useProgram(program);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, buffer, gl.STATIC_DRAW);
  [3, 3, 2].forEach((size, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, 32, i * 12);
  });
  const loc = (name: string) => gl.getUniformLocation(program, name);
  const uni = {
    angle: loc("angle"),
    eye: loc("eye"),
    lens: loc("lens"),
    frame: loc("frame"),
    travel: loc("travel"),
    explode: loc("explode"),
    crop: loc("crop"),
    pass: loc("pass"),
    ratio: loc("ratio"),
    density: loc("density"),
  };
  gl.clearColor(16 / 255, 22 / 255, 23 / 255, 1);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  gl.polygonOffset(1, 2);

  function draw(
    index: number,
    u: number,
    mx: number,
    my: number,
    phone: boolean,
    smallVideo: boolean,
  ) {
    if (!gl) return;
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(1.65, devicePixelRatio, 1750 / width, 1400 / height);
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    const i = Math.round(index) * 10;
    let [x, y, z, ax, ay, az, focal, sx, sy, spin] = camera.subarray(i, i + 10);
    const opening = ease((index - 26) / 21) * (1 - ease((index - 57) / 22));
    const turn = ease(u / 0.47);
    if (u > 0) {
      const [yaw, radius, lift, bank, lens, offset] = track(u);
      const a = yaw * rad;
      x = mix(x, Math.sin(a) * radius, turn);
      y = mix(y, 11.94 - Math.cos(a) * radius, turn);
      z = mix(z, 4.78 + lift, turn);
      ax = mix(ax, Math.PI / 2 - Math.atan2(lift, radius), turn);
      ay = mix(ay, 0, turn);
      az = mix(az, a, turn);
      // Blender applies roll around the local optical axis.
      const b = bank * rad;
      const ca = Math.cos(ax);
      const sa = Math.sin(ax);
      ax = Math.atan2(sa * Math.cos(b), ca);
      ay = Math.asin(-sa * Math.sin(b));
      az += Math.atan2(ca * Math.sin(b), Math.cos(b));
      focal = mix(focal, lens * (phone ? 0.54 : 1.19), turn);
      sx = mix(
        sx,
        phone ? 0 : (offset - 0.062) * Math.min(1, w / h / 1.6),
        turn,
      );
      sy = mix(sy, phone ? -0.11 : 0, turn);
      spin += u * 0.52;
    }
    // Pull above the exposed facade, then dive through its rib cage.
    const rise = ease((index - 23) / 22) * (1 - ease((index - 48) / 19));
    x += rise * 5.25;
    y -= rise * 10.8;
    z += rise * 10;
    focal *= 1 - opening * (phone ? 0.42 : 0.175);
    az += opening * 0.055;
    ax -= rise * 0.296;
    sx -= rise * 0.054;
    const force = Math.max(turn, opening);
    x += mx * force * Math.cos(az) * 0.92;
    y += mx * force * Math.sin(az) * 0.92;
    z += my * force * 0.64;
    az += mx * force * 0.053;
    ax -= my * force * 0.034;
    const aspect = w / h;
    const source = smallVideo ? 1 : 1.6;
    const horizontal = Math.max(1, source / aspect);
    const vertical = Math.max(1, aspect / source);
    const cropOffset = smallVideo
      ? -0.18 * (1 + Math.cos(Math.PI * Math.min(1, index / 87)))
      : 0;
    // Same object-cover fit as the film. Return to the native, uncropped
    // frustum once we're free of the rendered camera.
    gl.uniform3f(
      uni.crop,
      mix(horizontal * (smallVideo ? 1.6 : 1), 1.6 / aspect, turn),
      mix(vertical, 1, turn),
      cropOffset,
    );
    gl.uniform3f(uni.eye, x, y, z);
    gl.uniform3f(uni.angle, ax, ay, az);
    gl.uniform4f(uni.lens, focal, sx, sy, spin);
    gl.uniform1f(uni.travel, u);
    gl.uniform1f(uni.frame, index);
    gl.uniform1f(uni.ratio, Math.max(1, ratio));
    gl.uniform1f(uni.explode, opening);
    gl.uniform1f(uni.density, phone ? 0.84 : 0);
    // Beyond the rotunda, stop submitting the building (no hidden walls).
    const onlyBlades = u > 0.32;
    const drawGroup = (pass: number, mode: number, offset: number) => {
      gl.uniform1i(uni.pass, pass);
      gl.drawArrays(
        mode,
        offset + (onlyBlades ? blades[pass][0] : 0),
        onlyBlades ? blades[pass][1] : counts[pass],
      );
    };
    gl.depthMask(true);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    drawGroup(0, gl.TRIANGLES, 0);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.depthMask(false);
    gl.enable(gl.BLEND);
    if (index < 128) gl.disable(gl.DEPTH_TEST);
    drawGroup(1, gl.LINES, counts[0]);
    drawGroup(2, gl.POINTS, counts[0] + counts[1]);
  }
  return {
    draw,
    dispose() {
      gl.deleteBuffer(vbo);
      gl.deleteProgram(program);
    },
  };
}
