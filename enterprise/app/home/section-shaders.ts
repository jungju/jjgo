// All positions, including the samples, are in the Blender scene's metres.
export const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec3 origin;
layout(location=2) in vec2 meta;
uniform vec3 eye,angle;
uniform vec4 lens; // focal length, sensor shift, rotor azimuth
uniform vec3 crop;
uniform float frame,travel,explode,ratio;
uniform int pass;
out vec3 world;
out vec2 faceUV;
out float distanceToEye;
flat out vec2 material;
const vec3 hub=vec3(0.,11.94,4.78);
const float TAU=6.2831853;
mat2 rot(float a){float s=sin(a), c=cos(a);return mat2(c,s,-s,c);}
void main(){
 vec3 p=point;
 material=meta;
 int n=gl_VertexID%6;
 faceUV=vec2((n==1||n==2||n==4)?1.:0.,(n==2||n>3)?1.:0.);
 float k=meta.x;
 float id=meta.y;
 float u=travel;
 // Disassemble a slice of the canopy, each row of glazing and the floor.
 if(k==6.){
    float level=clamp(-origin.y/6.4,0.,1.);
    p.x*=1.+explode*(.1+.1*level);
    p.y-=explode*(level*level*7.4+.3);
    p.z+=explode*(.08+1.23*level);
    p.xz=rot(explode*.13*(1.-2.*level))*p.xz;
 }else if(k==1.||k==2.){
    float side=sign(origin.x);
    float lift=step(8.1,origin.z);
    p.x+=side*explode*(1.+id*3.);
    p.z+=explode*(lift*5.+.7+id*1.9);
    p.y-=explode*(1.9*id);
 }else if(k==3.||k==10.){
    if(k==10.)p.x+=sign(origin.x)*1.498*smoothstep(80.,109.,frame);
    p.x+=explode*sign(origin.x)*(1.3+id*1.2);
    p.z+=explode*(step(3.6,origin.z)*1.8+id*1.2);
 }else if(k==4.) {
    p.z-=explode*(id*.82+smoothstep(0.,10.,abs(origin.x))*.46);
 }else if(k==5.||k==9.){
    p.z+=explode*step(5.,origin.z)*5.1;
 }else if(k==7.){
    float a=TAU*id/148.;
    float part=smoothstep(0.,.85,u);
    // The interior camera passes the lips of the vanes before orbiting them.
    // The local coordinate of each blade is preserved as it changes station.
    vec3 q=p-origin;
    float phase=u*1.58;
    q.xz=rot(part*(.39*sin(a*3.+phase)+.28*u))*q.xz;
    q.xy=rot(part*(.75*sin(a*2.-phase)))*q.xy;
    vec3 c=origin;
    c.xz*=1.+part*(.4+.153*sin(a*4.+phase));
    c.y+=part*(2.6*sin(a*2.+phase)+1.4*cos(a*3.-phase));
    p=q+c;
    p.xy=rot(lens.w)*p.xy;
    p+=hub;
 }
 world=p;
 vec3 v=p-eye;
 v.xy=rot(-angle.z)*v.xy;
 v.zx=rot(-angle.y)*v.zx;
 v.yz=rot(-angle.x)*v.yz;
 distanceToEye=-v.z;
 float z=-v.z;
 vec2 proj=(v.xy*lens.x/18.-2.*lens.yz*z)*vec2(1.,1.6);
 proj.x+=crop.z*z;
 proj*=crop.xy;
 gl_Position=vec4(proj,z*1.002-.15,z);
 gl_PointSize=ratio*clamp(23./max(z,.3),1.42,2.65);
}
`;

export const fragment = `#version 300 es
precision highp float;
in vec3 world;
in vec2 faceUV;
in float distanceToEye;
flat in vec2 material;
uniform vec3 eye;
uniform float frame,travel,explode,ratio;
uniform int pass;
uniform float density;
out vec4 color;
const vec3 cool=vec3(.668,.814,.788);
const vec3 teal=vec3(77.,144.,136.)/255.;
const vec3 paper=vec3(243.,242.,236.)/255.;
const vec3 ink=vec3(.043,.075,.076);
float band(float q,float centre,float width){return exp(-abs(q-centre)/width);}
void main(){
 float k=material.x;
 float id=material.y;
 bool vane=k==7.;
 float z=distanceToEye;
 float depth=exp(-max(0.,z-5.)*(vane?.047:.035));
 float inside=smoothstep(125.,160.,frame);
 float arch=(1.-.91*inside)*(1.-smoothstep(.0,.28,travel));
 float sector=world.y+world.z*.18-world.x*.28;
 float sweep=band(sector,frame*.43-25.+travel*8.,.83);
 float power=1.+1.6*sweep;
 // Limit additive highlights as the facade recedes into a denser wireframe.
 if(!vane && pass!=0)power*=1.-density*explode;
 float panel=k==6.?1.92:(k==2.?.76:1.28);
 vec3 shade=k==5.||k==9.?teal:cool;
 if(pass==0){
   vec2 widths=max(fwidth(faceUV),vec2(.00001));
   vec2 bevel=min(faceUV,1.-faceUV)/widths;
   float outline=1.-smoothstep(.06,.81*ratio,min(bevel.x,bevel.y));
   if(inside>.9&&!vane)discard;
   if((k==3.||k==10. ||(k<3.&&explode>(.43+id*.54))) && outline<.32)discard;
   vec3 n=normalize(cross(dFdx(world),dFdy(world)));
   vec3 v=normalize(eye-world);
   vec3 r=reflect(-v,n);
   float grazing=pow(1.-abs(dot(v,n)),3.);
   vec3 surface=ink;
   if(vane){
     // Analytic studio reflections on satin metal. Narrow strip banks,
     // a teal wall, an ivory skylight and an anisotropic brushing pattern.
     float q=dot(r,normalize(vec3(-.55,.2,1.)));
     float l=band(q,.59,.078)+.44*band(q,.3,.024)+.26*band(q,-.33,.013);
     float h=dot(r,normalize(vec3(.9,.1,.4)));
     vec3 reflection=cool*(l*.95+.065+.36*max(r.z,0.))
          +teal*1.53*(band(h,-.54,.085)+.5*band(h,.73,.14)+.15*max(-r.z,0.));
     reflection+=paper*(.7*band(h,-.46,.014)+.63*band(r.z,-.23,.03));
     float brushed=.985+.015*sin(world.z*970.+id);
     surface=ink*.54+(reflection*brushed*(.74+.49*grazing)+paper*grazing*.35)*min(depth*1.4,1.);
   }else{
     float grid=k==4.?.43:1.;
     float intensity=(.075+.095*abs(n.z)+.17*grazing+.05*id)*depth*panel*arch;
     surface+=shade*intensity*grid*power;
     if(k==9.)surface+=teal*depth*.37*arch;
     float edgeLight=k==6.?.96:(k==2.?.23:(k==4.?.42:.64));
     surface+=shade*outline*edgeLight*sqrt(depth)*arch;
     if(k==6.)surface+=cool*min(1.,abs(n.y))*.08;
   }
   color=vec4(surface,1.);
 }else if(pass==1){
   float intensity=vane?(.23+.04*inside):arch*(k==6.?.49:k==4.?.18:k==5.?.14:k==2.?.085:k==3.?.42:.16);
   vec3 edge=(vane?mix(teal,paper,.35):mix(shade,paper,sweep)*.58);
   color=vec4(edge,clamp(depth*intensity*power*.69,0.,.95));
 }else{
   float glow=max(0.,1.-length(gl_PointCoord-.5)*1.72);
   float intensity=vane?(.64-.58*inside):(.04+.5*arch)*(1.-smoothstep(.0,.29,travel));
   float pulse=band(world.z+.47*world.x,mod(frame*.135+travel*5.,12.)-2.,.42);
   vec3 tone=mix(shade,paper,.42);
   if(vane)tone=mix(paper,teal,.45);
   color=vec4(tone,glow*min(1.,depth*(power+.92*pulse)*intensity*1.74));
 }
}
`;
