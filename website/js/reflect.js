/*
 * reflect.js — pure reflection logic, ported from MirrorFlipImage.java.
 * No DOM access here. Images are { w, h, data } where data is an RGBA
 * Uint8ClampedArray; each pixel (x, y) lives at index (y * w + x) * 4.
 * Naming follows the Java code:
 *   horizontalMirror -> reflect across the horizontal axis (rows reversed, top <-> bottom)
 *   verticalMirror   -> reflect across the vertical axis (columns reversed, left <-> right)
 */
const Reflect = (() => {
    const blank = (w, h) => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
    const clone = (img) => ({ w: img.w, h: img.h, data: new Uint8ClampedArray(img.data) });
  
    // Copy one RGBA pixel from src(sx, sy) to dst(dx, dy).
    function copyPx(src, sx, sy, dst, dx, dy) {
      const s = (sy * src.w + sx) * 4, d = (dy * dst.w + dx) * 4;
      dst.data.set(src.data.subarray(s, s + 4), d);
    }
  
    // Java: horizontalImage[j] = image[i], i from last row down, j from first row up.
    function horizontalMirror(img) {
      const out = blank(img.w, img.h), rowLen = img.w * 4;
      let i = img.h - 1, j = 0;
      while (i >= 0) {
        out.data.set(img.data.subarray(i * rowLen, (i + 1) * rowLen), j * rowLen);
        j++; i--;
      }
      return out;
    }
  
    // Java: verticalImage[x][j] = image[x][i], i from last column down, j from first up.
    function verticalMirror(img) {
      const out = blank(img.w, img.h);
      let i = img.w - 1, j = 0;
      while (i >= 0) {
        for (let x = 0; x < img.h; x++) copyPx(img, i, x, out, j, x); // x is the row here, as in Java
        j++; i--;
      }
      return out;
    }
  
    // Same two algorithms for a char[][] grid (used by the character demo).
    const chars = {
      horizontal(g) { const o = []; for (let i = g.length - 1; i >= 0; i--) o.push(g[i].slice()); return o; },
      vertical(g) { return g.map(row => { const r = []; for (let i = row.length - 1; i >= 0; i--) r.push(row[i]); return r; }); },
      toText(g) { return g.map(r => r.join(' ')).join('\n'); },
    };
  
    // New experiment: copy one half onto the other, producing a symmetric image.
    function mirrorHalf(img, axis) {
      const out = clone(img), { w, h } = img;
      if (axis === 'x') { for (let y = 0; y < h; y++) for (let x = 0; x < (w >> 1); x++) copyPx(img, x, y, out, w - 1 - x, y); }
      else { for (let y = 0; y < (h >> 1); y++) for (let x = 0; x < w; x++) copyPx(img, x, y, out, x, h - 1 - y); }
      return out;
    }
  
    // New experiment: n x n grid where odd rows are flipped top-bottom and odd columns left-right,
    // so every tile edge meets its neighbour as a seamless mirror.
    function tile(img, n) {
      const out = blank(img.w * n, img.h * n), rowLen = img.w * 4;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        let t = img;
        if (r % 2) t = horizontalMirror(t);
        if (c % 2) t = verticalMirror(t);
        for (let y = 0; y < img.h; y++) {
          const d = ((r * img.h + y) * out.w + c * img.w) * 4;
          out.data.set(t.data.subarray(y * rowLen, (y + 1) * rowLen), d);
        }
      }
      return out;
    }
  
    function reflect(img, mode) {
      if (mode === 'h') return horizontalMirror(img);
      if (mode === 'v') return verticalMirror(img);
      if (mode === 'hv') return verticalMirror(horizontalMirror(img)); // same order as the Java main()
      return img;
    }
  
    function compose(img, mode) {
      switch (mode) {
        case 'left': return mirrorHalf(img, 'x');
        case 'top': return mirrorHalf(img, 'y');
        case 'quad': return mirrorHalf(mirrorHalf(img, 'x'), 'y');
        case 't2': return tile(img, 2);
        case 't3': return tile(img, 3);
        default: return img;
      }
    }
  
    return { horizontalMirror, verticalMirror, chars, reflect, compose };
  })();