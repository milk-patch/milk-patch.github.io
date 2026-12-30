/* 웹패치 엔진: IPS, BPS, xdelta(VCDIFF)를 브라우저 안에서 적용합니다. 파일은 어디로도 전송되지 않습니다. */
const Patcher = (() => {
  const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
  const crcAdd = (b, c = -1) => { for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return c; };
  const crcHex = c => ((c ^ -1) >>> 0).toString(16).toUpperCase().padStart(8, '0');
  const bytes = async (blob, a = 0, z = blob.size) => new Uint8Array(await blob.slice(a, z).arrayBuffer());
  const STEP = 8388608, MEM = 268435456;
  const fail = m => { throw Object.assign(new Error(m), { known: true }); };
  const text = (b, a, n) => String.fromCharCode(...b.subarray(a, a + n));

  async function crcBlob(blob, tick) {
    let c = -1;
    for (let o = 0; o < blob.size; o += STEP) { c = crcAdd(await bytes(blob, o, Math.min(blob.size, o + STEP)), c); await tick?.(Math.min(1, (o + STEP) / blob.size)); }
    return crcHex(c);
  }

  function ips(src, p) {
    const u24 = o => p[o] << 16 | p[o + 1] << 8 | p[o + 2], u16 = o => p[o] << 8 | p[o + 1];
    const recs = []; let o = 5, size = src.length, cut = -1;
    for (;;) {
      if (o + 3 > p.length) fail('패치 파일이 잘렸습니다.');
      if (text(p, o, 3) === 'EOF' && (o + 3 === p.length || o + 6 === p.length)) { if (o + 6 === p.length) cut = u24(o + 3); break; }
      if (o + 5 > p.length) fail('패치 파일이 잘렸습니다.');
      const at = u24(o), n = u16(o + 3); o += 5;
      if (n) { if (o + n > p.length) fail('패치 파일이 잘렸습니다.'); recs.push([at, p.subarray(o, o + n)]); o += n; size = Math.max(size, at + n); }
      else { if (o + 3 > p.length) fail('패치 파일이 잘렸습니다.'); const r = u16(o); recs.push([at, r, p[o + 2]]); o += 3; size = Math.max(size, at + r); }
    }
    const out = new Uint8Array(size); out.set(src);
    for (const r of recs) r.length === 2 ? out.set(r[1], r[0]) : out.fill(r[2], r[0], r[0] + r[1]);
    return cut >= 0 && cut < size ? out.slice(0, cut) : out;
  }

  function bps(src, p) {
    const v = new DataView(p.buffer, p.byteOffset, p.length), end = p.length - 12, want = i => (v.getUint32(end + i, true)).toString(16).toUpperCase().padStart(8, '0');
    if (p.length < 19 || crcHex(crcAdd(p.subarray(0, p.length - 4))) !== want(8)) fail('패치 파일이 손상되었습니다.');
    let o = 4;
    const num = () => { let d = 0, s = 1; for (;;) { const x = p[o++]; if (x === undefined) fail('패치 파일이 잘렸습니다.'); d += (x & 127) * s; if (x & 128) return d; s *= 128; d += s; } };
    const sn = num(), tn = num(), mn = num(); o += mn;
    if (sn !== src.length || crcHex(crcAdd(src)) !== want(0)) fail('이 패치가 요구하는 원본과 다른 파일입니다.');
    if (tn > MEM) fail('결과 파일이 너무 큽니다.');
    const out = new Uint8Array(tn); let w = 0, sr = 0, tr = 0;
    while (o < end) {
      const d = num(), kind = d % 4, n = Math.floor(d / 4) + 1;
      if (w + n > tn) fail('패치 파일이 손상되었습니다.');
      if (kind === 0) { out.set(src.subarray(w, w + n), w); w += n; }
      else if (kind === 1) { out.set(p.subarray(o, o + n), w); o += n; w += n; }
      else {
        const r = num(), m = (r % 2 ? -1 : 1) * Math.floor(r / 2);
        if (kind === 2) { sr += m; if (sr < 0 || sr + n > src.length) fail('패치 파일이 손상되었습니다.'); out.set(src.subarray(sr, sr + n), w); sr += n; w += n; }
        else { tr += m; if (tr < 0 || tr >= w) fail('패치 파일이 손상되었습니다.'); for (let i = 0; i < n; i++) out[w++] = out[tr++]; }
      }
    }
    if (w !== tn || crcHex(crcAdd(out)) !== want(4)) fail('패치 결과가 올바르지 않습니다.');
    return out;
  }

  /* RFC 3284 기본 명령표: [종류, 크기, 모드] 두 개씩. 1 ADD, 2 RUN, 3 COPY */
  const CODE = (() => {
    const t = [[2, 0, 0, 0, 0, 0]];
    for (let s = 0; s <= 17; s++) t.push([1, s, 0, 0, 0, 0]);
    for (let m = 0; m < 9; m++) { t.push([3, 0, m, 0, 0, 0]); for (let s = 4; s <= 18; s++) t.push([3, s, m, 0, 0, 0]); }
    for (let m = 0; m < 6; m++) for (let a = 1; a <= 4; a++) for (let c = 4; c <= 6; c++) t.push([1, a, 0, 3, c, m]);
    for (let m = 6; m < 9; m++) for (let a = 1; a <= 4; a++) t.push([1, a, 0, 3, 4, m]);
    for (let m = 0; m < 9; m++) t.push([3, 4, m, 1, 1, 0]);
    return t;
  })();
  const adler = b => { let x = 1, y = 0; for (let i = 0; i < b.length;) { const e = Math.min(i + 3800, b.length); for (; i < e; i++) { x += b[i]; y += x; } x %= 65521; y %= 65521; } return ((y << 16) | x) >>> 0; };

  async function xdelta(src, p, tick) {
    let o = 4;
    const rd = b => { const r = { i: b[0], e: b[1] }; r.num = () => { let n = 0; for (;;) { if (r.i >= r.e) fail('패치 파일이 잘렸습니다.'); const x = p[r.i++]; n = n * 128 + (x & 127); if (!(x & 128)) return n; } }; r.byte = () => { if (r.i >= r.e) fail('패치 파일이 잘렸습니다.'); return p[r.i++]; }; return r; };
    const h = rd([o, p.length]), ind = h.byte();
    if (ind & 1) h.byte();
    if (ind & 2) fail('지원하지 않는 xdelta 형식입니다.');
    if (ind & 4) { const n = h.num(); h.i += n; }
    const parts = []; let pend = [], held = 0, crc = -1;
    while (h.i < p.length) {
      const wi = h.byte(); let sl = 0, sp = 0;
      if (wi & 2) fail('지원하지 않는 xdelta 형식입니다.');
      if (wi & 1) { sl = h.num(); sp = h.num(); }
      const dl = h.num(), wend = h.i + dl, tl = h.num(), di = h.byte(), al = h.num(), il = h.num(), cl = h.num();
      if (di) fail('보조 압축을 쓴 xdelta입니다. 제작자가 "-S none" 옵션으로 다시 만들어야 합니다.');
      if (sl > MEM || tl > MEM) fail('패치의 구간이 너무 큽니다.');
      let sum = null;
      if (wi & 4) { sum = ((p[h.i] << 24) | (p[h.i + 1] << 16) | (p[h.i + 2] << 8) | p[h.i + 3]) >>> 0; h.i += 4; }
      if (h.i + al + il + cl !== wend || wend > p.length) fail('패치 파일이 손상되었습니다.');
      if (sp + sl > src.size) fail('이 패치가 요구하는 원본과 다른 파일입니다.');
      const data = rd([h.i, h.i + al]), ins = rd([h.i + al, h.i + al + il]), adr = rd([h.i + al + il, wend]);
      const seg = sl ? await bytes(src, sp, sp + sl) : new Uint8Array(0), out = new Uint8Array(tl);
      const near = [0, 0, 0, 0], same = new Float64Array(768); let nn = 0, w = 0;
      while (ins.i < ins.e) {
        const c = CODE[ins.byte()];
        for (let k = 0; k < 6; k += 3) {
          const kind = c[k]; if (!kind) continue;
          const n = c[k + 1] || ins.num(), m = c[k + 2];
          if (w + n > tl) fail('패치 파일이 손상되었습니다.');
          if (kind === 1) { if (data.i + n > data.e) fail('패치 파일이 손상되었습니다.'); out.set(p.subarray(data.i, data.i + n), w); data.i += n; w += n; }
          else if (kind === 2) { out.fill(data.byte(), w, w + n); w += n; }
          else {
            const here = sl + w;
            let a = m === 0 ? adr.num() : m === 1 ? here - adr.num() : m < 6 ? near[m - 2] + adr.num() : same[(m - 6) * 256 + adr.byte()];
            near[nn] = a; nn = (nn + 1) & 3; same[a % 768] = a;
            if (a < 0 || a >= here) fail('패치 파일이 손상되었습니다.');
            let left = n;
            if (a < sl) { const q = Math.min(left, sl - a); out.set(seg.subarray(a, a + q), w); w += q; a += q; left -= q; }
            if (left) { a -= sl; if (a + left <= w) { out.copyWithin(w, a, a + left); w += left; } else while (left--) out[w++] = out[a++]; }
          }
        }
      }
      if (w !== tl) fail('패치 파일이 손상되었습니다.');
      if (sum !== null && adler(out) !== sum) fail('이 패치가 요구하는 원본과 다른 파일입니다.');
      crc = crcAdd(out, crc); pend.push(out); held += tl; h.i = wend;
      if (held > 67108864) { parts.push(new Blob(pend)); pend = []; held = 0; }
      await tick?.(h.i / p.length);
    }
    return { blob: new Blob([...parts, ...pend]), crc: crcHex(crc) };
  }

  /* src: Blob, patch: Uint8Array -> { blob, crc } */
  async function apply(src, patch, tick) {
    const id = text(patch, 0, Math.min(5, patch.length));
    if (patch[0] === 0xD6 && patch[1] === 0xC3 && patch[2] === 0xC4 && patch[3] === 0) return xdelta(src, patch, tick);
    const kind = id === 'PATCH' ? ips : id.startsWith('BPS1') ? bps : null;
    if (!kind) fail('지원하지 않는 패치 파일입니다. IPS, BPS, xdelta만 쓸 수 있습니다.');
    if (src.size > MEM) fail('파일이 너무 큽니다. 이 크기에는 xdelta 패치가 필요합니다.');
    const out = kind(await bytes(src), patch);
    return { blob: new Blob([out]), crc: crcHex(crcAdd(out)) };
  }
  return { apply, crcBlob, crcAdd, crcHex, bytes };
})();
if (typeof module !== 'undefined') module.exports = Patcher;
