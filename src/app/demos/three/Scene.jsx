"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// One WebGL canvas, five looks. Colours come from the site's CSS vars (--ac, --alt).
// kind: "blob" liquid chrome sphere · "particles" morphing point cloud · "waves" point terrain
//       "glass" floating iridescent shapes · "rings" orbiting torus rings
const noise = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;

function cssColor(el, name, fallback) {
  const v = getComputedStyle(el).getPropertyValue(name).trim();
  try { return new THREE.Color(v || fallback); } catch { return new THREE.Color(fallback); }
}

export default function Scene({ kind = "blob", className = "", intensity = 1, colors }) {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { return; }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 6);
    const ac = colors ? new THREE.Color(colors[0]) : cssColor(el, "--ac", "#22c55e");
    const alt = colors ? new THREE.Color(colors[1]) : cssColor(el, "--alt", "#0ea5e9");
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const disposables = [];
    const track = (o) => (disposables.push(o), o);
    let update = () => {};

    if (kind === "blob") {
      const mat = track(new THREE.ShaderMaterial({
        uniforms: { t: { value: 0 }, a: { value: ac }, b: { value: alt }, amp: { value: 0.32 * intensity } },
        vertexShader: `${noise} uniform float t,amp; varying vec3 vN; varying vec3 vV; varying float vD;
          void main(){ float d=snoise(normal*1.4+t*.35)*amp + snoise(normal*3.2-t*.2)*amp*.35; vD=d;
          vec3 p=position+normal*d; vec4 mv=modelViewMatrix*vec4(p,1.); vV=-mv.xyz; vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `uniform vec3 a,b; uniform float t; varying vec3 vN; varying vec3 vV; varying float vD;
          void main(){ vec3 n=normalize(vN); vec3 v=normalize(vV); float f=pow(1.-max(dot(n,v),0.),2.2);
          vec3 base=mix(a,b,smoothstep(-.3,.35,vD+n.y*.4)); float spec=pow(max(dot(reflect(-normalize(vec3(.4,.8,.6)),n),v),0.),40.);
          float band=.5+.5*sin(n.x*6.+n.y*4.+t*.6); vec3 col=base*(.45+.55*band)+f*vec3(1.)*.9+spec*.8; gl_FragColor=vec4(col,1.); }`,
      }));
      const mesh = new THREE.Mesh(track(new THREE.IcosahedronGeometry(1.55, 96)), mat);
      scene.add(mesh);
      update = (t) => { mat.uniforms.t.value = t; mesh.rotation.y = t * 0.12 + mouse.x * 0.5; mesh.rotation.x = mouse.y * 0.35; };
    }

    if (kind === "particles") {
      const N = 9000, pos = new Float32Array(N * 3), tgt = new Float32Array(N * 3), seed = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1), r = 1.9;
        pos.set([r * Math.sin(v) * Math.cos(u), r * Math.sin(v) * Math.sin(u), r * Math.cos(v)], i * 3);
        const a = i / N * Math.PI * 2 * 3, R = 1.6 + 0.55 * Math.cos(a * 4 / 3);
        tgt.set([R * Math.cos(a), R * Math.sin(a), 0.55 * Math.sin(a * 4 / 3) + (Math.random() - 0.5) * 0.25], i * 3);
        seed[i] = Math.random();
      }
      const g = track(new THREE.BufferGeometry());
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("target", new THREE.BufferAttribute(tgt, 3));
      g.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
      const mat = track(new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { t: { value: 0 }, m: { value: 0 }, a: { value: ac }, b: { value: alt }, px: { value: renderer.getPixelRatio() } },
        vertexShader: `${noise} attribute vec3 target; attribute float seed; uniform float t,m,px; varying float vS;
          void main(){ vec3 p=mix(position,target,m); p+=vec3(snoise(p*.8+t*.2),snoise(p*.8+t*.2+9.),snoise(p*.8-t*.2))*.12; vS=seed;
          vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=(3.5+seed*4.5)*px*(4./-mv.z); gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `uniform vec3 a,b; varying float vS; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(mix(a,b,vS)*1.25,smoothstep(.5,.1,d)); }`,
      }));
      const pts = new THREE.Points(g, mat);
      scene.add(pts);
      update = (t, sp) => { mat.uniforms.t.value = t; mat.uniforms.m.value = Math.min(1, Math.max(0, sp * 1.6)) * 0.5 + (0.5 + 0.5 * Math.sin(t * 0.25)) * 0.5; pts.rotation.y = t * 0.08 + mouse.x * 0.6; pts.rotation.x = mouse.y * 0.4; };
    }

    if (kind === "waves") {
      const W = 140, H = 90, pos = new Float32Array(W * H * 3);
      for (let x = 0; x < W; x++) for (let z = 0; z < H; z++) pos.set([(x / W - 0.5) * 14, 0, (z / H - 0.5) * 9], (x * H + z) * 3);
      const g = track(new THREE.BufferGeometry());
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = track(new THREE.ShaderMaterial({
        transparent: true, depthWrite: false,
        uniforms: { t: { value: 0 }, a: { value: ac }, b: { value: alt }, mx: { value: new THREE.Vector2() }, px: { value: renderer.getPixelRatio() } },
        vertexShader: `${noise} uniform float t,px; uniform vec2 mx; varying float vH;
          void main(){ vec3 p=position; float h=snoise(vec3(p.x*.22,p.z*.3,t*.25))*.9+sin(p.x*.6+t)*.15;
          h+=exp(-distance(p.xz,mx*vec2(7.,4.5))*.6)*.8; p.y=h; vH=h; vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_PointSize=3.*px*(6./-mv.z); gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `uniform vec3 a,b; varying float vH; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(mix(b,a,smoothstep(-.6,.9,vH)),.9-d); }`,
      }));
      scene.add(new THREE.Points(g, mat));
      camera.position.set(0, 1.9, 5.6); camera.lookAt(0, -0.2, -1);
      update = (t) => { mat.uniforms.t.value = t; mat.uniforms.mx.value.set(mouse.x, -mouse.y); };
    }

    if (kind === "wire") {
      const geo = track(new THREE.IcosahedronGeometry(1.7, 24));
      const mat = track(new THREE.ShaderMaterial({
        wireframe: true, transparent: true,
        uniforms: { t: { value: 0 }, a: { value: ac }, amp: { value: 0.45 * intensity } },
        vertexShader: `${noise} uniform float t,amp; varying float vD;
          void main(){ float d=snoise(normal*1.1+vec3(t*.18,0.,t*.12))*amp; vD=d; vec3 p=position*(1.+d*.6)+normal*d*.4; p.y*=1.15;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
        fragmentShader: `uniform vec3 a; varying float vD; void main(){ gl_FragColor=vec4(a*(.75+vD*.8),.9); }`,
      }));
      const mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
      update = (t, sp) => { mat.uniforms.t.value = t; mesh.rotation.y = t * 0.15 + mouse.x * 0.6; mesh.rotation.z = 0.3 + mouse.y * 0.3; mesh.rotation.x = sp * 1.5; };
    }

    if (kind === "ribbons") {
      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const d1 = new THREE.DirectionalLight(0xffffff, 2.4); d1.position.set(-3, 4, 5); scene.add(d1);
      const d2 = new THREE.DirectionalLight(alt, 1.2); d2.position.set(4, -2, 3); scene.add(d2);
      const N = 46, group = new THREE.Group(); scene.add(group);
      const mat = track(new THREE.MeshStandardMaterial({ color: ac, roughness: 0.38, metalness: 0.25 }));
      const tubes = [];
      for (let i = 0; i < N; i++) {
        const pts = Array.from({ length: 40 }, (_, k) => new THREE.Vector3((k / 39 - 0.5) * 16, 0, 0));
        const curve = new THREE.CatmullRomCurve3(pts);
        const g = new THREE.TubeGeometry(curve, 120, 0.11, 10, false); track(g);
        const m = new THREE.Mesh(g, mat); m.position.y = (i - N / 2) * 0.24; m.position.z = -Math.abs(i - N / 2) * 0.03; group.add(m);
        tubes.push({ m, base: g.attributes.position.array.slice(), i });
      }
      group.rotation.set(-0.5, 0.25, -0.35);
      camera.position.set(0, 0, 8);
      update = (t) => {
        tubes.forEach(({ m, base, i }) => {
          const arr = m.geometry.attributes.position.array;
          for (let k = 0; k < arr.length; k += 3) { const x = base[k]; arr[k + 1] = base[k + 1] + Math.sin(x * 0.55 + t * 0.6 + i * 0.18) * 0.55 + Math.sin(x * 0.2 - t * 0.3) * 0.3 + mouse.y * 0.1; arr[k + 2] = base[k + 2] + Math.cos(x * 0.4 + t * 0.5 + i * 0.12) * 0.4; }
          m.geometry.attributes.position.needsUpdate = true;
        });
        group.rotation.y = 0.25 + mouse.x * 0.15;
      };
    }

    if (kind === "glass" || kind === "rings") {
      scene.add(new THREE.AmbientLight(0xffffff, 0.6));
      const l1 = new THREE.PointLight(ac, 40, 20); l1.position.set(3, 3, 4); scene.add(l1);
      const l2 = new THREE.PointLight(alt, 40, 20); l2.position.set(-4, -2, 3); scene.add(l2);
      const d = new THREE.DirectionalLight(0xffffff, 1.2); d.position.set(0, 5, 5); scene.add(d);
      const group = new THREE.Group(); scene.add(group);
      const mk = (geo, col, x, y, z, s) => {
        const m = track(new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.15, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1, iridescence: 1, iridescenceIOR: 1.6, sheen: 1, sheenColor: new THREE.Color(0xffffff) }));
        const mesh = new THREE.Mesh(track(geo), m); mesh.position.set(x, y, z); mesh.scale.setScalar(s); mesh.userData.o = Math.random() * 6; group.add(mesh); return mesh;
      };
      if (kind === "glass") {
        // shapes sit around the edges so text in the middle stays readable
        const wide = Math.min(1, (el.clientWidth / el.clientHeight) * 0.42);
        mk(new THREE.TorusKnotGeometry(0.7, 0.25, 220, 32), ac, 3.6 * wide, -0.3, -0.5, 1);
        mk(new THREE.IcosahedronGeometry(0.55, 0), alt, -3.4 * wide, 0.9, -1, 1);
        mk(new THREE.TorusGeometry(0.5, 0.18, 32, 96), 0xffffff, -2.6 * wide, -1.5, -0.5, 1);
        mk(new THREE.SphereGeometry(0.3, 48, 48), alt, 2.4 * wide, 1.7, -1.5, 1);
        mk(new THREE.OctahedronGeometry(0.4, 0), ac, 1.4 * wide, -1.9, 0.2, 1);
      } else {
        [1.9, 1.45, 1.0].forEach((r, i) => mk(new THREE.TorusGeometry(r, 0.06 + i * 0.03, 48, 200), [ac, alt, 0xffffff][i], 0, 0, 0, 1));
        mk(new THREE.SphereGeometry(0.42, 64, 64), ac, 0, 0, 0, 1);
      }
      update = (t, sp) => {
        group.children.forEach((m, i) => {
          if (kind === "glass") { m.rotation.x = t * 0.3 + m.userData.o; m.rotation.y = t * 0.2 + i; m.position.y += Math.sin(t + m.userData.o) * 0.0015; }
          else { m.rotation.x = t * (0.3 + i * 0.12) + i; m.rotation.y = t * (0.2 + i * 0.1); }
        });
        group.rotation.y = mouse.x * 0.6 + sp * 1.2; group.rotation.x = mouse.y * 0.4;
      };
    }

    const resize = () => { const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(el);
    const onMove = (e) => { const r = el.getBoundingClientRect(); mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2; };
    window.addEventListener("pointermove", onMove, { passive: true });
    let visible = true, raf = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !still) raf = requestAnimationFrame(loop); }, { rootMargin: "100px" });
    io.observe(el);
    const t0 = performance.now();
    function frame(t) {
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      const r = el.getBoundingClientRect(); const sp = Math.min(1, Math.max(0, -r.top / (r.height || 1)));
      update(t, sp); renderer.render(scene, camera);
    }
    function loop() { raf = 0; if (!visible) return; frame((performance.now() - t0) / 1000); raf = requestAnimationFrame(loop); }
    if (still) frame(2); else raf = requestAnimationFrame(loop);
    window.__sceneFrame = (t) => frame(t); // lets screenshots render a set time

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", onMove);
      disposables.forEach((d) => d.dispose && d.dispose()); renderer.dispose(); renderer.domElement.remove();
    };
  }, [kind, intensity, colors && colors.join()]);
  return <div ref={host} className={className} aria-hidden="true" />;
}
