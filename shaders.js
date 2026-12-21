/* =========================================================
   Шейдерные фоны разделов (WebGL, без библиотек).
   <section data-shader="contours|pleats|caustics|ink">
   Каждый фон рисуется только пока раздел виден на экране,
   в пониженном разрешении — так он почти не тратит батарею.
   Палитра: чёрный #111111, золотой #C9A227,
            молочный #F5F5F0, тёмно-зелёный #183B2B.
   ========================================================= */
(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const HEAD = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 u_res; uniform float u_time; uniform vec2 u_mouse; uniform float u_p;
const vec3 BLACK  = vec3(0.067);
const vec3 GOLD   = vec3(0.788, 0.635, 0.153);
const vec3 MILK   = vec3(0.961, 0.961, 0.941);
const vec3 FOREST = vec3(0.094, 0.231, 0.169);
vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy)); vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1; i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0,i1.y,1.0)) + i.x + vec3(0.0,i1.x,1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0); m = m*m; m = m*m;
  vec3 x = 2.0*fract(p*C.www) - 1.0; vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5); vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314*(a0*a0 + h*h);
  vec3 g; g.x = a0.x*x0.x + h.x*x0.y; g.yz = a0.yz*x12.xz + h.yz*x12.yw;
  return 130.0*dot(m, g);
}
float grain(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233)))*43758.5453 + u_time*0.01); }
`;

  const SHADERS = {
    /* Масляные изолинии: золотые линии рельефа плывут по чёрному, курсор их «продавливает» */
    contours: `
void main(){
  vec2 uv = gl_FragCoord.xy / u_res.y;
  vec2 m = u_mouse * vec2(u_res.x/u_res.y, 1.0);
  float t = u_time * 0.06;
  float n = snoise(uv*1.3 + vec2(t, -t*0.7)) + 0.5*snoise(uv*2.7 - vec2(t*0.8, t*0.4));
  n += 0.9*exp(-dot(uv-m, uv-m)*5.0);
  float k = n*7.0;
  float w = fwidth(k);
  float d = min(fract(k), 1.0 - fract(k));          // расстояние до ближайшей изолинии
  float line = 1.0 - smoothstep(0.0, w*1.2, d);
  float major = 1.0 - step(0.5, mod(floor(k + 0.5), 4.0)); // каждая 4-я линия ярче
  vec2 q = gl_FragCoord.xy / u_res - 0.5;
  float vig = 1.0 - smoothstep(0.25, 0.85, length(q*vec2(1.0, 1.4)));
  vec3 col = BLACK + GOLD * line * (0.22 + 0.35*major) * vig;
  col += FOREST * 0.3 * smoothstep(0.3, 1.2, n) * vig;
  col += (grain(gl_FragCoord.xy) - 0.5) * 0.025;
  gl_FragColor = vec4(col, 1.0);
}`,

    /* Гофра фильтра: складки бумаги, по ним пробегает золотой блик; при прокрутке гофра «едет» */
    pleats: `
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  float t = u_time * 0.25;
  float x = uv.x*aspect*14.0 + sin(uv.y*3.0 + t)*0.35 + u_p*22.0 + snoise(uv*vec2(2.0,1.0)+t*0.1)*0.25;
  float f = fract(x);
  float tri = abs(f - 0.5) * 2.0;
  float side = smoothstep(0.45, 0.55, f);
  vec3 col = mix(BLACK*0.85, mix(BLACK, FOREST, 0.55), side);
  col *= 0.75 + 0.25*tri;
  float sweep = exp(-pow((uv.x - fract(u_time*0.05 + u_p*0.6)*1.6 + 0.3)*3.0, 2.0));
  col += GOLD * pow(1.0 - tri, 18.0) * (0.12 + 0.5*sweep);
  float vig = smoothstep(0.0, 0.35, uv.y) * smoothstep(1.0, 0.6, uv.y);
  col = mix(BLACK, col, 0.35 + 0.65*vig);
  col += (grain(gl_FragCoord.xy) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`,

    /* Каустика: золотой свет, как сквозь слой масла, переливается на тёмно-зелёном */
    caustics: `
void main(){
  vec2 uv = gl_FragCoord.xy / u_res.y;
  vec2 p = mod(uv*5.0, 6.2831853) - 250.0;
  vec2 i = p; float c = 1.0; float inten = 0.006;
  float time = u_time*0.18 + 23.0;
  for (int n = 0; n < 4; n++){
    float tt = time * (1.0 - (3.5 / float(n+1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt)/inten), p.y / (cos(i.y + tt)/inten)));
  }
  c /= 4.0; c = 1.17 - pow(c, 1.4);
  float light = clamp(pow(abs(c), 8.0), 0.0, 1.0);
  vec2 m = u_mouse * vec2(u_res.x/u_res.y, 1.0);
  float spot = exp(-dot(uv-m, uv-m)*2.5);
  vec3 col = FOREST*0.92 + GOLD * light * (0.2 + 0.35*spot);
  vec2 q = gl_FragCoord.xy / u_res - 0.5;
  col *= 1.0 - 0.45*smoothstep(0.3, 0.9, length(q));
  col += (grain(gl_FragCoord.xy) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`,

    /* Золотая пыль на молочном: мягкие разводы, тянутся за курсором; очень тихо, чтобы текст читался */
    ink: `
void main(){
  vec2 uv = gl_FragCoord.xy / u_res.y;
  vec2 m = u_mouse * vec2(u_res.x/u_res.y, 1.0);
  float t = u_time*0.05;
  vec2 w = uv + 0.25*vec2(snoise(uv*1.2 + t), snoise(uv*1.2 - t + 7.0));
  w += (m - uv) * 0.25 * exp(-dot(uv-m, uv-m)*3.0);
  float n = snoise(w*1.6 + vec2(0.0, -u_p*2.0))*0.6 + snoise(w*3.4 + t*2.0)*0.4;
  float a = smoothstep(0.35, 0.95, n);
  vec3 col = mix(MILK, mix(MILK, GOLD, 0.22), a);
  col = mix(col, mix(MILK, FOREST, 0.06), smoothstep(-0.9, -0.3, n));
  col += (grain(gl_FragCoord.xy) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}`,
  };

  const VERT = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
  const mouse = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  function mount(host) {
    const kind = host.dataset.shader;
    if (!SHADERS[kind]) return;
    const phone = window.AN.isPhone();
    if (window.AN.isLite()) return; // слабое устройство — без шейдерного фона
    if (phone && kind === "contours") return; // на телефоне без золотых линий под текстом
    const canvas = document.createElement("canvas");
    canvas.className = "shader-bg shader-bg--" + kind;
    canvas.setAttribute("aria-hidden", "true");
    host.prepend(canvas);
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) { canvas.remove(); return; }
    gl.getExtension("OES_standard_derivatives");

    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, HEAD + SHADERS[kind]));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const u = { res: U("u_res"), time: U("u_time"), mouse: U("u_mouse"), p: U("u_p") };

    const scrollHost = host.closest("[data-scroll]");
    const sm = { x: 0.5, y: 0.5 };

    const resize = () => {
      const k = (window.innerWidth < 700 ? 0.5 : 0.75) * Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(host.clientWidth * k));
      canvas.height = Math.max(1, Math.round(host.clientHeight * k));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      if (!running) draw(performance.now());
    };
    const draw = (now) => {
      if (!phone) { // курсора на телефоне нет — и мерить нечего
        const r = host.getBoundingClientRect();
        const tx = (mouse.x - r.left) / r.width, ty = 1 - (mouse.y - r.top) / r.height;
        sm.x += ((isFinite(tx) ? tx : 0.5) - sm.x) * 0.06;
        sm.y += ((isFinite(ty) ? ty : 0.5) - sm.y) * 0.06;
      }
      gl.uniform1f(u.time, now / 1000);
      gl.uniform2f(u.mouse, sm.x, sm.y);
      gl.uniform1f(u.p, window.AN.progress.get(scrollHost) || 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    let running = false, raf = 0, n = 0;
    // на телефоне — через кадр: фон плывёт медленно, разницы не видно
    const loop = (now) => { if (!phone || (n++ & 1)) draw(now); raf = requestAnimationFrame(loop); };
    const start = () => { if (reduced) { draw(performance.now()); return; } if (!running) { running = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    new ResizeObserver(resize).observe(host);
    // если сайт начал тормозить — выключаем этот фон совсем
    window.addEventListener("an:lite", () => { stop(); canvas.remove(); gl.getExtension("WEBGL_lose_context")?.loseContext(); });
    new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { rootMargin: "100px" }).observe(host);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) return stop();
      const r = host.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) start();
    });
    resize();
  }

  document.querySelectorAll("[data-shader]").forEach(mount);
})();
