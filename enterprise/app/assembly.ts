import { sections, type Section } from "./site-spec";
import { destinations, loadWord } from "./home/glyphs";

// The exported mesh carries a continuous normal and baked visibility at each
// sample. Grid coordinates describe the surface, independent of triangulation.
function decode(data: ArrayBuffer) {
  const src = new DataView(data);
  if (src.getUint32(0) !== 0x41525431) throw Error("Unknown surface");
  let offset = 4;
  const attributes = new Float32Array(12 * Math.floor(data.byteLength / 10));
  const indices = new Uint32Array(6 * Math.floor(data.byteLength / 10));
  let start = 0,
    vc = 0,
    ic = 0;
  function word() {
    const value = src.getUint16(offset, true);
    offset += 2;
    return value;
  }
  function signed(n: number) {
    const value = src.getInt16(offset, true);
    offset += 2;
    return value / n;
  }
  function tri(a: number, b: number, c: number) {
    indices[ic++] = start + a;
    indices[ic++] = start + b;
    indices[ic++] = start + c;
  }
  while (offset < data.byteLength) {
    const ns = word(),
      nv = word(),
      material = src.getUint8(offset++),
      closed = src.getUint8(offset++);
    const dx = signed(1000),
      dy = signed(1000),
      dz = signed(1000);
    for (let j = 0; j < ns; j++) {
      for (let k = 0; k < nv; k++) {
        attributes[vc++] = signed(5000);
        attributes[vc++] = signed(5000);
        attributes[vc++] = signed(5000);
        attributes[vc++] = dx;
        attributes[vc++] = dy;
        attributes[vc++] = dz;
        attributes[vc++] = material;
        for (let c = 0; c < 3; c++)
          attributes[vc++] = src.getInt8(offset++) / 127;
        attributes[vc++] = src.getUint8(offset++) / 255;
        attributes[vc++] = j * 256 + k;
        if (j === ns - 1 && !closed) continue;
        const next = ((j + 1) % ns) * nv,
          other = (k + 1) % nv,
          a = j * nv + k,
          b = j * nv + other;
        tri(a, b, next + other);
        tri(a, next + other, next + k);
      }
    }
    if (!closed) {
      const end = (ns - 1) * nv;
      for (let k = 1; k < nv - 1; k++) {
        tri(0, k + 1, k);
        tri(end, end + k, end + k + 1);
      }
    }
    start += ns * nv;
  }
  return {
    attributes: attributes.subarray(0, vc),
    indices: indices.subarray(0, ic),
  };
}

// Match tiltWord() and projectWord() below, including the outer bevel.
// Perspective changes the outermost vertex as the word rotates.
const wordPerspective = 0.192;
function projectedEdge(
  vertices: Float32Array,
  side: -1 | 1,
  yaw: number,
  pitch: number,
  roll: number,
) {
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw);
  const cp = Math.cos(pitch),
    sp = Math.sin(pitch);
  const cr = Math.cos(roll),
    sr = Math.sin(roll);
  let edge = -Infinity;
  for (let i = 0; i < vertices.length; i += 3) {
    const x = vertices[i],
      y = vertices[i + 1],
      z = vertices[i + 2];
    const py = cp * y - sp * z,
      pz = sp * y + cp * z;
    const px = cy * x - sy * pz;
    const depth = sy * x + cy * pz;
    edge = Math.max(
      edge,
      (side * (cr * px - sr * py)) / (1 - depth * wordPerspective),
    );
  }
  return side * edge;
}
const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec3 drift;
layout(location=2) in float finish;
layout(location=3) in vec3 surfaceNormal;
layout(location=4) in vec2 detail;
layout(location=5) in vec4 glyph;
uniform float formation;
uniform float dotSize;
uniform float cloud;
out vec2 casting;
uniform vec4 wordView;
uniform vec3 bearing;
out vec3 objectPoint;
uniform vec4 pose;
uniform vec4 view;
uniform float assembly;
out vec3 position;
out vec3 normal;
out vec2 grid;
out float visibility;
flat out float metal;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 turn(vec3 p){
  p.xy=rot(-pose.x)*p.xy;
  p.yz=rot(pose.y)*p.yz;
  p.xz=rot(pose.z)*p.xz;
  return p;
}
vec3 tiltWord(vec3 p){
  p.yz=rot(bearing.y)*p.yz;
  p.xz=rot(bearing.x)*p.xz;
  p.xy=rot(bearing.z)*p.xy;
  return p;
}
vec4 projectWord(vec3 p){
  float w=1.-p.z*${wordPerspective};
  return vec4(p.xy*wordView.xy+wordView.zw*w,-p.z,w);
}
void main(){
 objectPoint=point;
 if(cloud>1.5){
   normal=tiltWord(surfaceNormal);
   objectPoint=point/31000.;
   position=tiltWord(objectPoint);
   gl_Position=projectWord(position);
   metal=finish;
   casting=vec2(0.);
   visibility=1.;
   grid=vec2(0.);
   gl_PointSize=1.;
   return;
 }
 vec3 p=turn(point+drift*assembly);
 position=p;
 normal=turn(surfaceNormal);
 grid=vec2(floor(detail.y/256.),mod(detail.y,256.));
 visibility=mix(detail.x,1.,assembly*.28);
 metal=finish;
 float d=pose.w+p.y;
 gl_Position=vec4(p.xz*view.xy+view.zw*d,d*1.01-.3,d);
 casting=vec2(0.);
 gl_PointSize=1.;
 if(cloud>.5){
   vec3 start=gl_Position.xyz/d;
   // The leading letters settle while the far edge still describes the CAD form.
   float delay=.48*clamp(glyph.x*.5+.5,0.,1.)+.045*glyph.w;
   float f=smoothstep(.065+delay,.475+delay,formation);
   float spread=sin(3.14159265*f);
   vec4 projected=projectWord(tiltWord(glyph.xyz));
   vec3 end=projected.xyz/projected.w;
   vec2 at=mix(start.xy,end.xy,f);
   at+=spread*vec2(.055*sin(point.y*2.+glyph.w),.13*sin(3.*point.x+glyph.w*.5));
   gl_Position=vec4(at,mix(start.z,end.z,f),1.);
   gl_PointSize=mix(dotSize*.59,dotSize,f);
   casting=vec2(glyph.z,glyph.w);
 }
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 position;
in vec3 normal;
in vec2 grid;
in float visibility;
flat in float metal;
out vec4 color;
uniform float scan;
uniform float hidden;
uniform vec4 pose;
uniform float px;
uniform float theme;
uniform float formation,cloud;
in vec2 casting;
uniform sampler2D environment;
in vec3 objectPoint;
uniform vec3 shading;
uniform vec2 studio;
const vec3 teal=vec3(77.,144.,136.)/255.;
const vec3 ivory=vec3(243.,242.,236.)/255.;
const vec3 charcoal=vec3(25.,30.,32.)/255.;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 probe(vec3 r,float level){
 r.yz=rot(-studio.y)*r.yz;
 r.xy=rot(studio.x)*r.xy;
 vec2 st=vec2(.5-atan(r.y,r.x)/6.2831853,.5-asin(clamp(r.z,-1.,1.))/3.14159265);
 return exp2(textureLod(environment,st,level).rgb*5.)-1.;
}
vec3 grade(vec3 radiance){
 vec3 x=max(radiance,vec3(0.));
 vec3 film=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 return pow(clamp(film,0.,1.),vec3(.46));
}
void main(){
 if(cloud>.5){
    // Only the region beneath the copy is veiled. CAD stays independently lit.
    float along=shading.x>0.?gl_FragCoord.x:shading.y-gl_FragCoord.x;
    float clear=shading.x==0.?smoothstep(.48,.597,gl_FragCoord.y/shading.z):smoothstep(.43,.746,along/shading.y);
    float exposure=mix(.31,.94,clear);
    if(cloud<1.5){
       float r=length(gl_PointCoord-.5);
       if(r>.5)discard;
       float a=smoothstep(.015,.21,formation)*(1.-smoothstep(.26,.50,r))*(1.-smoothstep(.63,.95,formation));
       color=vec4(mix(teal,ivory,casting.y*.85),a*mix(1.,exposure,formation));
       return;
    }
    vec3 n=normalize(normal);
    vec3 view=normalize(vec3(0.,0.,5.2)-position);
    vec3 r=reflect(-view,n);
    vec3 q=objectPoint;
    float grain=fract(sin(dot(floor(gl_FragCoord.xy*vec2(.18,1.)),vec2(12.152,56.12)))*42742.);
    // A narrow strip light grazes both bevels. The broad overhead reflection
    // moves across a brushed graphite face as the camera changes bearing.
    float t=.56*q.x+.97*q.y+.46*r.x+.34*r.y;
    float wash=exp(-pow(abs(t-.12)*2.65,2.))+.63*exp(-abs(t+.61)*5.);
    float key=pow(max(0.,dot(r,normalize(vec3(.33,.54,.71)))),6.);
    float edge=pow(1.-max(dot(n,view),0.),2.);
    float line=exp(-abs(t-.23)*32.);
    vec3 studio=probe(r,1.9);
    vec3 face=charcoal*.51 + teal*(.105+.195*wash)+ivory*(.121*wash+.055*key+.037*line);
    face+=grade(studio*.36)*.11;
    float reflected=pow(.5+.5*cos(5.1*atan(n.x,n.y)+q.x*3.),3.);
    vec3 side=charcoal*.45+teal*(.115+.145*key+.115*reflected)+grade(studio*.35)*(.086+.28*edge);
    float stripe=.5+.5*cos(q.z*560.);
    side*=.91+.09*stripe;
    vec3 bevel=grade(studio*.44)*.69+ivory*(.127+.44*key+.16*edge)+teal*.14;
    vec3 outMetal=metal<.5?face:metal<1.5?bevel:metal<2.5?side:teal*(.61+.42*wash);
    outMetal+=(grain-.5)*.023;
    // Bound even the narrowest speculars wherever the foreground copy can land.
    float ceiling=shading.x==0.?.338:mix(.342,.85,smoothstep(.557,.733,along/shading.y));
    vec3 col=min(mix(vec3(.06,.086,.09),min(outMetal,vec3(.86)),exposure),vec3(ceiling));
    color=vec4(col,smoothstep(.57,.97,formation));
    return;
 }
 vec3 n=normalize(normal);
 vec3 v=normalize(vec3(0.,-pose.w,0.)-position);
 vec3 r=reflect(-v,n);
 float ao=clamp(visibility,0.,1.);
 float fres=pow(max(0.,1.-abs(dot(n,v))),5.);

 vec3 base=metal==2.?vec3(.070,.440,.381):metal==4.?vec3(.73,.73,.69):metal==0.?vec3(.032,.064,.061):vec3(.334,.405,.389);
 float width=metal==4.?3.7:metal==0.?2.15:1.6;
 // Rougher sheets see the low-frequency softboxes. Narrower chamfers pick
 // up the room highlights, with deep occlusion in the blade recesses.
 vec3 spec=probe(r,width);
 vec3 bounce=probe(n,5.1)*base;
 vec3 albedo=mix(base,vec3(.94),fres*.83);
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(11.421,77.32)))*7351.);
 float fill=metal==4.?.47:.081;
 vec3 linear=(spec*albedo*(1.-.42*fill)+bounce*fill)*(.042+.958*pow(ao,1.85));
 linear+=base*(.017+.072*ao)+vec3(.052,.096,.088)*fres*ao;
 vec3 surface=grade(linear*.81)+(grain-.5)*.012;
 // Surface isolines and an occluded pass. Skip subdivisions too fine to resolve.
 vec2 uv=grid/vec2(theme==0.?8.:theme==4.?1.:4.,theme==4.?4.:3.);
 vec2 fw=max(fwidth(uv),vec2(.0001));
 vec2 line=1.-smoothstep(vec2(.0),vec2(.97*px),abs(fract(uv+.5)-.5)/fw);
 line*=1.-smoothstep(vec2(.33),vec2(1.),fw);
 // Flat end caps have a constant axial coordinate. That coordinate does
 // not represent an isoline; in a dense stack it would fill the entire face.
 if(fw.x<.001)line.x=0.;
 if(fw.y<.001)line.y=0.;
 float ink=max(line.x,line.y);
 float cut=scan*7.7-3.85-position.x+.20*position.z;
 float paper=smoothstep(-.09,.11,cut);
 if(hidden>.5){
  if(ink<.19||cut<.0)discard;
  color=vec4(.58,.857,.81,ink*(theme==4.?.012:.057)*paper*(1.-smoothstep(.0,.16,formation)));return;
 }
 vec3 pen=metal==2.?ivory:mix(teal,ivory,.54);
 vec3 cad=vec3(.039,.074,.072)+pen*(.018+.087*ao+.135*fres);
 cad=mix(cad,pen,ink*.78);
 color=vec4(mix(surface,cad,paper)+.87*teal*exp(-abs(cut)*66.),1.-smoothstep(.0,.22,formation));
}`;
const poses: Record<Section, number[]> = {
  ax: [-0.23, 0.18, 0, 0.945],
  education: [-0.47, 0.3, 0, 0.98],
  security: [-0.47, 0.52, 0, 1.1],
  infra: [0.48, 0.48, 0, 1.02],
  advisory: [-0.48, 0.32, 0, 1.06],
  method: [-0.72, 0.265, 0, 1.03],
  about: [0.45, 0.43, 0, 0.98],
  contact: [0.28, 0.34, 0, 0.9],
};
export type Pose = {
  section: Section;
  word?: string;
  formation?: number;
  turn: number;
  tilt: number;
  bank: number;
  open: number;
  cad: number;
  zoom: number;
};
export const initialPose = (section: Section): Pose => ({
  section,
  turn: 0,
  tilt: 0,
  bank: 0,
  open: poses[section][2],
  cad: 0,
  zoom: 1,
});
export async function assemblyView(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  pages: readonly Section[] = sections,
) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) throw Error("WebGL 2 unavailable");
  const program = gl.createProgram()!;
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader) ?? "Shader compilation failed");
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program) ?? "Program link failed");
  const words = new Map<
    Section,
    {
      points: WebGLBuffer;
      index: WebGLBuffer;
      dest: WebGLBuffer;
      count: number;
      halfHeight: number;
      vertices: Float32Array;
    }
  >();
  const meshes = new Map<
    Section,
    { vbo: WebGLBuffer; index: WebGLBuffer; count: number; vertices: number }
  >();
  await Promise.all(
    pages.map(async (section) => {
      const [response, type] = await Promise.all([
        fetch("/objects/" + section + ".bin", { signal }),
        loadWord(section, signal),
      ]);
      if (!response.ok) throw Error("Object unavailable");
      const bytes = await response.arrayBuffer();
      if (signal.aborted) return;
      const verts = decode(bytes);
      const points = gl.createBuffer()!,
        wordIndex = gl.createBuffer()!,
        dest = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, points);
      gl.bufferData(gl.ARRAY_BUFFER, type.points, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wordIndex);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, type.triangles, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, dest);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        destinations(type, verts.attributes.length / 12),
        gl.STATIC_DRAW,
      );
      words.set(section, {
        points,
        index: wordIndex,
        dest,
        count: type.triangles.length,
        halfHeight: type.halfHeight,
        vertices: type.vertices,
      });
      const vbo = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, verts.attributes, gl.STATIC_DRAW);
      const index = gl.createBuffer()!;
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, verts.indices, gl.STATIC_DRAW);
      meshes.set(section, {
        vbo,
        index,
        count: verts.indices.length,
        vertices: verts.attributes.length / 12,
      });
    }),
  );
  const response = await fetch("/objects/studio.bin", { signal });
  if (!response.ok) throw Error("Missing studio");
  const lut = new Uint8Array(await response.arrayBuffer());
  if (lut.length !== 384 * 192 * 3) throw Error("Invalid studio");
  const environment = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, environment);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGB8,
    384,
    192,
    0,
    gl.RGB,
    gl.UNSIGNED_BYTE,
    lut,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );
  gl.generateMipmap(gl.TEXTURE_2D);
  const location = (key: string) => gl.getUniformLocation(program, key);
  const uni = {
    pose: location("pose"),
    view: location("view"),
    open: location("assembly"),
    scan: location("scan"),
    px: location("px"),
    hidden: location("hidden"),
    theme: location("theme"),
    formation: location("formation"),
    cloud: location("cloud"),
    dotSize: location("dotSize"),
    studio: location("studio"),
    word: location("wordView"),
    angle: location("bearing"),
    shading: location("shading"),
  };
  gl.useProgram(program);
  gl.uniform1i(location("environment"), 0);
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  for (let i = 0; i < 5; i++) gl.enableVertexAttribArray(i);
  const plate = canvas.parentElement!;
  const stage = plate.closest(".passage-stage,.detail-story")!;
  const narrow = matchMedia("(max-aspect-ratio:11/10)");
  const draw = (state: Pose, start = 0, end = 1) => {
    const mesh = meshes.get(state.section);
    if (!mesh || !canvas.clientWidth) return;
    const formed = state.word ? (state.formation ?? 0) : 0;
    plate.toggleAttribute("data-type", formed > 0);
    const ratio = Math.min(
      1.8,
      Math.max(1.4, devicePixelRatio),
      (formed ? 1850 : 1450) / canvas.clientWidth,
      1320 / canvas.clientHeight,
    );
    const w = Math.round(canvas.clientWidth * ratio),
      h = Math.round(canvas.clientHeight * ratio);
    if (w !== canvas.width || h !== canvas.height) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    const [yaw, tilt, , scale] = poses[state.section];
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vbo);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.index);
    for (const [i, n, offset] of [
      [0, 3, 0],
      [1, 3, 12],
      [2, 1, 24],
      [3, 3, 28],
      [4, 2, 40],
    ])
      gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, offset);
    gl.uniform1f(uni.formation, formed);
    gl.uniform1f(uni.cloud, 0);
    gl.uniform1f(uni.px, ratio);
    gl.uniform1f(
      uni.theme,
      state.section === "about" ? 4 : state.section === "ax" ? 0 : 1,
    );
    gl.uniform2f(uni.studio, yaw, tilt);
    gl.uniform4f(
      uni.pose,
      yaw + state.turn,
      tilt + state.tilt,
      state.bank,
      9.1,
    );
    const focal =
      2.97 * scale * state.zoom * (1 - 0.15 * Math.max(0, state.open - 0.32));
    let dx = 0,
      dy = 0;
    const modelSpan = plate.clientWidth * ratio;
    if (formed > 0) {
      const model = plate.getBoundingClientRect(),
        frame = canvas.getBoundingClientRect();
      dx = (model.left + model.right - frame.left - frame.right) / frame.width;
      dy = (frame.top + frame.bottom - model.top - model.bottom) / frame.height;
      const sign = narrow.matches
        ? 0
        : state.section === "infra" ||
            state.section === "education" ||
            state.section === "about"
          ? stage.classList.contains("detail-story")
            ? 1
            : -1
          : 1;
      const side = sign || 1;
      const object = words.get(state.section)!;
      const aspect = w / h;
      const width =
        0.7695 *
        Math.min(
          narrow.matches ? 0.943 : 0.919,
          0.625 / ((object.halfHeight + 0.056) * aspect),
        );
      const swing =
        side * (narrow.matches ? 0.205 : 0.305) +
        0.114 * Math.sin(state.turn * 2) +
        (0.81 - formed) * 0.16;
      const pitch = -0.262 + 0.12 * Math.sin(state.tilt * 2.5);
      const roll = side * (0.052 + 0.032 * Math.sin(state.turn));
      gl.uniform3f(uni.angle, swing, pitch, roll);
      // Anchor opposite the copy, measuring the projected edge including the bevel.
      const edge = projectedEdge(object.vertices, side, swing, pitch, roll);
      const offset = side * (1 - 2 * 0.04) - width * edge;
      gl.uniform4f(uni.word, width, width * aspect, offset, 0);
      gl.uniform3f(uni.shading, sign, w, h);
    }
    gl.uniform4f(
      uni.view,
      (focal * modelSpan) / w,
      (focal * modelSpan) / h,
      dx,
      dy,
    );
    gl.uniform1f(uni.open, state.open);
    gl.uniform1f(uni.scan, state.cad);
    if (start > 0 || end < 1) {
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(
        Math.round(start * w),
        0,
        Math.round(end * w) - Math.round(start * w),
        h,
      );
    }
    gl.depthMask(true);
    gl.depthFunc(gl.LESS);
    gl.disable(gl.BLEND);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(uni.hidden, 0);
    if (formed < 0.22) {
      if (formed > 0) {
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(
          gl.SRC_ALPHA,
          gl.ONE_MINUS_SRC_ALPHA,
          gl.ONE,
          gl.ONE_MINUS_SRC_ALPHA,
        );
      }
      gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_INT, 0);
    }
    if (state.cad > 0.05 && formed < 0.16) {
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.depthFunc(gl.GREATER);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.uniform1f(uni.hidden, 1);
      gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_INT, 0);
    }
    if (formed > 0 && state.word) {
      // The occluded CAD pass can now overlap the first particles.
      gl.depthFunc(gl.LESS);
      const type = words.get(state.section)!;
      gl.bindBuffer(gl.ARRAY_BUFFER, type.dest);
      gl.enableVertexAttribArray(5);
      gl.vertexAttribPointer(5, 4, gl.FLOAT, false, 16, 0);
      gl.uniform1f(
        uni.dotSize,
        Math.max(1.75, (modelSpan * 0.85) / Math.sqrt(mesh.vertices)),
      );
      gl.uniform1f(uni.cloud, 1);
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(
        gl.SRC_ALPHA,
        gl.ONE_MINUS_SRC_ALPHA,
        gl.ONE,
        gl.ONE_MINUS_SRC_ALPHA,
      );
      gl.depthMask(true);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      if (formed < 1) gl.drawArrays(gl.POINTS, 0, mesh.vertices);
      gl.disableVertexAttribArray(5);
      if (formed > 0.57) {
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.bindBuffer(gl.ARRAY_BUFFER, type.points);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, type.index);
        gl.vertexAttribPointer(0, 3, gl.SHORT, false, 10, 0);
        gl.vertexAttribPointer(2, 1, gl.BYTE, false, 10, 9);
        gl.vertexAttribPointer(3, 3, gl.BYTE, true, 10, 6);
        gl.disableVertexAttribArray(1);
        gl.disableVertexAttribArray(4);
        gl.uniform1f(uni.cloud, 2);
        if (formed >= 0.97) gl.disable(gl.BLEND);
        gl.drawElements(gl.TRIANGLES, type.count, gl.UNSIGNED_SHORT, 0);
        gl.enableVertexAttribArray(1);
        gl.enableVertexAttribArray(4);
      }
    }
    gl.disable(gl.SCISSOR_TEST);
  };
  return {
    draw,
    dispose() {
      meshes.forEach((m) => {
        gl.deleteBuffer(m.vbo);
        gl.deleteBuffer(m.index);
      });
      words.forEach((t) => {
        gl.deleteBuffer(t.dest);
        gl.deleteBuffer(t.points);
        gl.deleteBuffer(t.index);
      });
      gl.deleteTexture(environment);
      gl.deleteProgram(program);
    },
  };
}
export type AssemblyView = Awaited<ReturnType<typeof assemblyView>>;
