/* Four parametric studies share one point topology; interrupted morphs start
   from the last rendered geometry, not from the previous resting pose. */
window.makeStudy = function (canvas) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  const tau = Math.PI * 2,
    { cos, sin } = Math;
  const U = 304,
    V = 80,
    count = U * V;
  const meshes = Array.from({ length: 4 }, () => new Float32Array(count * 3));
  const seed = new Float32Array(count * 3);
  for (let j = 0; j < V; j++)
    for (let i = 0; i < U; i++) {
      const a = (i / U) * tau,
        b = (j / V) * tau,
        n = 3 * (j * U + i);
      const set = (k, x, y, z) => {
        const d = meshes[k];
        d[n] = x;
        d[n + 1] = y;
        d[n + 2] = z;
      };
      // Density: a coiled field of concentric orbits, tightening and overlapping.
      let r =
        0.6 + 0.17 * cos(3 * a) + (0.18 + 0.045 * cos(5 * a)) * cos(b + 3 * a);
      set(
        0,
        r * cos(2 * a),
        r * sin(2 * a),
        0.29 * sin(3 * a) + 0.195 * sin(b + 3 * a),
      );
      // Framing: two sheets fold into a twisted frame.
      const t = (j / (V - 1) - 0.5) * 0.66;
      let l = 0.614 + t * cos(1.5 * a);
      set(
        1,
        l * cos(a),
        l * sin(a) * 0.92,
        t * sin(1.5 * a) + 0.21 * cos(2 * a),
      );
      // Signal: a rippling, modulated sound wave.
      let x = (i / (U - 1)) * 2 - 1;
      r =
        (0.23 + 0.19 * cos(x * 7) + 0.12 * sin(x * 12)) *
        Math.pow(1 - x * x, 0.46);
      set(
        2,
        x * 0.99,
        0.21 * sin(x * 6) + r * cos(b + 6 * x),
        r * sin(b + 6 * x),
      );
      // Lookup: indexed planes, sampled at even intervals along each cube edge.
      const side = Math.floor((i * 4) / U),
        tx = ((i * 4) / U - side) * 2 - 1,
        ty = (2 * j) / (V - 1) - 1;
      const px = [tx, 1, -tx, -1][side],
        pz = [-1, tx, 1, -tx][side];
      const d = 0.54 + 0.026 * cos(ty * 9.42);
      set(3, d * px, d * ty, d * pz);
      seed[n] = i / U;
      seed[n + 1] = j / V;
      seed[n + 2] = ((i * 391 + j * 421) % 791) / 791;
    }
  let current = 0,
    visible = false,
    raf = 0,
    last = 0,
    phase = 0,
    drag = null,
    spin = 0,
    pitch = 0,
    targetSpin = 0,
    targetPitch = 0,
    entry = 0,
    from = meshes[0].slice(),
    morph = 1,
    dead = false;
  let render;
  if (gl) {
    const program = gl.createProgram();
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    };
    compile(
      gl.VERTEX_SHADER,
      `
    precision highp float;
    attribute vec3 start,end,seed;
    uniform float time,progress,entry,ratio,dpi;
    uniform vec2 turn;
    varying vec4 tint;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
     float k=smoothstep(.0,.84,progress-.15*seed.y);
     vec3 p=mix(start,end,k);
     float a=seed.x*6.283185;
     float spread=entry*entry;
     float wave=sin(3.*a+time*1.3+seed.y*6.283);
     p+=.016*vec3(wave,sin(a*4.-time+seed.y*3.14),wave);
     p*=1.+.14*sin(k*3.1416)+.018*sin(time);
     p.xy+=vec2(cos(a),sin(a))*(.16*sin(k*3.1416)*seed.z+spread*seed.z*1.45);
     p.xy=rot(.25+sin(time*.46)*.18+spread*1.3)*p.xy;
     p.yz=rot(.37+turn.y+.23*cos(time*.35))*p.yz;
     p.xz=rot(turn.x+.37*sin(time*.45)+.24)*p.xz;
     float zoom=1./(1.-p.z*.21);
     vec2 aspect=vec2(min(1.,1./ratio),min(1.,ratio));
     gl_Position=vec4(p.xy*zoom*aspect*.94,0.,1.);
     float sparkle=pow(.5+.5*sin(a*4.+seed.y*6.28-time*2.),7.);
     float front=smoothstep(-.68,.8,p.z);
     float heat=clamp(.46+.4*cos(seed.y*6.283+a*2.+time*.46)+.15*front,0.,1.);
     vec3 orange=mix(vec3(1.,.063,.012),vec3(1.,.31,.054),heat*heat);
     vec3 color=mix(orange,vec3(1.,.88,.66),smoothstep(.84,1.,heat));
     float light=(.26+.76*front+sparkle*.32)*(.52+seed.z*.75);
     light*=1.-spread*.76;
     gl_PointSize=max(1.0,dpi*(1.64+front*1.08+sparkle*.66)*zoom);
     tint=vec4(color*light,light);
    }`,
    );
    compile(
      gl.FRAGMENT_SHADER,
      `precision mediump float;
     varying vec4 tint;
     void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=tint*(1.-smoothstep(.26,1.,r));}`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const bind = (name, array) => {
      const buffer = gl.createBuffer(),
        attr = gl.getAttribLocation(program, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, array, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(attr);
      gl.vertexAttribPointer(attr, 3, gl.FLOAT, false, 0, 0);
      return (array) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, array);
      };
    };
    const setFrom = bind("start", from),
      setEnd = bind("end", meshes[0]);
    bind("seed", seed);
    const location = (s) => gl.getUniformLocation(program, s);
    const [time, progress, turn, scatter, ratio, dpi] = [
      "time",
      "progress",
      "turn",
      "entry",
      "ratio",
      "dpi",
    ].map(location);
    render = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, phase);
      gl.uniform1f(progress, morph);
      gl.uniform1f(scatter, entry);
      gl.uniform2f(turn, spin, pitch);
      gl.uniform1f(ratio, canvas.width / canvas.height);
      gl.uniform1f(
        dpi,
        Math.max(0.65, Math.min(canvas.width, canvas.height) / 530),
      );
      gl.drawArrays(gl.POINTS, 0, count);
    };
    render.update = () => {
      setFrom(from);
      setEnd(meshes[current]);
    };
  } else {
    const ctx = canvas.getContext("2d");
    render = () => {
      const w = canvas.width,
        h = canvas.height,
        s = Math.min(w, h) * 0.48,
        p = meshes[current],
        ang = spin + 0.35 * sin(phase * 0.45) + 0.22;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let n = 0; n < p.length; n += 6) {
        let x = from[n] + (p[n] - from[n]) * morph,
          y = from[n + 1] + (p[n + 1] - from[n + 1]) * morph,
          z = from[n + 2] + (p[n + 2] - from[n + 2]) * morph;
        ctx.fillStyle = n % 21 ? "#ff461268" : "#ffdbb0bc";
        ctx.fillRect(
          w * 0.5 + s * (x * cos(ang) - z * sin(ang)),
          h * 0.5 - s * (y * cos(pitch) - z * sin(pitch)),
          s * 0.005,
          s * 0.005,
        );
      }
    };
  }
  function draw(now) {
    raf = 0;
    if (!visible || dead || document.hidden) return;
    const dt = Math.min(50, now - last);
    if (dt > 26 || reduced.matches) {
      last = now;
      phase += reduced.matches ? 0 : dt * 0.001;
      morph = reduced.matches ? 1 : Math.min(1, morph + dt / 970);
      const damp = reduced.matches ? 1 : 1 - Math.exp(-dt / 96);
      spin += (targetSpin - spin) * damp;
      pitch += (targetPitch - pitch) * damp;
      render();
    }
    if (!reduced.matches) raf = requestAnimationFrame(draw);
  }
  function wake() {
    if (!raf && visible && !dead) raf = requestAnimationFrame(draw);
  }
  function fit() {
    const r = Math.min(
      2,
      devicePixelRatio,
      1500 / Math.max(1, canvas.clientWidth),
    );
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * r));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * r));
    scroll();
    wake();
  }
  function scroll() {
    if (!visible) return;
    const box = canvas.getBoundingClientRect();
    entry = reduced.matches
      ? 0
      : Math.min(
          1,
          Math.max(
            0,
            (box.top + box.height * 0.88 - innerHeight) / (box.height * 0.88),
          ),
        );
  }
  const resize = new ResizeObserver(fit);
  resize.observe(canvas);
  const io = new IntersectionObserver(([event]) => {
    visible = event.isIntersecting;
    scroll();
    wake();
  });
  io.observe(canvas);
  const controller = new AbortController(),
    opts = { passive: true, signal: controller.signal };
  document.addEventListener("visibilitychange", wake, opts);
  addEventListener("scroll", scroll, opts);
  reduced.addEventListener(
    "change",
    () => {
      scroll();
      wake();
    },
    opts,
  );
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, a: targetSpin, b: targetPitch };
  };
  canvas.onpointermove = (e) => {
    if (!drag || !e.isPrimary) return;
    targetSpin = drag.a + ((e.clientX - drag.x) / canvas.clientWidth) * 5.5;
    targetPitch = drag.b + ((e.clientY - drag.y) / canvas.clientHeight) * 4;
    wake();
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onkeydown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      targetSpin += e.key === "ArrowRight" ? 0.5 : -0.5;
      wake();
    }
  };
  return {
    set(index) {
      if (index === current) return;
      for (let i = 0; i < from.length; i += 3) {
        const x = Math.max(0, Math.min(1, (morph - 0.15 * seed[i + 1]) / 0.84)),
          k = x * x * (3 - 2 * x);
        for (let j = i; j < i + 3; j++)
          from[j] += (meshes[current][j] - from[j]) * k;
      }
      current = index;
      morph = 0;
      targetSpin = Math.round(spin / tau) * tau;
      targetPitch = 0;
      render.update?.();
      wake();
    },
    destroy() {
      dead = true;
      controller.abort();
      resize.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
};
