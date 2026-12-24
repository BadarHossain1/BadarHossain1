// A very small painter: fills shapes into a picture and saves it as PNG, with nothing but Node itself.
// The night city has over a thousand walls. As one picture it moves smoothly; as shapes, browsers redraw every wall on every frame.
import { deflateSync, crc32 } from "node:zlib";
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function painter(w, h, px) { // w, h: size in drawing units. px: width of the finished picture
  const k = (px * 2) / w, W = px * 2, H = Math.round((px * h) / w) * 2, buf = new Uint8Array(W * H * 4);
  function fill(pts, color, a = 1) { // corners, any simple shape. Drawn at double size, then halved for smooth edges
    const [r, g, b] = rgb(color), p = pts.map(([x, y]) => [x * k, y * k]), ys = p.map((q) => q[1]), y0 = Math.max(0, Math.ceil(Math.min(...ys) - 0.5)), y1 = Math.min(H - 1, Math.floor(Math.max(...ys) - 0.5));
    for (let y = y0; y <= y1; y++) { const c = y + 0.5, xs = []; for (let i = 0; i < p.length; i++) { const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length]; if (ay <= c !== by <= c) xs.push(ax + ((c - ay) / (by - ay)) * (bx - ax)); } xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.max(0, Math.ceil(xs[i] - 0.5)), e = Math.min(W - 1, Math.floor(xs[i + 1] - 0.5)); x <= e; x++) { const o = (y * W + x) * 4, q = buf[o + 3] / 255, t = a + q * (1 - a); buf[o] = (r * a + buf[o] * q * (1 - a)) / t; buf[o + 1] = (g * a + buf[o + 1] * q * (1 - a)) / t; buf[o + 2] = (b * a + buf[o + 2] * q * (1 - a)) / t; buf[o + 3] = t * 255; } }
  }
  const line = ([ax, ay], [bx, by], width, color, a) => { const l = Math.hypot(bx - ax, by - ay) || 1, nx = ((ay - by) / l) * width * 0.5, ny = ((bx - ax) / l) * width * 0.5; fill([[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], color, a); };
  function png() {
    const O = W / 2, Q = H / 2, raw = Buffer.alloc(Q * (O * 4 + 1)), row = O * 4 + 1, cur = new Uint8Array(O * 4), up = new Uint8Array(O * 4);
    for (let y = 0; y < Q; y++) { for (let x = 0; x < O; x++) { let r = 0, g = 0, b = 0, a = 0; for (const o of [0, 4, W * 4, W * 4 + 4]) { const i = (y * 2 * W + x * 2) * 4 + o, q = buf[i + 3]; r += buf[i] * q; g += buf[i + 1] * q; b += buf[i + 2] * q; a += q; } const o = x * 4; if (a) { cur[o] = r / a; cur[o + 1] = g / a; cur[o + 2] = b / a; cur[o + 3] = a / 4; } else cur[o] = cur[o + 1] = cur[o + 2] = cur[o + 3] = 0; }
      raw[y * row] = 2; for (let i = 0; i < O * 4; i++) raw[y * row + 1 + i] = cur[i] - up[i]; up.set(cur); }
    const part = (t, d) => { const b = Buffer.alloc(d.length + 12); b.writeUInt32BE(d.length, 0); b.write(t, 4, "latin1"); d.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, d.length + 8)), d.length + 8); return b; }, head = Buffer.alloc(13); head.writeUInt32BE(O, 0); head.writeUInt32BE(Q, 4); head.set([8, 6, 0, 0, 0], 8);
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part("IHDR", head), part("IDAT", deflateSync(raw, { level: 9 })), part("IEND", Buffer.alloc(0))]);
  }
  return { fill, line, image: () => `<image href="data:image/png;base64,${png().toString("base64")}" width="${w}" height="${h}" preserveAspectRatio="none"/>` };
}
