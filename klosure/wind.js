// A restrained displacement field for the moving jacket and valley mist.
// The picture stays behind the canvas as a no-WebGL and reduced-motion fallback.
(() => {
  const photo = document.querySelector("#scenery"),
    canvas = document.querySelector("#wind");
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  if (reduce.matches || location.protocol === "file:") return;
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const vert =
    "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(.5+p.x*.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
  const frag = `precision highp float;
 varying vec2 uv;
 uniform sampler2D plate;
 uniform float ti;
 uniform float phone;
 uniform vec2 cursor;
 float wave(vec2 p){
   return .5+.18*sin(p.x*4.+p.y*3.)+.13*sin(p.y*6.-p.x*3.)+.135*cos(p.x*8.+p.y+sin(p.y*11.));
 }
 void main(){
   vec2 a=(uv-.5)*.982+.5;
   float sky=smoothstep(.32,.75,a.y);
   vec2 d=a+cursor*vec2(.006,.002)*(.8-sky);
   vec2 ctr=mix(vec2(.536,.662),vec2(.551,.698),phone);
   vec2 st=(d-ctr)/mix(vec2(.059,.098),vec2(.11,.066),phone);
   float coat=1.-smoothstep(.16,1.05,length(st));
   float flutter=sin(st.x*3.9-ti*2.35+st.y*1.6)+.39*sin(st.x*7.-ti*4.+st.y);
   d+=coat*vec2(.0012*flutter,.0040*flutter+.0018*sin(1.4*ti));
   float mask=(1.-smoothstep(.09,.16,abs(a.y-mix(.71,.72,phone))))*smoothstep(.07,.17,abs(a.x-.5));
   vec2 wind=a*vec2(4.,11.)+vec2(-ti*.128,0.);
   float m=wave(wind);
   d.y+=mask*.006*(m-.5);
   vec3 col=texture2D(plate,d).rgb;
   float lum=smoothstep(.13,.7,col.r);
   col=mix(col,vec3(.974,.96,.94),mask*lum*max(0.,m-.18)*.31);
   gl_FragColor=vec4(col,1.);
 }`;
  const pr = gl.createProgram();
  function shader(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return false;
    gl.attachShader(pr, s);
    return true;
  }
  if (!shader(gl.VERTEX_SHADER, vert) || !shader(gl.FRAGMENT_SHADER, frag))
    return;
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const attr = gl.getAttribLocation(pr, "p");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const time = gl.getUniformLocation(pr, "ti"),
    pointer = gl.getUniformLocation(pr, "cursor"),
    mobile = gl.getUniformLocation(pr, "phone");
  let x = 0,
    y = 0,
    dx = 0,
    dy = 0,
    inside = true,
    ready = false,
    last = 0,
    raf;
  function fit() {
    const scale = Math.min(
      1.65,
      devicePixelRatio,
      2100 / canvas.clientWidth,
      1960 / canvas.clientHeight,
    );
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  function loop(t) {
    raf = 0;
    if (!ready || !inside || document.hidden || reduce.matches) return;
    if (t - last > 27) {
      last = t;
      x += (dx - x) * 0.11;
      y += (dy - y) * 0.11;
      gl.uniform1f(time, t * 0.001);
      gl.uniform2f(pointer, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add("live");
    }
    raf = requestAnimationFrame(loop);
  }
  function wake() {
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function load() {
    if (!photo.naturalWidth) return;
    try {
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        photo,
      );
    } catch {
      return;
    }
    fit();
    gl.uniform1f(mobile, photo.naturalWidth < photo.naturalHeight ? 1 : 0);
    ready = true;
    wake();
  }
  new IntersectionObserver(([entry]) => {
    inside = entry.isIntersecting;
    wake();
  }).observe(canvas);
  addEventListener(
    "pointermove",
    (e) => {
      dx = e.clientX / innerWidth - 0.5;
      dy = e.clientY / innerHeight - 0.5;
    },
    { passive: true },
  );
  addEventListener("resize", fit);
  document.addEventListener("visibilitychange", wake);
  reduce.addEventListener("change", () => {
    canvas.classList.remove("live");
    wake();
  });
  canvas.addEventListener("webglcontextlost", () => {
    ready = false;
    canvas.classList.remove("live");
  });
  photo.addEventListener("load", load);
  if (photo.complete) load();
})();
