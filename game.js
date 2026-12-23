(globalThis.V || (globalThis.V = {})).PACK = {"Grass.mp3":[0,12816],"Grass_Hit_Sound.mp3":[12816,13165],"Wood_Hit.mp3":[25981,5693],"wood_hit_sound_2.mp3":[31674,15673],"ConcreteStone_Hit.mp3":[47347,16272],"poolrooms_hit_sound.mp3":[63619,14419],"Metal_Hit.mp3":[78038,9895],"Level_2_hit_sound.mp3":[87933,17554],"glass_hit_sound_2.mp3":[105487,4362],"glass_hit_sound.mp3":[109849,18808],"plastic_hit_sound.mp3":[128657,10658],"Fabric_Hit_Sound.mp3":[139315,6396],"Monster_Step.mp3":[145711,23786],"Angler_Step.mp3":[169497,15856],"Mimic_Footstep.mp3":[185353,5642],"MutAmb1.mp3":[190995,80426],"MutAmb2.mp3":[271421,73825],"MutAmb3.mp3":[345246,115222],"Mimic_Untransform.mp3":[460468,80875],"Monster_Kill.mp3":[541343,57641],"Punch.mp3":[598984,32043],"Throw.mp3":[631027,20511],"Wall_Break.mp3":[651538,58472],"Monster_Rip-off_Limb.mp3":[710010,84390],"BloodWound.mp3":[794400,50994],"Limb_comes_off.mp3":[845394,20861],"Slice.mp3":[866255,22660],"liquid_hit_ground.mp3":[888915,7068],"keyboard_key_tap.mp3":[895983,15046],"Grab.mp3":[911029,34066],"Bone_Crack.mp3":[945095,12816],"vote.mp3":[957911,5396],"roundstart.mp3":[963307,74817],"Round_End.mp3":[1038124,16454],"Win_Round.mp3":[1054578,56636],"Angler_use_ability.mp3":[1111214,52753],"splash.mp3":[1163967,15046],"cv5_left.mp3":[1179013,91080],"cv1_left.mp3":[1270093,80108],"sv5_left.mp3":[1350201,107798],"sv1_left.mp3":[1457999,94214],"uv5_left.mp3":[1552213,49806],"uv1_left.mp3":[1602019,109888],"lv5_left.mp3":[1711907,46356],"lv1_left.mp3":[1758263,36743],"hitmine_ore.mp3":[1795006,31346],"buy_item.mp3":[1826352,38243],"sell.mp3":[1864595,26331],"recycle.mp3":[1890926,42004],"grab_item.mp3":[1932930,29466],"Puttake_out_item_in_back.mp3":[1962396,15046],"egg_crack.mp3":[1977442,18181],"Dynamite_hiss.mp3":[1995623,100937],"boom.mp3":[2096560,82129]};
// ===== math.js =====
// small vector / quaternion / matrix helpers (no libraries).
// Vectors are [x,y,z], quaternions [x,y,z,w], matrices Float32Array(16) column-major.
(function (V) {
  'use strict';
  const M = (V.m = {});

  M.v = (x = 0, y = 0, z = 0) => [x, y, z];
  M.copy = (a, o = [0, 0, 0]) => ((o[0] = a[0]), (o[1] = a[1]), (o[2] = a[2]), o);
  M.set = (o, x, y, z) => ((o[0] = x), (o[1] = y), (o[2] = z), o);
  M.add = (a, b, o = [0, 0, 0]) => ((o[0] = a[0] + b[0]), (o[1] = a[1] + b[1]), (o[2] = a[2] + b[2]), o);
  M.sub = (a, b, o = [0, 0, 0]) => ((o[0] = a[0] - b[0]), (o[1] = a[1] - b[1]), (o[2] = a[2] - b[2]), o);
  M.scale = (a, s, o = [0, 0, 0]) => ((o[0] = a[0] * s), (o[1] = a[1] * s), (o[2] = a[2] * s), o);
  M.addScaled = (a, b, s, o = [0, 0, 0]) => ((o[0] = a[0] + b[0] * s), (o[1] = a[1] + b[1] * s), (o[2] = a[2] + b[2] * s), o);
  M.dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  M.cross = (a, b, o = [0, 0, 0]) => {
    const x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0];
    o[0] = x; o[1] = y; o[2] = z; return o;
  };
  M.len = (a) => Math.hypot(a[0], a[1], a[2]);
  M.dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  M.norm = (a, o = [0, 0, 0]) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    o[0] = a[0] / l; o[1] = a[1] / l; o[2] = a[2] / l; return o;
  };
  M.lerp = (a, b, t, o = [0, 0, 0]) => ((o[0] = a[0] + (b[0] - a[0]) * t), (o[1] = a[1] + (b[1] - a[1]) * t), (o[2] = a[2] + (b[2] - a[2]) * t), o);
  M.clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  M.smooth = (a, b, x) => { const t = M.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  // ---- quaternions
  M.q = () => [0, 0, 0, 1];
  M.qcopy = (a, o = [0, 0, 0, 1]) => ((o[0] = a[0]), (o[1] = a[1]), (o[2] = a[2]), (o[3] = a[3]), o);
  M.qmul = (a, b, o = [0, 0, 0, 1]) => {
    const ax = a[0], ay = a[1], az = a[2], aw = a[3], bx = b[0], by = b[1], bz = b[2], bw = b[3];
    o[0] = ax * bw + aw * bx + ay * bz - az * by;
    o[1] = ay * bw + aw * by + az * bx - ax * bz;
    o[2] = az * bw + aw * bz + ax * by - ay * bx;
    o[3] = aw * bw - ax * bx - ay * by - az * bz;
    return o;
  };
  M.qconj = (a, o = [0, 0, 0, 1]) => ((o[0] = -a[0]), (o[1] = -a[1]), (o[2] = -a[2]), (o[3] = a[3]), o);
  M.qnorm = (a, o = [0, 0, 0, 1]) => {
    const l = Math.hypot(a[0], a[1], a[2], a[3]) || 1;
    o[0] = a[0] / l; o[1] = a[1] / l; o[2] = a[2] / l; o[3] = a[3] / l; return o;
  };
  M.qaxis = (ax, ang, o = [0, 0, 0, 1]) => {
    const s = Math.sin(ang / 2);
    o[0] = ax[0] * s; o[1] = ax[1] * s; o[2] = ax[2] * s; o[3] = Math.cos(ang / 2); return o;
  };
  M.qyaw = (ang, o = [0, 0, 0, 1]) => ((o[0] = 0), (o[1] = Math.sin(ang / 2)), (o[2] = 0), (o[3] = Math.cos(ang / 2)), o);
  M.qrot = (q, v, o = [0, 0, 0]) => {
    const x = v[0], y = v[1], z = v[2], qx = q[0], qy = q[1], qz = q[2], qw = q[3];
    const ix = qw * x + qy * z - qz * y, iy = qw * y + qz * x - qx * z, iz = qw * z + qx * y - qy * x, iw = -qx * x - qy * y - qz * z;
    o[0] = ix * qw + iw * -qx + iy * -qz - iz * -qy;
    o[1] = iy * qw + iw * -qy + iz * -qx - ix * -qz;
    o[2] = iz * qw + iw * -qz + ix * -qy - iy * -qx;
    return o;
  };
  M.qslerp = (a, b, t, o = [0, 0, 0, 1]) => {
    let bx = b[0], by = b[1], bz = b[2], bw = b[3];
    let c = a[0] * bx + a[1] * by + a[2] * bz + a[3] * bw;
    if (c < 0) { c = -c; bx = -bx; by = -by; bz = -bz; bw = -bw; }
    let k0, k1;
    if (c > 0.9995) { k0 = 1 - t; k1 = t; }
    else { const s = Math.sqrt(1 - c * c), w = Math.atan2(s, c); k0 = Math.sin((1 - t) * w) / s; k1 = Math.sin(t * w) / s; }
    o[0] = a[0] * k0 + bx * k1; o[1] = a[1] * k0 + by * k1; o[2] = a[2] * k0 + bz * k1; o[3] = a[3] * k0 + bw * k1;
    return M.qnorm(o, o);
  };
  // rotation taking unit vector a onto unit vector b
  M.qfromUnit = (a, b, o = [0, 0, 0, 1]) => {
    let r = M.dot(a, b) + 1;
    if (r < 1e-6) {
      r = 0;
      if (Math.abs(a[0]) > Math.abs(a[2])) { o[0] = -a[1]; o[1] = a[0]; o[2] = 0; }
      else { o[0] = 0; o[1] = -a[2]; o[2] = a[1]; }
    } else {
      o[0] = a[1] * b[2] - a[2] * b[1]; o[1] = a[2] * b[0] - a[0] * b[2]; o[2] = a[0] * b[1] - a[1] * b[0];
    }
    o[3] = r;
    return M.qnorm(o, o);
  };
  // quaternion from an orthonormal basis given as column vectors x, y, z
  M.qfromBasis = (x, y, z, o = [0, 0, 0, 1]) => {
    const m00 = x[0], m10 = x[1], m20 = x[2], m01 = y[0], m11 = y[1], m21 = y[2], m02 = z[0], m12 = z[1], m22 = z[2];
    const tr = m00 + m11 + m22;
    if (tr > 0) { const s = 0.5 / Math.sqrt(tr + 1); o[3] = 0.25 / s; o[0] = (m21 - m12) * s; o[1] = (m02 - m20) * s; o[2] = (m10 - m01) * s; }
    else if (m00 > m11 && m00 > m22) { const s = 2 * Math.sqrt(1 + m00 - m11 - m22); o[3] = (m21 - m12) / s; o[0] = 0.25 * s; o[1] = (m01 + m10) / s; o[2] = (m02 + m20) / s; }
    else if (m11 > m22) { const s = 2 * Math.sqrt(1 + m11 - m00 - m22); o[3] = (m02 - m20) / s; o[0] = (m01 + m10) / s; o[1] = 0.25 * s; o[2] = (m12 + m21) / s; }
    else { const s = 2 * Math.sqrt(1 + m22 - m00 - m11); o[3] = (m10 - m01) / s; o[0] = (m02 + m20) / s; o[1] = (m12 + m21) / s; o[2] = 0.25 * s; }
    return M.qnorm(o, o);
  };
  // yaw angle (around +Y) of a camera-style orientation (looks down -Z)
  M.yawOf = (q) => { const f = M.qrot(q, [0, 0, -1]); return Math.atan2(-f[0], -f[2]); };
  M.angWrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

  // ---- 4x4 matrices
  M.m4 = () => { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; };
  M.m4compose = (p, q, s, o = new Float32Array(16)) => {
    const x = q[0], y = q[1], z = q[2], w = q[3];
    const x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2;
    const sx = typeof s === 'number' ? s : s[0], sy = typeof s === 'number' ? s : s[1], sz = typeof s === 'number' ? s : s[2];
    o[0] = (1 - (yy + zz)) * sx; o[1] = (xy + wz) * sx; o[2] = (xz - wy) * sx; o[3] = 0;
    o[4] = (xy - wz) * sy; o[5] = (1 - (xx + zz)) * sy; o[6] = (yz + wx) * sy; o[7] = 0;
    o[8] = (xz + wy) * sz; o[9] = (yz - wx) * sz; o[10] = (1 - (xx + yy)) * sz; o[11] = 0;
    o[12] = p[0]; o[13] = p[1]; o[14] = p[2]; o[15] = 1;
    return o;
  };
  M.m4mul = (a, b, o = new Float32Array(16)) => {
    const r = o === a || o === b ? new Float32Array(16) : o;
    for (let c = 0; c < 4; c++) {
      const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      r[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
      r[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
      r[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      r[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    if (r !== o) o.set(r);
    return o;
  };
  M.m4invert = (m, o = new Float32Array(16)) => {
    const a00 = m[0], a01 = m[1], a02 = m[2], a03 = m[3], a10 = m[4], a11 = m[5], a12 = m[6], a13 = m[7];
    const a20 = m[8], a21 = m[9], a22 = m[10], a23 = m[11], a30 = m[12], a31 = m[13], a32 = m[14], a33 = m[15];
    const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11;
    const b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12, b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30;
    const b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) return o;
    det = 1 / det;
    o[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det; o[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    o[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det; o[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    o[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det; o[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    o[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det; o[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    o[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det; o[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    o[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det; o[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    o[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det; o[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    o[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det; o[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return o;
  };
  M.m4persp = (fovy, aspect, near, far, o = new Float32Array(16)) => {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    o.fill(0); o[0] = f / aspect; o[5] = f; o[10] = (far + near) * nf; o[11] = -1; o[14] = 2 * far * near * nf;
    return o;
  };
  M.m4point = (m, v, o = [0, 0, 0]) => {
    const x = v[0], y = v[1], z = v[2];
    o[0] = m[0] * x + m[4] * y + m[8] * z + m[12];
    o[1] = m[1] * x + m[5] * y + m[9] * z + m[13];
    o[2] = m[2] * x + m[6] * y + m[10] * z + m[14];
    return o;
  };

  // ---- seeded random
  M.rng = (seed) => {
    let a = seed >>> 0;
    return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  };
})(globalThis.V || (globalThis.V = {}));

// ===== glb.js =====
// minimal GLB reader for skinned rigs (no libraries).
// Produces plain data: joints, rest pose, inverse bind matrices, meshes merged per material,
// embedded PNG bytes, and the finger open/closed poses from the rig's own animation clips.
(function (V) {
  'use strict';
  const COMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
  const CTOR = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
  const NORM = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 };

  function parseGLB(ab) {
    const dv = new DataView(ab);
    if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('Not a GLB file');
    let off = 12, json = null, bin = null;
    while (off < ab.byteLength) {
      const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
      if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, off + 8, len)));
      else if (type === 0x004e4942) bin = new Uint8Array(ab, off + 8, len);
      off += 8 + len;
    }
    if (!json || !bin) throw new Error('GLB missing chunks');

    // read an accessor into a tightly packed typed array (floats if normalized/asFloat)
    function accessor(i, asFloat) {
      const a = json.accessors[i], bv = json.bufferViews[a.bufferView];
      const n = COMP[a.type], C = CTOR[a.componentType], bpe = C.BYTES_PER_ELEMENT;
      const stride = bv.byteStride || n * bpe, base = (bv.byteOffset || 0) + (a.byteOffset || 0);
      const out = asFloat || a.normalized ? new Float32Array(a.count * n) : new C(a.count * n);
      const view = new DataView(bin.buffer, bin.byteOffset);
      const norm = a.normalized ? NORM[a.componentType] : 1;
      for (let k = 0; k < a.count; k++) {
        for (let c = 0; c < n; c++) {
          const p = base + k * stride + c * bpe;
          let v;
          switch (a.componentType) {
            case 5126: v = view.getFloat32(p, true); break;
            case 5121: v = view.getUint8(p); break;
            case 5123: v = view.getUint16(p, true); break;
            case 5125: v = view.getUint32(p, true); break;
            case 5120: v = view.getInt8(p); break;
            case 5122: v = view.getInt16(p, true); break;
          }
          out[k * n + c] = a.normalized ? Math.max(v / norm, -1) : v;
        }
      }
      return out;
    }
    return { json, bin, accessor };
  }

  // Build a rig template from a GLB with one skin.
  // a model with no skeleton: every mesh baked into place and hung on one bone, so it draws like the rest
  function buildStatic(ab) {
    const { json, bin, accessor } = parseGLB(ab);
    const M = V.m, nodes = json.nodes, parentOf = new Array(nodes.length).fill(-1);
    nodes.forEach((n, i) => (n.children || []).forEach((c) => (parentOf[c] = i)));
    const local = (n) => { const m = new Float32Array(16); if (n.matrix) m.set(n.matrix); else M.m4compose(n.translation || [0, 0, 0], n.rotation || [0, 0, 0, 1], n.scale ? n.scale : 1, m); return m; };
    const world = (i) => { let m = local(nodes[i]); for (let p = parentOf[i]; p >= 0; p = parentOf[p]) { const o = new Float32Array(16); M.m4mul(local(nodes[p]), m, o); m = o; } return m; };
    const groups = new Map();
    nodes.forEach((n, ni) => {
      if (n.mesh === undefined) return;
      const W = world(ni);
      for (const prim of json.meshes[n.mesh].primitives) {
        const mat = prim.material || 0;
        if (!groups.has(mat)) groups.set(mat, { mat, pos: [], nrm: [], uv: [], idx: [], count: 0 });
        const g = groups.get(mat), A = prim.attributes;
        const pos = accessor(A.POSITION, true), nrm = A.NORMAL !== undefined ? accessor(A.NORMAL, true) : new Float32Array(pos.length);
        const uv = A.TEXCOORD_0 !== undefined ? accessor(A.TEXCOORD_0, true) : new Float32Array((pos.length / 3) * 2);
        const vc = pos.length / 3, idx = prim.indices !== undefined ? accessor(prim.indices, false) : Uint32Array.from({ length: vc }, (_, i) => i);
        for (let v = 0; v < vc; v++) {
          const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], a = nrm[v * 3], b = nrm[v * 3 + 1], c = nrm[v * 3 + 2];
          g.pos.push(W[0] * x + W[4] * y + W[8] * z + W[12], W[1] * x + W[5] * y + W[9] * z + W[13], W[2] * x + W[6] * y + W[10] * z + W[14]);
          const nx = W[0] * a + W[4] * b + W[8] * c, ny = W[1] * a + W[5] * b + W[9] * c, nz = W[2] * a + W[6] * b + W[10] * c, l = Math.hypot(nx, ny, nz) || 1;
          g.nrm.push(nx / l, ny / l, nz / l);
        }
        for (let i = 0; i < uv.length; i++) g.uv.push(uv[i]);
        for (let i = 0; i < idx.length; i++) g.idx.push(idx[i] + g.count);
        g.count += vc;
      }
    });
    const meshes = [...groups.values()].map((g) => ({
      mat: g.mat, names: [], count: g.count, pos: new Float32Array(g.pos), nrm: new Float32Array(g.nrm), uv: new Float32Array(g.uv),
      jnt: new Uint8Array(g.count * 4), wgt: (() => { const w = new Float32Array(g.count * 4); for (let v = 0; v < g.count; v++) w[v * 4] = 1; return w; })(),
      idx: g.count > 65535 ? new Uint32Array(g.idx) : new Uint16Array(g.idx),
    }));
    const materials = (json.materials || [{}]).map((m) => { const pbr = m.pbrMetallicRoughness || {}, t = pbr.baseColorTexture ? json.textures[pbr.baseColorTexture.index] : null; return { name: m.name || '', color: pbr.baseColorFactor || [1, 1, 1, 1], image: t ? t.source : -1 }; });
    const images = (json.images || []).map((im) => { const bv = json.bufferViews[im.bufferView]; return { mime: im.mimeType || 'image/png', bytes: bin.slice(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength) }; });
    let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const m of meshes) for (let i = 0; i < m.pos.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], m.pos[i + k]); hi[k] = Math.max(hi[k], m.pos[i + k]); }
    const ibm = new Float32Array(16); ibm[0] = ibm[5] = ibm[10] = ibm[15] = 1;
    return { joints: [{ name: 'root', parent: -1, t: [0, 0, 0], r: [0, 0, 0, 1], s: [1, 1, 1] }], order: [0], ibm, meshes, materials, images, clips: {}, byName: { root: 0 }, bounds: { lo, hi } };
  }

  function buildRig(ab) {
    const { json, bin, accessor } = parseGLB(ab);
    if (!json.skins || !json.skins.length) return buildStatic(ab);
    const skin = json.skins[0];
    const nodes = json.nodes;
    const parentOf = new Array(nodes.length).fill(-1);
    nodes.forEach((n, i) => (n.children || []).forEach((c) => (parentOf[c] = i)));
    const jointNodes = skin.joints;
    const nodeToJoint = new Map(jointNodes.map((n, j) => [n, j]));
    const joints = jointNodes.map((ni, j) => {
      const n = nodes[ni];
      let p = parentOf[ni];
      return {
        name: n.name,
        parent: p >= 0 && nodeToJoint.has(p) ? nodeToJoint.get(p) : -1,
        t: (n.translation || [0, 0, 0]).slice(),
        r: (n.rotation || [0, 0, 0, 1]).slice(),
        s: (n.scale || [1, 1, 1]).slice(),
      };
    });
    // parents must come before children for single-pass world updates
    const order = [];
    const seen = new Set();
    const visit = (j) => { if (seen.has(j)) return; if (joints[j].parent >= 0) visit(joints[j].parent); seen.add(j); order.push(j); };
    joints.forEach((_, j) => visit(j));
    const ibm = accessor(skin.inverseBindMatrices, true);

    // merge every skinned primitive by material
    const groups = new Map();
    nodes.forEach((n) => {
      if (n.mesh === undefined) return;
      for (const prim of json.meshes[n.mesh].primitives) {
        const mat = prim.material || 0;
        if (!groups.has(mat)) groups.set(mat, { mat, pos: [], nrm: [], uv: [], jnt: [], wgt: [], idx: [], count: 0, names: [] });
        const g = groups.get(mat);
        const A = prim.attributes;
        const pos = accessor(A.POSITION, true), nrm = accessor(A.NORMAL, true);
        const uv = A.TEXCOORD_0 !== undefined ? accessor(A.TEXCOORD_0, true) : new Float32Array((pos.length / 3) * 2);
        const jnt = accessor(A.JOINTS_0, false), wgt = accessor(A.WEIGHTS_0, true);
        const vc = pos.length / 3;
        const idx = prim.indices !== undefined ? accessor(prim.indices, false) : Uint32Array.from({ length: vc }, (_, i) => i);
        for (let i = 0; i < pos.length; i++) { g.pos.push(pos[i]); g.nrm.push(nrm[i]); }
        for (let i = 0; i < uv.length; i++) g.uv.push(uv[i]);
        for (let i = 0; i < jnt.length; i++) { g.jnt.push(jnt[i]); g.wgt.push(wgt[i]); }
        for (let i = 0; i < idx.length; i++) g.idx.push(idx[i] + g.count);
        g.count += vc;
        g.names.push(n.name);
      }
    });
    const meshes = [...groups.values()].map((g) => {
      // normalise weights so a bad export never shrinks verts
      for (let v = 0; v < g.count; v++) {
        let s = g.wgt[v * 4] + g.wgt[v * 4 + 1] + g.wgt[v * 4 + 2] + g.wgt[v * 4 + 3];
        if (s <= 0) { g.wgt[v * 4] = 1; s = 1; }
        for (let c = 0; c < 4; c++) g.wgt[v * 4 + c] /= s;
      }
      return {
        mat: g.mat, names: g.names, count: g.count,
        pos: new Float32Array(g.pos), nrm: new Float32Array(g.nrm), uv: new Float32Array(g.uv),
        jnt: new Uint8Array(g.jnt), wgt: new Float32Array(g.wgt),
        idx: g.count > 65535 ? new Uint32Array(g.idx) : new Uint16Array(g.idx),
      };
    });

    const materials = (json.materials || []).map((m) => {
      const pbr = m.pbrMetallicRoughness || {};
      const t = pbr.baseColorTexture ? json.textures[pbr.baseColorTexture.index] : null;
      return { name: m.name || '', color: pbr.baseColorFactor || [1, 1, 1, 1], emit: m.emissiveFactor || [0, 0, 0], image: t ? t.source : -1 };
    });
    const images = (json.images || []).map((im) => {
      const bv = json.bufferViews[im.bufferView];
      return { mime: im.mimeType || 'image/png', bytes: bin.slice(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength) };
    });

    // finger clips: two keys each (open -> closed). CUBICSPLINE stores [in, value, out] per key.
    const clips = {};
    for (const an of json.animations || []) {
      const chans = [];
      for (const ch of an.channels) {
        if (ch.target.path !== 'rotation' || !nodeToJoint.has(ch.target.node)) continue;
        const s = an.samplers[ch.sampler];
        const out = accessor(s.output, true);
        const keys = json.accessors[s.input].count;
        const cubic = s.interpolation === 'CUBICSPLINE';
        const at = (k) => { const b = cubic ? (3 * k + 1) * 4 : k * 4; return [out[b], out[b + 1], out[b + 2], out[b + 3]]; };
        chans.push({ j: nodeToJoint.get(ch.target.node), a: V.m.qnorm(at(0)), b: V.m.qnorm(at(keys - 1)) });
      }
      clips[an.name] = chans;
    }
    const byName = {};
    joints.forEach((jt, j) => (byName[jt.name] = j));
    return { joints, order, ibm, meshes, materials, images, clips, byName };
  }

  V.parseGLB = parseGLB;
  V.buildRig = buildRig;
  V.buildStatic = buildStatic;
  V.b64ToBuffer = (b64) => {
    const s = atob(b64), u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return u.buffer;
  };
})(globalThis.V || (globalThis.V = {}));

// ===== world.js =====
// The facility. The floor plan is a grid of 1 metre cells: every cell is open from a floor height to a
// ceiling height, so a doorway, a crawl space and a vent high in a wall are all the same thing.
// Every solid thing is added once and becomes BOTH the picture and the collision, so what you see is
// exactly what your hands hit.
(function (V) {
  'use strict';
  const M = V.m, AXES = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  // texture layers, in the order they are stacked in surfaces.jpg
  const T = (V.T = { wall: 0, wallUp: 1, tile: 2, panel: 3, concrete: 4, lino: 5, grate: 6, ceil: 7, ceilCon: 8, corrugated: 9, plate: 10, crate: 11, planks: 12, plastic: 13, card: 14, grass: 15, bark: 16, leaves: 17, hazard: 18, flat: 19, rust: 20, stone: 21, carpet: 22, lobbyWall: 23, louvre: 24, rock: 25, dirt: 26, crystal: 27, paper: 28, rug: 29, damask: 30, litter: 31 });
  const CELL = 2, CAP = 1.0, W = 160, D = 160, TOP = 12, FW = 116, FD = 96; // the facility fills one corner, the other maps lie round it
  V.MAP = { W, D, TOP, FW, FD };
  // the computer in the lobby: where it stands, and where every key is on its board (metres from the top left corner)
  { const U = 0.05, keys = [], row = (r, x, l, w = 1) => { for (const t of l) { keys.push({ t, x: x * U, z: r * U, w: w * U, d: U }); x += w; } }; row(0, 0, ['NAME', 'ROOM', 'MIC', 'COLOR'], 3); keys.forEach((k) => (k.big = 1)); row(1, 0, [...'1234567890']); row(1, 10, ['DEL'], 2); row(2, 0, [...'QWERTYUIOP']); keys.push({ t: 'ENTER', x: 10 * U, z: 2 * U, w: 2 * U, d: 2 * U }); row(3, 0.5, [...'ASDFGHJKL']); row(4, 1, [...'ZXCVBNM-']); row(4, 9, ['SPACE'], 3); V.COMPUTER = { at: [55.7, 0, 81.7], yaw: 0.96, tilt: 0.20, board: [0, 0.545, 0.125], w: 12 * U, d: 5 * U, keys, screen: [0, 0.765, -0.074], sw: 0.384, sh: 0.288 }; }

  // the machines that take scrap and ore, and the ones that sell: middle of their back on the floor, and which way they look
  V.MACHINES = [{ kind: 'recycler', at: [65.98, 0, 76.02], yaw: 0 }, { kind: 'depositor', at: [67.42, 0, 76.02], yaw: 0 }, { kind: 'recycler', at: [37.15, 0.09, 94.12], yaw: Math.PI, cave: 1 }, { kind: 'depositor', at: [39.25, 0.09, 94.12], yaw: Math.PI, cave: 1 }];

  // the big board on the lobby's south wall and the buttons on the desk under it, seen by whoever reads it: left to right
  V.BOARD = { at: [61.8, 1.98, 91.86], w: 6.4, h: 2.4, keys: [-2.55, -1.1, 0, 1.1] };
  // the stands in the monster room. The first is taken
  V.STANDS = [82, 85.2, 88.3, 78.9].map((z) => ({ at: [74.85, 0.16, z], yaw: -Math.PI / 2 }));
  // every way out that only an ape fits through: the middle of the opening, and which way it faces. den: the monster room's own door
  V.GATES = [[54, 70, 0, -1], [64, 70, 0, -1], [41, 81, -1, 0], [14, 48, 1, 0], [19, 16, 1, 0], [102, 28, -1, 0], [97, 23, -1, 0], [102, 62, -1, 0], [98, 79, -1, 0], [19, 78, 1, 0], [14, 60, 1, 0], [54, 76, 0, 1], [64, 76, 0, 1], [48, 81, 1, 0]].map(([x, z, a, b]) => ({ at: [x, z], n: [a, b] })); V.GATES.push({ at: [70, 82], n: [-1, 0], h: 2.4, den: true });

  // ---------- what each area is made of
  const STYLE = [
    { name: 'corridor', wall: T.wall, up: T.wallUp, floor: T.concrete, ceil: T.ceilCon, tint: [0.82, 0.88, 0.86], k: 'stone' },
    { name: 'lobby', wall: T.lobbyWall, up: T.wallUp, floor: T.lino, ceil: T.ceil, tint: [1, 0.95, 0.86], k: 'wood', fk: 'stone' },
    { name: 'hall', wall: T.wall, up: T.wallUp, floor: T.concrete, ceil: T.ceilCon, tint: [0.9, 0.86, 0.78], k: 'stone' },
    { name: 'labs', wall: T.tile, up: T.tile, floor: T.lino, ceil: T.ceil, tint: [0.84, 0.95, 1], k: 'stone' },
    { name: 'warehouse', wall: T.corrugated, up: T.corrugated, floor: T.concrete, ceil: T.ceilCon, tint: [0.62, 0.68, 0.7], k: 'metal' },
    { name: 'cafeteria', wall: T.wall, up: T.wallUp, floor: T.lino, ceil: T.ceil, tint: [0.98, 0.9, 0.72], k: 'stone' },
    { name: 'generator', wall: T.panel, up: T.panel, floor: T.grate, ceil: T.ceilCon, tint: [0.86, 0.72, 0.6], k: 'metal', fk: 'metal' },
    { name: 'greenhouse', wall: T.wall, up: T.wallUp, floor: T.grass, ceil: T.ceilCon, tint: [0.76, 0.92, 0.76], k: 'stone', fk: 'grass' },
    { name: 'containment', wall: T.panel, up: T.panel, floor: T.grate, ceil: T.panel, tint: [0.72, 0.74, 0.78], k: 'metal', fk: 'metal' },
    { name: 'loading dock', wall: T.wall, up: T.corrugated, floor: T.concrete, ceil: T.ceilCon, tint: [0.88, 0.86, 0.8], k: 'stone' },
    { name: 'pipe works', wall: T.stone, up: T.stone, floor: T.concrete, ceil: T.ceilCon, tint: [0.74, 0.8, 0.8], k: 'stone' },
    { name: 'play lab', wall: T.tile, up: T.wallUp, floor: T.plastic, ceil: T.ceil, tint: [1, 0.94, 0.8], k: 'plastic', fk: 'plastic' },
    { name: 'safe room', wall: T.panel, up: T.panel, floor: T.lino, ceil: T.ceil, tint: [0.66, 0.92, 0.74], k: 'metal', safe: 1 },
    { name: 'vent', wall: T.plate, up: T.plate, floor: T.plate, ceil: T.plate, tint: [0.72, 0.76, 0.78], k: 'metal', fk: 'metal', scale: 0.5 },
    { name: 'caves', wall: T.rock, up: T.rock, floor: T.dirt, ceil: T.rock, tint: [1, 1, 1], k: 'stone' },
    { name: 'cave mouth', wall: T.planks, up: T.planks, floor: T.dirt, ceil: T.planks, tint: [0.66, 0.56, 0.46], k: 'wood', fk: 'stone', scale: 0.5 },
    { name: 'monster room', wall: T.stone, up: T.stone, floor: T.concrete, ceil: T.ceilCon, tint: [0.56, 0.50, 0.49], k: 'stone' },
    // the maps you can vote for. fs, cs: how large the picture lies on the floor and the ceiling. ft, ct, ut: their own tint. sky: no roof
    { name: 'mansion', wall: T.damask, up: T.wallUp, floor: T.planks, ceil: T.wallUp, tint: [1.12, 1.02, 0.98], ft: [0.66, 0.42, 0.30], fs: 0.5, ct: [0.96, 0.88, 0.74], ut: [0.78, 0.62, 0.52], k: 'wood' },
    { name: 'mansion hall', wall: T.damask, up: T.wallUp, floor: T.lino, ceil: T.wallUp, tint: [1.12, 1.02, 0.98], ft: [0.96, 0.92, 0.84], ct: [0.96, 0.88, 0.74], ut: [0.78, 0.62, 0.52], k: 'wood', fk: 'stone' },
    { name: 'mansion kitchen', wall: T.tile, up: T.wallUp, floor: T.lino, ceil: T.wallUp, tint: [0.98, 0.94, 0.84], ct: [0.86, 0.80, 0.70], k: 'stone' },
    { name: 'conservatory', wall: T.stone, up: T.wallUp, floor: T.concrete, ceil: T.planks, tint: [0.92, 0.92, 0.88], ct: [0.34, 0.40, 0.36], cs: 0.5, ut: [0.70, 0.76, 0.70], k: 'stone' },
    { name: 'sewers', wall: T.stone, up: T.stone, floor: T.concrete, ceil: T.stone, tint: [0.62, 0.70, 0.62], ft: [0.40, 0.44, 0.36], k: 'stone', fk: 'water' },
    { name: 'sewer room', wall: T.stone, up: T.stone, floor: T.concrete, ceil: T.ceilCon, tint: [0.72, 0.74, 0.68], k: 'stone' },
    { name: 'hospital', wall: T.wall, up: T.wallUp, floor: T.lino, ceil: T.ceil, tint: [0.86, 0.96, 0.94], ft: [0.92, 0.96, 0.94], k: 'stone' },
    { name: 'hospital ward', wall: T.tile, up: T.wallUp, floor: T.lino, ceil: T.ceil, tint: [0.88, 0.98, 1.0], ft: [0.80, 0.90, 0.92], k: 'stone' },
    { name: 'yellow halls', wall: T.paper, up: T.paper, floor: T.rug, ceil: T.ceil, tint: [1.05, 1.0, 0.86], scale: 1 / 3, y4: 3.02, ft: [1.0, 0.94, 0.72], fs: 0.5, ct: [1.02, 0.98, 0.78], cs: 0.25, k: 'wood', fk: 'fabric' },
    { name: 'night forest', wall: T.leaves, up: T.leaves, floor: T.litter, ceil: T.flat, tint: [0.42, 0.50, 0.44], ut: [0.10, 0.13, 0.13], y4: 7, ft: [0.86, 0.88, 0.80], fs: 1 / 3, scale: 0.4, k: 'grass', fk: 'grass', sky: 1 },
    { name: 'cabin', wall: T.planks, up: T.planks, floor: T.planks, ceil: T.planks, tint: [0.74, 0.62, 0.50], ft: [0.66, 0.54, 0.44], ct: [0.42, 0.34, 0.28], scale: 0.5, k: 'wood' },

  ];
  const ID = {}; STYLE.forEach((s, i) => (ID[s.name] = i));
  V.STYLE = STYLE;

  // rooms: x0, z0, x1, z1, ceiling, style, what the map board calls it
  const ROOMS = [
    [14, 26, 102, 30, 3.4, 'corridor'], [14, 66, 102, 70, 3.4, 'corridor'], [14, 26, 18, 70, 3.4, 'corridor'], [98, 26, 102, 70, 3.4, 'corridor'],
    [18, 46, 46, 50, 3.4, 'corridor'], [72, 46, 98, 50, 3.4, 'corridor'], [57, 30, 61, 36, 3.4, 'corridor'], [57, 60, 61, 66, 3.4, 'corridor'],
    [46, 36, 72, 60, 11, 'hall', 'Main hall'], [19, 31, 45, 45, 4, 'labs', 'Labs'], [73, 31, 97, 45, 8, 'warehouse', 'Warehouse'],
    [19, 51, 45, 65, 4, 'cafeteria', 'Cafeteria'], [73, 51, 97, 65, 8, 'generator', 'Generator'], [19, 6, 45, 25, 10, 'greenhouse', 'Greenhouse'],
    [50, 8, 68, 25, 6, 'containment', 'Containment'], [73, 6, 97, 25, 9, 'loading dock', 'Loading dock'], [19, 71, 41, 88, 6, 'pipe works', 'Pipe works'],
    [77, 71, 98, 88, 7, 'play lab', 'Play lab'], [48, 76, 70, 92, 5, 'lobby', 'Lobby'], [71, 77, 76, 90, 4, 'monster room', 'Monsters'],
    [4, 44, 12, 52, 3.2, 'safe room', 'Safe'], [104, 20, 112, 29, 3.2, 'safe room', 'Safe'], [104, 58, 112, 66, 3.2, 'safe room', 'Safe'],
  ];
  // doorways big enough for anything
  const DOORS = [
    [30, 30, 34, 31], [24, 45, 28, 46], [45, 36, 46, 40], [84, 30, 88, 31], [76, 45, 80, 46], [72, 36, 73, 40], [97, 40, 98, 44], [36, 50, 40, 51], [24, 65, 28, 66], [45, 54, 46, 58],
    [88, 50, 92, 51], [78, 65, 82, 66], [72, 54, 73, 58], [24, 25, 28, 26], [45, 14, 50, 18], [57, 25, 61, 26], [68, 14, 73, 18], [82, 25, 86, 26], [22, 70, 26, 71], [35, 70, 39, 71], [80, 70, 84, 71], [92, 70, 96, 71],
  ];
  // ape-sized crawl spaces and vents: x0, z0, x1, z1, floor, top
  const VENTS = [
    [53, 70, 55, 76, 0, 1.3], [63, 70, 65, 76, 0, 1.3],           // lobby hatches
    [12, 47, 14, 49, 0, 1.3], [102, 27, 104, 29, 0, 1.3], [102, 61, 104, 63, 0, 1.3], // safe room hatches
    [7, 15, 9, 44, 0, 1.3], [7, 15, 19, 17, 0, 1.3],               // safe room to greenhouse
    [97, 22, 104, 24, 0, 1.3],                                       // safe room to loading dock
    [108, 66, 110, 80, 0, 1.3], [98, 78, 110, 80, 0, 1.3],         // safe room to play lab
    [45, 43, 46, 44, 0, 1.2], [18, 60, 19, 61, 0, 1.2], [86, 65, 87, 66, 0, 1.2], [97, 34, 98, 35, 0, 1.2], [22, 30, 23, 31, 0, 1.2], [41, 80, 48, 82, 0, 1.3],
    [45, 41, 46, 42, 2.5, 3.7], [72, 41, 73, 42, 4.7, 5.9], [72, 52, 73, 53, 4.7, 5.9], [45, 52, 46, 53, 2.5, 3.7], // high vents out of the hall
  ];

  // ---------- every map there is. The first is the building itself. rooms and doors as above; start: where everybody begins, mon: where monsters are let in
  const plan = (x, z, m) => { const q = (l) => (l || []).map((r) => [r[0] + x, r[1] + z, r[2] + x, r[3] + z, ...r.slice(4)]), p = (a) => [a[0] + x, a[1] + z]; m.o = [x, z]; m.rooms = q(m.rooms); m.doors = q(m.doors); m.fill = q(m.fill); m.seed = p(m.seed); m.start = p(m.start); m.mon = m.mon.map(p); m.box = [x - 2, z - 1, x + m.size[0], z + m.size[1]]; return m; };
  V.MAPS = [
    { id: 'facility', name: 'Facility', box: [0, 0, FW, FD], seed: [59, 28], start: [59, 33.5], mon: [[56, 14], [62, 14]], fog: [0.010, 0.016, 0.018] },
    plan(2, 99, {
      id: 'mansion', name: 'Mansion', size: [55, 60], door: 'mansion', seed: [10, 36], start: [28, 52], mon: [[33, 5.5], [20, 5.5]], fog: [0.016, 0.011, 0.009],
      rooms: [[20, 39, 35, 57, 8, 'mansion hall'], [2, 34, 53, 38, 4, 'mansion'], [2, 39, 19, 57, 4.6, 'mansion'], [36, 39, 53, 57, 5, 'mansion'], [16, 15, 38, 33, 7, 'mansion'], [2, 15, 14, 33, 3.6, 'mansion kitchen'], [40, 15, 53, 33, 6, 'conservatory'], [2, 11, 53, 14, 3.6, 'mansion'],
        [2, 1, 13, 10, 3.6, 'mansion'], [14, 1, 26, 10, 3.6, 'mansion'], [27, 1, 39, 10, 3.6, 'mansion'], [40, 1, 53, 10, 3.6, 'mansion']],
      doors: [[21, 38, 23, 39], [32, 38, 34, 39], [9, 38, 11, 39], [44, 38, 46, 39], [19, 46, 20, 49], [35, 46, 36, 49], [18, 33, 21, 34], [33, 33, 36, 34], [6, 33, 8, 34], [46, 33, 49, 34], [6, 14, 8, 15], [19, 14, 21, 15], [33, 14, 35, 15], [45, 14, 47, 15],
        [7, 10, 9, 11], [19, 10, 21, 11], [32, 10, 34, 11], [46, 10, 48, 11], [14, 23, 16, 25], [38, 22, 40, 25], [13, 4, 14, 6], [26, 4, 27, 6], [39, 4, 40, 6]],
    }),
    plan(118, 109, {
      id: 'sewers', name: 'Sewers', size: [42, 51], door: 'sewers', seed: [21, 25], start: [21, 44], mon: [[21, 3], [36, 6]], fog: [0.008, 0.014, 0.010],
      rooms: [[18, 1, 24, 49, 5, 'sewers'], [2, 4, 7, 45, 3.8, 'sewers'], [34, 4, 39, 45, 3.8, 'sewers'], [2, 4, 39, 9, 3.8, 'sewers'], [2, 40, 39, 45, 3.8, 'sewers'], [7, 22, 34, 27, 3.8, 'sewers'],
        [8, 10, 17, 21, 5, 'sewer room'], [25, 10, 33, 21, 5, 'sewer room'], [8, 28, 17, 39, 6, 'sewers'], [25, 28, 33, 39, 4, 'sewer room']],
      doors: [[7, 14, 8, 17], [17, 13, 18, 16], [11, 9, 13, 10], [12, 21, 14, 22, 2.9, 'sewer room'], [24, 15, 25, 18], [33, 12, 34, 14], [28, 9, 30, 10], [28, 21, 30, 22], [7, 32, 8, 35], [17, 31, 18, 34], [11, 27, 14, 28], [11, 39, 14, 40], [24, 32, 25, 34], [33, 34, 34, 36], [28, 27, 30, 28], [28, 39, 30, 40]],
    }),
    plan(118, 2, {
      id: 'hospital', name: 'Hospital', size: [42, 53], door: 'hospital', seed: [10, 10], start: [12.5, 45.5], look: -1.2, mon: [[33.5, 2.5], [20, 4]], fog: [0.011, 0.015, 0.016],
      rooms: [[2, 8, 39, 12, 3.4, 'hospital'], [2, 38, 39, 42, 3.4, 'hospital'], [2, 8, 6, 42, 3.4, 'hospital'], [35, 8, 39, 42, 3.4, 'hospital'], [18, 12, 22, 38, 3.4, 'hospital'],
        [2, 1, 13, 7, 3.4, 'hospital ward'], [14, 1, 26, 7, 3.4, 'hospital ward'], [27, 1, 39, 7, 3.4, 'hospital'], [7, 13, 17, 24, 3.6, 'hospital ward'], [7, 26, 17, 37, 3.6, 'hospital ward'], [23, 13, 34, 24, 4.4, 'hospital ward'], [23, 26, 34, 37, 3.6, 'hospital ward'], [2, 43, 24, 51, 4, 'hospital'], [26, 43, 39, 51, 3.6, 'hospital ward']],
      doors: [[6, 7, 8, 8], [19, 7, 21, 8], [31, 7, 33, 8], [13, 3, 14, 5], [26, 3, 27, 5], [6, 17, 7, 20], [17, 15, 18, 18], [6, 30, 7, 33], [17, 32, 18, 35], [11, 24, 13, 26], [22, 17, 23, 20], [34, 15, 35, 18], [22, 29, 23, 32], [34, 31, 35, 34], [27, 24, 29, 26], [7, 42, 10, 43], [18, 42, 21, 43], [31, 42, 33, 43], [24, 46, 26, 48], [11, 12, 13, 13], [28, 12, 30, 13], [11, 37, 13, 38]],
    }),
    plan(118, 56, { id: 'halls', name: 'Yellow Halls', size: [42, 52], door: 'yellow halls', seed: [21, 26], start: [20.5, 40.5], mon: [[8.5, 5.5], [33.5, 5.5]], fog: [0.026, 0.023, 0.012], rooms: [[1, 1, 41, 51, 2.98, 'yellow halls']], doors: [], fill: [[8, 1, 9, 2], [21, 1, 22, 9], [28, 1, 29, 2], [34, 1, 35, 4], [14, 4, 15, 21], [31, 4, 32, 5], [28, 5, 29, 10], [8, 7, 10, 8], [12, 7, 14, 8], [15, 7, 17, 8], [19, 7, 21, 8], [22, 7, 28, 8], [34, 7, 37, 8], [40, 7, 41, 8], [34, 8, 35, 14], [4, 11, 5, 12], [21, 12, 22, 14], [28, 12, 29, 21], [8, 13, 9, 20], [12, 13, 14, 14], [18, 13, 19, 14], [22, 13, 25, 14], [29, 13, 30, 14], [33, 13, 34, 14], [34, 17, 35, 22], [1, 19, 3, 20], [6, 19, 8, 20], [12, 19, 14, 20], [17, 19, 28, 20], [29, 19, 31, 20], [35, 19, 41, 20], [4, 22, 5, 23], [8, 23, 9, 28], [11, 23, 12, 24], [14, 24, 15, 47], [28, 24, 29, 26], [34, 24, 35, 26], [1, 25, 4, 26], [7, 25, 8, 26], [21, 25, 28, 26], [29, 25, 34, 26], [35, 25, 41, 26], [21, 26, 22, 29], [18, 27, 19, 28], [27, 28, 28, 29], [34, 28, 35, 32], [1, 31, 4, 32], [6, 31, 10, 32], [13, 31, 14, 32], [15, 31, 22, 32], [25, 31, 34, 32], [8, 32, 9, 41], [34, 35, 35, 39], [1, 37, 8, 38], [11, 37, 12, 38], [21, 37, 34, 38], [35, 37, 41, 38], [28, 38, 29, 45], [34, 42, 35, 51], [8, 43, 9, 45], [21, 43, 22, 45], [1, 44, 4, 45], [6, 44, 8, 45], [15, 44, 18, 45], [22, 44, 24, 45], [27, 44, 28, 45], [29, 44, 30, 45], [33, 44, 34, 45], [38, 44, 41, 45], [3, 47, 4, 48], [8, 48, 9, 51], [17, 48, 18, 49], [14, 49, 15, 51]] }),
    plan(60, 99, {
      id: 'forest', name: 'Night Forest', size: [56, 61], door: 'night forest', seed: [27, 44], start: [27.5, 44.5], mon: [[9, 9], [45, 9]], fog: [0.010, 0.015, 0.021],
      rooms: [[1, 1, 54, 59, 12, 'night forest']], doors: [],
      fill: [[1, 1, 7, 3], [1, 1, 3, 7], [20, 1, 32, 2], [48, 1, 54, 3], [51, 1, 54, 8], [52, 20, 54, 33], [1, 24, 2, 37], [1, 52, 4, 59], [1, 56, 9, 59], [47, 56, 54, 59], [51, 50, 54, 59], [22, 58, 36, 59]],
    }),
  ];

  // the ways into the caves, cut through the walls: no monster fits
  const MOUTHS = [[18, 77, 19, 79, 0, 1.3], [13, 59, 14, 61, 0, 1.3]];

  class World {
    constructor(opts = {}) {
      this.prims = []; this.grid = new Map(); this.lamps = []; this.flickers = []; this.signs = [];
      this.buf = { pos: [], nrm: [], uv: [], col: [], lay: [], idx: [] }; this.glass = { pos: [], nrm: [], uv: [], col: [], lay: [], idx: [] };
      this.spawn = [59, 0, 82.6]; this.spawnYaw = 0; this.rand = M.rng(4417);
      this.dig(); this.carve(); this.shell(); this.furnish(); this.dress(); this.lights(); this.signage(); this.caves(); this.den(); this.levels(); this.index(); this.ores(); this.navigation(); this.rock(); this.chunk();
    }
    // ---------- floor plan
    at(x, z) { x |= 0; z |= 0; return x < 0 || z < 0 || x >= W || z >= D ? -1 : z * W + x; }
    carve(bare) {
      this.F = new Float32Array(W * D); this.C = new Float32Array(W * D); this.K = new Uint8Array(W * D);
      const cut = (x0, z0, x1, z1, f, c, k) => { for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) { const i = z * W + x; if (this.C[i] > this.F[i] && this.C[i] >= c) continue; this.F[i] = f; this.C[i] = c; this.K[i] = k; } };
      for (const r of ROOMS) cut(r[0], r[1], r[2], r[3], 0, r[4], ID[r[5]]);
      for (const d of DOORS) cut(d[0], d[1], d[2], d[3], 0, 3, ID.corridor);
      for (const v of VENTS) cut(v[0], v[1], v[2], v[3], v[4], v[5], ID.vent); cut(70, 81, 71, 83, 0, 2.4, ID['monster room']);
      this.rooms = ROOMS; this.doors = DOORS; this.vents = VENTS; V.MAPS.forEach((m, n) => { if (!n) return; for (const r of m.rooms) cut(r[0], r[1], r[2], r[3], 0, r[4], ID[r[5]]); for (const d of m.doors) cut(d[0], d[1], d[2], d[3], 0, d[4] || 2.9, ID[d[5] || m.door]); for (const f of m.fill || []) for (let z = f[1]; z < f[3]; z++) for (let x = f[0]; x < f[2]; x++) this.C[z * W + x] = 0; }); const c = this.cv; if (bare || !c) return;
      const was = this.C.slice(), beside = (x, z) => { for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const i = this.at(x + a, z + b); if (x + a >= 0 && i >= 0 && was[i] > this.F[i]) return true; } return false; };
      for (let z = 0; z < 44; z++) for (let x = 0; x < 47; x++) { const h = c.top[z * 48 + x], i = (z + 52) * W + x; if (h > 0 && !beside(x, z + 52)) { this.F[i] = 0; this.C[i] = h; this.K[i] = ID.caves; } }
      this.mouths = MOUTHS; for (const v of MOUTHS) for (let z = v[1]; z < v[3]; z++) for (let x = v[0]; x < v[2]; x++) { const i = z * W + x; this.F[i] = v[4]; this.C[i] = v[5]; this.K[i] = ID['cave mouth']; }
    }
    open(i) { return i >= 0 && this.C[i] > this.F[i]; }
    styleAt(x, z) { const i = this.at(x, z); return this.open(i) ? STYLE[this.K[i]] : null; }
    kindAt(p) { return this.dist(p[0], p[1], p[2]) < 0.3 ? this.kindOf(this.near, p[0], p[2]) : this.groundKind(p[0], p[2]); }
    groundKind(x, z) { const s = this.styleAt(x, z); return s ? s.fk || s.k : 'stone'; }
    heightAt(x, z) { const i = this.at(x, z); return this.open(i) ? this.F[i] : 0; }
    // what you stand on: flat everywhere but in the caves
    floorY(x, z) { const c = this.cv, i = this.at(x, z); if (!c || i < 0 || this.K[i] !== ID.caves || this.C[i] <= 0) return this.heightAt(x, z); const u = M.clamp(x * 2 - 0.5, 0, 94.999), v = M.clamp((z - 52) * 2 - 0.5, 0, 86.999), a = u | 0, b = v | 0, f = u - a, g = v - b, F = c.floor, k = b * 96 + a; return (F[k] * (1 - f) + F[k + 1] * f) * (1 - g) + (F[k + 96] * (1 - f) + F[k + 97] * f) * g; }
    inCave(p) { const i = this.at(p[0], p[2]); return this.open(i) && this.K[i] === ID.caves; }
    // lobby, safe rooms, and any crawl space too small for a monster
    hidden(p) { const i = this.at(p[0], p[2]); if (!this.open(i)) return false; const n = STYLE[this.K[i]].name; return n === 'lobby' || n === 'safe room' || n === 'vent' || n === 'caves' || n === 'cave mouth' || n === 'monster room'; }
    zone(p) { const s = this.styleAt(p[0], p[2]); return s ? s.name : 'corridor'; }
    // which map a spot belongs to: 0 is the facility
    region(x, z) { if (x < FW && z < FD) return 0; for (let i = 1; i < V.MAPS.length; i++) { const b = V.MAPS[i].box; if (x >= b[0] && z >= b[1] && x < b[2] && z < b[3]) return i; } return 0; }

    // ---------- the caves: one skin of rock, and how far everything is from it
    dig() {
      const D = V.CAVE; if (!D || V.NOCAVE) return; const bytes = (s) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); return a; }, X = 192, Y = 40, Z = 176, f = new Uint8Array(X * Y * Z), map = bytes(D.m), bl = bytes(D.b), L = new Float32Array(256);
      for (let i = 0; i < 256; i++) L[i] = Math.sign(i - 128) * Math.pow(Math.abs(i - 128) / 127, 1.6); let k = 0;
      for (let z = 0; z < Z / 8; z++) for (let y = 0; y < Y / 8; y++) for (let x = 0; x < X / 8; x++) { const m = map[(z * (Y / 8) + y) * (X / 8) + x]; for (let c = 0; c < 8; c++) for (let e = 0; e < 8; e++) { const o = ((z * 8 + c) * Y + y * 8 + e) * X + x * 8; if (m === 2) { f.set(bl.subarray(k, k + 8), o); k += 8; } else f.fill(m ? 255 : 1, o, o + 8); } }
      const cv = (this.cv = { f, L, kind: 'stone', t: 9, pos: new Uint16Array(bytes(D.p).buffer), nrm: new Int8Array(bytes(D.n).buffer), idx: new Uint16Array(bytes(D.i).buffer), top: new Float32Array(48 * 44), floor: new Float32Array(96 * 88) });
      // how high the roof is over every metre, and where the ground lies every half metre
      for (let z = 0; z < 44; z++) for (let x = 0; x < 48; x++) { let h = 0; for (let y = 39; y > 0 && !h; y--) for (let c = 0; c <= 4 && !h; c++) for (let a = 0; a <= 4; a++) if (f[(Math.min(175, z * 4 + c) * Y + y) * X + Math.min(191, x * 4 + a)] > 128) { h = y * 0.25; break; } cv.top[z * 48 + x] = h; }
      for (let z = 0; z < 88; z++) for (let x = 0; x < 96; x++) { const px = x / 2 + 0.25, pz = z / 2 + 52.25; let y = 0.02, g = 0; for (; y < 6; y += 0.05) if (this.cave(px, y, pz) > 0.03) { g = 1; break; } cv.floor[z * 96 + x] = g ? Math.max(0, y - 0.045) : 0; }
    }
    // distance to the rock, positive in the air
    cave(x, y, z) {
      const { f, L } = this.cv; let u = x * 4, v = y * 4 + 1, w = (z - 52) * 4; u = u < 0 ? 0 : u > 190.999 ? 190.999 : u; v = v < 0 ? 0 : v > 38.999 ? 38.999 : v; w = w < 0 ? 0 : w > 174.999 ? 174.999 : w;
      const a = u | 0, b = v | 0, c = w | 0, p = u - a, q = v - b, r = w - c, i = (c * 40 + b) * 192 + a, j = i + 7680, P = 1 - p, Q = 1 - q;
      return ((L[f[i]] * P + L[f[i + 1]] * p) * Q + (L[f[i + 192]] * P + L[f[i + 193]] * p) * q) * (1 - r) + ((L[f[j]] * P + L[f[j + 1]] * p) * Q + (L[f[j + 192]] * P + L[f[j + 193]] * p) * q) * r;
    }
    caveNormal(x, y, z) { const e = 0.07, n = [this.cave(x + e, y, z) - this.cave(x - e, y, z), this.cave(x, y + e, z) - this.cave(x, y - e, z), this.cave(x, y, z + e) - this.cave(x, y, z - e)]; return M.len(n) < 1e-6 ? [0, 1, 0] : M.norm(n); }
    // the picture of it, handed over with everything else
    // the colour of a point of rock says how much it faces the side, the top and the front, its first texture number how far it faces up:
    // taken from all the faces round it, so that no edge of a face shows in the stone
    rock() {
      const c = this.cv, b = this.buf; if (!c) return; const v = b.pos.length / 3, n = c.pos.length / 3, W = new Float32Array(n * 3), U = new Float32Array(n * 2), P = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) P[i] = c.pos[i] / 1000 + (i % 3 === 2 ? 51 : -1);
      for (let t = 0; t < c.idx.length; t += 3) { const i = c.idx[t] * 3, j = c.idx[t + 1] * 3, k = c.idx[t + 2] * 3, a = P[j] - P[i], d = P[j + 1] - P[i + 1], e = P[j + 2] - P[i + 2], f = P[k] - P[i], g = P[k + 1] - P[i + 1], h = P[k + 2] - P[i + 2], x = d * h - e * g, y = e * f - a * h, z = a * g - d * f, L = Math.hypot(x, y, z); if (L < 1e-9) continue; for (const o of [i, j, k]) { W[o] += Math.abs(x * x * x) / (L * L); W[o + 1] += Math.abs(y * y * y) / (L * L); W[o + 2] += Math.abs(z * z * z) / (L * L); U[o / 3 * 2] += y; U[o / 3 * 2 + 1] += L; } }
      for (let i = 0; i < n; i++) { const o = i * 3, s = W[o] + W[o + 1] + W[o + 2] || 1; b.pos.push(P[o], P[o + 1], P[o + 2]); b.nrm.push(c.nrm[o] / 127, c.nrm[o + 1] / 127, c.nrm[o + 2] / 127); b.uv.push(U[i * 2] / (U[i * 2 + 1] || 1), 0); b.col.push(W[o] / s, W[o + 1] / s, W[o + 2] / s); b.lay.push(T.rock); } for (const i of c.idx) b.idx.push(v + i); c.pos = c.nrm = c.idx = null; V.CAVE = null;
    }

    // ---------- walls, floors and ceilings: hidden boxes to touch, merged faces to see
    shell() {
      const { F, C, K } = this, solid = (i) => i < 0 || C[i] <= F[i], cave = (i) => K[i] === ID.caves;
      const greedy = (key, out) => { // biggest rectangles of equal keys
        const done = new Uint8Array(W * D);
        for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) {
          const i = z * W + x, k = done[i] ? null : key(i, x, z); if (k === null) continue;
          let w = 1; while (x + w < W && !done[i + w] && key(i + w, x + w, z) === k) w++;
          let h = 1; for (; z + h < D; h++) { let ok = true; for (let a = 0; a < w; a++) if (done[i + h * W + a] || key(i + h * W + a, x + a, z + h) !== k) { ok = false; break; } if (!ok) break; }
          for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) done[i + b * W + a] = 1;
          out(x, z, w, h, i);
        }
      };
      const hid = (x, z, w, d, y0, y1, kind) => this.box([x + w / 2, (y0 + y1) / 2, z + d / 2], [w / 2, (y1 - y0) / 2, d / 2], { draw: false, kind });
      // the wall takes the sound of the room beside it
      const near = (x, z) => { for (let r = 1; r <= 1; r++) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const j = this.at(x + a, z + b); if (x + a >= 0 && z + b >= 0 && !solid(j) && !cave(j)) return j; } return -1; };
      greedy((i, x, z) => { if (!solid(i)) return null; const j = near(x, z); return j < 0 ? null : STYLE[K[j]].k; }, (x, z, w, h, i) => hid(x, z, w, h, -1, TOP + 1, STYLE[K[near(x, z)]].k));
      greedy((i) => (solid(i) || cave(i) ? null : C[i] * 100 + K[i]), (x, z, w, h, i) => hid(x, z, w, h, C[i], TOP + 1, STYLE[K[i]].name === 'vent' ? 'metal' : 'stone'));
      greedy((i) => (solid(i) || F[i] <= 0 ? null : F[i]), (x, z, w, h, i) => hid(x, z, w, h, -1, F[i], 'metal'));

      const b = this.buf, S4 = 0.25;
      greedy((i) => (solid(i) || cave(i) ? null : K[i] * 100 + F[i]), (x, z, w, h, i) => { const s = STYLE[K[i]], y = F[i], k = s.fs || s.scale || S4; if (s.sky === 2) return; this.quad(b, [[x, y, z], [x, y, z + h], [x + w, y, z + h], [x + w, y, z]], [0, 1, 0], [[x * k, z * k], [x * k, (z + h) * k], [(x + w) * k, (z + h) * k], [(x + w) * k, z * k]], s.floor === T.grass || s.floor === T.plastic ? [0.9, 0.9, 0.9] : s.ft || s.tint, s.floor); });
      greedy((i) => (solid(i) || cave(i) ? null : K[i] * 100 + C[i]), (x, z, w, h, i) => { const s = STYLE[K[i]], y = C[i], k = s.cs || s.scale || S4; if (s.sky) return; this.quad(b, [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], [0, -1, 0], [[x * k, z * k], [(x + w) * k, z * k], [(x + w) * k, (z + h) * k], [x * k, (z + h) * k]], s.ct || s.tint, s.ceil); });
      // walls: for each open cell side, the part of its height that its neighbour does not share
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const along = dx ? D : W, across = dx ? W : D;
        for (let c = 0; c < across; c++) {
          let run = null;
          const flush = () => { if (!run) return; const s = STYLE[run.k], y4 = s.y4 || 4, k = s.scale || S4; for (const [lo, hi] of run.parts) for (const [a, e, lay] of [[lo, Math.min(hi, y4), s.wall], [Math.max(lo, y4), hi, s.up]]) { if (e - a < 0.01) continue; const p = dx ? c + (dx > 0 ? 1 : 0) : c + (dz > 0 ? 1 : 0), u0 = run.a, u1 = run.e, P = (u, y) => (dx ? [p, y, u] : [u, y, p]); this.quad(b, [P(u0, a), P(u1, a), P(u1, e), P(u0, e)], [-dx, 0, -dz], [[u0 * k, a * k], [u1 * k, a * k], [u1 * k, e * k], [u0 * k, e * k]], a >= y4 && s.ut ? s.ut : s.tint, lay); } run = null; };
          for (let t = 0; t <= along; t++) {
            const x = dx ? c : t, z = dx ? t : c, i = t < along ? z * W + x : -1; let key = null, parts = null;
            if (i >= 0 && !solid(i) && !cave(i)) { const nx = x + dx, nz = z + dz, j = nx < 0 || nz < 0 || nx >= W || nz >= D ? -1 : nz * W + nx, f = F[i], h = C[i]; parts = solid(j) ? [[f, h]] : [[f, Math.min(h, F[j])], [Math.max(f, C[j]), h]].filter(([a, e]) => e > a + 0.01); if (parts.length) key = K[i] + '|' + parts.join(';'); }
            if (run && run.key === key) { run.e = t + 1; continue; }
            flush(); if (key) run = { key, k: K[i], parts, a: t, e: t + 1 };
          }
          flush();
        }
      }
    }

    // ================= solid shapes: picture + collision together =================
    quad(b, p, n, uv, tint, lay) {
      // corners always run counter-clockwise seen from the front
      const p0 = p[0], p2 = p[2]; let p1 = p[1], p3 = p[3], u1 = uv[1], u3 = uv[3]; const u0 = uv[0], u2 = uv[2], ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2], bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
      if ((ay * bz - az * by) * n[0] + (az * bx - ax * bz) * n[1] + (ax * by - ay * bx) * n[2] < 0) { let t = p1; p1 = p3; p3 = t; t = u1; u1 = u3; u3 = t; }
      const v = b.pos.length / 3, x = n[0], y = n[1], z = n[2], r = tint[0], g = tint[1], e = tint[2];
      b.pos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]); b.nrm.push(x, y, z, x, y, z, x, y, z, x, y, z); b.uv.push(u0[0], u0[1], u1[0], u1[1], u2[0], u2[1], u3[0], u3[1]); b.col.push(r, g, e, r, g, e, r, g, e, r, g, e); b.lay.push(lay, lay, lay, lay);
      b.idx.push(v, v + 1, v + 2, v, v + 2, v + 3);
    }
    // half = half sizes; opts: q (rotation), kind, lay, tint, endLay (texture for the two ends along x), scale (texture tiles per metre), solid,
    // skip: faces nobody will see (1 +x, 2 -x, 4 +y, 8 -y, 16 +z, 32 -z)
    box(c, half, o = {}) {
      const q = o.q, tint = o.tint || [1, 1, 1], b = o.kind === 'glass' && tint[0] < 1.5 ? this.glass : this.buf, s = o.scale || 0.5, A = q ? [M.qrot(q, [1, 0, 0]), M.qrot(q, [0, 1, 0]), M.qrot(q, [0, 0, 1])] : AXES;
      if (o.draw !== false) { const uo = o.uo || 0, vo = o.vo === undefined ? uo * 0.37 : o.vo; for (let a = 0; a < 3; a++) for (let sg = 1; sg > -2; sg -= 2) {
        if (o.skip && o.skip & (1 << (a * 2 + (sg > 0 ? 0 : 1)))) continue;
        // u runs along the longest of the two side axes so planks and ribs follow the length
        let u = (a + 1) % 3, v = (a + 2) % 3; if (o.vert ? u !== 1 && v !== 1 ? half[v] > half[u] : v === 1 : half[v] > half[u]) { const t = u; u = v; v = t; }
        const N = A[a], U = A[u], Y = A[v], hu = half[u], hv = half[v], h = half[a] * sg, x = c[0] + N[0] * h, y = c[1] + N[1] * h, z = c[2] + N[2] * h, a0 = U[0] * hu, a1 = U[1] * hu, a2 = U[2] * hu, b0 = Y[0] * hv, b1 = Y[1] * hv, b2 = Y[2] * hv, us = hu * s, vs = hv * s;
        this.quad(b, [[x - a0 - b0, y - a1 - b1, z - a2 - b2], [x + a0 - b0, y + a1 - b1, z + a2 - b2], [x + a0 + b0, y + a1 + b1, z + a2 + b2], [x - a0 + b0, y - a1 + b1, z - a2 + b2]], [N[0] * sg, N[1] * sg, N[2] * sg], [[uo - us, vo - vs], [uo + us, vo - vs], [uo + us, vo + vs], [uo - us, vo + vs]], tint, a === 0 && o.endLay !== undefined ? o.endLay : o.lay);
      } }
      if (o.solid === false) return;
      const R = Math.hypot(half[0], half[1], half[2]), e = q ? [0, 1, 2].map((k) => Math.abs(A[0][k]) * half[0] + Math.abs(A[1][k]) * half[1] + Math.abs(A[2][k]) * half[2]) : half;
      this.prims.push({ t: 0, c: c.slice(), h: half.slice(), q: q ? q.slice() : [0, 0, 0, 1], iq: q ? M.qconj(q) : [0, 0, 0, 1], kind: o.kind || 'stone', lo: M.sub(c, e), hi: M.add(c, e), R });
    }
    // a beam / plank / wall panel from a to b
    beam(a, b, w, h, o = {}) {
      const d = M.sub(b, a), L = M.len(d), x = M.scale(d, 1 / L);
      let z = M.cross(x, [0, 1, 0]); if (M.len(z) < 1e-3) z = [0, 0, 1]; M.norm(z, z);
      const y = M.cross(z, x);
      this.box(M.lerp(a, b, 0.5), [L / 2, h / 2, w / 2], Object.assign({ q: M.qfromBasis(x, y, z) }, o));
    }
    // cone / cylinder from a (radius ra) to b (radius rb)
    cone(a, b, ra, rb, o = {}) {
      const seg = o.seg || 12, B = o.kind === 'glass' && (o.tint || [1])[0] < 1.5 ? this.glass : this.buf, d = M.sub(b, a), L = M.len(d), y = M.scale(d, 1 / L);
      let x = Math.abs(y[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0]; x = M.norm(M.addScaled(x, y, -M.dot(x, y))); const z = M.cross(x, y);
      const tint = o.tint || [1, 1, 1], s = o.scale || 0.5, k = 2 / (1 + Math.cos(Math.PI / seg)); // polygon hugs the true radius
      if (o.draw !== false) {
        const pa = [], pb = [], w = o.twist || 0; for (let i = 0; i <= seg; i++) { const t = (i / seg) * Math.PI * 2 + w, c = Math.cos(t) * k, e = Math.sin(t) * k, X = x[0] * c + z[0] * e, Y = x[1] * c + z[1] * e, Z = x[2] * c + z[2] * e; pa.push([a[0] + X * ra, a[1] + Y * ra, a[2] + Z * ra]); pb.push([b[0] + X * rb, b[1] + Y * rb, b[2] + Z * rb]); }
        const reps = Math.max(1, Math.round(Math.PI * 2 * Math.max(ra, rb) * s)), slope = (ra - rb) / L, V1 = L * s;
        for (let i = 0; i < seg; i++) {
          const t = ((i + 0.5) / seg) * Math.PI * 2 + w, c = Math.cos(t), e = Math.sin(t), n = M.norm([x[0] * c + z[0] * e + y[0] * slope, x[1] * c + z[1] * e + y[1] * slope, x[2] * c + z[2] * e + y[2] * slope]);
          const tt = o.facet ? M.scale(tint, 0.93 + 0.14 * this.rand()) : tint, u1 = (i + 1) / seg * reps, u0 = i / seg * reps;
          this.quad(B, [pa[i + 1], pa[i], pb[i], pb[i + 1]], n, o.swap ? [[0, u1], [0, u0], [V1, u0], [V1, u1]] : [[u1, 0], [u0, 0], [u0, V1], [u1, V1]], tt, o.lay);
        }
        for (const [c, r, sg, P] of [[a, ra, -1, pa], [b, rb, 1, pb]]) {
          if (r < 0.02 || o.caps === false) continue;
          const v = B.pos.length / 3, n0 = y[0] * sg, n1 = y[1] * sg, n2 = y[2] * sg, cl = o.capLay === undefined ? o.lay : o.capLay, us = o.capLay === T.rings ? 0.5 / r : s;
          B.pos.push(c[0], c[1], c[2]); B.nrm.push(n0, n1, n2); B.uv.push(0.5, 0.5); B.col.push(tint[0], tint[1], tint[2]); B.lay.push(cl);
          for (let i = 0; i <= seg; i++) { const p = P[i], e0 = p[0] - c[0], e1 = p[1] - c[1], e2 = p[2] - c[2]; B.pos.push(p[0], p[1], p[2]); B.nrm.push(n0, n1, n2); B.uv.push(0.5 + (e0 * x[0] + e1 * x[1] + e2 * x[2]) * us, 0.5 + (e0 * z[0] + e1 * z[1] + e2 * z[2]) * us); B.col.push(tint[0], tint[1], tint[2]); B.lay.push(cl); }
          for (let i = 0; i < seg; i++) sg > 0 ? B.idx.push(v, v + 2 + i, v + 1 + i) : B.idx.push(v, v + 1 + i, v + 2 + i);
        }
      }
      if (o.solid === false) return;
      const R = Math.max(ra, rb), lo = [0, 0, 0], hi = [0, 0, 0];
      for (let i = 0; i < 3; i++) { lo[i] = Math.min(a[i], b[i]) - R; hi[i] = Math.max(a[i], b[i]) + R; }
      const inr = k * Math.cos(Math.PI / seg), g = Math.max(ra, rb) * (k - 1); for (let i = 0; i < 3; i++) { lo[i] -= g; hi[i] += g; }
      this.prims.push({ t: 1, a: a.slice(), y, L, ra, rb, x, z, seg, tw: o.twist || 0, ia: ra * inr, ib: rb * inr, kind: o.kind || 'wood', lo, hi });
    }
    ball(c, r, o = {}) {
      // low-poly ball: subdivided octahedron, corners pushed a hair outwards so the flat faces average the true radius
      const B = this.buf, tint = o.tint || [1, 1, 1], s = o.scale || 0.5;
      let f = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [-1, 0, 0], [0, 0, 1]], [[-1, 0, 0], [0, -1, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], [[0, -1, 0], [-1, 0, 0], [0, 0, -1]], [[1, 0, 0], [0, -1, 0], [0, 0, -1]]];
      const det = o.detail || 2;
      for (let d = 0; d < det; d++) { const g = []; for (const [a, b, e] of f) { const ab = M.norm(M.add(a, b)), be = M.norm(M.add(b, e)), ea = M.norm(M.add(e, a)); g.push([a, ab, ea], [ab, b, be], [ea, be, e], [ab, be, ea]); } f = g; }
      const k = det >= 3 ? 1.004 : 1.02, spin = M.qnorm([this.rand() - 0.5, this.rand() - 0.5, this.rand() - 0.5, this.rand()]);
      const faces = o.smooth ? null : new Float32Array(f.length * 4); let fi = 0;
      for (const t of f) {
        const p = t.map((v) => M.qrot(spin, v)), n = M.norm(M.cross(M.sub(p[1], p[0]), M.sub(p[2], p[0]))), v = B.pos.length / 3, sh = o.smooth ? 1 : 0.9 + 0.2 * this.rand();
        for (const q of p) {
          const w = M.addScaled(c, q, r * k); B.pos.push(...w); B.nrm.push(...(o.smooth ? q : n));
          Math.abs(n[1]) > 0.6 ? B.uv.push(w[0] * s, w[2] * s) : Math.abs(n[0]) > Math.abs(n[2]) ? B.uv.push(w[2] * s, w[1] * s) : B.uv.push(w[0] * s, w[1] * s);
          B.col.push(tint[0] * sh, tint[1] * sh, tint[2] * sh); B.lay.push(o.lay);
        }
        B.idx.push(v, v + 1, v + 2); if (faces) { faces.set(n, fi); faces[fi + 3] = M.dot(n, p[0]) * r * k; fi += 4; }
      }
      if (o.solid === false) return;
      const e = r * k; this.prims.push({ t: 2, c: c.slice(), r: faces ? e : r, faces, kind: o.kind || 'stone', lo: M.sub(c, [e, e, e]), hi: M.add(c, [e, e, e]) });
    }



    // ================= what is in the rooms =================
    furnish() {
      const R = this.rand, r1 = (a, b) => a + R() * (b - a), pick = (a) => a[(R() * a.length) | 0], G = [1, 1, 1];
      const steel = { lay: T.plate, kind: 'metal', tint: [0.62, 0.66, 0.68] }, dark = { lay: T.plate, kind: 'metal', tint: [0.36, 0.38, 0.4] }, rust = { lay: T.rust, kind: 'metal', tint: G };
      const B = (x0, y0, z0, x1, y1, z1, o) => this.box([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2], o);
      const crate = (x, z, s, y = 0, a = R() * 0.5) => this.box([x, y + s / 2, z], [s / 2, s / 2, s / 2], { q: M.qyaw(a), lay: T.crate, kind: 'wood', scale: 1 / s, uo: 0.5, vo: 0.5, tint: M.scale([1, 0.95, 0.88], r1(0.75, 1.05)) });
      const card = (x, z, s, y = 0, a = R() * 3) => this.box([x, y + s * 0.4, z], [s * 0.5, s * 0.4, s * 0.42], { q: M.qyaw(a), lay: T.card, kind: 'wood', scale: 1 / s, uo: 0.5, vo: 0.5, tint: M.scale(G, r1(0.8, 1.05)) });
      // a steel drum: painted, chipped, with rolled hoops, a rim you can grip and two caps in the lid
      const barrel = (x, z, c, y = 0) => { const o = (t, e) => Object.assign({ lay: T.plate, kind: 'metal', tint: t, seg: 18, scale: 1, twist: x * 7 + z }, e), dk = M.scale(c, 0.62), up = (h) => [x, y + h, z], q = x * 3 + z * 5; this.cone(up(0), up(0.888), 0.292, 0.292, o(c)); for (const h of [0, 0.880]) this.cone(up(h), up(h + 0.026), 0.307, 0.307, o(dk)); this.cone(up(0.9062), up(0.9072), 0.286, 0.286, o(M.scale(c, 0.42), { solid: false }));
        for (const h of [0.30, 0.60]) { this.cone(up(h - 0.024), up(h), 0.293, 0.316, o(c, { solid: false })); this.cone(up(h), up(h + 0.024), 0.316, 0.293, o(c, { solid: false })); this.cone(up(h - 0.010), up(h + 0.010), 0.316, 0.316, o(c, { draw: false })); } for (const [d, r] of [[0.2, 0.036], [-0.2, 0.024]]) { const e = [x + Math.cos(q) * d, y, z + Math.sin(q) * d]; this.cone([e[0], y + 0.905, e[2]], [e[0], y + 0.922, e[2]], r, r, o([0.36, 0.36, 0.35], { seg: 8, solid: false })); } };
      const pipe = (a, b, r, o = rust) => { this.cone(a, b, r, r, Object.assign({ seg: r > 0.4 ? 16 : 10, scale: 0.5 }, o)); const d = M.sub(b, a), L = M.len(d), n = Math.floor(L / 3.2), u = M.scale(d, 1 / L); for (let i = 0; i <= n; i++) { const p = M.addScaled(a, u, (i + 0.5) * L / (n + 1)); this.cone(M.addScaled(p, u, -0.07), M.addScaled(p, u, 0.07), r * 1.22, r * 1.22, { lay: T.plate, kind: 'metal', tint: [0.4, 0.42, 0.42], seg: r > 0.4 ? 16 : 10 }); } };
      const col = { red: [0.62, 0.02, 0.0], yel: [0.84, 0.55, 0.07], blu: [0.0, 0.17, 0.54], grn: [0.07, 0.33, 0.14], org: [0.84, 0.27, 0.0], wht: [0.84, 0.84, 0.79], tea: [0.07, 0.38, 0.36] };
      const met = (c, o) => Object.assign({ lay: T.plate, kind: 'metal', tint: c }, o);
      const pla = (c, o) => Object.assign({ lay: T.plastic, kind: 'plastic', tint: c }, o), pane = { lay: T.flat, kind: 'glass', tint: [0.56, 0.78, 0.8] };
      // a padded block: vinyl stretched over foam, with piping sewn along every edge
      const soft = (x0, y0, z0, x1, y1, z1, c) => { B(x0, y0, z0, x1, y1, z1, pla(c, { kind: 'fabric' })); const k = pla(M.scale(c, 0.45), { seg: 6, solid: false }), r = 0.013, X = [x0, x1], Y = [Math.max(y0, 0.012), y1], Z = [z0, z1]; for (const a of X) for (const b of Y) this.cone([a, b, z0], [a, b, z1], r, r, k); for (const a of Z) for (const b of Y) this.cone([x0, b, a], [x1, b, a], r, r, k); for (const a of X) for (const b of Z) this.cone([a, Y[0], b], [a, y1, b], r, r, k); };
      // a big box knocked together from boards, with battens round its edges
      const boards = (x0, z0, x1, z1, h, t) => { const o = { lay: T.planks, kind: 'wood', tint: M.scale([0.92, 0.80, 0.66], t), scale: 0.8, uo: x0 }, e = Object.assign({}, o, { tint: M.scale([0.98, 0.84, 0.68], t * 1.12), uo: z0 }), w = 0.05, d = 0.022; B(x0 + d, 0, z0 + d, x1 - d, h - d, z1 - d, o); for (const y of [0, h - w * 2]) { for (const z of [z0, z1 - d]) B(x0, y, z, x1, y + w * 2, z + d, e); for (const x of [x0, x1 - d]) B(x, y, z0, x + d, y + w * 2, z1, e); } for (const x of [x0, x1 - w * 2]) for (const z of [z0, z1 - d]) B(x, w * 2, z, x + w * 2, h - w * 2, z + d, e); for (const x of [x0, x1 - d]) for (const z of [z0, z1 - w * 2]) B(x, w * 2, z, x + d, h - w * 2, z + w * 2, e); for (const z of [z0, (z0 + z1) / 2 - w, z1 - w * 2]) B(x0, h - d, z, x1, h, z + w * 2, e); for (const x of [x0, x1 - w * 2]) B(x, h - d, z0, x + w * 2, h, z1, e); };
      const shelf = (x0, z, x1, levels, gap, dep = 1) => {
        for (let x = x0; x <= x1 + 0.01; x += (x1 - x0) / Math.max(1, Math.round((x1 - x0) / 3))) for (const s of [0, dep]) B(x - 0.05, 0, z + s - 0.05, x + 0.05, levels * gap + 0.5, z + s + 0.05, { lay: T.plate, kind: 'metal', tint: [0.2, 0.36, 0.6] });
        for (let l = 1; l <= levels; l++) { B(x0, l * gap - 0.06, z, x1, l * gap, z + dep, { lay: T.plate, kind: 'metal', tint: [0.85, 0.46, 0.16] }); }
        for (let l = 0; l < levels + 1; l++) for (let x = x0 + 0.7; x < x1 - 0.5; x += r1(1.0, 1.9)) { if (l === levels ? R() < 0.72 : R() < 0.28) continue; const s = r1(0.55, 0.86), y = l * gap; R() < 0.45 ? crate(x, z + dep / 2, s, y, r1(-0.1, 0.1)) : R() < 0.8 ? card(x, z + dep / 2, s, y, r1(-0.2, 0.2)) : barrel(x, z + dep / 2, pick([col.blu, col.red, col.grn]), y); }
      };
      const table = (x, z, a, c, long = 1) => { const q = M.qyaw(a), P = (u, y, v) => M.add([x, y, z], M.qrot(q, [u, 0, v])); this.box(P(0, 0.62, 0), [long, 0.035, 0.42], { q, lay: T.plastic, kind: 'plastic', tint: c }); for (const s of [-1, 1]) this.box(P(s * (long - 0.2), 0.3, 0), [0.04, 0.3, 0.3], Object.assign({ q }, steel)); };
      const bench = (x, z, a, c, long = 1) => { const q = M.qyaw(a), P = (u, y, v) => M.add([x, y, z], M.qrot(q, [u, 0, v])); this.box(P(0, 0.34, 0), [long, 0.03, 0.17], { q, lay: T.plastic, kind: 'plastic', tint: c }); for (const s of [-1, 1]) this.box(P(s * (long - 0.2), 0.16, 0), [0.03, 0.16, 0.12], Object.assign({ q }, steel)); };
      const container = (x, y, z, yaw, tint) => {
        const q = M.qyaw(yaw), P = (a, b, c) => M.add([x, y, z], M.qrot(q, [a, b, c])), w = 0.06, o = { q, lay: T.corrugated, kind: 'metal', tint, scale: 0.5, vert: 1 }, f = { q, lay: T.plate, kind: 'metal', tint: M.scale(tint, 0.6) };
        this.box(P(0, 1.2, 1.2), [3, 1.2, w], o); this.box(P(0, 1.2, -1.2), [3, 1.2, w], o); this.box(P(-3, 1.2, 0), [w, 1.2, 1.2], o); this.box(P(0, 2.4, 0), [3.06, w, 1.26], Object.assign({}, o, { vert: 0 })); this.box(P(0, 0.05, 0), [3.06, w, 1.26], f);
        for (const a of [-3, 3]) for (const c of [-1.2, 1.2]) this.box(P(a, 1.2, c), [0.1, 1.26, 0.1], f);
      };
      const walk = (x0, z0, x1, z1, y, rails = '') => { // steel gantry: deck, edge beams, rails on the named sides, hangers
        B(x0, y - 0.08, z0, x1, y, z1, { lay: T.grate, kind: 'metal', tint: [0.9, 0.9, 0.9], scale: 0.5 });
        const rail = (a, b) => { for (const h of [0.45, 0.9]) this.beam([a[0], y + h, a[1]], [b[0], y + h, b[1]], 0.05, 0.05, { lay: T.plate, kind: 'metal', tint: [0.9, 0.7, 0.15] }); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2)); for (let i = 0; i <= n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; B(x - 0.03, y, z - 0.03, x + 0.03, y + 0.92, z + 0.03, { lay: T.plate, kind: 'metal', tint: [0.9, 0.7, 0.15] }); } };
        if (rails.includes('n')) rail([x0, z0 + 0.05], [x1, z0 + 0.05]); if (rails.includes('s')) rail([x0, z1 - 0.05], [x1, z1 - 0.05]); if (rails.includes('w')) rail([x0 + 0.05, z0], [x0 + 0.05, z1]); if (rails.includes('e')) rail([x1 - 0.05, z0], [x1 - 0.05, z1]);
      };

      // ---- corridors: pipes along the ceiling, pillars and junk to dodge round
      for (const [a, b] of [[[14.35, 3.05, 30], [14.35, 3.05, 66]], [[101.65, 3.05, 30], [101.65, 3.05, 66]], [[18, 3.05, 26.35], [98, 3.05, 26.35]], [[18, 3.05, 69.65], [98, 3.05, 69.65]], [[18, 3.05, 46.35], [45, 3.05, 46.35]], [[73, 3.05, 49.65], [98, 3.05, 49.65]]]) { pipe(a, b, 0.14); const o = [a[0] === b[0] ? (a[0] < 50 ? 0.34 : -0.34) : 0, 0.06, a[2] === b[2] ? (a[2] % 1 < 0.5 ? 0.34 : -0.34) : 0]; pipe(M.add(a, o), M.add(b, o), 0.09, steel); }
      for (const [x, z] of [[40, 28], [70, 28], [92, 28], [30, 68], [48, 68], [72, 68], [16, 38], [16, 58], [100, 36], [100, 54]]) { B(x - 0.28, 0, z - 0.28, x + 0.28, 3.4, z + 0.28, { lay: T.wallUp, kind: 'stone', tint: [0.8, 0.84, 0.82], scale: 0.25 }); B(x - 0.3, 0, z - 0.3, x + 0.3, 0.7, z + 0.3, { lay: T.hazard, kind: 'stone', tint: [0.9, 0.9, 0.9] }); }
      [[19.2, 26.8], [51, 29.3], [66, 26.8], [100, 45], [14.8, 64], [45, 69.2], [88, 66.8], [101.2, 66], [36, 49.2], [80, 46.8], [15, 42]].forEach(([x, z], i) => { i % 3 === 0 ? barrel(x, z, pick([col.yel, col.blu, col.red])) : i % 3 === 1 ? crate(x, z, r1(0.6, 0.85)) : (card(x, z, 0.6), card(x + 0.5, z + 0.1, 0.45)); });
      [[34, 26.6], [62, 69.4], [78, 26.6], [17.5, 54]].forEach(([x, z]) => { for (let i = 0; i < 3; i++) { const v = x === 17.5; B(v ? x - 0.05 : x + i * 0.5, 0.05, v ? z + i * 0.5 : z - 0.22, v ? x + 0.4 : x + i * 0.5 + 0.46, 1.75, v ? z + i * 0.5 + 0.46 : z + 0.22, { lay: T.plate, kind: 'metal', tint: [0.42, 0.52, 0.54] }); } });

      // ---- main hall: a dead reactor core, a gantry all the way round, containers and crates to climb to it
      for (const x of [52, 66]) for (const z of [41, 55]) { B(x - 0.6, 0, z - 0.6, x + 0.6, 11, z + 0.6, { lay: T.wallUp, kind: 'stone', tint: [0.86, 0.84, 0.78], scale: 0.25 }); B(x - 0.63, 0, z - 0.63, x + 0.63, 1, z + 0.63, { lay: T.hazard, kind: 'stone', tint: G }); }
      this.cone([59, 0, 48], [59, 0.7, 48], 3.1, 2.9, { lay: T.concrete, kind: 'stone', tint: [0.8, 0.8, 0.78], seg: 20 });
      this.cone([59, 0.7, 48], [59, 6.2, 48], 1.9, 1.9, { lay: T.rust, kind: 'metal', tint: [0.9, 0.86, 0.8], seg: 20 }); this.cone([59, 6.2, 48], [59, 7.3, 48], 1.9, 0.9, { lay: T.plate, kind: 'metal', tint: [0.5, 0.54, 0.54], seg: 20 }); this.cone([59, 7.3, 48], [59, 11, 48], 0.55, 0.55, { lay: T.rust, kind: 'metal', tint: G, seg: 12 });
      for (const y of [1.6, 3.2, 5.6]) this.cone([59, y, 48], [59, y + 0.22, 48], 2.12, 2.12, { lay: T.plate, kind: 'metal', tint: [0.75, 0.6, 0.2], seg: 20 });
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.4; this.cone([59 + Math.cos(a) * 2.6, 0.6, 48 + Math.sin(a) * 2.6], [59 + Math.cos(a) * 2.05, 4.2, 48 + Math.sin(a) * 2.05], 0.13, 0.13, Object.assign({ seg: 8 }, steel)); }
      const gy = 4.6; walk(46, 36, 48, 60, gy, 'e'); walk(70, 36, 72, 60, gy, 'w'); walk(48, 36, 57.5, 38, gy, 's'); walk(60.5, 36, 70, 38, gy, 's'); walk(48, 58, 56.5, 60, gy, 'n'); walk(61.5, 58, 70, 60, gy, 'n');
      walk(48, 47.2, 56.6, 48.8, gy, 'ns'); walk(61.4, 47.2, 70, 48.8, gy, 'ns');
      for (const z of [40, 44, 52, 56]) { this.beam([47.9, gy, z], [47.9, 11, z], 0.08, 0.08, steel); this.beam([70.1, gy, z], [70.1, 11, z], 0.08, 0.08, steel); }
      for (const z of [42, 48, 54]) this.beam([46, 8.6, z], [72, 8.6, z], 0.4, 0.5, Object.assign({}, dark, { solid: true }));
      container(50.4, 0, 56, 0, [0.68, 0.3, 0.2]); crate(54.6, 56.6, 1.3, 0, 0.1); crate(54.4, 57.7, 0.8); crate(50.2, 56, 1.1, 2.46, 0.2); card(48.6, 55.6, 0.7, 2.46);
      container(67.6, 0, 40.4, Math.PI / 2, [0.24, 0.42, 0.5]); crate(65.2, 43.5, 1.2, 0, 0.3); crate(64.8, 42.2, 0.8, 0); crate(67.6, 41, 1.2, 2.46, 0.1);
      [[62.6, 57], [63.4, 56.4], [49, 40], [49.8, 39.4], [69, 52]].forEach(([x, z]) => barrel(x, z, pick([col.yel, col.org, col.blu])));

      // ---- labs: benches, glass bays, specimen tubes
      for (const x of [27.5, 36.5]) { B(x - 0.04, 0, 34.5, x + 0.04, 2.6, 41.5, pane); B(x - 0.07, 2.6, 34.4, x + 0.07, 2.74, 41.6, steel); for (const z of [34.4, 37.95, 41.5]) B(x - 0.07, 0, z - 0.05, x + 0.07, 2.7, z + 0.05, steel); }
      for (const [x, z] of [[21.5, 32.6], [26, 43.4], [40.5, 43.4], [40, 32.6]]) { B(x - 1.7, 0, z - 0.45, x + 1.7, 0.72, z + 0.45, { lay: T.plate, kind: 'metal', tint: [0.6, 0.66, 0.68] }); B(x - 1.75, 0.72, z - 0.5, x + 1.75, 0.78, z + 0.5, pla(col.wht)); for (let i = 0; i < 4; i++) { const px = x - 1.2 + i * 0.75, h = r1(0.18, 0.4); R() < 0.5 ? this.cone([px, 0.78, z], [px, 0.78 + h, z], 0.09, 0.07, { lay: T.flat, kind: 'glass', tint: pick([[0.5, 0.9, 0.6], [0.6, 0.8, 0.95], [0.95, 0.75, 0.4]]), seg: 8 }) : B(px - 0.2, 0.78, z - 0.15, px + 0.2, 0.78 + h, z + 0.15, pla([0.3, 0.34, 0.36])); } }
      for (const [x, z] of [[32, 36.5], [32, 39.8], [22.5, 38], [41.5, 38]]) { this.cone([x, 0, z], [x, 0.4, z], 0.85, 0.8, Object.assign({ seg: 16 }, dark)); this.cone([x, 0.4, z], [x, 2.7, z], 0.62, 0.62, { lay: T.flat, kind: 'glass', tint: [0.45, 0.85, 0.7], seg: 16 }); this.cone([x, 2.7, z], [x, 4, z], 0.8, 0.66, Object.assign({ seg: 16 }, dark)); }

      // ---- warehouse: racks to climb
      shelf(77, 33.4, 95, 3, 1.8, 1.1); shelf(77, 37.4, 95, 3, 1.8, 1.1); shelf(77, 41.4, 95, 3, 1.8, 1.1);
      for (const x of [81, 87, 93]) for (const [z0, z1] of [[34.5, 37.4], [38.5, 41.4]]) this.beam([x, 5.5, z0 - 0.1], [x, 5.5, z1 + 0.1], 0.8, 0.07, { lay: T.planks, kind: 'wood', tint: [0.8, 0.76, 0.7] });
      B(73.1, 4.62, 41, 77, 4.7, 42, { lay: T.grate, kind: 'metal', tint: [0.9, 0.9, 0.9], scale: 0.5 }); crate(74.6, 32.4, 1.1); crate(75.4, 33.2, 0.7); crate(74.5, 43.6, 1.2, 0, 0.05); crate(74.6, 43.5, 0.8, 1.2, 0.4); barrel(96.2, 31.8, col.red); barrel(96.2, 32.5, col.red); barrel(95.5, 31.8, col.blu);

      // ---- cafeteria
      for (const x of [23, 28.6, 34.2]) for (const z of [53.8, 57.6, 61.4]) { if (x === 28.6 && z === 61.4) { this.box([x + 0.4, 0.42, z], [1, 0.035, 0.42], { q: M.qmul(M.qyaw(0.5), M.qaxis([1, 0, 0], 1.45)), lay: T.plastic, kind: 'plastic', tint: col.tea }); continue; } table(x, z, 0, col.tea, 1.35); bench(x, z - 0.75, r1(-0.08, 0.08), col.org, 1.3); bench(x, z + 0.75, r1(-0.08, 0.08), col.org, 1.3); }
      B(40.4, 0, 60.5, 41.2, 0.95, 65, { lay: T.tile, kind: 'stone', tint: [0.9, 0.86, 0.76], scale: 0.5 }); B(40.3, 0.95, 60.4, 41.3, 1.02, 65, steel); B(40.45, 1.02, 61, 40.5, 1.6, 64.6, pane); B(44, 0, 60.4, 45, 2.1, 61.6, { lay: T.plate, kind: 'metal', tint: [0.75, 0.75, 0.7] }); B(44.1, 0, 62, 45, 0.95, 64.6, steel);

      // ---- generator room
      for (const [x, z] of [[77.5, 55], [77.5, 61], [92.5, 58]]) { this.cone([x, 0, z], [x, 0.5, z], 1.75, 1.65, { lay: T.concrete, kind: 'stone', tint: G, seg: 18 }); this.cone([x, 0.5, z], [x, 5.4, z], 1.4, 1.4, { lay: T.rust, kind: 'metal', tint: [1, 0.92, 0.84], seg: 18 }); this.cone([x, 5.4, z], [x, 6.2, z], 1.4, 0.5, Object.assign({ seg: 18 }, steel)); for (const y of [1.4, 3.1, 4.8]) this.cone([x, y, z], [x, y + 0.16, z], 1.52, 1.52, { lay: T.plate, kind: 'metal', tint: [0.8, 0.5, 0.14], seg: 18 }); }
      pipe([77.5, 6.4, 55], [92.5, 6.4, 58], 0.32); pipe([77.5, 6.9, 61], [92.5, 6.9, 58], 0.32); pipe([73, 5.8, 52], [97, 5.8, 52], 0.24); pipe([73, 1.1, 64.5], [77.6, 1.1, 64.5], 0.2); pipe([82.6, 1.1, 64.5], [85.8, 1.1, 64.5], 0.2); pipe([87.3, 1.1, 64.5], [97, 1.1, 64.5], 0.2);
      for (const z of [55.5, 59.5]) { B(83, 0, z - 0.9, 87, 1.7, z + 0.9, { lay: T.plate, kind: 'metal', tint: [0.3, 0.44, 0.4] }); B(83.4, 1.7, z - 0.6, 85, 2.3, z + 0.6, { lay: T.plate, kind: 'metal', tint: [0.26, 0.38, 0.35] }); this.cone([86, 1.7, z], [86, 4.4, z], 0.22, 0.22, Object.assign({ seg: 10 }, rust)); }
      walk(73, 51, 75, 53.2, 4.62, 's'); walk(75, 51, 97, 52.6, 4.62, 's'); this.beam([95.8, 0.1, 58.2], [95.8, 4.6, 52.5], 1.1, 0.1, { lay: T.grate, kind: 'metal', tint: G, scale: 0.5 });

      // ---- greenhouse: real grass, overgrown trees, rocks
      const tree = (x, z, r, h) => {
        this.cone([x, -0.2, z], [x, 1.1, z], r * 1.6, r, { lay: T.bark, kind: 'wood', tint: G, seg: 9, facet: 1 }); this.cone([x, 1.1, z], [x, h, z], r, r * 0.55, { lay: T.bark, kind: 'wood', tint: G, seg: 9, facet: 1 });
        for (let i = 0; i < 5; i++) { const y = 2 + i * (h - 3) / 4.5, a = i * 2.4 + x, L = r1(1.4, 2.3); this.cone([x + Math.cos(a) * r * 0.4, y, z + Math.sin(a) * r * 0.4], [x + Math.cos(a) * L, y + 0.5, z + Math.sin(a) * L], 0.15, 0.08, { lay: T.bark, kind: 'wood', tint: G, seg: 7 }); if (i > 1) this.ball([x + Math.cos(a) * L, y + 0.75, z + Math.sin(a) * L], r1(0.65, 0.95), { lay: T.leaves, kind: 'grass', tint: M.scale(G, r1(0.8, 1.15)) }); }
        this.ball([x, h + 0.2, z], 1.5, { lay: T.leaves, kind: 'grass', tint: G });
      };
      tree(23.5, 11, 0.4, 7.2); tree(39, 10, 0.45, 7.6); tree(32, 19.4, 0.38, 6.6); tree(41.5, 20.8, 0.34, 6);
      [[28.5, 9, 1.1], [29.8, 9.9, 0.7], [36.4, 15, 1.2], [21.6, 19.5, 1.3], [23, 20.6, 0.7], [43, 8, 0.9]].forEach(([x, z, r]) => this.ball([x, r * 0.25, z], r, { lay: T.concrete, kind: 'stone', tint: [0.74, 0.84, 0.7], scale: 0.3 }));
      for (const [x, z, w] of [[34.5, 7.3, 2.4], [26, 23.8, 0], [20.4, 8, 0]]) if (w) { B(x - w, 0, z - 0.55, x + w, 0.55, z + 0.55, { lay: T.planks, kind: 'wood', tint: [0.8, 0.72, 0.62] }); B(x - w + 0.08, 0.5, z - 0.47, x + w - 0.08, 0.6, z + 0.47, { lay: T.grass, kind: 'grass', tint: [0.9, 0.9, 0.9] }); }
      for (const [a, b] of [[[24.2, 4.3, 11.4], [32, 3.8, 18.6]], [[32.4, 4, 19], [38.6, 4.4, 10.8]]]) this.beam(a, b, 0.55, 0.09, { lay: T.planks, kind: 'wood', tint: [0.75, 0.7, 0.62] });
      const b = this.buf; for (let i = 0; i < 3400; i++) { const x = r1(19.2, 44.8), z = r1(6.2, 24.8), h = r1(0.1, 0.26), t = R() * 6.28, dx = Math.cos(t), dz = Math.sin(t), v = b.pos.length / 3, w = 0.018, l = r1(0.75, 1.15); b.pos.push(x - dz * w, 0, z + dx * w, x + dz * w, 0, z - dx * w, x + dx * h * 0.4, h, z + dz * h * 0.4); for (let k = 0; k < 3; k++) { b.nrm.push(0, 1, 0); b.uv.push(0.5, 0.5); b.lay.push(T.flat); const e = (k === 2 ? 1.1 : 0.55) * l; b.col.push(0.34 * e, 0.56 * e, 0.2 * e); } b.idx.push(v, v + 1, v + 2); }

      // ---- containment: four broken cells
      for (const x of [54.5, 59, 63.5]) B(x - 0.2, 0, 8, x + 0.2, 6, 13.2, { lay: T.panel, kind: 'metal', tint: [0.66, 0.68, 0.72], scale: 0.25 });
      for (const [x0, x1, g0] of [[50, 54.3, 1.4], [54.7, 58.8, 2.7], [59.2, 63.3, 1.5], [63.7, 68, 2.6]]) { // part of each front is smashed out
        B(x0, 3.4, 12.9, x1, 6, 13.2, { lay: T.panel, kind: 'metal', tint: [0.6, 0.62, 0.66], scale: 0.25 }); B(x0, 3.28, 12.85, x1, 3.42, 13.25, { lay: T.hazard, kind: 'metal', tint: G });
        const a = g0 > 2 ? x0 + g0 : x0, c = g0 > 2 ? x1 : x0 + g0; B(a, 0, 13, c, 3.3, 13.08, pane); B(g0 > 2 ? a - 0.06 : c, 0, 12.95, g0 > 2 ? a + 0.06 : c + 0.12, 3.3, 13.13, steel); if (g0 < 2) { B(x1 - 0.4, 0, 13, x1, 3.3, 13.08, pane); B(x1 - 0.52, 0, 12.95, x1 - 0.4, 3.3, 13.13, steel); }
        B((x0 + x1) / 2 - 1.1, 0, 8.1, (x0 + x1) / 2 + 1.1, 0.35, 9.1, { lay: T.concrete, kind: 'stone', tint: [0.7, 0.7, 0.7] }); }
      B(55, 0, 19.6, 58, 0.8, 20.6, { lay: T.plate, kind: 'metal', tint: [0.4, 0.44, 0.48] }); B(61, 0, 19.6, 64, 0.8, 20.6, { lay: T.plate, kind: 'metal', tint: [0.4, 0.44, 0.48] }); for (const x of [55.8, 57.2, 61.8, 63.2]) B(x - 0.35, 0.8, 19.9, x + 0.35, 1.3, 20.05, pla([0.12, 0.14, 0.15]));
      B(50, 0, 21.6, 51.2, 2, 24, { lay: T.plate, kind: 'metal', tint: [0.4, 0.5, 0.52] });

      // ---- loading dock
      container(78, 0, 9.4, 0.05, [0.7, 0.32, 0.22]); container(77.6, 2.46, 9.2, 0.25, [0.78, 0.62, 0.26]); container(92, 0, 11, Math.PI / 2, [0.26, 0.46, 0.4]); container(86, 0, 20.4, 0.1, [0.32, 0.42, 0.56]);
      for (const z of [12, 18]) this.beam([73, 7.6, z], [97, 7.6, z], 0.4, 0.5, dark); this.beam([84, 7.3, 12], [84, 7.3, 18], 0.5, 0.4, { lay: T.plate, kind: 'metal', tint: [0.9, 0.7, 0.15] }); this.cone([84, 4.1, 15], [84, 7.1, 15], 0.05, 0.05, Object.assign({ seg: 6 }, steel)); this.box([84, 3.6, 15], [0.7, 0.5, 0.7], { lay: T.crate, kind: 'wood', tint: [0.9, 0.85, 0.8], scale: 0.8 });
      B(73, 0, 21.5, 76.6, 1.1, 25, { lay: T.concrete, kind: 'stone', tint: [0.86, 0.86, 0.84], scale: 0.25 }); B(76.6, 0.86, 21.5, 76.72, 1.1, 25, { lay: T.hazard, kind: 'stone', tint: G }); crate(74.4, 23.4, 1.2, 1.1, 0.1); crate(75.7, 22.6, 0.8, 1.1);
      [[80.5, 13.6, 1.2], [81.6, 13.1, 0.8], [95.4, 20.6, 1.3], [94.2, 21, 0.9], [95.6, 18, 1.2]].forEach(([x, z, s]) => crate(x, z, s)); crate(80.5, 13.5, 0.8, 1.2, 0.5); [[90, 23.8], [90.7, 23.6], [90.3, 24.3], [96, 7], [95.3, 7]].forEach(([x, z]) => barrel(x, z, pick([col.yel, col.org, col.grn])));

      // ---- pipe works
      for (const [z, y, r] of [[74.6, 1.5, 0.75], [84.5, 1.2, 0.95]]) for (const [x0, x1] of [[19, 29.2], [32.8, 41]]) { pipe([x0, y, z], [x1, y, z], r); }
      pipe([19, 3.6, 78], [41, 3.6, 78], 0.4); pipe([19, 4.8, 82], [41, 4.8, 82], 0.55); for (const x of [24, 37]) { pipe([x, 4.2, 71], [x, 4.2, 88], 0.28); pipe([x, 0, 80], [x, 3.4, 80], 0.32); }
      for (const [x, z] of [[27.5, 80.5], [33.5, 78.5]]) { B(x - 0.8, 0, z - 0.8, x + 0.8, 1.3, z + 0.8, { lay: T.concrete, kind: 'stone', tint: [0.84, 0.86, 0.84], scale: 0.5 }); this.cone([x, 1.3, z], [x, 2, z], 0.16, 0.16, Object.assign({ seg: 8 }, steel)); for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; this.beam([x + Math.cos(a) * 0.5, 2, z + Math.sin(a) * 0.5], [x - Math.cos(a) * 0.5, 2, z - Math.sin(a) * 0.5], 0.06, 0.06, { lay: T.plate, kind: 'metal', tint: [0.8, 0.22, 0.16] }); } }

      // ---- play lab: a test course built for apes
      const X = 87.2, Z = 82; [[80, 75, 0.5, col.red], [79.2, 77, 1, col.yel], [79.4, 79.2, 1.6, col.blu], [80.4, 81.2, 2.2, col.grn]].forEach(([x, z, h, c]) => soft(x - 0.85, 0, z - 0.85, x + 0.85, h, z + 0.85, c));
      B(X - 4.6, 2.5, Z - 0.2, X + 0.6, 2.72, Z + 2.8, pla(col.yel)); for (const x of [X - 4.4, X + 0.4]) for (const z of [Z, Z + 2.6]) this.cone([x, 0, z], [x, 5, z], 0.16, 0.16, met(col.red, { seg: 16, scale: 1 })); B(X - 4.8, 5, Z - 0.4, X + 0.8, 5.16, Z + 3, pla(col.blu));
      this.beam([X - 2, 2.62, Z - 0.2], [X - 2, 0.1, Z - 5.6], 1.3, 0.1, pla(col.org)); for (const s of [-1, 1]) this.beam([X - 2 + s * 0.68, 2.8, Z - 0.2], [X - 2 + s * 0.68, 0.28, Z - 5.6], 0.1, 0.34, pla(col.red));
      for (let i = 0; i < 8; i++) { const x = 90.6 + (i % 2) * 1.1, z = 74.4 + i * 1.2; this.cone([x, 0, z], [x, 2.4 + i * 0.35, z], 0.17, 0.17, met([col.blu, col.yel, col.red, col.grn][i % 4], { seg: 16, scale: 1 })); }
      [[94.8, 77, 1.1, col.org], [96.3, 73.4, 0.8, col.blu], [94.4, 85.6, 1.2, col.red], [78.6, 86, 0.9, col.tea]].forEach(([x, z, r, c]) => this.ball([x, r * 0.85, z], r, pla(c, { smooth: 1, detail: 3 })));

      // ---- safe rooms: bunks, a locker, a crate of supplies
      for (const [x, z, s] of [[4, 44, 1], [104, 20, 0], [104, 58, 0]]) { const wx = s ? x + 0.1 : x + 6; for (const y of [0.35, 1.45]) { B(wx, y, z + 0.4, wx + 1.9, y + 0.14, z + 1.4, { lay: T.card, kind: 'wood', tint: [0.6, 0.8, 0.66] }); } for (const a of [0, 1.9]) for (const c of [0.4, 1.4]) B(wx + a - 0.04, 0, z + c - 0.04, wx + a + 0.04, 2, z + c + 0.04, steel); crate(x + 4, z + (s ? 6.8 : 1.2), 0.8); B(x + 2, 0, z + 0.05, x + 3, 1.8, z + 0.5, { lay: T.plate, kind: 'metal', tint: [0.36, 0.56, 0.44] }); bench(x + 4, z + 4, 0.2, col.grn); }

      // ---- lobby
      [[51.35, 90.2, 0.6, 1], [52.95, 90.6, 1.2, 0.84], [54.6, 90.4, 1.8, 0.95]].forEach(([x, z, h, t]) => boards(x - 0.75, z - 0.75, x + 0.75, z + 0.75, h, t)); this.cone([56.2, 0, 90.6], [56.2, 5, 90.6], 0.17, 0.17, met(col.grn, { seg: 16, scale: 1 })); this.cone([57.6, 0, 90.6], [57.6, 5, 90.6], 0.17, 0.17, met(col.red, { seg: 16, scale: 1 }));
      this.beam([56.9, 3.2, 90.6], [66, 3.2, 90.6], 0.5, 0.12, { lay: T.planks, kind: 'wood', tint: [0.86, 0.76, 0.64] }); this.cone([66, 0, 90.6], [66, 3.4, 90.6], 0.16, 0.16, met(col.blu, { seg: 16, scale: 1 }));
      for (const x of [68.8]) for (const z of [77.2, 90.8]) { this.cone([x, 0, z], [x, 0.5, z], 0.3, 0.4, pla(col.org, { seg: 10 })); for (let i = 0; i < 3; i++) this.ball([x + r1(-0.2, 0.2), 0.8 + i * 0.32, z + r1(-0.2, 0.2)], 0.36 - i * 0.06, { lay: T.leaves, kind: 'grass', tint: G, detail: 1 }); }
      this.mirror = { c: [48.09, 1.55, 84.6], n: [1, 0, 0], right: [0, 0, -1], w: 5, h: 2.7 }; B(48, 0.1, 82, 48.07, 3, 87.2, steel);

      // hatch frames: green where monsters cannot follow
      const hatch = (x, z, w, ax, side, c) => { const o = { lay: T.hazard, kind: 'metal', tint: c }, h = 1.3, t = 0.12, d = 0.08 * side; if (ax === 'x') { B(x - t, 0, z, x, h + t, z + d, o); B(x + w, 0, z, x + w + t, h + t, z + d, o); B(x, h, z, x + w, h + t, z + d, o); } else { B(x, 0, z - t, x + d, h + t, z, o); B(x, 0, z + w, x + d, h + t, z + w + t, o); B(x, h, z, x + d, h + t, z + w, o); } };
      const gr = [0.5, 1.15, 0.6]; for (const x of [53, 63]) { hatch(x, 76, 2, 'x', 1, gr); hatch(x, 70, 2, 'x', -1, gr); }
      hatch(14, 47, 2, 'z', 1, gr); hatch(102, 27, 2, 'z', -1, gr); hatch(102, 61, 2, 'z', -1, gr); hatch(19, 15, 2, 'z', 1, gr); hatch(97, 22, 2, 'z', -1, gr); hatch(98, 78, 2, 'z', -1, gr); hatch(41, 80, 2, 'z', -1, gr); hatch(48, 80, 2, 'z', 1, gr);
      // door frames
      for (const d of DOORS) { const wide = d[2] - d[0] > d[3] - d[1], o = { lay: T.plate, kind: 'metal', tint: [0.5, 0.44, 0.24] }, long = Math.max(d[2] - d[0], d[3] - d[1]); if (long > 4) continue; if (wide) { for (const x of [d[0], d[2]]) B(x - 0.1, 0, d[1] - 0.06, x + 0.1, 3.08, d[3] + 0.06, o); B(d[0], 2.92, d[1] - 0.06, d[2], 3.08, d[3] + 0.06, o); } else { for (const z of [d[1], d[3]]) B(d[0] - 0.06, 0, z - 0.1, d[2] + 0.06, 3.08, z + 0.1, o); B(d[0] - 0.06, 2.92, d[1], d[2] + 0.06, 3.08, d[3], o); } }
    }

    // ================= lamps =================
    lights() {
      const R = this.rand, cool = [0.82, 1, 0.94], warm = [1, 0.84, 0.6], amber = [1, 0.56, 0.2], green = [0.42, 1, 0.56], red = [1, 0.2, 0.14], blue = [0.6, 0.86, 1];
      // a tube on the ceiling; state 0 dead, 1 lit, 2 flickering
      const tube = (x, y, z, ax, c, pw, state = 1, L = 0.75) => {
        const h = ax === 'x' ? [L + 0.08, 0.05, 0.16] : [0.16, 0.05, L + 0.08], g = ax === 'x' ? [L, 0.03, 0.07] : [0.07, 0.03, L]; this.box([x, y - 0.05, z], h, { lay: T.plate, kind: 'metal', tint: [0.55, 0.58, 0.58] });
        const lamp = { p: [x, y - 0.2, z], c, pw, half: ax === 'x' ? [L, 0, 0] : [0, 0, L] };
        if (state === 1) { this.box([x, y - 0.12, z], g, { lay: T.flat, kind: 'glass', draw: false }); this.box([x, y - 0.12, z], g, { lay: T.flat, solid: false, tint: [2 + c[0], 2 + c[1], 2 + c[2]] }); this.lamps.push(lamp); }
        else { this.box([x, y - 0.12, z], g, { lay: T.flat, kind: 'glass', draw: false }); this.box([x, y - 0.12, z], g, { lay: T.flat, solid: false, tint: [0.3, 0.32, 0.32] }); if (state === 2) { lamp.ax = ax; lamp.L = L; lamp.seed = R() * 100; this.flickers.push(lamp); } }
      };
      const bulb = (x, y, z, c, pw, r = 0.09) => { this.prims.push({ t: 2, c: [x, y, z], r, kind: 'glass', lo: [x - r, y - r, z - r], hi: [x + r, y + r, z + r] }); this.ball([x, y, z], r, { lay: T.flat, solid: false, smooth: 1, detail: 1, tint: [2 + c[0], 2 + c[1], 2 + c[2]] }); this.lamps.push({ p: [x, y, z], c, pw, half: [0, 0, 0] }); };
      // corridors: long, uneven, some dead
      const row = (x0, z0, x1, z1, n, states) => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; tube(x0 + (x1 - x0) * t, 3.4, z0 + (z1 - z0) * t, x0 === x1 ? 'z' : 'x', cool, 3.2, states ? +states[i] : 1); } };
      row(18, 28, 98, 28, 10, '1102110121'); row(18, 68, 98, 68, 10, '1210111012'); row(16, 26, 16, 70, 6, '110121'); row(100, 26, 100, 70, 6, '121011'); row(18, 48, 46, 48, 3, '121'); row(72, 48, 98, 48, 3, '112'); row(59, 30, 59, 36, 1, '1'); row(59, 60, 59, 66, 1, '1');
      const grid = (x0, z0, x1, z1, nx, nz, y, ax, c, pw, st) => { for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) tube(x0 + (x1 - x0) * (i + 0.5) / nx, y, z0 + (z1 - z0) * (j + 0.5) / nz, ax, c, pw, +(st[j * nx + i] || 1)); };
      grid(46, 36, 72, 60, 3, 3, 8.35, 'x', warm, 13, '101121101'); for (const [x, z] of [[47, 42], [47, 54], [71, 46], [71, 56], [54, 36.4], [64, 59.6]]) bulb(x, 4.35, z, amber, 1.5);
      grid(19, 31, 45, 45, 4, 2, 4, 'x', blue, 4, '12111011'); for (const [x, z] of [[32, 36.5], [32, 39.8], [22.5, 38], [41.5, 38]]) bulb(x, 0.62, z, [0.4, 1, 0.75], 1.3, 0.12);
      grid(73, 31, 97, 45, 3, 2, 8, 'x', cool, 9, '101120'); grid(19, 51, 45, 65, 3, 2, 4, 'x', warm, 4, '121011');
      for (const [x, z] of [[75, 58], [81, 53.6], [81, 62.4], [89, 54], [89, 62.6], [95.6, 62]]) bulb(x, 3.4, z, amber, 3.4, 0.12); tube(85, 8, 57.5, 'x', amber, 6, 1);
      for (const x of [25, 32, 39]) for (const z of [11.5, 19.5]) this.lamps.push({ p: [x, 9.5, z], c: [0.52, 0.74, 1], pw: 15, half: [1.1, 0, 0] });
      for (const [x, z] of [[34.5, 7.3], [22.4, 15.2], [42.6, 14.4]]) bulb(x, 2.7, z, [1, 0.42, 0.86], 2.6, 0.1);
      for (const x of [52.2, 56.7, 61.2, 65.8]) bulb(x, 5.2, 10.4, red, 4.2, 0.14); grid(50, 14, 68, 25, 2, 1, 6, 'x', [0.86, 0.94, 1], 5.5, '12');
      grid(73, 6, 97, 25, 3, 2, 9, 'x', cool, 11, '110211'); grid(19, 71, 41, 88, 2, 2, 6, 'z', [0.66, 0.96, 0.9], 5.5, '1201'); grid(77, 71, 98, 88, 2, 2, 7, 'x', [1, 0.92, 0.72], 9, '1121');
      grid(48, 76, 70, 92, 3, 2, 5, 'x', [1, 0.86, 0.66], 6, '111111'); for (const [x, z] of [[65.2, 82], [65.2, 86.4], [59, 84]]) bulb(x, x === 59 ? 3.55 : 2.35, z, [1, 0.72, 0.4], 3, 0.1);
      for (const x of [23, 28.6, 34.2]) for (const z of [53.8, 57.6]) bulb(x, 2.5, z, [1, 0.74, 0.42], 1.5, 0.09);
      for (const a of [0, 1, 2, 3, 4]) this.lamps.push({ p: [59 + Math.cos(a * 1.2566) * 2.5, 2.7, 48 + Math.sin(a * 1.2566) * 2.5], c: [0.3, 0.95, 0.85], pw: 1.6, half: [0, 0, 0] });
      for (const x of [84, 87]) this.lamps.push({ p: [x, 3.2, 3], c: [0.92, 0.97, 1], pw: 4, half: [0, 0, 0] });
      for (const [x, z] of [[82.2, 6.2], [88.8, 6.2]]) bulb(x, 3.9, z, amber, 1.6, 0.12);
      // red bulkhead lamps over the doors that matter
      for (const [x, y, z] of [[59, 3.3, 25.9], [47, 3.35, 35.9], [57.2, 3.2, 35.9], [60.8, 3.2, 35.9], [57.2, 3.2, 60.1], [60.8, 3.2, 60.1], [46.1, 3.2, 38], [71.9, 3.2, 38], [46.1, 3.2, 56], [71.9, 3.2, 56]]) if (y !== 3.35) bulb(x, y, z, red, 0.7, 0.07);
      for (const [x, z] of [[8, 48], [108, 24.5], [108, 62]]) tube(x, 3.2, z, 'x', green, 4.2, 1);
      // small green guide lamps inside and beside the hatches
      for (const [x, y, z] of [[54, 1.2, 73], [64, 1.2, 73], [54, 1.6, 69.8], [64, 1.6, 69.8], [14.2, 1.6, 48], [101.8, 1.6, 28], [101.8, 1.6, 62], [8, 1.2, 38], [8, 1.2, 28], [8, 1.2, 18], [14, 1.2, 16], [101, 1.2, 23], [109, 1.2, 73], [104, 1.2, 79], [44.5, 1.2, 81]]) bulb(x, y, z, green, 0.9, 0.05);
    }

    // ================= signs: {text, pos, n (which way it faces), w, h, colour} =================
    signage() {
      const S = (text, x, y, z, nx, nz, w, go) => { const h = 0.32, n = [nx, 0, nz]; this.signs.push({ text, pos: [x + nx * 0.07, y, z + nz * 0.07], right: [nz, 0, -nx], up: [0, 1, 0], w, h, go }); this.box([x + nx * 0.03, y, z + nz * 0.03], nx ? [0.03, h / 2 + 0.04, w / 2 + 0.04] : [w / 2 + 0.04, h / 2 + 0.04, 0.03], { lay: T.plate, kind: 'metal', tint: [0.3, 0.32, 0.32] }); };
      const N = [0, -1], So = [0, 1], E = [1, 0], Wt = [-1, 0];
      S('Labs', 32, 3.2, 30, ...N, 1.0); S('Labs', 26, 3.2, 46, ...So, 1.0); S('Warehouse', 86, 3.2, 30, ...N, 1.7); S('Warehouse', 78, 3.2, 46, ...So, 1.7); S('Cafeteria', 38, 3.2, 50, ...N, 1.6); S('Cafeteria', 26, 3.2, 66, ...So, 1.6); S('Generator', 90, 3.2, 50, ...N, 1.6); S('Generator', 80, 3.2, 66, ...So, 1.6);
      S('Greenhouse', 26, 3.2, 26, ...So, 1.8); S('Containment', 59, 3.2, 26, ...So, 1.9); S('Loading dock', 84, 3.2, 26, ...So, 2.0); S('Pipe works', 24, 3.2, 70, ...N, 1.7); S('Pipe works', 37, 3.2, 70, ...N, 1.7); S('Play lab', 82, 3.2, 70, ...N, 1.4); S('Play lab', 94, 3.2, 70, ...N, 1.4); S('Main hall', 59, 3.2, 30, ...N, 1.6); S('Main hall', 59, 3.2, 66, ...So, 1.6);
      S('Safe room', 14, 1.95, 48, ...E, 1.6, 1); S('Safe room', 102, 1.95, 28, ...Wt, 1.6, 1); S('Safe room', 102, 1.95, 62, ...Wt, 1.6, 1); S('Lobby', 54, 1.95, 70, ...N, 1.1, 1); S('Lobby', 64, 1.95, 70, ...N, 1.1, 1);
      S('Safe room', 19, 1.9, 16, ...E, 1.6, 1); S('Safe room', 97, 1.9, 23, ...Wt, 1.6, 1); S('Safe room', 98, 1.9, 79, ...Wt, 1.6, 1); S('Lobby', 41, 1.9, 81, ...Wt, 1.1, 1); S('Pipe works', 48, 1.9, 81, ...E, 1.7); S('Into the facility', 54, 1.75, 76, ...So, 2.1); S('Into the facility', 64, 1.75, 76, ...So, 2.1);
      S('Stalker', 52.2, 3.7, 13.2, ...So, 1.2, 2); S('Crawler', 56.7, 3.7, 13.2, ...So, 1.25, 2); S('Hollow', 61.2, 3.7, 13.2, ...So, 1.15, 2); S('Echo', 65.8, 3.7, 13.2, ...So, 0.9, 2);
    }

    // ================= set dressing: what makes each room look lived in and then left behind.
    // All of it is solid too, so your hands still hit exactly what you see.
    dress() {
      const R = this.rand, r1 = (a, b) => a + R() * (b - a), pick = (a) => a[(R() * a.length) | 0], G = [1, 1, 1], b = this.buf;
      const B = (x0, y0, z0, x1, y1, z1, o) => this.box([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2], o);
      const met = (t, o) => Object.assign({ lay: T.plate, kind: 'metal', tint: t }, o), pla = (t, o) => Object.assign({ lay: T.plastic, kind: 'plastic', tint: t, scale: 0.5 }, o), wood = (t, o) => Object.assign({ lay: T.planks, kind: 'wood', tint: t }, o);
      const steel = met([0.62, 0.66, 0.68]), dark = met([0.3, 0.32, 0.34]), con = { lay: T.concrete, kind: 'stone', tint: [0.8, 0.8, 0.78], scale: 0.5 };
      const glow = (c) => ({ lay: T.flat, kind: 'glass', tint: [2 + c[0], 2 + c[1], 2 + c[2]] });
      // paint on the floor: a few millimetres thick, no need to feel it
      const paint = (x0, z0, x1, z1, c, lay = T.flat, k = 0.25) => this.quad(b, [[x0, 0.004, z0], [x0, 0.004, z1], [x1, 0.004, z1], [x1, 0.004, z0]], [0, 1, 0], [[x0 * k, z0 * k], [x0 * k, z1 * k], [x1 * k, z1 * k], [x1 * k, z0 * k]], c, lay);
      const cable = (p, q, sag, r = 0.018) => { let a = p; for (let i = 1; i <= 7; i++) { const t = i / 7, c = M.lerp(p, q, t); c[1] -= Math.sin(t * Math.PI) * sag; this.cone(a, c, r, r, { lay: T.flat, kind: 'plastic', tint: [0.035, 0.037, 0.04], seg: 5 }); a = c; } };
      const rubble = (x, z, n, s = 1) => { for (let i = 0; i < n; i++) { const h = r1(0.03, 0.12) * s; this.box([x + r1(-0.7, 0.7) * s, h * 0.7, z + r1(-0.7, 0.7) * s], [h, h * 0.7, h * r1(0.7, 1.4)], { q: M.qmul(M.qyaw(R() * 6), M.qaxis([1, 0, 0], r1(-0.4, 0.4))), lay: T.concrete, kind: 'stone', tint: M.scale(G, r1(0.6, 0.95)), scale: 0.5, uo: R() }); } };
      const paper = (x, z, y = 0.006) => { const q = M.qyaw(R() * 6), P = (u, v) => M.add([x, y, z], M.qrot(q, [u, 0, v])); this.quad(b, [P(-0.1, -0.14), P(-0.1, 0.14), P(0.1, 0.14), P(0.1, -0.14)], [0, 1, 0], [[0.66, 0.66], [0.66, 0.8], [0.84, 0.8], [0.84, 0.66]], M.scale([1, 0.98, 0.92], r1(0.75, 1)), T.card); };
      const plant = (x, z, s = 1) => { this.cone([x, 0, z], [x, 0.42 * s, z], 0.2 * s, 0.27 * s, pla([0.62, 0.3, 0.18], { seg: 10 })); for (let i = 0; i < 5; i++) { const a = i * 1.26 + x, l = r1(0.25, 0.42) * s; this.beam([x, 0.4 * s, z], [x + Math.cos(a) * l, r1(0.8, 1.15) * s, z + Math.sin(a) * l], 0.09 * s, 0.012, { lay: T.leaves, kind: 'grass', tint: M.scale(G, r1(0.8, 1.2)) }); } this.ball([x, 0.62 * s, z], 0.24 * s, { lay: T.leaves, kind: 'grass', tint: G, detail: 1 }); };
      const pendant = (x, y, z, top, c) => { this.cone([x, y + 0.3, z], [x, top, z], 0.012, 0.012, { lay: T.flat, kind: 'metal', tint: [0.04, 0.04, 0.04], seg: 5 }); this.cone([x, y + 0.04, z], [x, y + 0.3, z], 0.27, 0.06, met(c, { seg: 14 })); };
      const screen = (x, y, z, yaw, w, h, c) => { const q = M.qyaw(yaw), P = (u, v, n) => M.add([x, y, z], M.qrot(q, [u, v, n])); this.box(P(0, 0, 0), [w / 2 + 0.03, h / 2 + 0.03, 0.03], Object.assign({ q }, pla([0.16, 0.17, 0.18]))); this.box(P(0, 0, 0.034), [w / 2, h / 2, 0.004], Object.assign({ q }, glow(c))); for (let i = 0; i < 4; i++) this.box(P(-w * 0.1, h * (0.3 - i * 0.19), 0.04), [w * r1(0.12, 0.34), h * 0.03, 0.002], Object.assign({ q, solid: false }, glow(M.scale(c, 0.35)))); };
      // a drinks machine: cans on shelves behind glass, lit from a strip at the top
      const vending = (x, z, yaw, c) => { const R = M.rng(((x * 97 + z * 31) | 0) + 5), pick = (l) => l[(R() * l.length) | 0], q = M.qyaw(yaw), P = (u, v, n) => M.add([x, v, z], M.qrot(q, [u, 0, n])), bx = (u, v, n, a, b, d, o) => this.box(P(u, v, n), [a, b, d], Object.assign({ q }, o)), soft = (t) => Object.assign(glow(t), { solid: false }); bx(0, 0.98, 0, 0.5, 0.98, 0.38, pla(c)); bx(0, 1.94, 0.02, 0.5, 0.03, 0.385, pla(M.scale(c, 0.6))); bx(-0.1, 1.2, 0.385, 0.345, 0.605, 0.010, soft([0.050, 0.062, 0.066]));
        bx(-0.1, 1.775, 0.394, 0.32, 0.013, 0.008, soft([0.62, 0.74, 0.78])); for (const [u, v, a, b] of [[-0.1, 1.82, 0.375, 0.022], [-0.1, 0.578, 0.375, 0.022], [-0.462, 1.2, 0.016, 0.62], [0.262, 1.2, 0.016, 0.62]]) bx(u, v, 0.392, a, b, 0.022, dark);
        const cans = [[0.40, 0.045, 0.030], [0.42, 0.26, 0.04], [0.05, 0.14, 0.38], [0.06, 0.30, 0.10], [0.36, 0.36, 0.38], [0.40, 0.14, 0.02]], lit = [0.86, 0.70, 0.58, 0.48]; for (let i = 0; i < 4; i++) { const t = pick(cans), w = pick(cans); bx(-0.1, 0.612 + i * 0.28, 0.392, 0.345, 0.008, 0.012, soft(M.scale([0.30, 0.34, 0.35], lit[3 - i]))); for (let j = 0; j < 7; j++) { if (R() < 0.16) continue; const k = lit[3 - i] * (0.85 + 0.3 * R()), u = -0.385 + j * 0.095; bx(u, 0.690 + i * 0.28, 0.390, 0.033, 0.066, 0.010, soft(M.scale(j < 4 ? t : w, k))); bx(u, 0.700 + i * 0.28, 0.4005, 0.033, 0.016, 0.0015, soft(M.scale([0.34, 0.35, 0.36], k))); bx(u - 0.015, 0.690 + i * 0.28, 0.4008, 0.005, 0.062, 0.0012, soft(M.scale([0.44, 0.46, 0.47], k))); } }
        bx(0.37, 1.32, 0.385, 0.075, 0.24, 0.012, dark); bx(0.37, 1.46, 0.398, 0.045, 0.022, 0.004, soft([0.10, 0.34, 0.16])); for (let i = 0; i < 6; i++) bx(0.345 + (i % 2) * 0.05, 1.39 - ((i / 2) | 0) * 0.05, 0.399, 0.016, 0.014, 0.005, pla([0.7, 0.7, 0.66], { solid: false })); bx(0.37, 1.19, 0.399, 0.030, 0.006, 0.004, pla([0.02, 0.02, 0.02], { solid: false })); bx(-0.1, 0.31, 0.385, 0.32, 0.12, 0.012, dark); bx(-0.1, 0.33, 0.399, 0.29, 0.07, 0.004, pla([0.03, 0.03, 0.03], { solid: false })); this.lamps.push({ p: P(-0.1, 1.5, 0.52), c: [0.66, 0.88, 0.96], pw: 1.0, half: [0, 0, 0] }); };
      const lockers = (x, z, yaw, n, c) => { const q = M.qyaw(yaw); for (let i = 0; i < n; i++) { const P = (u, v, w) => M.add([x, v, z], M.qrot(q, [u + (i - (n - 1) / 2) * 0.47, 0, w])); this.box(P(0, 0.95, 0), [0.225, 0.95, 0.22], Object.assign({ q }, met(M.scale(c, r1(0.88, 1.08))))); for (const y of [1.55, 1.62, 1.69]) this.box(P(0, y, 0.222), [0.13, 0.012, 0.006], Object.assign({ q, solid: false }, met([0.08, 0.09, 0.09]))); this.box(P(0.15, 1, 0.235), [0.018, 0.07, 0.015], Object.assign({ q }, steel)); } };
      const louvre = (x, y, z, ax, w = 0.9, h = 0.6) => { const o = { lay: T.louvre, kind: 'metal', tint: G, scale: 1 }; ax === 'x' ? B(x - 0.03, y - h / 2, z - w / 2, x + 0.03, y + h / 2, z + w / 2, o) : B(x - w / 2, y - h / 2, z - 0.03, x + w / 2, y + h / 2, z + 0.03, o); };
      const missing = (x, z, y) => { const n = 0.5, X = Math.floor(x / n) * n, Z = Math.floor(z / n) * n; this.quad(b, [[X, y - 0.004, Z], [X + n, y - 0.004, Z], [X + n, y - 0.004, Z + n], [X, y - 0.004, Z + n]], [0, -1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], [0.02, 0.022, 0.024], T.flat); if (R() < 0.45) { const c = [X + 0.25, y, Z + 0.25], l = r1(0.3, 0.9); let a = c; for (let i = 1; i < 5; i++) { const e = [c[0] + Math.sin(i * 1.7 + x) * 0.05 * i, y - l * i / 4, c[2] + Math.cos(i * 1.3 + z) * 0.05 * i]; this.cone(a, e, 0.012, 0.012, { lay: T.flat, kind: 'plastic', tint: pick([[0.03, 0.03, 0.03], [0.25, 0.04, 0.03], [0.04, 0.08, 0.2]]), seg: 5 }); a = e; } } else if (R() < 0.4) this.box([X + 0.25, y - 0.2, Z + 0.06], [0.24, 0.01, 0.24], { q: M.qaxis([1, 0, 0], 1.1), lay: T.ceil, kind: 'plastic', tint: G, scale: 0.5 }); };
      const duct = (a, c, w = 0.7, h = 0.5) => { this.beam(a, c, w, h, met([0.66, 0.7, 0.72])); const d = M.sub(c, a), L = M.len(d), n = Math.round(L / 2.4); for (let i = 0; i <= n; i++) { const p = M.lerp(a, c, i / n), u = M.scale(d, 0.04 / L); this.beam(M.sub(p, u), M.add(p, u), w + 0.07, h + 0.07, met([0.5, 0.54, 0.56])); } };
      const forklift = (x, z, yaw) => { const q = M.qyaw(yaw), P = (u, y, v) => M.add([x, y, z], M.qrot(q, [u, 0, v])), X = (u, y, v, a, c, d, o) => this.box(P(u, y, v), [a, c, d], Object.assign({ q }, o)), yel = met([0.92, 0.62, 0.1]); X(0, 0.52, 0.35, 0.5, 0.32, 0.75, yel); X(0, 0.95, 0.85, 0.48, 0.18, 0.28, yel); X(0, 0.9, 0.25, 0.26, 0.06, 0.26, dark); X(0, 1.12, 0.5, 0.26, 0.24, 0.05, dark); for (const s of [-1, 1]) { X(s * 0.45, 1.35, -0.3, 0.035, 0.7, 0.035, dark); X(s * 0.45, 1.35, 0.8, 0.035, 0.7, 0.035, dark); X(s * 0.24, 1.15, -0.55, 0.05, 1.15, 0.06, dark); X(s * 0.24, 0.07, -1.1, 0.06, 0.025, 0.52, steel); for (const v of [-0.25, 0.8]) { const c = P(s * 0.52, 0.25, v), o = M.qrot(q, [s * 0.1, 0, 0]); this.cone(M.sub(c, o), M.add(c, o), 0.25, 0.25, { lay: T.flat, kind: 'plastic', tint: [0.05, 0.05, 0.055], seg: 14 }); } } X(0, 2.07, 0.25, 0.5, 0.03, 0.6, dark); X(0, 1.2, -0.6, 0.3, 0.05, 0.04, steel); X(0, 0.45, -0.6, 0.42, 0.28, 0.03, dark); };

      // ---------- corridors
      const wallbox = (x, y, z, nx, nz) => { const h = nx ? [0.05, 0.2, 0.14] : [0.14, 0.2, 0.05], c = [x + nx * 0.05, y, z + nz * 0.05]; this.box(c, h, met([0.44, 0.5, 0.5])); this.cone([c[0], y + 0.2, c[2]], [c[0], 3.38, c[2]], 0.025, 0.025, met([0.5, 0.54, 0.54], { seg: 6 })); if (R() < 0.6) this.box([c[0] + nx * 0.052, y + 0.1, c[2] + nz * 0.052], nx ? [0.006, 0.018, 0.018] : [0.018, 0.018, 0.006], glow(pick([[0.1, 0.8, 0.25], [0.9, 0.12, 0.06]]))); };
      for (const [x, z, nx, nz] of [[23, 26, 0, 1], [44, 30, 0, -1], [53, 26, 0, 1], [75, 26, 0, 1], [91, 30, 0, -1], [22, 66, 0, 1], [43, 70, 0, -1], [71, 66, 0, 1], [74, 70, 0, -1], [14, 36, 1, 0], [18, 40, -1, 0], [14, 62, 1, 0], [98, 38, 1, 0], [102, 44, -1, 0], [98, 60, 1, 0], [30, 46, 0, 1], [42, 50, 0, -1], [84, 46, 0, 1]]) wallbox(x, 1.45, z, nx, nz);
      for (const [x, y, z, a] of [[41, 2.5, 25.97, 0], [66.5, 2.6, 26.03, 0], [20.5, 2.6, 30 - 0.03, 0], [51, 2.6, 66.03, 0], [86.5, 2.6, 69.97, 0], [14.03, 2.5, 33, 'x'], [17.97, 2.6, 63, 'x'], [101.97, 2.6, 33, 'x'], [98.03, 2.6, 57, 'x']]) if (y !== 2.5 || a) louvre(x, y, z, a || 'z');
      // the green line: follow it on the floor and it takes you to a safe room or the lobby
      const gl = [0.05, 0.42, 0.16]; paint(14.5, 33, 14.62, 47.9, gl); paint(14.5, 48.1, 14.62, 64, gl); paint(101.38, 29, 101.5, 42, gl); paint(101.38, 52, 101.5, 61.8, gl); paint(101.38, 62.2, 101.5, 69, gl); paint(42, 69.38, 53, 69.5, gl); paint(55, 69.38, 63, 69.5, gl); paint(65, 69.38, 78, 69.5, gl);
      for (const [x, z, d] of [[14.56, 40, 1], [14.56, 56, -1], [101.44, 36, -1], [101.44, 56, 1], [101.44, 66.5, -1]]) for (let i = 0; i < 5; i++) paint(x - 0.2 + i * 0.04, z + d * i * 0.05, x + 0.2 - i * 0.04, z + d * (i + 1) * 0.05, gl); for (const [x, z, d] of [[47, 69.44, 1], [72, 69.44, -1]]) for (let i = 0; i < 5; i++) paint(x + d * i * 0.05, z - 0.2 + i * 0.04, x + d * (i + 1) * 0.05, z + 0.2 - i * 0.04, gl);
      for (const d of DOORS) { const wide = d[2] - d[0] > d[3] - d[1]; if (Math.max(d[2] - d[0], d[3] - d[1]) > 4) continue; wide ? (paint(d[0], d[1] - 0.22, d[2], d[1] - 0.06, [0.85, 0.85, 0.85], T.hazard, 0.5), paint(d[0], d[3] + 0.06, d[2], d[3] + 0.22, [0.85, 0.85, 0.85], T.hazard, 0.5)) : (paint(d[0] - 0.22, d[1], d[0] - 0.06, d[3], [0.85, 0.85, 0.85], T.hazard, 0.5), paint(d[2] + 0.06, d[1], d[2] + 0.22, d[3], [0.85, 0.85, 0.85], T.hazard, 0.5)); }
      for (const [x, z] of [[27, 27], [49, 28.6], [80, 29], [35, 67], [66, 69], [90, 69], [15.2, 45], [17, 60], [99, 42], [101, 58], [40, 47], [77, 49], [58, 32], [60, 63], [94, 27]]) { rubble(x, z, 5 + (R() * 6 | 0)); for (let i = 0; i < 3; i++) paper(x + r1(-2, 2), z + r1(-1, 1)); }
      for (const [p, q] of [[[25, 3.38, 27], [31, 3.38, 28.4]], [[63, 3.38, 28.8], [69, 3.38, 27]], [[30, 3.38, 69], [36, 3.38, 67.4]], [[82, 3.38, 67], [89, 3.38, 69]], [[15.4, 3.38, 36], [16.8, 3.38, 41]], [[99, 3.38, 52], [100.8, 3.38, 58]], [[88, 3.38, 46.8], [94, 3.38, 48.6]]]) { cable(p, q, r1(0.3, 0.55)); cable(M.add(p, [0.2, 0, 0.2]), M.add(q, [-0.3, 0, 0.2]), r1(0.2, 0.4)); }

      // ---------- lobby: warm, worn, the one place that feels safe
      B(54.5, 0, 79.6, 63.5, 0.012, 86.8, { lay: T.carpet, kind: 'fabric', tint: G, scale: 0.5 }); B(62.4, 0, 80, 68.4, 0.014, 88.4, { lay: T.carpet, kind: 'fabric', tint: [0.86, 0.9, 1], scale: 0.5 });
      // worn leather sofas: rolled arms, loose cushions, piping along the seams
      const sofa = (x, z, yaw, c, w = 0.95) => { const q = M.qyaw(yaw), P = (u, y, v) => M.add([x, y, z], M.qrot(q, [u, 0, v])), o = (t, e) => Object.assign({ q, lay: T.plastic, kind: 'fabric', tint: t, scale: 0.7, uo: x * 0.31 + z * 0.17 }, e), k = M.scale(c, 0.6), n = w > 1.2 ? 3 : 2, cw = (2 * (w - 0.2)) / n, pipe = (a, e, r = 0.008) => this.cone(a, e, r, r, o(M.scale(c, 0.4), { seg: 6, solid: false }));
        for (const u of [-1, 1]) for (const v of [-0.32, 0.32]) this.cone(P(u * (w - 0.1), 0, v), P(u * (w - 0.1), 0.06, v), 0.022, 0.03, Object.assign({ seg: 8 }, wood([0.4, 0.28, 0.2]))); this.box(P(0, 0.15, 0), [w - 0.01, 0.09, 0.39], o(k)); this.box(P(0, 0.50, -0.34), [w - 0.02, 0.34, 0.085], o(c)); this.cone(P(-w + 0.02, 0.84, -0.34), P(w - 0.02, 0.84, -0.34), 0.085, 0.085, o(c, { seg: 14 }));
        for (const s of [-1, 1]) { this.box(P(s * (w - 0.1), 0.32, 0.0), [0.082, 0.22, 0.40], o(c)); this.cone(P(s * (w - 0.1), 0.545, -0.40), P(s * (w - 0.1), 0.545, 0.41), 0.108, 0.108, o(M.scale(c, 1.08), { seg: 14 })); this.cone(P(s * (w - 0.1), 0.545, 0.41), P(s * (w - 0.1), 0.545, 0.418), 0.085, 0.06, o(k, { seg: 14, solid: false })); }
        for (let i = 0; i < n; i++) { const u = -w + 0.2 + cw * (i + 0.5), h = cw / 2 - 0.006, t = M.scale(c, 1 + ((i * 7) % 3) * 0.06), qb = M.qmul(q, M.qaxis([1, 0, 0], -0.16)); this.box(P(u, 0.315, 0.05), [h, 0.075, 0.35], o(t)); this.box(P(u, 0.60, -0.205), [h, 0.215, 0.062], o(t, { q: qb })); for (const y of [0.388, 0.244]) pipe(P(u - h, y, 0.398), P(u + h, y, 0.398)); for (const e of [-h, h]) { pipe(P(u + e, 0.388, -0.12), P(u + e, 0.388, 0.398)); pipe(P(u + e, 0.244, 0.398), P(u + e, 0.388, 0.398)); } } };
      sofa(67.6, 84.2, -Math.PI / 2, [0.15, 0.036, 0.018], 1.5); sofa(65.2, 87.6, Math.PI, [0.15, 0.036, 0.018], 1.1); sofa(65.2, 80.8, 0, [0.15, 0.036, 0.018], 1.1); B(64.5, 0.28, 83.2, 66, 0.34, 85.2, wood([0.9, 0.78, 0.64])); for (const [x, z] of [[64.6, 83.3], [65.9, 83.3], [64.6, 85.1], [65.9, 85.1]]) B(x - 0.03, 0, z - 0.03, x + 0.03, 0.28, z + 0.03, dark); this.cone([65.2, 0.34, 84], [65.2, 0.46, 84], 0.05, 0.045, pla([0.85, 0.85, 0.8], { seg: 9 })); paper(65.6, 84.5, 0.345); paper(64.9, 84.7, 0.345);
      vending(69.55, 78.4, -Math.PI / 2, [0.62, 0.04, 0.02]); vending(69.55, 79.6, -Math.PI / 2, [0.02, 0.18, 0.50]); lockers(69.7, 89.4, -Math.PI / 2, 5, [0.34, 0.5, 0.48]);
      for (const [x, z, s] of [[49.1, 77.2, 1.2], [48.8, 88.5, 1], [69, 86.6, 1], [56.4, 76.9, 0.9], [62.9 - 0.3, 76.8, 0.9]]) plant(x, z, s);
      for (const z of [79.5, 84, 88.5]) B(48, 4.66, z - 0.14, 70, 4.98, z + 0.14, wood([0.62, 0.5, 0.42])); pendant(65.2, 2.4, 82, 4.98, [0.75, 0.42, 0.16]); pendant(65.2, 2.4, 86.4, 4.98, [0.75, 0.42, 0.16]);
      B(55.2, 0.24, 75.98, 63.1, 0.32, 76.12, wood([0.7, 0.56, 0.46])); B(55.2, 3.52, 75.98, 63.1, 3.62, 76.2, wood([0.7, 0.56, 0.46]));
      for (let i = 0; i < 12; i++) missing(r1(49, 69), r1(77, 91), 5);
      B(48.3, 0, 77.9, 48.9, 0.8, 79.4, wood([0.8, 0.68, 0.56])); screen(48.55, 1.06, 78.6, Math.PI / 2, 0.62, 0.42, [0.12, 0.62, 0.34]);

      // ---------- the computer: name, room code, microphone, colour. Its keys and screen are drawn by computer.js
      { const C = V.COMPUTER, q = M.qyaw(C.yaw), P = (u, y, v) => M.add(C.at, M.qrot(q, [u, y, v])), beige = [0.80, 0.77, 0.66], bx = (u, y, v, a, b, c, o) => this.box(P(u, y, v), [a / 2, b / 2, c / 2], Object.assign({ q }, o)), tip = M.qmul(q, M.qaxis([1, 0, 0], C.tilt));
        bx(0, 0.485, -0.06, 1.04, 0.035, 0.66, wood([0.74, 0.60, 0.47], { scale: 1 })); bx(0, 0.445, -0.06, 0.96, 0.05, 0.56, met([0.34, 0.36, 0.37])); for (const u of [-0.47, 0.47]) for (const v of [-0.34, 0.22]) bx(u, 0.215, v, 0.045, 0.43, 0.045, met([0.34, 0.36, 0.37])); bx(0, 0.30, -0.36, 0.92, 0.26, 0.02, met([0.40, 0.42, 0.42])); bx(0.27, 0.27, -0.08, 0.34, 0.30, 0.44, met([0.44, 0.46, 0.46])); for (const y of [0.19, 0.34]) { bx(0.27, y, 0.145, 0.31, 0.125, 0.012, met([0.50, 0.52, 0.51])); bx(0.27, y + 0.02, 0.158, 0.09, 0.012, 0.014, met([0.7, 0.7, 0.68])); }
        // the set: a deep old tube in a yellowed case
        bx(0, 0.530, -0.21, 0.40, 0.055, 0.34, pla(M.scale(beige, 0.86))); bx(0, 0.755, -0.23, 0.50, 0.40, 0.30, pla(beige)); bx(0, 0.750, -0.42, 0.38, 0.30, 0.12, pla(M.scale(beige, 0.9))); for (const [u, y, a, b] of [[0, 0.930, 0.50, 0.050], [0, 0.590, 0.50, 0.070], [-0.226, 0.765, 0.048, 0.30], [0.226, 0.765, 0.048, 0.30]]) bx(u, y, -0.062, a, b, 0.040, pla(beige)); bx(0, 0.765, -0.083, 0.41, 0.31, 0.010, pla([0.02, 0.03, 0.03])); bx(0.17, 0.592, -0.040, 0.030, 0.014, 0.008, pla([0.12, 0.12, 0.12])); bx(0.205, 0.592, -0.040, 0.010, 0.010, 0.008, glow([0.3, 0.9, 0.35])); for (let i = 0; i < 6; i++) bx(-0.15 + i * 0.016, 0.592, -0.041, 0.006, 0.026, 0.004, pla([0.10, 0.10, 0.09]));
        // keyboard case, then every key on its own
        const K = C.keys, KP = (u, y, v) => { const r = M.qrot(tip, [u, y, v]), o = P(...C.board); return M.add(o, r); }; this.box(KP(0, -0.022, 0), [C.w / 2 + 0.022, 0.016, C.d / 2 + 0.020], Object.assign({ q: tip }, pla(M.scale(beige, 0.92)))); this.box(KP(0, -0.004, 0), [C.w / 2 + 0.004, 0.003, C.d / 2 + 0.004], Object.assign({ q: tip, solid: false }, pla([0.10, 0.10, 0.10]))); for (const k of K) this.box(KP(k.x + k.w / 2 - C.w / 2, 0.006, k.z + k.d / 2 - C.d / 2), [k.w / 2 - 0.0028, 0.0075, k.d / 2 - 0.0028], Object.assign({ q: tip, solid: false }, pla(k.big ? [0.42, 0.45, 0.46] : k.t === 'ENTER' ? [0.36, 0.52, 0.40] : [0.86, 0.84, 0.77], { scale: 3 })));
        // what collects round it
        this.cone(P(-0.42, 0.503, 0.05), P(-0.42, 0.595, 0.05), 0.037, 0.040, pla([0.62, 0.20, 0.16], { seg: 12 })); this.cone(P(-0.42, 0.580, 0.05), P(-0.42, 0.584, 0.05), 0.034, 0.034, pla([0.10, 0.06, 0.04], { seg: 12, solid: false })); for (const [u, v, a] of [[0.40, 0.12, 0.3], [0.42, 0.02, -0.2]]) this.box(P(u, 0.5045, v), [0.075, 0.001, 0.105], { q: M.qmul(q, M.qyaw(a)), lay: T.card, kind: 'wood', scale: 1, uo: 0.75, vo: 0.72, tint: [1, 0.97, 0.9], solid: false }); bx(-0.262, 0.86, -0.12, 0.004, 0.075, 0.075, pla([0.95, 0.86, 0.36], { solid: false })); cable(P(-0.1, 0.62, -0.47), P(-0.3, 0.02, -0.50), 0.05); cable(P(0.05, 0.62, -0.47), P(0.1, 0.02, -0.55), 0.04); pendant(C.at[0] + 0.35, 2.15, C.at[2] + 0.2, 4.98, [0.30, 0.42, 0.36]); }

      // ---------- main hall
      this.cone([59, 0, 48], [59, 0.014, 48], 4, 4, { lay: T.hazard, kind: 'stone', tint: [0.9, 0.9, 0.9], seg: 32 }); this.cone([59, 0, 48], [59, 0.02, 48], 3.72, 3.72, { lay: T.concrete, kind: 'stone', tint: [0.8, 0.8, 0.8], seg: 32, scale: 0.25 });
      for (let i = 0; i < 5; i++) { const a = i * 1.2566, q = M.qyaw(-a + Math.PI / 2), p = [59 + Math.cos(a) * 1.93, 2.4, 48 + Math.sin(a) * 1.93]; for (const [u, v, hu, hv] of [[0, 0.62, 0.42, 0.06], [0, -0.62, 0.42, 0.06], [0.38, 0, 0.06, 0.6], [-0.38, 0, 0.06, 0.6]]) this.box(M.add(p, M.qrot(q, [u, v, 0])), [hu, hv, 0.1], Object.assign({ q }, met([0.72, 0.56, 0.18]))); }
      this.coreAt = [59, 2.4, 48];
      for (const z of [43, 53]) for (const x of [55, 63]) { pendant(x, 6.4, z, 8.4, [0.3, 0.34, 0.34]); } duct([47.2, 9.6, 37], [47.2, 9.6, 59], 0.9, 0.7); duct([70.8, 9.6, 37], [70.8, 9.6, 59], 0.9, 0.7); duct([47.2, 9.6, 48], [57, 9.6, 48], 0.8, 0.6);
      for (const [x, z] of [[49.5, 46], [56, 38.8], [64.5, 51.5], [62, 41], [53, 52.5]]) rubble(x, z, 9, 1.3); for (let i = 0; i < 16; i++) paper(r1(47, 71), r1(38, 59)); cable([52, 8.35, 42], [66, 8.35, 42], 1.1, 0.03); cable([52, 8.35, 54], [66, 8.35, 54], 1.4, 0.03); cable([59.6, 7.6, 48], [66, 8.35, 42], 0.8, 0.035); cable([58.4, 7.6, 48], [52, 8.35, 54], 0.8, 0.035);
      for (const x of [49, 69]) { paint(x - 0.06, 38.4, x + 0.06, 57.6, [0.7, 0.5, 0.08]); } forklift(56.2, 40.6, 0.9);

      // ---------- labs
      for (const [x, z, a] of [[21, 32.72, Math.PI], [41, 32.72, Math.PI], [25.2, 43.2, 0], [39.8, 43.2, 0]]) { screen(x, 1.05, a ? 32.55 : 43.5, a ? 0 : Math.PI, 0.6, 0.42, [0.1, 0.5, 0.62]); B(x - 0.2, 0.78, z - 0.06, x + 0.2, 0.81, z + 0.08, pla([0.3, 0.32, 0.33])); }
      for (const [x, z] of [[21.2, 34], [26.4, 42], [40, 42], [39.4, 34.1], [33.6, 38]]) { this.cone([x, 0, z], [x, 0.05, z], 0.24, 0.22, dark); this.cone([x, 0.05, z], [x, 0.42, z], 0.035, 0.035, steel); this.cone([x, 0.42, z], [x, 0.49, z], 0.21, 0.21, pla([0.2, 0.5, 0.55], { seg: 14 })); }
      B(34.6, 0.9, 44.9, 37.6, 2.1, 45, pla([0.92, 0.94, 0.94])); for (let i = 0; i < 14; i++) missing(r1(20, 44), r1(32, 44), 4); for (let i = 0; i < 18; i++) paper(r1(20, 44), r1(32, 44)); lockers(42.6, 31.24, 0, 4, [0.66, 0.72, 0.74]); rubble(29.5, 33.4, 7);
      B(19, 0, 34.5, 19.7, 2, 36.5, met([0.8, 0.84, 0.84])); B(19.7, 0.9, 34.7, 19.72, 1.8, 36.3, glow([0.16, 0.4, 0.36]));

      // ---------- warehouse and loading dock
      forklift(74.8, 39, 2.4); duct([74.2, 7.2, 32], [74.2, 7.2, 44], 0.8, 0.6); for (let i = 0; i < 10; i++) paper(r1(74, 96), r1(32, 44)); rubble(90, 36.4, 6); rubble(83, 40.4, 6); paint(96.0, 32, 96.12, 44, [0.7, 0.5, 0.08]);
      forklift(87.4, 16.4, -0.5); duct([73.8, 8.2, 8], [73.8, 8.2, 21], 0.9, 0.7); for (const x of [82.3, 88.7]) { paint(x - 0.07, 6.3, x + 0.07, 13, [0.75, 0.55, 0.08]); } paint(82.3, 6.3, 88.7, 6.75, [0.95, 0.95, 0.95], T.hazard, 0.5); for (const x of [80, 91.4]) for (let i = 0; i < 2; i++) { this.box([x + i * 0.05, 0.09 + i * 0.16, 14.5 + (x > 85 ? 3 : 2.6)], [0.6, 0.07, 0.5], { q: M.qyaw(0.1 + i * 0.12), lay: T.planks, kind: 'wood', tint: [0.8, 0.72, 0.62] }); } rubble(79, 19, 9, 1.2); for (let i = 0; i < 12; i++) paper(r1(77, 96), r1(8, 24));
      // a loading bay door, shut for good
      for (const [x0, x1] of [[82.6, 83], [88, 88.4]]) { B(x0, 0, 6, x1, 4, 6.35, { lay: T.hazard, kind: 'metal', tint: G, scale: 0.5 }); } B(82.6, 3.6, 6, 88.4, 4.25, 6.4, met([0.5, 0.44, 0.24])); for (let i = 0; i < 9; i++) B(83, i * 0.4, 6, 88, i * 0.4 + 0.375, 6.13, { lay: T.corrugated, kind: 'metal', tint: [0.7, 0.72, 0.72], scale: 0.5, uo: i * 0.3 }); B(83, 0, 6.13, 88, 0.24, 6.2, { lay: T.hazard, kind: 'metal', tint: G, scale: 0.5 });

      // ---------- cafeteria
      vending(19.65, 64.58, Math.PI, [0.58, 0.05, 0.03]); vending(20.95, 64.58, Math.PI, [0.03, 0.18, 0.46]);
      for (const x of [23, 28.6, 34.2]) for (const z of [53.8, 57.6]) pendant(x, 2.55, z, 4, [0.72, 0.3, 0.14]); for (const z of [61.4, 63.6]) for (let i = 0; i < 3; i++) this.cone([40.8, 1.02, z + i * 0.42], [40.8, 1.05, z + i * 0.42], 0.13, 0.15, pla([0.9, 0.88, 0.82], { seg: 12 })); vending(25.4, 64.55, Math.PI, [0.16, 0.42, 0.3]); B(41.6, 2.1, 61, 44.9, 2.9, 64.8, met([0.66, 0.68, 0.68])); B(43, 2.9, 62.4, 44, 4, 63.4, met([0.66, 0.68, 0.68]));
      for (const [x, z] of [[20, 52], [32, 51.7], [44.2, 52], [38.4, 64.2]]) plant(x, z, 1.1); for (let i = 0; i < 14; i++) missing(r1(20, 44), r1(52, 64), 4); for (let i = 0; i < 16; i++) paper(r1(20, 40), r1(52, 64)); for (const [x, z, y] of [[22.6, 53.7, 0.656], [28.9, 57.5, 0.656], [34.6, 61.5, 0.656], [33.8, 53.9, 0.656]]) { B(x - 0.2, y, z - 0.14, x + 0.2, y + 0.02, z + 0.14, pla([0.75, 0.32, 0.2])); this.cone([x, y + 0.02, z], [x, y + 0.08, z], 0.04, 0.05, pla([0.9, 0.9, 0.86], { seg: 9 })); } B(28, 1.3, 50.98, 31, 2.4, 51.06, dark); for (let i = 0; i < 4; i++) B(28.15, 2.15 - i * 0.24, 51.05, 28.15 + r1(1.2, 2.5), 2.21 - i * 0.24, 51.065, Object.assign(glow([0.5, 0.32, 0.1]), { solid: false }));

      // ---------- generator
      for (const [z, c] of [[55.5, [0.1, 0.8, 0.3]], [59.5, [0.9, 0.5, 0.06]]]) { for (let i = 0; i < 6; i++) this.box([83.7 + i * 0.22, 2.1, z + 0.606], [0.03, 0.03, 0.008], Object.assign({ solid: false }, glow(R() < 0.6 ? c : [0.8, 0.08, 0.05]))); for (let i = 0; i < 3; i++) this.box([83.8 + i * 0.4, 1.86, z + 0.606], [0.13, 0.05, 0.008], Object.assign({ solid: false }, dark)); louvre(86.4, 0.9, z + 0.93, 'z', 0.9, 0.9); louvre(84.4, 0.8, z + 0.93, 'z', 0.9, 0.9); }
      for (const [x, y] of [[80, 5.6], [89, 5.6]]) { this.cone([x, y, 64.96], [x, y, 64.7], 1.15, 1.15, met([0.42, 0.46, 0.46], { seg: 20 })); this.cone([x, y, 64.7], [x, y, 64.66], 1, 1, { lay: T.flat, kind: 'metal', tint: [0.02, 0.022, 0.024], seg: 20 }); for (let i = 0; i < 5; i++) { const a = i * 1.2566; this.beam([x + Math.cos(a) * 0.12, y + Math.sin(a) * 0.12, 64.62], [x + Math.cos(a) * 0.95, y + Math.sin(a) * 0.95, 64.6], 0.32, 0.03, steel); } this.cone([x, y, 64.66], [x, y, 64.52], 0.17, 0.12, dark); }
      cable([83.4, 2.3, 55.5], [78.6, 4.7, 55], 0.9, 0.035); cable([83.4, 2.3, 59.5], [78.6, 4.7, 61], 0.9, 0.035); cable([87, 1.6, 59.5], [91.2, 4.6, 58], 0.7, 0.035); rubble(81, 52.6, 6); rubble(94.4, 63, 7);

      // ---------- greenhouse: moonlight through old glass, everything overgrown
      B(19, 9.9, 6, 45, 9.97, 25, { lay: T.flat, kind: 'glass', tint: [2.09, 2.15, 2.28] }); for (let x = 19; x <= 45; x += 2.6) B(x - 0.06, 9.6, 6, x + 0.06, 9.9, 25, dark); for (const z of [6.1, 12.3, 18.6, 24.9]) B(19, 9.55, z - 0.09, 45, 9.9, z + 0.09, dark);
      const bush = (x, z, s) => { for (let i = 0; i < 3; i++) this.ball([x + r1(-0.4, 0.4) * s, 0.28 * s, z + r1(-0.4, 0.4) * s], r1(0.35, 0.55) * s, { lay: T.leaves, kind: 'grass', tint: M.scale([0.9, 1.05, 0.8], r1(0.75, 1.2)) }); }; for (const [x, z, s] of [[20.2, 12.5, 1], [25.6, 7, 1.1], [31.4, 7, 0.9], [44, 11.8, 1.2], [44.1, 22.8, 1], [36, 23.9, 1.1], [30.4, 14.6, 0.8], [20, 23.8, 1.2]]) bush(x, z, s);
      for (const [x0, z0] of [[21, 14.6], [41, 13.8]]) { B(x0, 0, z0, x0 + 3.2, 0.5, z0 + 1.1, wood([0.74, 0.66, 0.58])); B(x0 + 0.08, 0.46, z0 + 0.08, x0 + 3.12, 0.55, z0 + 1.02, { lay: T.grass, kind: 'grass', tint: [0.8, 0.72, 0.6] }); for (let i = 0; i < 6; i++) { const x = x0 + 0.35 + i * 0.5, z = z0 + r1(0.35, 0.75), h = r1(0.35, 0.8); this.cone([x, 0.5, z], [x, 0.5 + h, z], 0.018, 0.012, { lay: T.flat, kind: 'grass', tint: [0.14, 0.3, 0.1], seg: 5 }); this.ball([x, 0.55 + h, z], r1(0.09, 0.15), { lay: T.leaves, kind: 'grass', tint: pick([G, [1.25, 0.5, 0.7], [1.2, 1, 0.45]]), detail: 1 }); } }
      for (let i = 0; i < 26; i++) { const x = 19 + 2.6 * (1 + (R() * 9 | 0)), z = r1(7, 24); let a = [x, 9.6, z]; const n = 4 + (R() * 5 | 0); for (let k = 1; k <= n; k++) { const e = [x + Math.sin(k + i) * 0.12, 9.6 - k * 0.55, z + Math.cos(k * 1.3 + i) * 0.12]; this.cone(a, e, 0.02, 0.018, { lay: T.flat, kind: 'grass', tint: [0.12, 0.24, 0.08], seg: 5 }); if (k % 2) this.ball(e, r1(0.09, 0.17), { lay: T.leaves, kind: 'grass', tint: M.scale(G, r1(0.7, 1.1)), detail: 1 }); a = e; } }
      for (let i = 0; i < 9; i++) this.cone([26.4 + Math.sin(i * 0.9) * 0.6 + i * 1.5, 0, 23 - i * 0.9 + Math.cos(i) * 0.4], [26.4 + Math.sin(i * 0.9) * 0.6 + i * 1.5, 0.05, 23 - i * 0.9 + Math.cos(i) * 0.4], 0.42, 0.38, { lay: T.concrete, kind: 'stone', tint: [0.72, 0.78, 0.7], seg: 8, facet: 1, twist: i });

      // ---------- containment
      for (const [x, z, c] of [[55.8, 20.02, [0.12, 0.4, 0.35]], [57.2, 20.02, [0.5, 0.15, 0.1]], [61.8, 20.02, [0.12, 0.4, 0.35]], [63.2, 20.02, [0.5, 0.15, 0.1]]]) screen(x, 1.05, z + 0.09, 0, 0.56, 0.4, c); for (const [x0, x1] of [[50.2, 54.3], [54.7, 58.8], [59.2, 63.3], [63.7, 67.8]]) paint(x0, 13.4, x1, 13.9, G, T.hazard, 0.5);
      for (const [x, z] of [[52.6, 13.8], [56.2, 14], [61.4, 13.9], [65.2, 13.8]]) for (let i = 0; i < 9; i++) this.box([x + r1(-1, 1), 0.012, z + r1(-0.5, 0.8)], [r1(0.03, 0.12), 0.008, r1(0.02, 0.09)], { q: M.qyaw(R() * 6), lay: T.flat, kind: 'glass', tint: [0.5, 0.72, 0.74] }); for (const x of [52.2, 56.7, 61.2, 65.8]) for (const s of [-1, 1]) { let a = [x + s * 0.8, 1.9, 8.02]; for (let i = 1; i < 7; i++) { const e = [x + s * (0.8 + Math.sin(i * 0.8) * 0.12), 1.9 - i * 0.24, 8.04 + Math.sin(i * 0.5) * 0.3]; this.cone(a, e, 0.03, 0.03, met([0.4, 0.42, 0.42], { seg: 6 })); a = e; } }
      lockers(66.4, 24.76, Math.PI, 5, [0.36, 0.4, 0.44]); for (let i = 0; i < 10; i++) paper(r1(51, 67), r1(15, 24)); cable([50.5, 5.9, 16], [60, 5.9, 21], 1, 0.03); cable([67.5, 5.9, 15], [58, 5.9, 22], 1.2, 0.03);

      // ---------- pipe works and play lab
      rubble(30.6, 72.6, 9, 1.2); rubble(36, 86.4, 8); rubble(22, 82.6, 8); louvre(40.97, 3.6, 76, 'x', 1.6, 1); louvre(19.03, 3.6, 80, 'x', 1.6, 1); cable([20, 5.9, 73], [40, 5.9, 76], 1.3, 0.03);
      for (const [x0, z0, c] of [[78, 72, [0.55, 0.16, 0.12]], [83, 78, [0.12, 0.3, 0.55]], [89, 73, [0.62, 0.44, 0.1]]]) paint(x0, z0, x0 + 4, z0 + 4, M.scale(c, 1.2), T.plastic, 0.25); for (let i = 0; i < 9; i++) this.box([r1(79, 97), 0.17, r1(83.8, 87.4)], [0.17, 0.17, 0.17], { q: M.qyaw(R() * 6), lay: T.plastic, kind: 'plastic', tint: pick([[0.9, 0.25, 0.2], [0.95, 0.75, 0.2], [0.2, 0.5, 0.9], [0.3, 0.75, 0.35]]), scale: 1.4, uo: 0.24, vo: 0.24 }); for (let i = 0; i < 10; i++) missing(r1(78, 97), r1(72, 87), 7);
      // safe rooms get a lamp-lit corner
      for (const [x, z] of [[10.6, 45], [110.6, 21.2], [110.6, 64.8]]) { plant(x, z, 0.9); } for (const [x, z] of [[8.5, 50.4], [108.5, 27.6], [105.6, 64.6]]) { B(x - 0.6, 0.4, z - 0.3, x + 0.6, 0.46, z + 0.3, wood([0.8, 0.7, 0.58])); for (const s of [-0.5, 0.5]) B(x + s - 0.04, 0, z - 0.26, x + s + 0.04, 0.4, z + 0.26, dark); this.cone([x + 0.3, 0.46, z], [x + 0.3, 0.6, z], 0.05, 0.05, pla([0.3, 0.7, 0.4], { seg: 8 })); }
    }

    // ================= the caves: what people left in them, and the machines that buy and sell =================
    caves() {
      const R = (this.rand = M.rng(9071)), r1 = (a, b) => a + R() * (b - a), G = [1, 1, 1];
      const B = (x0, y0, z0, x1, y1, z1, o) => this.box([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2], o);
      const met = (t, o) => Object.assign({ lay: T.plate, kind: 'metal', tint: t }, o), pla = (t, o) => Object.assign({ lay: T.plastic, kind: 'plastic', tint: t, scale: 0.5 }, o), wood = (t, o) => Object.assign({ lay: T.planks, kind: 'wood', tint: t, scale: 0.8 }, o), rust = (o) => Object.assign({ lay: T.rust, kind: 'metal', tint: G }, o), glow = (c) => ({ lay: T.flat, kind: 'glass', tint: [2 + c[0], 2 + c[1], 2 + c[2]] });
      const gr = [0.5, 1.15, 0.6], hatch = (x, z, w, side) => { const o = { lay: T.hazard, kind: 'metal', tint: gr }, h = 1.3, t = 0.12, d = 0.08 * side; B(x, 0, z - t, x + d, h + t, z, o); B(x, 0, z + w, x + d, h + t, z + w + t, o); B(x, h, z, x + d, h + t, z + w, o); };
      const S = (text, p, n, w) => { const h = 0.32, a = (k) => M.add(p, M.scale(n, k)); this.signs.push({ text, pos: a(0.07), right: [n[2], 0, -n[0]], up: [0, 1, 0], w, h, go: 1 }); this.box(a(0.03), Math.abs(n[0]) > 0.5 ? [0.03, h / 2 + 0.04, w / 2 + 0.04] : [w / 2 + 0.04, h / 2 + 0.04, 0.03], met([0.3, 0.32, 0.32])); };
      for (const m of V.MACHINES) this[m.kind](m, { met, pla, wood, rust, glow });
      if (!this.cv) return; hatch(19, 77, 2, 1); hatch(14, 59, 2, 1); S('Caves', [19, 1.62, 78], [1, 0, 0], 1.0); S('Caves', [14, 1.62, 60], [1, 0, 0], 1.0);
      const Y = (x, z) => this.floorY(x, z), at = (x, z, y) => [x, Y(x, z) + y, z];
      // timber: two posts let into the rock, a beam across, and a wedge or two
      const frame = (x, z, yaw, w, h) => { const c = Math.cos(yaw), s = Math.sin(yaw), P = (u, y, v = 0) => [x + u * c + v * s, y, z - u * s + v * c], g = Math.min(Y(...[0, 2].map((k) => P(-w / 2, 0)[k])), Y(...[0, 2].map((k) => P(w / 2, 0)[k]))), t = r1(0.85, 1.1), o = (k = 1) => wood(M.scale([0.70, 0.56, 0.42], t * k), { q: M.qyaw(yaw), uo: R() * 5 }); for (const e of [-1, 1]) { const q = M.qmul(M.qyaw(yaw), M.qaxis([0, 0, 1], e * r1(0.02, 0.07))); this.box(P(e * w / 2, g + h / 2 - 0.1), [0.075, h / 2 + 0.1, 0.075], Object.assign(o(r1(0.8, 1.05)), { q, vert: 1 })); this.beam(P(e * (w / 2 - 0.02), g + h - 0.42), P(e * (w / 2 - 0.36), g + h - 0.04), 0.07, 0.07, wood(M.scale([0.62, 0.5, 0.38], t), { uo: R() })); } this.box(P(0, g + h + 0.06), [w / 2 + 0.24, 0.08, 0.09], Object.assign(o(), { q: M.qmul(M.qyaw(yaw), M.qaxis([0, 0, 1], r1(-0.025, 0.025))) })); return P(0, g + h - 0.02); };
      // a miner's lamp: a bulb in a cage under a tin hat, on a hook
      const lamp = (x, y, z, pw, o = {}) => { const c = o.c || [1, 0.74, 0.42], p = [x, y, z]; if (o.hang) this.cone([x, y + 0.16, z], [x, y + o.hang, z], 0.006, 0.006, met([0.3, 0.3, 0.3], { seg: 5, solid: false })); this.cone([x, y + 0.085, z], [x, y + 0.16, z], 0.10, 0.03, met([0.24, 0.27, 0.25], { seg: 12 })); this.cone([x, y - 0.075, z], [x, y - 0.06, z], 0.048, 0.055, met([0.3, 0.32, 0.3], { seg: 10 })); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.4, u = Math.cos(a) * 0.056, v = Math.sin(a) * 0.056; this.cone([x + u, y - 0.07, z + v], [x + u, y + 0.09, z + v], 0.0045, 0.0045, met([0.3, 0.32, 0.3], { seg: 4, solid: false })); } this.prims.push({ t: 2, c: p, r: 0.055, kind: 'glass', lo: [x - 0.055, y - 0.055, z - 0.055], hi: [x + 0.055, y + 0.055, z + 0.055] }); this.ball(p, 0.036, { lay: T.flat, solid: false, smooth: 1, detail: 1, tint: [2 + c[0], 2 + c[1], 2 + c[2]] }); this.lamps.push({ p, c, pw, half: [0, 0, 0] }); };
      const post = (x, z, h, pw, a = 0) => { const g = Y(x, z); this.cone([x, g - 0.1, z], [x, g + h + 0.1, z], 0.05, 0.042, wood([0.66, 0.52, 0.4], { seg: 8, scale: 1 })); const e = [x + Math.cos(a) * 0.3, g + h, z + Math.sin(a) * 0.3]; this.beam([x, g + h, z], e, 0.035, 0.035, wood([0.6, 0.48, 0.36])); lamp(e[0], e[1] - 0.26, e[2], pw, { hang: 0.25 }); };
      const crate = (x, z, s, y, a) => this.box([x, y + s / 2, z], [s / 2, s / 2, s / 2], { q: M.qyaw(a), lay: T.crate, kind: 'wood', scale: 1 / s, uo: 0.5, vo: 0.5, tint: M.scale([1, 0.95, 0.88], r1(0.7, 0.95)) });
      // the ways in
      let f = frame(16.3, 78.05, Math.PI / 2, 1.95, 1.42); S('Pipe works', [f[0] - 0.09, f[1] + 0.08, f[2]], [-1, 0, 0], 1.2); f = frame(11.35, 60, Math.PI / 2, 1.95, 1.42); S('Corridor', [f[0] - 0.09, f[1] + 0.08, f[2]], [-1, 0, 0], 1.0);
      for (const [x, z, a, w, h] of [[42.4, 91.0, 1.2, 2.3, 1.75], [34.6, 92.0, 1.5, 2.4, 1.8], [31.0, 92.4, 1.55, 2.3, 1.75], [24.0, 91.95, 1.45, 2.3, 1.75], [21.2, 91.55, 1.42, 2.2, 1.7], [18.4, 91.0, 1.35, 2.3, 1.75], [6.3, 73.0, 0.5, 2.5, 1.85], [5.4, 70.2, -0.1, 2.4, 1.8]]) frame(x, z, a, w, h);
      // light: the camp is bright, the rest is islands with dark between them
      lamp(37.2, 2.0, 92.5, 3.6, { hang: 1.1 }); lamp(39.7, 2.05, 92.3, 3.6, { hang: 1.1 }); post(41.6, 92.7, 1.35, 1.5, 2.4); post(28.4, 91.3, 1.3, 1.9, 1.2); post(15.6, 91.4, 1.35, 2.2, -2.2); post(8.4, 86.4, 1.4, 2.4, -0.6); post(12.5, 80.3, 1.35, 2.0, 2.6); post(5.3, 76.4, 1.3, 1.5, 0.4); post(9.7, 62.0, 1.3, 1.7, 3.4); post(5.0, 58.8, 1.3, 1.7, 0.6); lamp(44.3, 1.35, 85.4, 0.8, { hang: 0.4, c: [1, 0.55, 0.24] }); lamp(2.9, 3.0, 83.4, 1.5, { hang: 0.7, c: [1, 0.62, 0.3] });
      // the camp
      { const g = 0.06; for (let i = 0; i < 15; i++) { const x = 35.72 + i * 0.35; this.box([x, g + 0.012, 93.35 + r1(-0.03, 0.03)], [0.165, 0.022, 0.86], wood(M.scale([0.78, 0.66, 0.52], r1(0.7, 1.05)), { q: M.qaxis([0, 0, 1], r1(-0.012, 0.012)), uo: R() * 4 })); } }
      crate(41.0, 93.9, 0.46, Y(41, 93.9) - 0.02, 0.3); crate(41.45, 93.35, 0.36, Y(41.45, 93.35) - 0.02, 0.9); crate(41.05, 93.9, 0.3, Y(41, 93.9) + 0.44, 0.7); crate(35.2, 90.9, 0.44, Y(35.2, 90.9) - 0.02, 0.2);
      // rails and a tub that has not moved in years
      { const pts = [[34.4, 92.0], [32.4, 92.2], [30.4, 92.45], [28.6, 92.55], [26.8, 92.35], [25.0, 92.05], [22.8, 91.72], [20.4, 91.4], [18.2, 91.0]], line = []; for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k < 4; k++) { const t = k / 4, x = M.mix ? 0 : 0; line.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t + x, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]); }
        const G2 = line.map(([x, z], i) => { let s = 0, n = 0; for (let k = -3; k <= 3; k++) { const q = line[i + k]; if (q) { s += Y(...q); n++; } } return s / n; }), rail = [[], []]; line.forEach(([x, z], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], yaw = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), g = G2[i], q = M.qmul(M.qyaw(yaw), M.qaxis([0, 0, 1], 0)); this.box([x, g - 0.012, z], [0.055, 0.03, 0.40 + r1(-0.03, 0.04)], wood(M.scale([0.5, 0.42, 0.34], r1(0.8, 1.1)), { q: M.qmul(q, M.qyaw(r1(-0.05, 0.05))), uo: R() * 3 })); for (const e of [0, 1]) { const o = M.qrot(q, [0, 0, e ? 0.27 : -0.27]); rail[e].push([x + o[0], g + 0.030, z + o[2]]); } }); for (const r of rail) for (let i = 0; i + 2 < r.length; i += 2) this.beam(r[i], r[i + 2], 0.026, 0.035, rust({ scale: 1, uo: i }));
        const x = 28.35, z = 93.75, g = Y(x, z) + 0.05, q = M.qmul(M.qyaw(0.62), M.qaxis([0, 0, 1], 0.05)), P = (u, y, v) => M.add([x, g + y, z], M.qrot(q, [u, 0, v])), k = (u, y, v, a, b, c, o) => this.box(P(u, y, v), [a, b, c], rust(Object.assign({ q, scale: 1 }, o))); k(0, 0.17, 0, 0.42, 0.015, 0.25); for (const e of [-1, 1]) { k(0, 0.34, e * 0.255, 0.44, 0.18, 0.012); k(e * 0.43, 0.34, 0, 0.012, 0.18, 0.25); k(0, 0.52, e * 0.262, 0.46, 0.018, 0.022, { tint: [0.7, 0.68, 0.66] }); k(e * 0.445, 0.52, 0, 0.022, 0.018, 0.25, { tint: [0.7, 0.68, 0.66] }); for (const s of [-1, 1]) this.cone(P(e * 0.27, 0.085, s * 0.245), P(e * 0.27, 0.085, s * 0.29), 0.085, 0.085, met([0.36, 0.34, 0.33], { seg: 14 })); k(0, 0.13, e * 0.19, 0.40, 0.03, 0.03, { tint: [0.6, 0.6, 0.6] }); } for (let i = 0; i < 26; i++) { const s = r1(0.05, 0.10); this.ball(P(r1(-0.34, 0.34), 0.22 + r1(0, 0.13) + (i > 14 ? 0.07 : 0), r1(-0.17, 0.17)), s, { lay: T.crystal, kind: 'stone', tint: [0.045, 0.046, 0.05], detail: 1, scale: 1.6 }); } }
      // loose stones by the walls
      for (let i = 0, k = 0; i < 900 && k < 46; i++) { const x = r1(1, 46), z = r1(53.6, 95), c = this.at(x, z); if (!this.inCave([x, 0, z]) || this.C[c] < 1) continue; const g = Y(x, z), d = this.cave(x, g + 0.25, z); if (d < 0.08 || d > 0.23 || this.caveNormal(x, g + 0.03, z)[1] < 0.8) continue; const s = r1(0.03, 0.085); this.pebble([x, g + s * 0.28, z], s * 1.15); k++; }
    }
    // a loose stone: a worn lump of the rock round it
    pebble(c, r) {
      const R = this.rand, B = this.buf, sq = [r * (0.85 + R() * 0.5), r * (0.55 + R() * 0.25), r * (0.85 + R() * 0.5)], turn = M.qyaw(R() * 6.28), H = new Map(); let f = []; for (const a of [1, -1]) for (const b of [1, -1]) for (const e of [1, -1]) { const t = [[a, 0, 0], [0, b, 0], [0, 0, e]]; if (a * b * e < 0) t.reverse(); f.push(t); }
      for (let d = 0; d < 2; d++) { const g = []; for (const [a, b, e] of f) { const ab = M.norm(M.add(a, b)), be = M.norm(M.add(b, e)), ea = M.norm(M.add(e, a)); g.push([a, ab, ea], [ab, b, be], [ea, be, e], [ab, be, ea]); } f = g; }
      const at = (p) => { const k = p.map((v) => Math.round(v * 999)).join(); let h = H.get(k); if (!h) { const e = 1 + (R() - 0.5) * 0.26; H.set(k, (h = { p: M.add(c, M.qrot(turn, [p[0] * sq[0] * e, p[1] * sq[1] * e, p[2] * sq[2] * e])), n: [0, 0, 0] })); } return h; }, F = f.map((t) => t.map(at));
      for (const t of F) { const n = M.cross(M.sub(t[1].p, t[0].p), M.sub(t[2].p, t[0].p)); for (const h of t) M.add(h.n, n, h.n); } for (const h of H.values()) { const n = M.norm(h.n), w = n.map((v) => Math.abs(v * v * v)), k = w[0] + w[1] + w[2]; h.i = B.pos.length / 3; B.pos.push(...h.p); B.nrm.push(...n); B.uv.push(Math.min(n[1], 0.55), 0); B.col.push(w[0] / k, w[1] / k, w[2] / k); B.lay.push(T.rock); }
      for (const t of F) B.idx.push(t[0].i, t[1].i, t[2].i); const e = r * 0.82; this.prims.push({ t: 2, c: c.slice(), r: e, faces: null, kind: 'stone', lo: M.sub(c, [e, e, e]), hi: M.add(c, [e, e, e]) });
    }
    // one more solid thing after the building has been put together
    also(p) { p.id = this.prims.length; this.prims.push(p); for (let x = Math.floor((p.lo[0] - CAP) / CELL); x <= Math.floor((p.hi[0] + CAP) / CELL); x++) for (let z = Math.floor((p.lo[2] - CAP) / CELL); z <= Math.floor((p.hi[2] + CAP) / CELL); z++) { const k = (x + 64) * 256 + z + 64; let a = this.grid.get(k); if (!a) this.grid.set(k, (a = [])); a.push(p); } }
    // where ore can grow: out of the walls and the ground, never in the way and never out of reach. Counted the same on everybody's machine
    ores() {
      const o = (this.oreSpots = []); if (!this.cv) return; const R = M.rng(5531), keep = [[47, 89, 2.6], [18, 78, 2.6], [13, 60, 2.4], [38.4, 93.4, 3.3], [44.3, 88.4, 1.2]];
      for (let i = 0; i < 9000 && o.length < 54; i++) { const x = 1 + R() * 45, z = 53.5 + R() * 41.5; if (!this.inCave([x, 0, z])) continue; const g = this.floorY(x, z), y = g + 0.25 + R() * 0.9; if (this.dist(x, y, z) < 0.3) continue; const a = R() * 6.2832, e = -0.55 + R() * 1.0, d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; let t = 0, s = 0; for (let k = 0; k < 40 && t < 5; k++) { s = this.dist(x + d[0] * t, y + d[1] * t, z + d[2] * t); if (s < 0.01) break; t += Math.max(s, 0.012); } if (s >= 0.01 || this.near !== this.cv) continue;
        const p = [x + d[0] * t, y + d[1] * t, z + d[2] * t], n = this.caveNormal(...p), f = this.floorY(p[0] + n[0] * 0.5, p[2] + n[2] * 0.5); if (n[1] < -0.35 || p[1] - f > 1.05 || p[1] - f < -0.2 || keep.some(([a, b, r]) => Math.hypot(p[0] - a, p[2] - b) < r) || o.some((q) => M.dist(q.p, p) < 1.75)) continue; if (this.dist(...M.addScaled(p, n, 0.45)) < 0.32 || (n[1] > 0.6 && this.cave(p[0], p[1] + 0.5, p[2]) > 0.49 && this.cave(p[0], p[1] + 1, p[2]) > 0.8)) continue; const r = 0.24, c = M.addScaled(p, n, -0.012), prim = { t: 2, c, r: 0.122, kind: 'stone', off: true, lo: c.map((v) => v - r), hi: c.map((v) => v + r) }; o.push({ p, n, prim }); this.also(prim); }
    }
    // ---------- the two machines. at: middle of the back, on the floor; they look along +z of their own
    recycler(m, { met, pla, glow }) {
      const q = M.qyaw(m.yaw), P = (u, y, v) => M.add(m.at, M.qrot(q, [u, y, v])), bx = (u, y, v, a, b, c, o) => this.box(P(u, y, v), [a / 2, b / 2, c / 2], Object.assign({ q }, o)), grn = met([0.13, 0.30, 0.19], { scale: 1 }), dk = met([0.17, 0.18, 0.18], { scale: 1 }), st = met([0.5, 0.52, 0.52], { scale: 1 }), hz = { lay: T.hazard, kind: 'metal', tint: [1, 1, 1], scale: 1 };
      bx(0, 0.03, 0.33, 1.02, 0.06, 0.64, dk); bx(0, 0.22, 0.33, 0.98, 0.32, 0.60, grn); for (const e of [-1, 1]) { bx(e * 0.44, 0.53, 0.36, 0.10, 0.30, 0.54, grn); bx(e * 0.395, 0.69, 0.36, 0.02, 0.025, 0.54, st); } bx(0, 0.50, 0.60, 0.78, 0.24, 0.05, hz); bx(0, 0.625, 0.60, 0.80, 0.02, 0.06, st);
      // the throat: slopes down to two toothed rollers
      this.box(P(0, 0.50, 0.505), [0.39, 0.012, 0.13], Object.assign({}, st, { q: M.qmul(q, M.qaxis([1, 0, 0], 0.95)) })); this.box(P(0, 0.50, 0.175), [0.39, 0.012, 0.13], Object.assign({}, st, { q: M.qmul(q, M.qaxis([1, 0, 0], -0.95)) })); for (const v of [0.285, 0.395]) { this.cone(P(-0.385, 0.40, v), P(0.385, 0.40, v), 0.045, 0.045, dk); for (let i = 0; i < 11; i++) for (let k = 0; k < 3; k++) { const a = k * 2.094 + i * 0.7 + v * 9; this.box(P(-0.35 + i * 0.07, 0.40 + Math.cos(a) * 0.052, v + Math.sin(a) * 0.052), [0.011, 0.014, 0.014], Object.assign({}, st, { q: M.qmul(q, M.qaxis([1, 0, 0], a)), solid: false })); } }
      // the back with its screen
      bx(0, 0.79, 0.07, 0.98, 0.86, 0.12, grn); bx(0, 1.24, 0.09, 1.0, 0.06, 0.20, dk); bx(0, 0.965, 0.135, 0.84, 0.46, 0.02, dk); for (const [u, y, a, b] of [[0, 1.185, 0.86, 0.022], [0, 0.745, 0.86, 0.022], [-0.42, 0.965, 0.022, 0.46], [0.42, 0.965, 0.022, 0.46]]) bx(u, y, 0.152, a, b, 0.03, st); for (const e of [-1, 1]) for (const y of [0.12, 0.33]) this.cone(P(e * 0.43, y, 0.628), P(e * 0.43, y, 0.640), 0.014, 0.012, met([0.62, 0.62, 0.6], { seg: 6, solid: false })); bx(0, 0.22, 0.634, 0.5, 0.18, 0.008, dk); for (let i = 0; i < 6; i++) bx(-0.2 + i * 0.08, 0.22, 0.64, 0.045, 0.13, 0.008, met([0.08, 0.09, 0.09])); bx(0.36, 1.285, 0.09, 0.09, 0.05, 0.09, met([0.3, 0.32, 0.3]));
      this.cone(P(-0.36, 1.27, 0.09), P(-0.36, 1.33, 0.09), 0.035, 0.03, glow([0.25, 0.95, 0.35])); if (!m.cave) bx(0.56, 0.56, 0.27, 0.16, 1.12, 0.46, dk); m.screen = { pos: P(0, 0.965, 0.1462), w: 0.82, h: 0.42 }; m.mouth = P(0, 0.56, 0.34); m.q = q; m.light = P(-0.36, 1.31, 0.09); this.lamps.push({ p: P(0, 1.18, 0.5), c: [0.5, 1, 0.62], pw: 0.32, half: [0, 0, 0] });
    }
    depositor(m, { met, pla, glow }) {
      const q = M.qyaw(m.yaw), P = (u, y, v) => M.add(m.at, M.qrot(q, [u, y, v])), bx = (u, y, v, a, b, c, o) => this.box(P(u, y, v), [a / 2, b / 2, c / 2], Object.assign({ q }, o)), amb = met([0.52, 0.27, 0.06], { scale: 1 }), dk = met([0.16, 0.165, 0.17], { scale: 1 }), st = met([0.5, 0.52, 0.52], { scale: 1 }), W2 = 1.62, n = 5, cw = 0.29;
      bx(0, 0.03, 0.30, W2, 0.06, 0.58, dk); for (const e of [-1, 1]) { bx(e * 0.60, 0.26, 0.28, 0.40, 0.42, 0.54, amb); bx(e * 0.79, 0.92, 0.28, 0.04, 0.90, 0.54, amb); } bx(0, 0.26, 0.06, 0.80, 0.42, 0.10, dk); bx(0, 0.475, 0.28, W2 - 0.02, 0.05, 0.54, amb);
      // the tray things come out on
      bx(0, 0.10, 0.36, 0.80, 0.09, 0.62, st); bx(0, 0.165, 0.665, 0.80, 0.045, 0.02, met([0.62, 0.62, 0.6])); bx(0, 0.40, 0.535, 0.80, 0.11, 0.015, { lay: T.hazard, kind: 'metal', tint: [1, 1, 1], scale: 1 });
      // five windows with one of each in them, a button under every one
      bx(0, 0.94, 0.035, W2 - 0.04, 0.88, 0.05, met([0.24, 0.24, 0.23])); bx(0, 0.755, 0.28, W2 - 0.04, 0.03, 0.50, dk); bx(0, 1.14, 0.28, W2 - 0.04, 0.03, 0.50, dk); for (let i = 1; i < n; i++) bx(-n * cw / 2 + i * cw, 0.95, 0.28, 0.018, 0.37, 0.48, dk); for (const e of [-1, 1]) bx(e * (n * cw / 2 + 0.022), 0.95, 0.28, 0.03, 0.37, 0.48, dk); this.box(P(0, 0.95, 0.515), [W2 / 2 - 0.045, 0.18, 0.004], { q, lay: T.flat, kind: 'glass', tint: [0.20, 0.24, 0.25] });
      const tq = M.qmul(q, M.qaxis([1, 0, 0], 0.62)), o = P(0, 0.62, 0.59); this.box(o, [W2 / 2 - 0.02, 0.014, 0.115], Object.assign({}, dk, { q: tq })); bx(0, 0.60, 0.40, W2 - 0.02, 0.24, 0.28, amb); m.keys = []; for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * cw; this.box(M.add(o, M.qrot(tq, [u, 0.018, 0.035])), [0.075, 0.005, 0.05], Object.assign({}, st, { q: tq, solid: false })); m.keys.push(u); }
      bx(0, 1.30, 0.26, W2, 0.29, 0.50, amb); bx(0, 1.455, 0.26, W2 + 0.03, 0.03, 0.54, dk); bx(0, 1.30, 0.516, 1.44, 0.24, 0.012, met([0.03, 0.03, 0.03])); for (const [u, y, a, b] of [[0, 1.425, 1.48, 0.02], [0, 1.175, 1.48, 0.02], [-0.735, 1.30, 0.02, 0.24], [0.735, 1.30, 0.02, 0.24]]) bx(u, y, 0.528, a, b, 0.03, st);
      m.screen = { pos: P(0, 1.30, 0.5232), w: 1.44, h: 0.23 }; m.board = { o, q: tq }; m.cw = cw; m.q = q; m.tray = P(0, 0.20, 0.46); m.shelf = [0, 1, 2, 3, 4].map((i) => P((i - 2) * cw, 0.77, 0.28)); this.lamps.push({ p: P(0, 1.08, 0.72), c: [1, 0.78, 0.42], pw: 0.40, half: [0, 0, 0] });
    }

    // ================= be the monster: the board with its buttons, the monster room, and the shutters =================
    den() {
      const R = (this.rand = M.rng(6203)), r1 = (a, b) => a + R() * (b - a), G = [1, 1, 1];
      const B = (x0, y0, z0, x1, y1, z1, o) => this.box([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2], o);
      const met = (t, o) => Object.assign({ lay: T.plate, kind: 'metal', tint: t }, o), pla = (t, o) => Object.assign({ lay: T.plastic, kind: 'plastic', tint: t, scale: 0.5 }, o), glow = (c, o) => Object.assign({ lay: T.flat, kind: 'glass', tint: [2 + c[0], 2 + c[1], 2 + c[2]] }, o), hz = (t, o) => Object.assign({ lay: T.hazard, kind: 'metal', tint: t, scale: 1 }, o);
      const dk = met([0.17, 0.18, 0.19], { scale: 1 }), st = met([0.50, 0.52, 0.53], { scale: 1 }), red = met([0.42, 0.075, 0.055], { scale: 1 });
      // ---------- the board on the lobby's south wall, and the desk under it
      { const b = V.BOARD, [x, y, z] = b.at, w = b.w / 2, h = b.h / 2; B(x - w - 0.10, y - h - 0.10, 91.90, x + w + 0.10, y + h + 0.10, 92, dk); for (const e of [-1, 1]) { B(x + e * (w + 0.05) - 0.05, y - h - 0.10, 91.84, x + e * (w + 0.05) + 0.05, y + h + 0.10, 91.92, st); B(x - w - 0.10, y + e * (h + 0.05) - 0.05, 91.84, x + w + 0.10, y + e * (h + 0.05) + 0.05, 91.92, e > 0 ? red : hz(G)); for (const f of [-1, 1]) this.cone([x + e * (w + 0.05), y + f * (h + 0.05), 91.82], [x + e * (w + 0.05), y + f * (h + 0.05), 91.845], 0.018, 0.02, met([0.66, 0.66, 0.64], { seg: 6, solid: false })); }
        for (const e of [-2.4, 0, 2.4]) { B(x + e - 0.35, y + h + 0.24, 91.62, x + e + 0.35, y + h + 0.30, 91.80, dk); B(x + e - 0.30, y + h + 0.225, 91.64, x + e + 0.30, y + h + 0.24, 91.78, glow([1, 0.86, 0.66], { solid: false })); this.beam([x + e, y + h + 0.27, 91.78], [x + e, y + h + 0.12, 91.96], 0.03, 0.03, dk); this.lamps.push({ p: [x + e, y + h + 0.12, 91.45], c: [1, 0.84, 0.62], pw: 1.1, half: [0.3, 0, 0] }); }
        const q = M.qyaw(Math.PI), P = (u, v, n) => M.add([x, 0, 90.98], M.qrot(q, [u, v, n])), bx = (u, v, n, a, c, d, o) => this.box(P(u, v, n), [a / 2, c / 2, d / 2], Object.assign({ q }, o)), W2 = 6.0, tip = M.qmul(q, M.qaxis([1, 0, 0], 0.34));
        bx(0, 0.03, -0.02, W2 - 0.3, 0.06, 0.42, dk); for (const u of [-2.55, -0.9, 0.9, 2.55]) bx(u, 0.24, -0.04, 0.50, 0.40, 0.34, red); bx(0, 0.25, -0.12, W2 - 0.4, 0.36, 0.14, dk); bx(0, 0.31, 0.10, W2 - 0.4, 0.05, 0.03, st); this.box(P(0, 0.475, 0.0), [W2 / 2, 0.028, 0.235], Object.assign({}, st, { q: tip })); this.box(P(0, 0.463, 0.0), [W2 / 2 + 0.03, 0.022, 0.25], Object.assign({}, dk, { q: tip }));
        const n = M.qrot(tip, [0, 1, 0]), f = M.qrot(tip, [0, 0, 1]), o = M.addScaled(P(0, 0.475, 0.0), n, 0.028); b.o = o; b.q = tip; b.n = n; for (const u of b.keys) { const c = M.add(o, M.qrot(q, [u, 0, 0])), k = M.addScaled(c, f, 0.075); this.cone(k, M.addScaled(k, n, 0.010), 0.088, 0.084, Object.assign({}, dk, { seg: 22, solid: false })); this.cone(M.addScaled(k, n, 0.010), M.addScaled(k, n, 0.030), 0.066, 0.058, pla(u < -2 ? [0.62, 0.16, 0.10] : [0.78, 0.50, 0.08], { seg: 22, solid: false })); } }
      // ---------- the way in, from the lobby
      { const o = hz([1.25, 0.42, 0.36]); B(70 - 0.09, 0, 80.86, 70, 2.52, 81, o); B(70 - 0.09, 0, 83, 70, 2.52, 83.14, o); B(70 - 0.09, 2.4, 81, 70, 2.52, 83, o); B(71, 0, 80.9, 71.06, 2.48, 81, dk); B(71, 0, 83, 71.06, 2.48, 83.1, dk); B(71, 2.4, 81, 71.06, 2.48, 83, dk); B(70.02, 0, 81, 71, 0.012, 83, met([0.30, 0.31, 0.32], { lay: T.grate, scale: 0.5 }));
        this.signs.push({ text: 'Monster room', pos: [69.93, 2.74, 82], right: [0, 0, 1], up: [0, 1, 0], w: 2.0, h: 0.32, go: 2 }); this.box([69.97, 2.74, 82], [0.03, 0.2, 1.04], met([0.3, 0.32, 0.32])); this.lamps.push({ p: [69.5, 2.5, 82], c: [1, 0.3, 0.2], pw: 0.8, half: [0, 0, 0] }); }
      // ---------- the monster room: a dark hall with a lit stand for each
      B(71.45, 0, 77.5, 73.35, 0.012, 89.5, { lay: T.carpet, kind: 'fabric', tint: [0.62, 0.42, 0.42], scale: 0.5 });
      for (const z of [77.06, 89.94]) { const s = z < 80 ? 1 : -1; B(71, 0, z - 0.06, 76, 0.16, z + 0.06, dk); B(71, 3.7, z - 0.06, 76, 3.86, z + 0.06, dk); for (const x of [71.2, 73.5, 75.8]) B(x - 0.09, 0.16, z - 0.05 + s * 0.02, x + 0.09, 3.7, z + 0.05 + s * 0.02, met([0.24, 0.25, 0.26])); }
      for (const x of [71.05]) { B(x - 0.04, 0, 77, x + 0.03, 0.16, 80.9, dk); B(x - 0.04, 0, 83.1, x + 0.03, 0.16, 90, dk); for (const z of [78.9, 84.7, 87.6]) { B(x - 0.04, 0.16, z - 0.10, x + 0.05, 3.9, z + 0.10, met([0.24, 0.25, 0.26])); } for (const z of [77.95, 86.15, 88.8]) { B(x, 1.55, z - 0.34, x + 0.05, 1.63, z + 0.34, dk); B(x + 0.01, 1.53, z - 0.30, x + 0.045, 1.55, z + 0.30, glow([0.9, 0.10, 0.06], { solid: false })); this.lamps.push({ p: [x + 0.3, 1.4, z], c: [1, 0.12, 0.08], pw: 0.55, half: [0, 0, 0.25] }); } }
      this.beam([72.3, 3.86, 77.1], [72.3, 3.86, 89.9], 0.20, 0.20, met([0.40, 0.42, 0.43])); for (let i = 0; i < 8; i++) B(72.17, 3.73, 78 + i * 1.5, 72.43, 3.99, 78.06 + i * 1.5, dk);
      V.STANDS.forEach((s, i) => {
        const [x, , z] = s.at, on = true; this.cone([x, 0, z], [x, 0.05, z], 1.0, 1.0, hz(on ? G : [0.62, 0.62, 0.62], { seg: 36 })); this.cone([x, 0.05, z], [x, 0.14, z], 0.95, 0.92, met([0.27, 0.28, 0.29], { seg: 36, scale: 1 })); this.cone([x, 0.14, z], [x, s.at[1], z], 0.86, 0.86, met([0.52, 0.54, 0.55], { lay: T.grate, seg: 36, scale: 0.5 }));
        // the panel behind it, with a strip of light down each side
        B(75.90, 0, z - 1.26, 76, 3.3, z + 1.26, met([0.20, 0.21, 0.22], { scale: 0.7 })); for (const e of [-1, 1]) { B(75.84, 0.2, z + e * 1.18 - 0.05, 75.92, 3.1, z + e * 1.18 + 0.05, dk); B(75.825, 0.3, z + e * 1.18 - 0.018, 75.845, 3.0, z + e * 1.18 + 0.018, on ? glow([1, 0.16, 0.10], { solid: false }) : pla([0.10, 0.03, 0.03], { solid: false })); if (on) this.lamps.push({ p: [75.5, 1.6, z + e * 1.05], c: [1, 0.16, 0.10], pw: 0.42, half: [0, 1.1, 0] }); }
        // the spotlight over it
        const lx = x - 1.15; this.cone([lx, 3.62, z], [lx, 4.0, z], 0.02, 0.02, met([0.2, 0.2, 0.2], { seg: 6 })); this.cone([lx + 0.10, 3.44, z], [lx - 0.06, 3.66, z], 0.13, 0.07, met([0.15, 0.16, 0.16], { seg: 14 })); this.cone([lx + 0.108, 3.43, z], [lx + 0.10, 3.44, z], 0.11, 0.115, on ? glow([0.92, 0.97, 1], { seg: 14, solid: false }) : pla([0.2, 0.2, 0.2], { seg: 14, solid: false })); this.lamps.push({ p: [lx + 0.16, 3.3, z], c: on ? [0.90, 0.96, 1] : [0.55, 0.62, 0.72], pw: on ? 1.7 : 0.55, half: [0, 0, 0] });
        // a low rail, and the desk in the middle of it
        for (const e of [-1, 1]) { for (const d of [0.36, 1.12]) { this.cone([73.62, 0, z + e * d], [73.62, 0.44, z + e * d], 0.022, 0.022, met([0.55, 0.42, 0.16], { seg: 10 })); this.cone([73.62, 0, z + e * d], [73.62, 0.02, z + e * d], 0.075, 0.07, met([0.45, 0.34, 0.14], { seg: 14, solid: false })); this.ball([73.62, 0.455, z + e * d], 0.03, met([0.6, 0.46, 0.18], { smooth: 1, detail: 1, solid: false })); } const pts = [0, 1, 2, 3, 4].map((k) => { const t = k / 4; return [73.62, 0.42 - 0.09 * Math.sin(t * Math.PI), z + e * (0.36 + 0.76 * t)]; }); for (let k = 0; k < 4; k++) this.beam(pts[k], pts[k + 1], 0.024, 0.024, { lay: T.carpet, kind: 'fabric', tint: [0.7, 0.12, 0.10], scale: 1, solid: false }); }
        const q = M.qyaw(s.yaw), P = (u, v, n) => M.add([73.60, 0, z], M.qrot(q, [u, v, n])), tip = M.qmul(q, M.qaxis([1, 0, 0], 0.55)); this.box(P(0, 0.22, 0), [0.06, 0.22, 0.05], Object.assign({}, dk, { q })); this.box(P(0, 0.01, 0), [0.15, 0.012, 0.12], Object.assign({}, dk, { q })); this.box(P(0, 0.475, 0.0), [0.24, 0.018, 0.165], Object.assign({}, st, { q: tip })); this.box(P(0, 0.462, 0.0), [0.25, 0.014, 0.175], Object.assign({}, dk, { q: tip }));
        const n = M.qrot(tip, [0, 1, 0]), f = M.qrot(tip, [0, 0, 1]), o = M.addScaled(P(0, 0.475, 0), n, 0.018); s.o = o; s.q = tip; s.n = n; s.key = M.addScaled(o, f, 0.112); s.screen = M.addScaled(M.addScaled(o, f, -0.042), n, 0.004); this.cone(s.key, M.addScaled(s.key, n, 0.008), 0.040, 0.038, Object.assign({}, dk, { seg: 18, solid: false })); this.cone(M.addScaled(s.key, n, 0.008), M.addScaled(s.key, n, 0.020), 0.031, 0.027, pla(on ? [0.10, 0.62, 0.22] : [0.22, 0.22, 0.22], { seg: 18, solid: false }));
      });
      // what is left of others
      for (const [x, z, a] of [[71.5, 89.3, 0.3], [71.6, 77.5, 0.8]]) this.box([x, 0.24, z], [0.24, 0.24, 0.24], { q: M.qyaw(a), lay: T.crate, kind: 'wood', scale: 2.1, uo: 0.5, vo: 0.5, tint: [0.7, 0.66, 0.6] });
      for (let i = 0; i < 7; i++) { const x = r1(71.3, 75.6), z = r1(77.4, 89.6), s = r1(0.02, 0.05); this.box([x, s * 0.5, z], [s, s * 0.5, s * 0.8], { q: M.qyaw(r1(0, 3)), lay: T.concrete, kind: 'stone', tint: [0.6, 0.6, 0.6], solid: false }); }
      // ---------- the shutters: in the way only while they are down
      for (const g of V.GATES) { const h = g.h || 1.3, [nx, nz] = g.n, c = [g.at[0] + nx * 0.055, h / 2, g.at[1] + nz * 0.055]; this.box(c, nx ? [0.04, h / 2, 1.0] : [1.0, h / 2, 0.04], { draw: false, kind: 'metal' }); g.prim = this.prims[this.prims.length - 1]; g.prim.off = true; g.c = c; g.w = 2; g.tall = h; g.yaw = Math.atan2(nx, nz); g.cells = [-0.5, 0.5].map((t) => this.at(g.at[0] - nx * 0.5 + Math.abs(nz) * t, g.at[1] - nz * 0.5 + Math.abs(nx) * t)); g.down = false; }
    }
    // raise or lower them. The apes' own map of the building follows
    shut(g, down) { if (g.down === down) return; g.down = down; g.prim.off = !down; for (const c of g.cells) if (c >= 0) { if (g.was === undefined) g.was = {}; if (g.was[c] === undefined) g.was[c] = this.navA[c]; this.navA[c] = down ? 0 : g.was[c]; } }

    // ================= the maps you can vote for: tools to furnish them with =================
    levels() { this.kitted = this.kit(); for (const k of ['mansion', 'sewers', 'hospital', 'halls', 'forest']) if (this[k + 'Map']) { this.rand = M.rng(k.length * 977 + 31); this[k + 'Map'](this.kitted, V.MAPS.find((m) => m.id === k)); } }
    kit() {
      const W = this, K = {}, G = [1, 1, 1]; let ox = 0, oz = 0; K.at = (m) => { ox = m.o[0]; oz = m.o[1]; }; K.R = () => W.rand(); K.r = (a, b) => a + W.rand() * (b - a); K.pick = (l) => l[(W.rand() * l.length) | 0]; const r = K.r, pick = K.pick;
      // materials
      const met = (K.met = (t, o) => Object.assign({ lay: T.plate, kind: 'metal', tint: t, scale: 1 }, o)), wood = (K.wood = (t, o) => Object.assign({ lay: T.planks, kind: 'wood', tint: t, scale: 0.9 }, o)), pla = (K.pla = (t, o) => Object.assign({ lay: T.plastic, kind: 'plastic', tint: t, scale: 0.5 }, o)), cloth = (K.cloth = (t, o) => Object.assign(t[0] < 0.36 ? { lay: T.rug, kind: 'fabric', tint: [t[0] * 4.1, t[1] * 5.4, t[2] * 14], scale: 1.6 } : { lay: T.plastic, kind: 'fabric', tint: t, scale: 0.7 }, o)), glow = (K.glow = (c, o) => Object.assign({ lay: T.flat, kind: 'glass', tint: [2 + c[0], 2 + c[1], 2 + c[2]], solid: false }, o)), stone = (K.stone = (t, o) => Object.assign({ lay: T.concrete, kind: 'stone', tint: t, scale: 0.5 }, o));
      const brass = (K.brass = met([0.82, 0.60, 0.26])), iron = (K.iron = met([0.14, 0.14, 0.15])), steel = (K.steel = met([0.62, 0.66, 0.68])), mahog = (K.mahog = wood([0.46, 0.24, 0.15])), oak = (K.oak = wood([0.78, 0.60, 0.44])), white = (K.white = pla([0.82, 0.82, 0.78]));
      // axis-aligned box, in the map's own metres. skip: faces nobody can see (1 +x, 2 -x, 4 +y, 8 -y, 16 +z, 32 -z)
      const B = (K.B = (x0, y0, z0, x1, y1, z1, o) => W.box([ox + (x0 + x1) / 2, (y0 + y1) / 2, oz + (z0 + z1) / 2], [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2], o));
      // something with a front (+v): b box by its middle and full size, c round bar, s ball
      const L = (K.L = (x, z, yaw = 0, y = 0) => { const q = M.qyaw(yaw), P = (u, h, v) => M.add([ox + x, y + h, oz + z], M.qrot(q, [u, 0, v])), o = { q, p: P, b: (u, h, v, a, c, d, m, e) => W.box(P(u, h, v), [a / 2, c / 2, d / 2], Object.assign({}, m, { q: e ? M.qmul(q, e) : q })), c: (a, b, ra, rb, m) => W.cone(P(...a), P(...b), ra, rb === undefined ? ra : rb, Object.assign({ seg: 8 }, m)), s: (u, h, v, k, m) => W.ball(P(u, h, v), k, Object.assign({ smooth: 1, detail: 1 }, m)), lamp: (u, h, v, c, pw, half) => W.lamps.push({ p: P(u, h, v), c, pw, half: half ? M.qrot(q, half) : [0, 0, 0] }) }; return o; });
      const lamp = (K.lamp = (x, y, z, c, pw, half) => W.lamps.push({ p: [ox + x, y, oz + z], c, pw, half: half || [0, 0, 0] })), cone = (K.cone = (a, b, ra, rb, m) => W.cone([ox + a[0], a[1], oz + a[2]], [ox + b[0], b[1], oz + b[2]], ra, rb, Object.assign({ seg: 10 }, m))), ball = (K.ball = (x, y, z, k, m) => W.ball([ox + x, y, oz + z], k, m)), beam = (K.beam = (a, b, w, h, m) => W.beam([ox + a[0], a[1], oz + a[2]], [ox + b[0], b[1], oz + b[2]], w, h, m));
      // flat on the floor (or any height), only to look at
      K.mat = (x0, z0, x1, z1, m, y = 0.006) => { const k = m.scale || 0.5, u = m.uo || 0; W.quad(W.buf, [[ox + x0, y, oz + z0], [ox + x0, y, oz + z1], [ox + x1, y, oz + z1], [ox + x1, y, oz + z0]], [0, 1, 0], [[u, u], [u, u + (z1 - z0) * k], [u + (x1 - x0) * k, u + (z1 - z0) * k], [u + (x1 - x0) * k, u]], m.tint || G, m.lay); };
      K.sheet = (p, n, uv, tint, lay) => W.quad(W.buf, p.map((v) => [ox + v[0], v[1], oz + v[2]]), n, uv, tint, lay);
      // glass you can see through and water
      K.pane = (x0, y0, z0, x1, y1, z1, t = [0.56, 0.72, 0.74]) => B(x0, y0, z0, x1, y1, z1, { lay: T.flat, kind: 'glass', tint: t });
      K.sign = (text, x, y, z, nx, nz, w, h, go = 0) => W.signs.push({ text, pos: [ox + x + nx * 0.03, y, oz + z + nz * 0.03], right: [nz, 0, -nx], up: [0, 1, 0], w, h, go });
      // ---------- round the walls of a room, at one height: skirting, picture rails, cornices. gaps are left at openings lower than it
      K.trim = (room, y0, y1, d, m) => { const [x0, z0, x1, z1] = room, run = (a, b, c, e, f) => { let s = null; for (let t = a; t <= b; t++) { const blocked = t < b && f(t); if (blocked && s === null) s = t; if (!blocked && s !== null) { c(s, t); s = null; } } }, solid = (x, z) => { const i = W.at(x + 0.5, z + 0.5); return i < 0 || W.C[i] <= y0 + 0.05; };
        run(x0, x1, (a, b) => W.box([(a + b) / 2, (y0 + y1) / 2, z0 + d / 2], [(b - a) / 2, (y1 - y0) / 2, d / 2], m), 0, (t) => solid(t, z0 - 1)); run(x0, x1, (a, b) => W.box([(a + b) / 2, (y0 + y1) / 2, z1 - d / 2], [(b - a) / 2, (y1 - y0) / 2, d / 2], m), 0, (t) => solid(t, z1)); run(z0, z1, (a, b) => W.box([x0 + d / 2, (y0 + y1) / 2, (a + b) / 2], [d / 2, (y1 - y0) / 2, (b - a) / 2], m), 0, (t) => solid(x0 - 1, t)); run(z0, z1, (a, b) => W.box([x1 - d / 2, (y0 + y1) / 2, (a + b) / 2], [d / 2, (y1 - y0) / 2, (b - a) / 2], m), 0, (t) => solid(x1, t)); };
      // a frame round a doorway cut through a wall
      // a doorway as deep as it is wide: which way do you walk through it?
      K.northsouth = (d) => { const f = (x, z) => W.open(W.at(x, z)), x = (d[0] + d[2]) / 2 - 0.5, z = (d[1] + d[3]) / 2 - 0.5; return f(x, d[1] - 0.5) && f(x, d[3] + 0.5) && !(f(d[0] - 0.5, z) && f(d[2] + 0.5, z)); };
      K.frame = (d, h, m, w = 0.07, out = 0.05) => { const [x0, z0, x1, z1] = d, across = x1 - x0 === z1 - z0 ? !K.northsouth(d) : x1 - x0 <= z1 - z0 && x1 - x0 <= 2 && !(z1 - z0 <= 1 && x1 - x0 > 1); if (across) { for (const z of [z0, z1]) W.box([(x0 + x1) / 2, h / 2, z + (z === z0 ? w / 2 : -w / 2)], [(x1 - x0) / 2 + out, h / 2, w / 2], m); W.box([(x0 + x1) / 2, h - w / 2, (z0 + z1) / 2], [(x1 - x0) / 2 + out, w / 2, (z1 - z0) / 2], m); for (const s of [-1, 1]) W.box([s < 0 ? x0 - out / 2 : x1 + out / 2, h + 0.06, (z0 + z1) / 2], [out / 2 + 0.02, 0.09, (z1 - z0) / 2 + 0.10], m); } else { for (const x of [x0, x1]) W.box([x + (x === x0 ? w / 2 : -w / 2), h / 2, (z0 + z1) / 2], [w / 2, h / 2, (z1 - z0) / 2 + out], m); W.box([(x0 + x1) / 2, h - w / 2, (z0 + z1) / 2], [(x1 - x0) / 2, w / 2, (z1 - z0) / 2 + out], m); for (const s of [-1, 1]) W.box([(x0 + x1) / 2, h + 0.06, s < 0 ? z0 - out / 2 : z1 + out / 2], [(x1 - x0) / 2 + 0.10, 0.09, out / 2 + 0.02], m); } };
      // ---------- furniture. y: what it stands on
      K.table = (x, z, a, w, d, h, m = mahog, top) => { const t = L(x, z, a); t.b(0, h - 0.03, 0, w, 0.06, d, top || m); t.b(0, h - 0.10, 0, w - 0.16, 0.09, d - 0.16, m); for (const u of [-1, 1]) for (const v of [-1, 1]) t.c([u * (w / 2 - 0.12), 0, v * (d / 2 - 0.12)], [u * (w / 2 - 0.12), h - 0.06, v * (d / 2 - 0.12)], 0.03, 0.05, m); return t; };
      K.chair = (x, z, a, m = mahog, seat = [0.44, 0.08, 0.08]) => { const t = L(x, z, a); for (const u of [-0.19, 0.19]) { t.b(u, 0.22, 0.18, 0.045, 0.44, 0.045, m); t.b(u, 0.50, -0.19, 0.045, 1.0, 0.045, m); } t.b(0, 0.45, 0, 0.44, 0.06, 0.44, m); t.b(0, 0.49, 0.01, 0.39, 0.03, 0.37, cloth(seat)); t.b(0, 0.96, -0.19, 0.42, 0.10, 0.05, m); t.b(0, 0.74, -0.19, 0.30, 0.34, 0.03, cloth(seat)); return t; };
      K.armchair = (x, z, a, c = [0.30, 0.10, 0.09], w = 0.84) => { const t = L(x, z, a), f = cloth(c), k = cloth(M.scale(c, 0.72)); t.b(0, 0.24, 0, w, 0.28, 0.78, k); t.b(0, 0.43, 0.06, w - 0.30, 0.14, 0.62, f); for (const s of [-1, 1]) { t.b(s * (w / 2 - 0.08), 0.42, 0.02, 0.17, 0.42, 0.76, f); t.c([s * (w / 2 - 0.08), 0.64, -0.34], [s * (w / 2 - 0.08), 0.64, 0.41], 0.095, 0.095, Object.assign({ seg: 10 }, f)); for (const v of [-0.32, 0.32]) t.c([s * (w / 2 - 0.09), 0, v], [s * (w / 2 - 0.09), 0.11, v], 0.02, 0.035, mahog); } t.b(0, 0.72, -0.34, w - 0.10, 0.76, 0.18, f); t.b(0, 1.10, -0.35, w - 0.06, 0.10, 0.20, k); return t; };
      K.sofa = (x, z, a, c = [0.30, 0.10, 0.09]) => { const t = K.armchair(x, z, a, c, 2.1); t.b(0, 0.505, 0.06, 0.02, 0.02, 0.60, cloth(M.scale(c, 0.4), { solid: false })); return t; };
      K.draped = (x, z, a, w, h, d) => { const t = L(x, z, a), m = cloth([0.80, 0.78, 0.72], { scale: 0.9 }); t.b(0, h / 2, 0, w, h, d, m); for (let i = 0; i < 6; i++) { const u = -w / 2 + (i + 0.5) * w / 6; for (const v of [-1, 1]) t.c([u, 0, v * (d / 2 + 0.03)], [u, h * r(0.6, 0.95), v * d / 2], r(0.03, 0.06), 0.015, Object.assign({ seg: 5 }, m)); } for (let i = 0; i < 3; i++) for (const u of [-1, 1]) { const v = -d / 2 + (i + 0.5) * d / 3; t.c([u * (w / 2 + 0.03), 0, v], [u * w / 2, h * r(0.6, 0.95), v], r(0.03, 0.06), 0.015, Object.assign({ seg: 6 }, m)); } return t; };
      // rows of books: each a block of a few, in old leather
      const BOOK = [[0.20, 0.05, 0.04], [0.06, 0.12, 0.08], [0.05, 0.07, 0.16], [0.26, 0.15, 0.07], [0.12, 0.07, 0.05], [0.30, 0.25, 0.17], [0.10, 0.10, 0.10], [0.22, 0.09, 0.05]];
      K.books = (t, u0, u1, y, v, h, back) => { for (let u = u0; u < u1 - 0.06;) { const w = r(0.10, 0.42), e = Math.min(u1, u + w); if (W.rand() < 0.10) { u = e; continue; } const c = pick(BOOK), k = r(0.8, 1.6), q = h * r(0.68, 0.96), dv = r(-0.02, 0.02); t.b((u + e) / 2, y + q / 2, v + dv, e - u - 0.004, q, 0.19, { lay: T.corrugated, vert: 1, kind: 'wood', tint: M.scale(c, k), scale: r(1.5, 2.6), uo: u * 7, vo: 0.1, skip: back ? 8 | 16 | 2 : 8 | 32 | 2, solid: false }); u = e; } };
      K.bookcase = (x, z, a, w, h, two) => { const t = L(x, z, a), n = Math.round((h - 0.25) / 0.38), d = two ? 0.52 : 0.32, g = (h - 0.22) / n; for (const s of [-1, 1]) t.b(s * (w / 2 - 0.03), h / 2, 0, 0.06, h, d, mahog); t.b(0, 0.06, 0, w, 0.12, d, mahog); t.b(0, h - 0.04, 0, w + 0.06, 0.08, d + 0.06, mahog); t.b(0, h / 2, two ? 0 : -d / 2 + 0.02, w - 0.1, h - 0.1, 0.03, wood([0.30, 0.16, 0.11])); for (let i = 0; i <= n; i++) t.b(0, 0.13 + i * g, 0, w - 0.12, 0.03, d - 0.02, mahog); for (let i = 0; i < n; i++) { K.books(t, -w / 2 + 0.08, w / 2 - 0.08, 0.15 + i * g, two ? 0.14 : 0.03, g - 0.05, false); if (two) K.books(t, -w / 2 + 0.08, w / 2 - 0.08, 0.15 + i * g, -0.14, g - 0.05, true); } return t; };
      K.wardrobe = (x, z, a, w = 1.5, h = 2.3, open = 0) => { const t = L(x, z, a), d = 0.62; for (const s of [-1, 1]) t.b(s * (w / 2 - 0.03), h / 2, 0, 0.06, h, d, mahog); t.b(0, h / 2, -d / 2 + 0.02, w, h, 0.04, mahog); t.b(0, 0.08, 0, w, 0.16, d, mahog); t.b(0, h - 0.04, 0, w + 0.10, 0.10, d + 0.10, mahog); for (const s of [-1, 1]) { const k = open && s > 0 ? open : 0, hw = w / 2 - 0.05, q = M.qyaw(s * k), hx = s * (w / 2 - 0.05), c = M.qrot(q, [-s * hw / 2, 0, 0]); t.b(hx + c[0], h / 2 + 0.03, d / 2 + c[2] - 0.02, hw - 0.01, h - 0.26, 0.04, mahog, q); for (const e of [0.72, h - 0.62]) { const g = M.qrot(q, [-s * hw / 2, 0, 0.022]); t.b(hx + g[0], e, d / 2 + g[2] - 0.02, hw - 0.22, e < 1 ? 0.7 : h - 1.5, 0.02, wood([0.56, 0.30, 0.19]), q); } const n = M.qrot(q, [-s * (hw - 0.07), 0, 0.05]); t.s(hx + n[0], h * 0.48, d / 2 + n[2] - 0.02, 0.022, brass); } return t; };
      K.dresser = (x, z, a, w = 1.2, mirror) => { const t = L(x, z, a), h = 0.86, d = 0.5; t.b(0, h / 2 + 0.03, 0, w, h - 0.06, d, mahog); t.b(0, h, 0, w + 0.06, 0.04, d + 0.05, mahog); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { t.b(s * w / 4, 0.20 + i * 0.25, d / 2 + 0.006, w / 2 - 0.06, 0.20, 0.02, wood([0.54, 0.29, 0.18])); t.s(s * w / 4, 0.20 + i * 0.25, d / 2 + 0.03, 0.018, Object.assign({}, brass, { solid: false })); } if (mirror) { t.b(0, h + 0.52, -d / 2 + 0.05, w * 0.66, 0.92, 0.05, mahog); t.b(0, h + 0.52, -d / 2 + 0.08, w * 0.56, 0.80, 0.012, { lay: T.flat, kind: 'glass', tint: [0.10, 0.12, 0.13] }); } return t; };
      // a bed with four posts and a cloth roof, the curtains tied back
      K.fourposter = (x, z, a, c = [0.34, 0.07, 0.07]) => { const t = L(x, z, a), w = 1.7, l = 2.15, m = cloth(c), dk = cloth(M.scale(c, 0.6)); for (const s of [-1, 1]) for (const v of [-1, 1]) { t.b(s * w / 2, 0.30, v * l / 2, 0.13, 0.60, 0.13, mahog); t.c([s * w / 2, 0.6, v * l / 2], [s * w / 2, 2.35, v * l / 2], 0.052, 0.036, mahog); for (const h of [0.75, 1.45, 2.2]) t.c([s * w / 2, h, v * l / 2], [s * w / 2, h + 0.06, v * l / 2], 0.068, 0.068, mahog); }
        for (const s of [-1, 1]) t.b(s * w / 2, 0.36, 0, 0.07, 0.24, l, mahog); t.b(0, 0.36, l / 2, w, 0.24, 0.07, mahog); t.b(0, 0.82, -l / 2, w, 1.0, 0.06, mahog); t.b(0, 0.54, 0.0, w - 0.10, 0.26, l - 0.12, cloth([0.74, 0.70, 0.60])); t.b(0, 0.60, 0.26, w + 0.02, 0.20, l - 0.60, m); t.b(0, 0.40, 0.26, w + 0.05, 0.36, l - 0.66, m); for (const s of [-1, 1]) t.b(s * 0.38, 0.74, -l / 2 + 0.32, 0.62, 0.17, 0.40, cloth([0.78, 0.75, 0.66]), M.qaxis([1, 0, 0], -0.25));
        t.b(0, 2.40, 0, w + 0.16, 0.10, l + 0.16, mahog); t.b(0, 2.34, 0, w, 0.03, l, dk); for (const s of [-1, 1]) t.b(s * (w / 2 + 0.02), 2.22, 0, 0.03, 0.22, l, m); t.b(0, 2.22, l / 2 + 0.02, w, 0.22, 0.03, m); for (const s of [-1, 1]) for (const v of [-1, 1]) for (let i = 0; i < 3; i++) { const e = v * (l / 2 - 0.10 - i * 0.09); t.c([s * (w / 2 + 0.01), 1.05, v * (l / 2 - 0.10 - i * 0.03)], [s * (w / 2 + 0.01), 2.15, e], 0.028, 0.045, m); t.c([s * (w / 2 + 0.01), 0.40, v * (l / 2 - 0.08 - i * 0.05)], [s * (w / 2 + 0.01), 1.05, v * (l / 2 - 0.10 - i * 0.03)], 0.05, 0.026, m); } return t; };
      // a fire place with something still glowing in it
      K.fireplace = (x, z, a, lit = 1) => { const t = L(x, z, a), m = { lay: T.concrete, kind: 'stone', tint: [0.86, 0.84, 0.80], scale: 0.6 }, k = { lay: T.stone, kind: 'stone', tint: [0.24, 0.22, 0.21], scale: 0.6 }; for (const s of [-1, 1]) { t.b(s * 0.86, 0.62, 0.16, 0.30, 1.24, 0.34, m); t.b(s * 0.86, 0.06, 0.19, 0.38, 0.12, 0.42, m); t.b(s * 0.86, 1.14, 0.19, 0.36, 0.10, 0.40, m); } t.b(0, 1.10, 0.16, 1.5, 0.28, 0.32, m); t.b(0, 1.28, 0.20, 2.2, 0.08, 0.50, m); t.b(0, 0.48, 0.02, 1.44, 0.96, 0.04, k); t.b(0, 0.03, 0.42, 2.1, 0.05, 0.9, m); t.b(0, 2.2, 0.08, 1.9, 1.8, 0.16, m); for (const s of [-1, 1]) t.b(s * 0.68, 0.48, 0.12, 0.05, 0.96, 0.20, k);
        for (const u of [-0.35, 0.35]) t.b(u, 0.14, 0.20, 0.03, 0.16, 0.30, iron); for (let i = 0; i < 4; i++) t.c([-0.42 + r(-0.06, 0.06), 0.20 + (i > 1 ? 0.10 : 0), 0.12 + (i % 2) * 0.13], [0.42 + r(-0.06, 0.06), 0.20 + (i > 1 ? 0.10 : 0), 0.13 + (i % 2) * 0.13], 0.055, 0.05, Object.assign({ seg: 7 }, { lay: T.bark, kind: 'wood', tint: [0.30, 0.24, 0.20], scale: 1 })); t.b(0, 0.075, 0.20, 0.9, 0.05, 0.26, stone([0.28, 0.27, 0.26])); if (lit) { for (let i = 0; i < 7; i++) t.s(r(-0.32, 0.32), 0.13 + r(0, 0.05), 0.20 + r(-0.08, 0.08), r(0.02, 0.04), glow([0.95, 0.30, 0.05])); t.lamp(0, 0.45, 0.62, [1, 0.42, 0.13], 3.6); } return t; };
      // a picture in a heavy frame: dark oil paint, or a face with the eyes scratched out
      K.painting = (x, y, z, a, w, h) => { const t = L(x, z, a), g = met([0.62, 0.44, 0.17]); for (const s of [-1, 1]) { t.b(s * (w / 2 + 0.03), y, 0.03, 0.08, h + 0.14, 0.06, g); t.b(0, y + s * (h / 2 + 0.03), 0.03, w + 0.14, 0.08, 0.06, g); } t.b(0, y, 0.015, w, h, 0.02, { lay: T.leaves, kind: 'fabric', tint: [0.10, 0.075, 0.05], scale: 0.4 }); const f = r(0.8, 1.15); if (h > w) { t.b(0, y - h * 0.22, 0.027, w * 0.62, h * 0.50, 0.004, cloth([0.045, 0.04, 0.045], { solid: false })); W.cone(t.p(0, y + h * 0.14, 0.026), t.p(0, y + h * 0.14, 0.034), h * 0.135, h * 0.13, { lay: T.wallUp, kind: 'fabric', tint: M.scale([0.40, 0.29, 0.21], f), seg: 14, solid: false, scale: 2 }); for (const s of [-1, 1]) t.b(s * h * 0.05, y + h * 0.165, 0.036, h * 0.05, h * 0.028, 0.003, cloth([0.01, 0.01, 0.01], { solid: false })); t.b(0, y + h * 0.05, 0.036, h * 0.07, h * 0.012, 0.003, cloth([0.10, 0.03, 0.03], { solid: false })); } return t; };
      // light: candles on the wall, on a stick, on a ring under the ceiling
      const flame = (t, u, y, v, k = 1) => { t.c([u, y - 0.016 * k, v], [u, y + 0.004 * k, v], 0.006 * k, 0.014 * k, glow([1, 0.76, 0.34], { seg: 4 })); t.c([u, y + 0.004 * k, v], [u, y + 0.046 * k, v], 0.014 * k, 0.001, glow([1, 0.60, 0.20], { seg: 4 })); }; K.flame = flame;
      K.sconce = (x, y, z, a, pw = 1.5, c = [1, 0.62, 0.28]) => { const t = L(x, z, a); t.b(0, y - 0.05, 0.02, 0.10, 0.26, 0.03, brass); for (const s of [-1, 1]) { t.c([0, y - 0.08, 0.03], [s * 0.11, y - 0.05, 0.13], 0.010, 0.010, Object.assign({}, brass, { seg: 4 })); t.c([s * 0.11, y - 0.06, 0.13], [s * 0.11, y - 0.035, 0.13], 0.034, 0.040, Object.assign({}, brass, { seg: 6 })); t.c([s * 0.11, y - 0.035, 0.13], [s * 0.11, y + 0.06, 0.13], 0.015, 0.014, cloth([0.86, 0.80, 0.66], { seg: 5 })); if (pw > 0.2) flame(t, s * 0.11, y + 0.075, 0.13); } if (pw > 0.2) t.lamp(0, y + 0.10, 0.26, c, pw); return t; };
      K.candle = (x, y, z, n = 1, pw = 1.2) => { const t = L(x, z, 0, y); if (n === 1) { t.c([0, 0, 0], [0, 0.012, 0], 0.05, 0.045, brass); t.c([0, 0.012, 0], [0, 0.13, 0], 0.018, 0.017, cloth([0.86, 0.80, 0.66])); flame(t, 0, 0.147, 0); t.lamp(0, 0.24, 0, [1, 0.60, 0.26], pw); } else { t.c([0, 0, 0], [0, 0.02, 0], 0.09, 0.07, brass); t.c([0, 0.02, 0], [0, 0.36, 0], 0.014, 0.014, brass); for (let i = 0; i < n; i++) { const a = i * 6.283 / n, u = Math.cos(a) * 0.15, v = Math.sin(a) * 0.15; t.c([0, 0.26, 0], [u, 0.33, v], 0.009, 0.009, Object.assign({}, brass, { seg: 4 })); t.c([u, 0.33, v], [u, 0.35, v], 0.030, 0.034, Object.assign({}, brass, { seg: 6 })); t.c([u, 0.35, v], [u, 0.46, v], 0.014, 0.013, cloth([0.86, 0.80, 0.66], { seg: 5 })); flame(t, u, 0.475, v); } t.lamp(0, 0.62, 0, [1, 0.60, 0.26], pw); } return t; };
      K.chandelier = (x, y, z, top, R1, n, pw) => { const t = L(x, z, 0); t.c([0, y, 0], [0, top, 0], 0.018, 0.018, iron); t.c([0, top - 0.06, 0], [0, top, 0], 0.14, 0.16, brass); t.s(0, y - 0.10, 0, 0.13, Object.assign({}, brass, { detail: 2 })); t.c([0, y - 0.05, 0], [0, y + 0.42, 0], 0.05, 0.03, brass); for (const [rr, hh, m] of R1 > 0.8 ? [[R1, 0, n], [R1 * 0.55, 0.34, n >> 1]] : [[R1, 0, n]]) for (let i = 0; i < m; i++) { const a = i * 6.283 / m, b = (i + 1) * 6.283 / m, p = (q, h, k = rr) => [Math.cos(q) * k, y + hh + h, Math.sin(q) * k]; t.c(p(a, 0), p(b, 0), 0.016, 0.016, Object.assign({}, brass, { seg: 4 })); t.c([0, y + hh + 0.10, 0], p(a, 0), 0.012, 0.012, Object.assign({}, brass, { seg: 4 })); const e = p(a, 0); t.c([e[0], e[1], e[2]], [e[0], e[1] + 0.03, e[2]], 0.034, 0.042, Object.assign({}, brass, { seg: 5 })); t.c([e[0], e[1] + 0.03, e[2]], [e[0], e[1] + 0.15, e[2]], 0.016, 0.015, cloth([0.86, 0.80, 0.66], { seg: 4 })); flame(t, e[0], e[1] + 0.17, e[2], 1.2); } for (const d of [-1, 1]) t.lamp(d * R1 * 0.5, y - 0.35, 0, [1, 0.70, 0.38], pw / 2); return t; };
      // tubes and panels
      K.tube = (x, y, z, ax, c, pw, st = 1, Ln = 0.6) => { const v = ax === 'z', b = (h, m) => W.box([ox + x, h[3], oz + z], v ? [h[2], h[1], h[0]] : [h[0], h[1], h[2]], m); b([Ln + 0.08, 0.045, 0.14, y - 0.045], met([0.6, 0.63, 0.62])); const g = [Ln, 0.028, 0.055, y - 0.115]; b(g, { lay: T.flat, kind: 'glass', draw: false }); const lp = { p: [ox + x, y - 0.2, oz + z], c, pw, half: v ? [0, 0, Ln] : [Ln, 0, 0] }; if (st === 1) { b(g, glow(c)); W.lamps.push(lp); } else { b(g, { lay: T.flat, solid: false, tint: [0.28, 0.30, 0.30] }); if (st === 2) { lp.ax = v ? 'z' : 'x'; lp.L = Ln; lp.seed = W.rand() * 100; W.flickers.push(lp); } } };
      K.panel = (x, y, z, w, d, c, pw, on = 1) => { B(x - w / 2 - 0.05, y - 0.03, z - d / 2 - 0.05, x + w / 2 + 0.05, y, z + d / 2 + 0.05, met([0.66, 0.66, 0.58])); B(x - w / 2, y - 0.045, z - d / 2, x + w / 2, y - 0.03, z + d / 2, on ? glow(c) : pla([0.30, 0.29, 0.24], { solid: false })); if (on) lamp(x, y - 0.14, z, c, pw, w > d ? [w * 0.4, 0, 0] : [0, 0, d * 0.4]); };
      K.bulb = (x, y, z, c, pw, k = 0.06, top) => { if (top) cone([x, y + k, z], [x, top, z], 0.008, 0.008, Object.assign({ seg: 5 }, iron)); W.prims.push({ t: 2, c: [ox + x, y, oz + z], r: k, kind: 'glass', lo: [ox + x - k, y - k, oz + z - k], hi: [ox + x + k, y + k, oz + z + k] }); W.ball([ox + x, y, oz + z], k, glow(c, { smooth: 1, detail: 1 })); lamp(x, y, z, c, pw); };
      // ---------- odds and ends
      K.barrel = (x, z, y = 0, m = wood([0.60, 0.44, 0.32])) => { const t = L(x, z, r(0, 6), y); t.c([0, 0, 0], [0, 0.42, 0], 0.25, 0.31, Object.assign({ seg: 14, swap: 1 }, m)); t.c([0, 0.42, 0], [0, 0.84, 0], 0.31, 0.25, Object.assign({ seg: 14, swap: 1 }, m)); for (const [h, k] of [[0.06, 0.265], [0.28, 0.300], [0.52, 0.306], [0.74, 0.272]]) t.c([0, h, 0], [0, h + 0.045, 0], k, k, Object.assign({ seg: 14 }, iron)); return t; };
      K.crate = (x, z, s, y = 0, a = r(0, 1.5), t = [0.84, 0.76, 0.66]) => W.box([ox + x, y + s / 2, oz + z], [s / 2, s / 2, s / 2], { q: M.qyaw(a), lay: T.crate, kind: 'wood', scale: 1 / s, uo: 0.5, vo: 0.5, tint: M.scale(t, r(0.8, 1.05)) });
      K.card = (x, z, s, y = 0, a = r(0, 3)) => W.box([ox + x, y + s * 0.4, oz + z], [s * 0.5, s * 0.4, s * 0.42], { q: M.qyaw(a), lay: T.card, kind: 'wood', scale: 1 / s, uo: 0.5, vo: 0.5, tint: M.scale(G, r(0.75, 1)) });
      K.column = (x, z, h, k = 0.30, m = { lay: T.concrete, kind: 'stone', tint: [0.92, 0.88, 0.80], scale: 0.4 }) => { const t = L(x, z, 0); t.b(0, 0.10, 0, k * 2.7, 0.20, k * 2.7, m); t.c([0, 0.20, 0], [0, 0.34, 0], k * 1.28, k * 1.12, Object.assign({ seg: 16 }, m)); t.c([0, 0.34, 0], [0, h - 0.36, 0], k, k * 0.88, Object.assign({ seg: 16 }, m)); t.c([0, h - 0.36, 0], [0, h - 0.18, 0], k * 0.9, k * 1.28, Object.assign({ seg: 16 }, m)); t.b(0, h - 0.09, 0, k * 2.7, 0.18, k * 2.7, m); return t; };
      K.pot = (x, z, s = 1, y = 0) => { const t = L(x, z, 0, y); t.c([0, 0, 0], [0, 0.40 * s, 0], 0.18 * s, 0.26 * s, Object.assign({ seg: 12 }, stone([0.72, 0.42, 0.30]))); t.c([0, 0.36 * s, 0], [0, 0.44 * s, 0], 0.28 * s, 0.28 * s, Object.assign({ seg: 12 }, stone([0.72, 0.42, 0.30]))); for (let i = 0; i < 7; i++) { const a = i * 0.9 + x, l = r(0.25, 0.55) * s, h = r(0.75, 1.5) * s; W.beam(t.p(0, 0.42 * s, 0), t.p(Math.cos(a) * l, h, Math.sin(a) * l), 0.13 * s, 0.012, { lay: T.leaves, kind: 'grass', tint: M.scale([0.9, 1, 0.85], r(0.7, 1.15)), scale: 1 }); } t.s(0, 0.62 * s, 0, 0.27 * s, { lay: T.leaves, kind: 'grass', tint: [0.8, 0.9, 0.7], detail: 1, smooth: 0, scale: 1 }); return t; };
      K.rubble = (x, z, n, s = 1, m = {}) => { for (let i = 0; i < n; i++) { const h = r(0.03, 0.12) * s; W.box([ox + x + r(-0.7, 0.7) * s, h * 0.7, oz + z + r(-0.7, 0.7) * s], [h, h * 0.7, h * r(0.7, 1.4)], Object.assign({ q: M.qmul(M.qyaw(r(0, 6)), M.qaxis([1, 0, 0], r(-0.4, 0.4))), lay: T.concrete, kind: 'stone', tint: M.scale(G, r(0.6, 0.95)), scale: 0.5, uo: W.rand() }, m)); } };
      K.paper = (x, z, y = 0.006) => { const q = M.qyaw(r(0, 6)), P = (u, v) => M.add([ox + x, y, oz + z], M.qrot(q, [u, 0, v])); W.quad(W.buf, [P(-0.1, -0.14), P(-0.1, 0.14), P(0.1, 0.14), P(0.1, -0.14)], [0, 1, 0], [[0.66, 0.66], [0.66, 0.8], [0.84, 0.8], [0.84, 0.66]], M.scale([1, 0.98, 0.92], r(0.6, 0.95)), T.card); };
      K.pipe = (a, b, k, m = met([0.46, 0.34, 0.27], { lay: T.rust })) => { cone(a, b, k, k, Object.assign({ seg: k > 0.3 ? 16 : 10, scale: 0.5 }, m)); const d = M.sub(b, a), l = M.len(d), n = Math.max(1, Math.floor(l / 3)), u = M.scale(d, 1 / l); for (let i = 0; i <= n; i++) { const p = M.addScaled(a, u, (i + 0.5) * l / (n + 1)); cone(M.addScaled(p, u, -0.06), M.addScaled(p, u, 0.06), k * 1.25, k * 1.25, Object.assign({ seg: k > 0.3 ? 16 : 10 }, met([0.34, 0.33, 0.31]))); } };
      K.curtain = (x0, z0, x1, z1, y0, y1, m, wave = 0.07) => { const d = Math.hypot(x1 - x0, z1 - z0), n = Math.max(3, Math.round(d / 0.13)), ux = (x1 - x0) / d, uz = (z1 - z0) / d; let p = null; for (let i = 0; i <= n; i++) { const t = i / n, w = (i & 1 ? 1 : -1) * wave * 0.5, q = [x0 + (x1 - x0) * t - uz * w, 0, z0 + (z1 - z0) * t + ux * w]; if (p) beam([p[0], (y0 + y1) / 2, p[2]], [q[0], (y0 + y1) / 2, q[2]], 0.012, y1 - y0, m); p = q; } };
      // water over every open cell of one kind, joined into strips
      K.water = (room, y, tint, style) => { const [x0, z0, x1, z1] = room, id = ID[style]; for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) { const ok = (a) => a < x1 && W.open(W.at(a, z)) && W.K[W.at(a, z)] === id; if (!ok(x)) continue; let e = x; while (ok(e)) e++; W.quad(W.buf, [[x, y, z], [x, y, z + 1], [e, y, z + 1], [e, y, z]], [0, 1, 0], [[999, 0], [999, 1], [1000, 1], [1000, 0]], tint, T.flat); x = e; } };
      K.ladder = (x, z, a, y0, y1) => { const t = L(x, z, a), m = met([0.38, 0.30, 0.25], { lay: T.rust }); for (const s of [-0.2, 0.2]) t.c([s, y0, 0.12], [s, y1, 0.12], 0.02, 0.02, Object.assign({ seg: 6 }, m)); for (let h = y0 + 0.2; h < y1; h += 0.3) t.c([-0.2, h, 0.12], [0.2, h, 0.12], 0.014, 0.014, Object.assign({}, m, { seg: 6 })); };
      K.valve = (x, y, z, a, k = 0.22, c = [0.55, 0.08, 0.05]) => { const t = L(x, z, a, y), m = met(c); t.c([0, 0, 0], [0, 0, 0.18], 0.03, 0.03, iron); const n = 12; for (let i = 0; i < n; i++) { const p = (i / n) * 6.283, q = ((i + 1) / n) * 6.283; t.c([Math.cos(p) * k, Math.sin(p) * k, 0.18], [Math.cos(q) * k, Math.sin(q) * k, 0.18], 0.017, 0.017, Object.assign({}, m, { seg: 5 })); } for (let i = 0; i < 4; i++) { const p = i * 1.5708; t.c([0, 0, 0.18], [Math.cos(p) * k, Math.sin(p) * k, 0.18], 0.013, 0.013, Object.assign({}, m, { seg: 5 })); } };
      // a lamp in a cage on the wall
      K.cage = (x, y, z, a, c, pw, on = 1) => { const t = L(x, z, a); t.b(0, y, 0.03, 0.16, 0.24, 0.06, met([0.26, 0.27, 0.26])); t.c([0, y - 0.08, 0.10], [0, y + 0.08, 0.10], 0.048, 0.048, on ? glow(c, { seg: 8 }) : pla([0.3, 0.3, 0.28], { seg: 8, solid: false })); for (const h of [-0.10, 0, 0.10]) t.b(0, y + h, 0.11, 0.14, 0.012, 0.14, iron); for (const s of [-0.06, 0.06]) t.b(s, y, 0.17, 0.012, 0.22, 0.012, iron); t.c([0, y + 0.12, 0.03], [0, y + 0.9, 0.03], 0.012, 0.012, Object.assign({ seg: 5 }, iron)); if (on) t.lamp(0, y, 0.30, c, pw); };
      K.locker = (x, z, a, n = 1, c = [0.36, 0.44, 0.44], open = -1) => { const t = L(x, z, a); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 0.47, m = met(M.scale(c, r(0.85, 1.1))); if (i === open) { t.b(u, 0.95, -0.21, 0.45, 1.9, 0.03, m); for (const s of [-1, 1]) t.b(u + s * 0.215, 0.95, 0, 0.02, 1.9, 0.44, m); t.b(u, 0.02, 0, 0.45, 0.04, 0.44, m); t.b(u, 1.88, 0, 0.45, 0.04, 0.44, m); t.b(u + 0.40, 0.95, 0.40, 0.44, 1.86, 0.025, m, M.qyaw(-1.15)); continue; } t.b(u, 0.95, 0, 0.45, 1.9, 0.44, m); for (const y of [1.55, 1.62, 1.69]) t.b(u, y, 0.222, 0.26, 0.022, 0.012, met([0.05, 0.05, 0.05], { solid: false })); t.b(u + 0.15, 1, 0.235, 0.036, 0.14, 0.03, steel); } };
      K.desk = (x, z, a, c = [0.52, 0.56, 0.56]) => { const t = L(x, z, a), m = met(c); t.b(0, 0.74, 0, 1.5, 0.05, 0.75, oak); for (const s of [-1, 1]) t.b(s * 0.52, 0.36, 0, 0.40, 0.72, 0.68, m); for (const s of [-1, 1]) for (const h of [0.18, 0.40, 0.60]) { t.b(s * 0.52, h, 0.345, 0.36, 0.18, 0.02, met(M.scale(c, 1.15))); t.b(s * 0.52, h + 0.03, 0.36, 0.12, 0.016, 0.02, iron); } t.b(0, 0.45, -0.32, 0.7, 0.5, 0.03, m); return t; };
      K.monitor = (x, z, a, y, c) => { const t = L(x, z, a, y); t.b(0, 0.24, 0, 0.46, 0.38, 0.38, pla([0.62, 0.61, 0.54])); t.b(0, 0.02, 0, 0.30, 0.05, 0.28, pla([0.50, 0.49, 0.44])); t.b(0, 0.25, 0.195, 0.36, 0.28, 0.008, c ? glow(c) : { lay: T.flat, kind: 'glass', tint: [0.03, 0.04, 0.04] }); if (c) t.lamp(0, 0.25, 0.5, c, 0.7); };
      K.stool = (x, z) => { const t = L(x, z, r(0, 6)); for (let i = 0; i < 4; i++) { const p = i * 1.57; t.c([Math.cos(p) * 0.17, 0, Math.sin(p) * 0.17], [Math.cos(p) * 0.12, 0.5, Math.sin(p) * 0.12], 0.014, 0.014, steel); } t.c([0, 0.5, 0], [0, 0.55, 0], 0.18, 0.18, Object.assign({ seg: 14 }, cloth([0.10, 0.10, 0.11]))); };
      K.shelf = (x, z, a, w = 1.8, h = 2.1, fill = 0.7, c = [0.42, 0.46, 0.46]) => { const t = L(x, z, a), n = Math.round((h - 0.1) / 0.5), m = met(c); for (const s of [-1, 1]) for (const v of [-0.2, 0.2]) t.b(s * (w / 2 - 0.02), h / 2, v, 0.04, h, 0.04, m); for (let i = 0; i <= n; i++) t.b(0, 0.10 + (i * (h - 0.14)) / n, 0, w, 0.03, 0.46, m); for (let i = 0; i < n; i++) for (let u = -w / 2 + 0.25; u < w / 2 - 0.12; u += r(0.3, 0.55)) { if (W.rand() > fill) continue; const y = 0.115 + (i * (h - 0.14)) / n, s = r(0.18, 0.34), k = W.rand(); if (k < 0.5) t.b(u, y + s * 0.42, 0, s * 1.05, s * 0.84, s, { lay: T.card, kind: 'wood', scale: 1 / s, uo: 0.5, vo: 0.5, tint: M.scale(G, r(0.7, 1)) }, M.qyaw(r(-0.2, 0.2))); else if (k < 0.8) t.c([u, y, 0], [u, y + s * 0.8, 0], s * 0.32, s * 0.32, Object.assign({ seg: 9 }, pla(pick([[0.7, 0.7, 0.66], [0.2, 0.32, 0.42], [0.5, 0.16, 0.1], [0.55, 0.5, 0.2]])))); else t.b(u, y + s * 0.3, 0, s, s * 0.6, s * 0.7, pla(pick([[0.32, 0.36, 0.38], [0.62, 0.6, 0.52]]))); } return t; };
      return K;
    }
    // ================= the mansion =================
    mansionMap(K, m) {
      K.at(m); const { B, L, r, pick, met, wood, pla, cloth, stone, brass, iron, mahog, oak } = K, G = [1, 1, 1], PI = Math.PI, plaster = { lay: T.concrete, kind: 'stone', tint: [0.84, 0.77, 0.64], scale: 0.5 }, red = { lay: T.carpet, kind: 'fabric', tint: [1.0, 0.92, 0.88], scale: 0.5 }, dkred = [0.32, 0.055, 0.055], green = [0.07, 0.15, 0.10], blue = [0.07, 0.10, 0.20];
      for (const q of m.rooms) { const h = q[4]; K.trim(q, h - 0.17, h, 0.15, plaster); K.trim(q, h - 0.30, h - 0.17, 0.06, plaster); if (h > 4.2) { K.trim(q, 3.90, 4.08, 0.10, mahog); K.trim(q, 4.08, 4.12, 0.14, mahog); } } for (const d of m.doors) K.frame(d, 2.9, mahog, 0.07, 0.06);
      const runner = (x0, z0, x1, z1) => { K.mat(x0, z0, x1, z1, Object.assign({}, red)); for (const e of x1 - x0 > z1 - z0 ? [[x0, z0, x1, z0 + 0.07], [x0, z1 - 0.07, x1, z1]] : [[x0, z0, x0 + 0.07, z1], [x1 - 0.07, z0, x1, z1]]) K.mat(...e, { lay: T.plastic, tint: [0.42, 0.28, 0.09] }, 0.008); };
      // a tall window at night, boarded or not, with heavy curtains
      const win = (x, z, a, w = 1.5, h = 2.4, y = 0.9, c = dkred) => { const t = L(x, z, a); t.b(0, y + h / 2, 0.02, w, h, 0.03, { lay: T.flat, kind: 'glass', tint: [0.012, 0.018, 0.028] }); t.b(0, y - 0.04, 0.10, w + 0.24, 0.07, 0.22, mahog); t.b(0, y + h + 0.05, 0.05, w + 0.2, 0.12, 0.12, mahog); for (const s of [-1, 1]) t.b(s * (w / 2 + 0.05), y + h / 2, 0.05, 0.10, h, 0.12, mahog); t.b(0, y + h / 2, 0.05, 0.05, h, 0.05, mahog); for (let i = 1; i < 4; i++) t.b(0, y + (h * i) / 4, 0.05, w, 0.04, 0.04, mahog); t.c([-w / 2 - 0.35, y + h + 0.22, 0.18], [w / 2 + 0.35, y + h + 0.22, 0.18], 0.025, 0.025, brass);
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const u = s * (w / 2 + 0.26 - i * 0.085); t.c([u, 0.03, 0.17 + (i % 2) * 0.05], [u, y + h + 0.20, 0.17 + (i % 2) * 0.05], 0.052, 0.045, cloth(c, { seg: 6 })); } t.lamp(0, y + h * 0.6, 0.35, [0.42, 0.58, 1], 0.8); };
      const console_ = (x, z, a, light) => { K.table(x, z, a, 1.1, 0.40, 0.82); const f = [Math.sin(a), Math.cos(a)]; if (light) K.candle(x + f[0] * 0.02, 0.82, z + f[1] * 0.02, 3, 1.5); else { const t = L(x, z, a, 0.82); t.c([0.2, 0, 0], [0.2, 0.22, 0], 0.05, 0.09, stone([0.30, 0.42, 0.52])); t.c([0.2, 0.22, 0], [0.2, 0.30, 0], 0.09, 0.05, stone([0.30, 0.42, 0.52])); } };
      const bust = (x, z, a) => { const t = L(x, z, a), w = { lay: T.concrete, kind: 'stone', tint: [1.05, 1.02, 0.95], scale: 0.7 }; t.b(0, 0.55, 0, 0.42, 1.1, 0.42, wood([0.34, 0.18, 0.12])); t.b(0, 0.05, 0, 0.52, 0.10, 0.52, mahog); t.b(0, 1.11, 0, 0.50, 0.05, 0.50, mahog); t.c([0, 1.13, 0], [0, 1.22, 0], 0.13, 0.09, w); t.b(0, 1.32, 0, 0.44, 0.20, 0.22, w); t.c([0, 1.40, 0], [0, 1.54, 0.01], 0.07, 0.06, w); W.ball(t.p(0, 1.66, 0.02), 0.135, Object.assign({ detail: 2, smooth: 1 }, w)); }, W = this;
      const armour = (x, z, a) => { const t = L(x, z, a), k = met([0.40, 0.42, 0.45]); t.b(0, 0.05, 0, 0.7, 0.10, 0.6, mahog); for (const s of [-1, 1]) { t.c([s * 0.12, 0.1, 0.02], [s * 0.12, 0.55, 0], 0.055, 0.07, k); t.c([s * 0.12, 0.55, 0], [s * 0.12, 0.98, 0], 0.075, 0.095, k); t.b(s * 0.12, 0.13, 0.08, 0.10, 0.07, 0.28, k); t.s(s * 0.12, 0.56, 0.03, 0.08, k); t.s(s * 0.27, 1.48, 0, 0.115, k); t.c([s * 0.29, 1.44, 0], [s * 0.32, 1.12, 0.05], 0.06, 0.05, k); t.c([s * 0.32, 1.12, 0.05], [s * 0.18, 1.02, 0.26], 0.05, 0.05, k); } t.c([0, 0.92, 0], [0, 1.12, 0], 0.20, 0.15, k); t.c([0, 1.10, 0], [0, 1.52, 0], 0.17, 0.22, k); W.ball(t.p(0, 1.70, 0.01), 0.14, Object.assign({ detail: 2, smooth: 1 }, k)); t.b(0, 1.70, 0.13, 0.17, 0.018, 0.04, { lay: T.flat, kind: 'metal', tint: [0.01, 0.01, 0.01], solid: false }); t.c([0.17, 0.05, 0.28], [0.17, 2.2, 0.28], 0.016, 0.014, mahog); t.c([0.17, 2.2, 0.28], [0.17, 2.5, 0.28], 0.05, 0.003, k); };
      const screen = (x, z, a, c) => { for (let i = 0; i < 4; i++) { const t = L(x, z, a), u = (i - 1.5) * 0.52, y = (i & 1 ? 1 : -1) * 0.36, q = M.qyaw(y); t.b(u, 0.92, 0, 0.55, 1.78, 0.03, cloth(c), q); for (const s of [-1, 1]) { const o = M.qrot(q, [s * 0.265, 0, 0]); t.b(u + o[0], 0.95, o[2], 0.035, 1.9, 0.045, mahog, q); } for (const h of [0.05, 1.86]) t.b(u, h, 0, 0.55, 0.05, 0.045, mahog, q); } };

      // ---------- grand hall: the stairs go up to a wall. Nobody remembers why
      { const x0 = 24.6, x1 = 30.4, st = { lay: T.concrete, kind: 'stone', tint: [0.88, 0.82, 0.72], scale: 0.5 }; B(x0, 0, 39.02, x1, 2.0, 44, Object.assign({ skip: 8 | 32 }, wood([0.30, 0.16, 0.11]))); B(x0 - 0.06, 2.0, 39.02, x1 + 0.06, 2.06, 44.05, st);
        for (let i = 0; i < 10; i++) { const h = 0.2 * (i + 1), z = 50 - i * 0.6; B(x0, 0, z - 0.6, x1, h - 0.05, z, Object.assign({ skip: 8 | 32 }, st)); B(x0 - 0.05, h - 0.05, z - 0.6, x1 + 0.05, h, z + 0.04, Object.assign({ skip: 32 }, st)); B(26.1, h, z - 0.6, 28.9, h + 0.014, z + 0.055, Object.assign({ skip: 8 | 32 }, red)); B(26.1, h - 0.19, z + 0.04, 28.9, h + 0.014, z + 0.055, Object.assign({ skip: 8 | 32 }, red)); for (const x of [26.06, 28.94]) K.cone([x, h - 0.17, z + 0.06], [x + (x < 27 ? 0.05 : -0.05), h - 0.17, z + 0.06], 0.012, 0.012, brass); }
        B(26.1, 2.06, 39.1, 28.9, 2.074, 44.05, Object.assign({ skip: 8 }, red));
        for (const x of [x0 + 0.10, x1 - 0.10]) { for (let i = 0; i <= 9; i++) { const h = 0.2 * (i + 1), z = 49.72 - i * 0.6; K.cone([x, h, z], [x, h + 0.78, z], 0.030, 0.030, Object.assign({}, mahog, { seg: 7 })); K.ball(x, h + 0.38, z, 0.048, Object.assign({}, mahog, { detail: 1, smooth: 1 })); } K.beam([x, 1.02, 49.8], [x, 2.88, 44.2], 0.10, 0.08, mahog); for (const [z, h] of [[50.0, 0], [44.0, 2.0]]) { B(x - 0.10, h, z - 0.10, x + 0.10, h + 1.15, z + 0.10, mahog); K.ball(x, h + 1.25, z, 0.12, Object.assign({}, mahog, { detail: 2, smooth: 1 })); } K.beam([x, 2.90, 44.0], [x, 2.90, 39.05], 0.10, 0.08, mahog); for (let i = 0; i < 6; i++) K.cone([x, 2.06, 43.2 - i * 0.75], [x, 2.88, 43.2 - i * 0.75], 0.030, 0.030, Object.assign({}, mahog, { seg: 7 })); }
        K.painting(27.5, 4.45, 39.02, 0, 2.0, 2.9); for (const x of [25.6, 29.4]) K.sconce(x, 3.9, 39.02, 0, 2.2); for (const s of [0, 1]) { const x = s ? x1 : x0, e = s ? 0.02 : -0.02; for (const z of [40.4, 42.4]) { B(x - 0.02, 0.1, z - 0.7, x + e + (s ? 0.02 : -0.02), 1.75, z + 0.7, mahog); K.ball(x + e * 2.6, 0.95, z + (z < 41 ? 0.55 : -0.55), 0.03, Object.assign({ smooth: 1, detail: 1 }, brass)); } } }
      K.mat(22.4, 50.8, 32.6, 56.4, Object.assign({}, red, { tint: [0.9, 0.86, 0.9] })); for (const [x, z] of [[22.3, 46.8], [32.7, 46.8], [22.3, 53.4], [32.7, 53.4]]) K.column(x, z, 8, 0.30); K.chandelier(27.5, 4.9, 51.2, 8, 1.35, 12, 17);
      { const t = L(27.5, 56.98, PI); t.b(0, 1.6, 0.03, 3.0, 3.2, 0.10, mahog); for (const s of [-1, 1]) { t.b(s * 0.72, 1.5, 0.10, 1.36, 2.9, 0.08, wood([0.36, 0.18, 0.12])); for (const [h, k] of [[0.6, 0.8], [1.6, 0.9], [2.55, 0.7]]) t.b(s * 0.72, h, 0.145, 1.0, k, 0.03, mahog); t.s(s * 0.12, 1.25, 0.19, 0.05, brass); } for (const [h, a] of [[0.8, 0.10], [1.5, -0.14], [2.2, 0.06]]) t.b(0, h, 0.20, 3.3, 0.24, 0.045, oak, M.qaxis([0, 0, 1], a)); t.b(0, 3.35, 0.12, 3.5, 0.24, 0.24, mahog); }
      { const t = L(20.32, 43.2, PI / 2); t.b(0, 0.35, 0, 0.62, 0.70, 0.42, mahog); t.b(0, 1.15, 0, 0.44, 0.95, 0.32, mahog); t.b(0, 1.15, 0.17, 0.30, 0.78, 0.012, { lay: T.flat, kind: 'glass', tint: [0.05, 0.05, 0.05] }); t.b(0, 1.95, 0, 0.60, 0.66, 0.40, mahog); t.b(0, 2.32, 0, 0.72, 0.10, 0.48, mahog); W.cone(t.p(0, 1.95, 0.20), t.p(0, 1.95, 0.215), 0.22, 0.22, pla([0.84, 0.78, 0.62], { seg: 20 })); t.b(0.04, 2.02, 0.222, 0.012, 0.16, 0.004, iron, M.qaxis([0, 0, 1], -0.5)); t.b(-0.03, 1.98, 0.222, 0.012, 0.10, 0.004, iron, M.qaxis([0, 0, 1], 0.9)); t.c([0, 1.45, 0.10], [0, 0.95, 0.10], 0.008, 0.008, brass); W.cone(t.p(0, 0.92, 0.09), t.p(0, 0.92, 0.11), 0.07, 0.07, brass); }
      armour(20.6, 50.6, PI / 2); armour(34.4, 50.6, -PI / 2); armour(20.6, 45.0, PI / 2); K.armchair(24.0, 55.6, PI * 0.8, green); K.armchair(31.0, 55.6, -PI * 0.8, green); K.table(22.4, 55.9, 0.3, 0.7, 0.7, 0.62); K.candle(22.4, 0.62, 55.9, 3, 1.8); K.sofa(33.9, 55.0, -PI / 2, green); for (const [x, a] of [[20.02, PI / 2], [34.98, -PI / 2]]) for (const z of [44.6, 52.8]) K.sconce(x, 2.35, z, a, 1.7); win(24.0, 56.98, PI, 1.4, 3.2, 1.0); win(31.0, 56.98, PI, 1.4, 3.2, 1.0);

      // ---------- the long gallery
      runner(2.6, 35.15, 52.4, 36.85); for (const [x, on] of [[4.4, 1], [15, 1], [26.8, 1], [40.6, 1], [51, 1]]) { console_(x, 34.30, 0, on); K.painting(x, 2.35, 34.02, 0, 0.8, 1.1); } for (const [x, on] of [[14.6, 1], [27.5, 0], [38.6, 1], [50.6, 0]]) { console_(x, 37.70, PI, on); K.painting(x, 2.35, 37.98, PI, 1.3, 0.85); } for (const x of [12.2, 23.8, 30.4, 42.6]) K.sconce(x, 2.3, 34.02, 0, 1.3); for (const x of [6.2, 17.6, 36.4, 48.6]) K.sconce(x, 2.3, 37.98, PI, 1.3); bust(3.0, 37.2, PI / 2 + 0.6); bust(52.2, 37.3, -PI / 2 - 0.6); bust(24.9, 37.45, PI); bust(30.1, 37.45, PI); armour(39.4, 34.55, 0); K.armchair(2.9, 34.8, PI / 2, dkred);

      // ---------- dining room
      K.mat(5.0, 42.6, 16.0, 54.4, Object.assign({}, red, { tint: [0.76, 0.84, 1.0] })); { const t = K.table(10.5, 48.5, PI / 2, 9.2, 1.5, 0.80); void t; for (let i = 0; i < 7; i++) { const z = 44.9 + i * 1.2; if (i !== 4) K.chair(9.35, z, PI / 2 + r(-0.12, 0.12)); K.chair(11.65, z, -PI / 2 + r(-0.12, 0.12)); for (const x of [9.98, 11.02]) { K.cone([x, 0.80, z], [x, 0.812, z], 0.10, 0.13, pla([0.78, 0.77, 0.72], { seg: 12 })); if (i % 2) K.cone([x + (x > 10.5 ? -0.17 : 0.17), 0.80, z + 0.12], [x + (x > 10.5 ? -0.17 : 0.17), 0.95, z + 0.12], 0.025, 0.035, { lay: T.flat, kind: 'glass', tint: [0.6, 0.7, 0.7], seg: 7 }); } } K.chair(8.4, 50.4, 2.2); K.chair(10.5, 43.4, 0); K.chair(10.5, 53.6, PI); for (const z of [45.7, 48.5, 51.3]) K.candle(10.5, 0.80, z, 5, 3.0); }
      K.fireplace(2.02, 48.5, PI / 2); K.painting(2.20, 3.0, 48.5, PI / 2, 1.5, 1.05); K.dresser(6.0, 39.3, 0, 1.8); K.dresser(14.6, 39.3, 0, 1.8); K.candle(5.6, 0.90, 39.3, 1, 0.9); for (const x of [5.2, 10.5, 15.8]) win(x, 56.98, PI, 1.5, 2.7, 0.8); screen(4.4, 55.2, 0.7, [0.16, 0.20, 0.16]); K.draped(16.9, 55.0, 0.1, 2.0, 1.0, 0.9); K.wardrobe(18.62, 42.4, -PI / 2, 1.5, 2.3, 1.1); K.dresser(18.70, 53.2, -PI / 2, 1.5); for (const z of [41.6, 55.0]) K.sconce(2.02, 2.3, z, PI / 2, 1.4); K.sconce(18.98, 2.4, 50.6, -PI / 2, 1.4); K.armchair(4.0, 45.6, 1.0, dkred); K.armchair(4.0, 51.4, PI - 1.0, dkred);

      // ---------- library
      K.mat(37.0, 40.2, 52.0, 56.4, Object.assign({}, red, { tint: [0.62, 0.80, 0.66] })); for (const z of [42.7, 45.5, 48.3]) for (const x of [40.6, 43.1, 47.0, 49.5]) if (!(z === 45.5 && x === 43.1)) K.bookcase(x, z, 0, 2.44, 2.5, true); for (const x of [38.0, 40.5, 49.4]) K.bookcase(x, 39.20, 0, 2.4, 3.1); K.bookcase(51.7, 39.20, 0, 2.1, 3.1); for (const z of [41.6, 44.1, 46.6, 53.2, 55.6]) K.bookcase(52.80, z, -PI / 2, 2.4, 3.1); for (const z of [41.4, 44.2]) K.bookcase(36.20, z, PI / 2, 2.4, 3.1); for (const z of [51.4, 53.9]) K.bookcase(36.20, z, PI / 2, 2.4, 3.1);
      { const t = K.table(44.6, 53.4, 0.12, 2.2, 1.05, 0.80); t.b(0.3, 0.83, 0.1, 0.30, 0.05, 0.22, cloth([0.25, 0.10, 0.07])); t.b(-0.2, 0.82, 0.0, 0.34, 0.02, 0.24, pla([0.8, 0.76, 0.64])); t.c([-0.8, 0.80, 0], [-0.8, 1.12, 0], 0.03, 0.02, brass); t.c([-0.8, 1.10, 0], [-0.8, 1.30, 0], 0.18, 0.09, Object.assign({ seg: 14 }, { lay: T.flat, kind: 'glass', tint: [2.10, 2.42, 2.16], solid: true })); t.lamp(-0.8, 1.05, 0.2, [0.62, 1, 0.62], 2.2); K.chair(44.7, 54.5, PI + 0.1); K.armchair(41.2, 54.6, 2.3, green); K.armchair(48.6, 54.8, -2.4, green); K.table(39.6, 55.7, 0, 0.6, 0.6, 0.55); K.candle(39.6, 0.55, 55.7, 3, 1.8);
        const g = L(49.9, 51.4, 0); g.c([0, 0, 0], [0, 0.5, 0], 0.05, 0.05, mahog); for (let i = 0; i < 3; i++) { const a = i * 2.094; g.c([0, 0.3, 0], [Math.cos(a) * 0.34, 0.02, Math.sin(a) * 0.34], 0.03, 0.025, mahog); } W.cone(g.p(0, 0.70, 0), g.p(0, 0.75, 0), 0.40, 0.40, Object.assign({ seg: 22 }, mahog)); W.ball(g.p(0, 0.80, 0), 0.34, { lay: T.wallUp, kind: 'wood', tint: [0.42, 0.52, 0.50], detail: 3, smooth: 1, scale: 1 });
        const l = L(38.2, 48.6, 0); K.beam([38.0, 0, 49.8], [37.0, 3.2, 49.8], 0.05, 0.09, oak); K.beam([38.0, 0, 50.3], [37.0, 3.2, 50.3], 0.05, 0.09, oak); for (let i = 1; i < 10; i++) K.cone([38.0 - i * 0.1, i * 0.32, 49.8], [38.0 - i * 0.1, i * 0.32, 50.3], 0.018, 0.018, oak); void l; for (const [x, z] of [[45.05, 41.2], [45.05, 44.2], [38.4, 47.0]]) for (let i = 0; i < 4; i++) W.box([m.o[0] + x + r(-0.4, 0.4), 0.02 + i * 0.012, m.o[1] + z + r(-0.4, 0.4)], [0.10, 0.02, 0.14], { q: M.qyaw(r(0, 6)), lay: T.card, kind: 'wood', tint: pick([[0.3, 0.08, 0.05], [0.07, 0.13, 0.09], [0.32, 0.25, 0.16]]), scale: 1 }); }
      K.fireplace(45.0, 56.98, PI); K.painting(45.0, 3.0, 56.80, PI, 1.2, 1.3); K.chandelier(45.0, 3.55, 51.6, 5, 0.9, 8, 9); for (const z of [47.6, 55.6]) K.sconce(36.02, 2.5, z, PI / 2, 1.2);

      // ---------- ballroom: everything under sheets
      for (const x of [19, 35]) for (const z of [18.2, 22, 26, 29.8]) K.column(x, z, 7, 0.30); for (const x of [22.2, 31.8]) K.chandelier(x, 4.3, 24, 7, 1.3, 12, 15); K.mat(20.6, 17.6, 33.4, 30.4, Object.assign({}, red, { tint: [0.9, 0.9, 0.86] }));
      { const t = L(32.2, 19.0, -2.3), k = pla([0.05, 0.045, 0.05], { lay: T.plastic }); t.b(0, 0.82, 0.38, 1.5, 0.26, 0.60, k); for (let i = 0; i < 6; i++) { const w = 1.5 - i * i * 0.032, v = 0.1 - i * 0.30; t.b(-(1.5 - w) / 2, 0.86, v, w, 0.30, 0.31, k); } t.b(0, 0.80, 0.78, 1.36, 0.05, 0.26, k); t.b(0, 0.835, 0.79, 1.24, 0.02, 0.16, pla([0.86, 0.84, 0.76], { solid: false })); for (let i = 0; i < 17; i++) if (i % 7 !== 2 && i % 7 !== 6) t.b(-0.58 + i * 0.0725, 0.853, 0.755, 0.034, 0.02, 0.09, pla([0.02, 0.02, 0.02], { solid: false })); t.b(-0.1, 1.42, -0.6, 1.3, 0.03, 1.5, k, M.qaxis([0, 0, 1], 0.62)); for (const [u, v] of [[-0.62, 0.5], [0.62, 0.5], [-0.3, -1.2]]) { t.c([u, 0, v], [u, 0.72, v], 0.04, 0.07, k); } t.b(0, 0.24, 1.35, 0.9, 0.46, 0.36, cloth([0.10, 0.03, 0.03])); }
      K.draped(22.0, 19.4, 0.35, 2.2, 1.0, 0.95); K.draped(24.8, 17.0, -0.1, 1.1, 1.0, 0.95); K.draped(21.2, 28.6, -0.3, 2.2, 1.0, 0.95); K.draped(27.0, 28.4, 0.2, 1.7, 2.0, 0.75); K.draped(31.6, 28.9, 0.5, 2.2, 1.0, 0.95); K.draped(27.2, 21.8, 1.2, 1.6, 0.85, 1.6); K.draped(17.1, 20.0, PI / 2, 2.0, 1.05, 0.95); K.draped(36.9, 28.2, PI / 2, 2.0, 1.05, 0.95); K.draped(24.0, 25.2, 0.9, 1.0, 1.0, 0.9); screen(36.6, 17.0, -0.8, [0.20, 0.16, 0.10]); screen(17.8, 31.4, 2.3, [0.10, 0.12, 0.18]); for (let i = 0; i < 5; i++) K.chair(29.4 + i * 0.52, 31.9 + r(-0.1, 0.1), PI + r(-0.1, 0.1)); for (let i = 0; i < 4; i++) K.chair(24.6 + i * 0.52, 15.6 + r(-0.1, 0.1), r(-0.1, 0.1));
      for (const [x, z, a] of [[16.02, 18.4, PI / 2], [16.02, 29, PI / 2], [37.98, 18.4, -PI / 2], [37.98, 29, -PI / 2], [27, 32.98, PI], [27, 15.02, 0]]) K.sconce(x, 2.6, z, a, 1.7); for (const [x, z, a] of [[16.02, 21.6, PI / 2], [37.98, 20.4, -PI / 2]]) K.painting(x, 2.9, z, a, 1.1, 1.6); K.painting(24.5, 3.0, 32.98, PI, 1.8, 1.2); K.painting(30, 3.0, 15.02, 0, 1.8, 1.2);

      // ---------- kitchen
      { const top = { lay: T.concrete, kind: 'stone', tint: [0.74, 0.72, 0.68], scale: 0.6 }, cup = wood([0.42, 0.40, 0.30]), counter = (x0, z0, x1, z1, f) => { B(x0, 0.10, z0, x1, 0.84, z1, cup); B(x0 - 0.02, 0.84, z0 - 0.02, x1 + 0.02, 0.90, z1 + 0.02, top); B(x0 + 0.05, 0, z0 + 0.05, x1 - 0.05, 0.10, z1 - 0.05, iron); const lx = x1 - x0 > z1 - z0, n = Math.max(1, Math.round((lx ? x1 - x0 : z1 - z0) / 0.6)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; if (lx) { const z = f > 0 ? z1 : z0; B(x0 + (x1 - x0) * t - 0.26, 0.16, z - 0.015, x0 + (x1 - x0) * t + 0.26, 0.78, z + 0.015, wood([0.50, 0.47, 0.35])); K.ball(x0 + (x1 - x0) * t + 0.2, 0.6, z + f * 0.03, 0.018, Object.assign({ solid: false, smooth: 1, detail: 1 }, brass)); } else { const x = f > 0 ? x1 : x0; B(x - 0.015, 0.16, z0 + (z1 - z0) * t - 0.26, x + 0.015, 0.78, z0 + (z1 - z0) * t + 0.26, wood([0.50, 0.47, 0.35])); K.ball(x + f * 0.03, 0.6, z0 + (z1 - z0) * t + 0.2, 0.018, Object.assign({ solid: false, smooth: 1, detail: 1 }, brass)); } } };
        counter(2.05, 16.2, 2.70, 20.6, 1); counter(2.05, 25.6, 2.70, 31.4, 1); counter(9.2, 15.05, 13.6, 15.70, 1); counter(9.6, 32.30, 13.9, 32.95, -1); { const t = L(2.42, 23.1, PI / 2), k = met([0.10, 0.10, 0.11]); t.b(0, 0.45, 0, 3.6, 0.90, 0.72, k); for (let i = 0; i < 4; i++) { t.b(-1.32 + i * 0.88, 0.45, 0.37, 0.74, 0.62, 0.03, met([0.17, 0.17, 0.18])); t.c([-1.6 + i * 0.88, 0.70, 0.42], [-1.04 + i * 0.88, 0.70, 0.42], 0.012, 0.012, brass); W.cone(t.p(-1.32 + i * 0.88, 0.90, 0.05), t.p(-1.32 + i * 0.88, 0.915, 0.05), 0.2, 0.2, Object.assign({ seg: 14 }, iron)); } t.b(0, 2.4, 0.02, 3.8, 0.9, 0.9, met([0.42, 0.26, 0.17])); t.b(0, 1.96, 0.02, 3.9, 0.06, 1.0, brass); t.c([-0.44, 0.92, 0.05], [-0.44, 1.18, 0.05], 0.19, 0.19, Object.assign({ seg: 14 }, met([0.55, 0.30, 0.18]))); t.c([0.44, 0.92, 0.05], [0.44, 1.04, 0.05], 0.16, 0.17, Object.assign({ seg: 14 }, met([0.55, 0.30, 0.18]))); t.b(0.9, 0.62, 0.392, 0.62, 0.02, 0.01, K.glow([0.95, 0.32, 0.06])); t.lamp(0.9, 0.7, 0.75, [1, 0.42, 0.14], 1.4); }
        const t = K.table(8.0, 23.8, PI / 2, 5.4, 1.3, 0.88, oak, top); t.b(0, 0.22, 0, 5.0, 0.05, 1.0, oak); t.c([1.5, 0.25, 0.1], [1.5, 0.52, 0.1], 0.2, 0.24, met([0.55, 0.30, 0.18])); t.c([-1.2, 0.25, 0], [-1.2, 0.46, 0], 0.24, 0.26, met([0.5, 0.5, 0.52])); t.b(-1.8, 0.90, 0.2, 0.5, 0.05, 0.34, oak); t.b(-1.75, 0.935, 0.2, 0.34, 0.015, 0.05, K.steel); t.s(0.7, 0.97, -0.1, 0.09, { lay: T.plastic, kind: 'grass', tint: [0.55, 0.42, 0.16] }); t.s(0.86, 0.95, 0.05, 0.07, { lay: T.plastic, kind: 'grass', tint: [0.45, 0.12, 0.07] });
        // pans on a rail over the table
        for (const x of [7.6, 8.4]) K.cone([x, 2.45, 21.6], [x, 2.45, 26.0], 0.018, 0.018, iron); for (const z of [21.8, 25.8]) for (const x of [7.6, 8.4]) K.cone([x, 2.45, z], [x, 3.6, z], 0.012, 0.012, iron); for (let i = 0; i < 9; i++) { const x = i & 1 ? 7.6 : 8.4, z = 22.0 + i * 0.44, k = r(0.11, 0.19), c = met(pick([[0.62, 0.34, 0.20], [0.5, 0.5, 0.52], [0.16, 0.16, 0.17]])); K.cone([x, 2.43, z], [x, 2.14, z], 0.010, 0.012, c); K.cone([x - 0.03, 2.14 - k, z], [x + 0.04, 2.14 - k, z], k, k * 0.86, Object.assign({ seg: 14 }, c)); }
        K.barrel(13.4, 17.4); K.barrel(13.4, 18.1); K.barrel(12.8, 17.6); K.crate(13.3, 28.4, 0.8, 0, 0.1); K.crate(13.3, 29.3, 0.7, 0, 0.3); K.crate(13.2, 28.6, 0.6, 0.8, 0.5); K.wardrobe(13.62, 21.4, -PI / 2, 1.7, 2.3, 0.9); K.wardrobe(4.0, 32.62, PI, 1.5, 2.3); for (let i = 0; i < 4; i++) K.L(11.2 + i * 0.5, 30.9 + r(-0.2, 0.2), r(0, 6)).c([0, 0, 0], [0.04, 0.55, 0], 0.20, 0.12, cloth([0.50, 0.42, 0.30], { seg: 9 })); for (const z of [19.8, 28.4]) K.bulb(8, 2.7, z, [1, 0.76, 0.44], 4.2, 0.07, 3.6); K.candle(11.4, 0.90, 15.4, 1, 1.0); K.candle(2.4, 0.90, 29.2, 1, 1.0);
        for (const z of [17.2, 19.4, 27.0, 29.6]) { B(2.02, 1.55, z - 0.7, 2.34, 1.59, z + 0.7, oak); for (let i = 0; i < 6; i++) { const h = r(0.10, 0.22); K.cone([2.2, 1.59, z - 0.55 + i * 0.22], [2.2, 1.59 + h, z - 0.55 + i * 0.22], 0.05, 0.05, pick([pla([0.8, 0.8, 0.75], { seg: 8 }), stone([0.52, 0.34, 0.26], { seg: 8 }), { lay: T.flat, kind: 'glass', tint: [0.4, 0.6, 0.45], seg: 8 }])); } } }

      // ---------- conservatory: what was planted here has taken over
      { const hedge = (x0, z0, x1, z1, h) => { B(x0, 0, z0, x1, 0.42, z1, { lay: T.stone, kind: 'stone', tint: [0.80, 0.76, 0.68], scale: 0.5 }); B(x0 - 0.04, 0.42, z0 - 0.04, x1 + 0.04, 0.48, z1 + 0.04, stone([0.8, 0.78, 0.7])); B(x0 + 0.06, 0.48, z0 + 0.06, x1 - 0.06, h, z1 - 0.06, { lay: T.leaves, kind: 'grass', tint: [0.80, 0.94, 0.74], scale: 0.8 }); const n = Math.round(((x1 - x0) + (z1 - z0)) * 2.4); for (let i = 0; i < n; i++) K.ball(r(x0 + 0.1, x1 - 0.1), h + r(-0.15, 0.08), r(z0 + 0.1, z1 - 0.1), r(0.16, 0.30), { lay: T.leaves, kind: 'grass', tint: M.scale([0.8, 0.95, 0.72], r(0.75, 1.15)), detail: 1, scale: 1 }); };
        hedge(42.0, 16.6, 43.2, 21.0, 1.5); hedge(49.8, 16.6, 51.0, 21.0, 1.5); hedge(42.0, 26.8, 43.2, 31.0, 1.5); hedge(49.8, 26.8, 51.0, 31.0, 1.5); hedge(45.2, 18.6, 47.8, 19.6, 1.3); hedge(45.2, 28.4, 47.8, 29.4, 1.3); const st = { lay: T.concrete, kind: 'stone', tint: [0.80, 0.80, 0.72], scale: 0.6 };
        K.cone([46.5, 0, 24], [46.5, 0.46, 24], 1.55, 1.62, Object.assign({ seg: 20 }, st)); K.cone([46.5, 0.462, 24], [46.5, 0.466, 24], 1.42, 1.42, { lay: T.flat, kind: 'stone', tint: [0.02, 0.05, 0.045], seg: 20 }); K.cone([46.5, 0.4, 24], [46.5, 1.3, 24], 0.22, 0.13, Object.assign({ seg: 12 }, st)); K.cone([46.5, 1.3, 24], [46.5, 1.48, 24], 0.25, 0.72, Object.assign({ seg: 18 }, st)); K.cone([46.5, 1.48, 24], [46.5, 2.0, 24], 0.10, 0.07, Object.assign({ seg: 10 }, st)); K.ball(46.5, 2.1, 24, 0.16, Object.assign({ detail: 2, smooth: 1 }, st));
        for (const [x, z, s] of [[40.7, 16.0, 1.3], [52.3, 15.8, 1.5], [40.7, 32.2, 1.5], [52.3, 32.2, 1.3], [44.3, 24.0, 1.0], [48.8, 22.2, 1.1], [52.4, 24, 1.6], [40.6, 28.6, 1.2], [44.4, 32.3, 1.2], [44.6, 16.2, 1.1], [48.6, 15.9, 1.3], [40.7, 19.4, 1.1]]) K.pot(x, z, s); for (const [x, z, a] of [[44.4, 26.2, 0.8], [48.7, 25.9, -0.8]]) { const t = L(x, z, a); t.b(0, 0.42, 0, 1.5, 0.05, 0.42, oak); t.b(0, 0.78, -0.20, 1.5, 0.34, 0.04, oak); for (const s of [-1, 1]) { t.b(s * 0.66, 0.21, 0, 0.06, 0.42, 0.40, iron); t.b(s * 0.66, 0.68, -0.20, 0.05, 0.54, 0.05, iron); } }
        // windows with the moon in them, and ivy that has come through
        for (let i = 0; i < 6; i++) { const z = 16.6 + i * 2.96; B(52.93, 0.9, z - 1.3, 52.98, 5.2, z + 1.3, { lay: T.flat, kind: 'glass', tint: [0.03, 0.05, 0.08] }); for (const e of [-1.3, -0.43, 0.43, 1.3]) B(52.86, 0.9, z + e - 0.035, 52.96, 5.2, z + e + 0.035, met([0.30, 0.36, 0.32])); for (const y of [0.9, 2.3, 3.7, 5.2]) B(52.86, y - 0.035, z - 1.3, 52.96, y + 0.035, z + 1.3, met([0.30, 0.36, 0.32])); if (i % 2 === 0) K.lamp(51.9, 4.4, z, [0.46, 0.64, 1], 4.6); } for (const x of [43.2, 46.5, 49.8]) K.beam([x, 5.8, 15], [x, 5.8, 33], 0.14, 0.22, met([0.26, 0.32, 0.28])); for (const z of [18, 21, 24, 27, 30]) K.beam([40, 5.7, z], [53, 5.7, z], 0.08, 0.12, met([0.26, 0.32, 0.28])); for (let i = 0; i < 16; i++) { const x = r(41, 52), z = pick([18, 21, 24, 27, 30]), l = r(0.8, 2.6); K.beam([x, 5.7, z], [x + r(-0.2, 0.2), 5.7 - l, z + r(-0.2, 0.2)], 0.20, 0.02, { lay: T.leaves, kind: 'grass', tint: M.scale([0.8, 0.95, 0.72], r(0.6, 1)), scale: 1, solid: false }); } K.lamp(46.5, 5.2, 24, [0.46, 0.64, 1], 6); K.lamp(43.4, 5.0, 29, [0.46, 0.64, 1], 3); K.sconce(40.02, 2.3, 21.0, PI / 2, 1.2); K.sconce(40.02, 2.3, 27.6, PI / 2, 1.2); }

      // ---------- upstairs corridor that never got its stairs, and the bedrooms
      runner(2.6, 11.7, 52.4, 13.3); for (const x of [4.0, 12.4, 16.2, 25.2, 29.6, 37.8, 43.0, 51.6]) K.sconce(x, 2.3, x % 3 < 1.5 ? 13.98 : 11.02, x % 3 < 1.5 ? PI : 0, 1.4); for (const [x, on] of [[13.6, 1], [26.6, 0], [39.6, 1]]) console_(x, 11.30, 0, on); for (const [x, z, a] of [[11, 13.98, PI], [27.5, 13.98, PI], [40, 13.98, PI], [23.4, 11.02, 0], [36.8, 11.02, 0]]) K.painting(x, 2.25, z, a, 0.8, 1.05); bust(2.7, 12.5, PI / 2); bust(52.3, 12.5, -PI / 2);
      const room = (x0, x1, c, side) => { const cx = (x0 + x1) / 2; K.mat(cx - 2.6, 2.6, cx + 2.6, 7.6, Object.assign({}, red, { tint: c === green ? [0.6, 0.85, 0.65] : c === blue ? [0.6, 0.7, 1.05] : G })); K.fourposter(cx, 2.35, 0, c); for (const s of [-1, 1]) { K.table(cx + s * 1.35, 1.45, 0, 0.55, 0.45, 0.62); K.candle(cx + s * 1.35, 0.62, 1.45, 1, s === side ? 1.6 : 1.0); } K.wardrobe(side > 0 ? x1 - 0.38 : x0 + 0.38, 7.9, side > 0 ? -PI / 2 : PI / 2, 1.7, 2.3, pick([0, 0.9, 1.2])); K.dresser(side > 0 ? x0 + 0.32 : x1 - 0.32, 7.6, side > 0 ? PI / 2 : -PI / 2, 1.3, 1); K.painting(cx, 2.75, 1.02, 0, 1.1, 0.8); };
      room(2, 13, dkred, -1); room(14, 26, green, 1); room(40, 53, blue, -1); win(3.6, 1.02, 0, 1.3, 2.1, 0.8, dkred); win(11.4, 1.02, 0, 1.3, 2.1, 0.8, dkred); win(16.0, 1.02, 0, 1.3, 2.1, 0.8, green); win(24.0, 1.02, 0, 1.3, 2.1, 0.8, green); win(42.4, 1.02, 0, 1.3, 2.1, 0.8, blue); win(50.8, 1.02, 0, 1.3, 2.1, 0.8, blue); screen(11.2, 8.6, 0.5, [0.24, 0.16, 0.10]); K.armchair(3.4, 8.9, 2.2, dkred); K.armchair(15.0, 8.8, 2.4, green); screen(43.4, 8.4, -0.5, [0.12, 0.14, 0.22]); K.armchair(51.8, 4.2, -1.8, blue); K.chair(9.8, 8.8, 2.6);
      // the bath room between them
      { const w = { lay: T.plastic, kind: 'stone', tint: [0.84, 0.84, 0.80], scale: 0.5 }, t = L(33, 4.0, PI / 2); K.mat(27, 1, 39, 10, { lay: T.lino, tint: [0.8, 0.84, 0.84], scale: 0.25 }, 0.004); for (const s of [-1, 1]) { t.b(0, 0.38, s * 0.36, 1.7, 0.50, 0.08, w); t.b(s * 0.86, 0.38, 0, 0.08, 0.50, 0.80, w); for (const v of [-1, 1]) t.c([s * 0.68, 0, v * 0.28], [s * 0.68, 0.16, v * 0.28], 0.035, 0.06, brass); } t.b(0, 0.17, 0, 1.7, 0.08, 0.76, w); t.b(0, 0.50, 0, 1.62, 0.01, 0.66, { lay: T.flat, kind: 'stone', tint: [0.09, 0.012, 0.010] }); t.c([0.98, 0, 0], [0.98, 0.92, 0], 0.02, 0.02, brass); t.c([0.98, 0.92, 0], [0.74, 0.88, 0], 0.02, 0.025, brass); K.curtain(31.2, 2.6, 31.2, 5.6, 0.15, 2.4, cloth([0.62, 0.60, 0.54])); K.cone([31.2, 2.44, 2.4], [31.2, 2.44, 5.8], 0.014, 0.014, brass); for (const z of [2.5, 5.7]) K.cone([31.2, 2.44, z], [31.2, 3.6, z], 0.01, 0.01, brass);
        for (const x of [28.4, 37.6]) { const s = L(x, 1.35, 0); s.c([0, 0, 0], [0, 0.72, 0], 0.13, 0.10, w); s.b(0, 0.80, 0, 0.72, 0.18, 0.52, w); s.b(0, 1.65, -0.30, 0.62, 0.92, 0.03, brass); s.b(0, 1.65, -0.28, 0.54, 0.84, 0.012, { lay: T.flat, kind: 'glass', tint: [0.10, 0.12, 0.13] }); } K.sconce(29.4, 2.0, 1.02, 0, 2.0); K.sconce(36.6, 2.0, 1.02, 0, 2.0); K.wardrobe(27.40, 8.2, PI / 2, 1.6, 2.2, 1.2); K.dresser(38.68, 8.0, -PI / 2, 1.3, 1); win(33, 1.02, 0, 1.6, 1.6, 1.5, green); K.draped(36.2, 8.9, 0.1, 1.5, 0.8, 0.8); K.bulb(33, 2.9, 6.0, [1, 0.84, 0.6], 3.0, 0.06, 3.6); }
    }
    // ================= the sewers =================
    sewersMap(K, m) {
      K.at(m); const { B, L, r, pick, met, wood, pla, stone, iron, steel } = K, W = this, PI = Math.PI, G = [1, 1, 1], old = stone([0.66, 0.68, 0.60]), slab = stone([0.50, 0.53, 0.46]), rust = met([0.62, 0.44, 0.34], { lay: T.rust }), amb = [1, 0.66, 0.30], pale = [0.76, 1, 0.80], cold = [0.62, 0.80, 1];
      for (const q of m.rooms.slice(0, 6)) K.water(q, 0.085, [0.030, 0.048, 0.032], 'sewers'); K.water(m.rooms[8], 0.085, [0.030, 0.048, 0.032], 'sewers'); for (const d of m.doors) if (!d[5]) K.water(d, 0.085, [0.030, 0.048, 0.032], 'sewers');
      const o = m.o, solid = (x, z) => !W.open(W.at(o[0] + x, o[1] + z));
      // arches: a rib every few metres, wherever there is wall on both sides
      const rib = (x, z, ax, a, b, h) => { const k = old; if (ax === 'x') { if (!solid(x - 0.3, a - 0.5) || !solid(x + 0.3, a - 0.5) || !solid(x - 0.3, b + 0.5) || !solid(x + 0.3, b + 0.5)) return; B(x - 0.22, 0, a, x + 0.22, h, a + 0.16, k); B(x - 0.22, 0, b - 0.16, x + 0.22, h, b, k); B(x - 0.22, h - 0.30, a, x + 0.22, h, b, k); for (const [p, q] of [[a + 0.16, 1], [b - 0.16, -1]]) K.beam([x, h - 1.05, p], [x, h - 0.26, p + q * 0.85], 0.44, 0.16, k); } else { if (!solid(a - 0.5, z - 0.3) || !solid(a - 0.5, z + 0.3) || !solid(b + 0.5, z - 0.3) || !solid(b + 0.5, z + 0.3)) return; B(a, 0, z - 0.22, a + 0.16, h, z + 0.22, k); B(b - 0.16, 0, z - 0.22, b, h, z + 0.22, k); B(a, h - 0.30, z - 0.22, b, h, z + 0.22, k); for (const [p, q] of [[a + 0.16, 1], [b - 0.16, -1]]) K.beam([p, h - 1.05, z], [p + q * 0.85, h - 0.26, z], 0.44, 0.16, k); } };
      for (let z = 2.5; z < 48; z += 3.6) rib(0, z, 'z', 18, 24, 5); for (let z = 5.6; z < 45; z += 3.6) { rib(0, z, 'z', 2, 7, 3.8); rib(0, z, 'z', 34, 39, 3.8); } for (let x = 3.6; x < 39; x += 3.6) { rib(x, 0, 'x', 4, 9, 3.8); rib(x, 0, 'x', 40, 45, 3.8); rib(x, 0, 'x', 22, 27, 3.8); }
      // a ledge along the wall to keep your feet dry, broken here and there
      const ledge = (x0, z0, x1, z1) => { const lx = x1 - x0 > z1 - z0, n = Math.round((lx ? x1 - x0 : z1 - z0) / 1.6); for (let i = 0; i < n; i++) { if (W.rand() < 0.14) { K.rubble(lx ? x0 + (i + 0.5) * 1.6 : (x0 + x1) / 2, lx ? (z0 + z1) / 2 : z0 + (i + 0.5) * 1.6, 5, 0.6, { tint: [0.5, 0.52, 0.46] }); continue; } const a = lx ? x0 + i * ((x1 - x0) / n) : x0, b = lx ? z0 : z0 + i * ((z1 - z0) / n); B(a, 0, b, lx ? a + (x1 - x0) / n - 0.02 : x1, 0.24 + r(-0.012, 0.012), lx ? z1 : b + (z1 - z0) / n - 0.02, slab); } };
      ledge(18.02, 1.2, 18.72, 3.8); ledge(23.28, 9.4, 23.98, 14.4); ledge(23.28, 18.6, 23.98, 21.8); ledge(18.02, 34.6, 18.72, 39.8); ledge(23.28, 28, 23.98, 31.6); ledge(18.02, 45.4, 18.72, 48.8); ledge(23.28, 45.4, 23.98, 48.8); ledge(2.02, 9.2, 2.70, 39.8); ledge(38.32, 9.2, 38.98, 39.8); ledge(8.4, 4.02, 17.6, 4.68); ledge(24.6, 4.02, 38.0, 4.68); ledge(8.0, 44.32, 17.8, 44.98); ledge(24.4, 44.32, 33.6, 44.98); ledge(7.6, 22.02, 11.6, 22.66); ledge(24.4, 26.34, 27.8, 26.98); ledge(30.4, 26.34, 33.8, 26.98);
      // pipes
      for (const [a, b, k] of [[[18.35, 4.1, 1], [18.35, 4.1, 49], 0.17], [[18.32, 3.72, 1], [18.32, 3.72, 49], 0.09], [[23.66, 4.0, 1], [23.66, 4.0, 49], 0.22], [[2.3, 3.0, 9], [2.3, 3.0, 40], 0.14], [[6.72, 2.9, 4], [6.72, 2.9, 45], 0.11], [[34.3, 3.0, 4], [34.3, 3.0, 45], 0.16], [[38.7, 2.5, 9], [38.7, 2.5, 40], 0.11], [[7, 3.1, 8.68], [34, 3.1, 8.68], 0.15], [[7, 3.1, 40.32], [34, 3.1, 40.32], 0.15], [[7, 3.05, 26.7], [18, 3.05, 26.7], 0.12], [[24, 3.05, 22.3], [34, 3.05, 22.3], 0.16]]) K.pipe(a, b, k); for (const [x, z, h] of [[18.35, 12.0, 4.1], [23.66, 36.2, 4.0], [2.3, 20.4, 3.0], [38.7, 30.6, 2.5], [34.3, 24.6, 3.0]]) { K.pipe([x, 0, z], [x, h, z], 0.12); K.valve(x + (x < 20 || (x > 30 && x < 36) ? 0.12 : -0.12), 1.35, z, x < 20 || (x > 30 && x < 36) ? PI / 2 : -PI / 2, 0.24); }
      // mouths of side drains: a ring of stone, a dark hole with bars, a stain
      const drain = (x, y, z, a, k) => { const t = L(x, z, a, y); W.cone(t.p(0, 0, -0.02), t.p(0, 0, 0.14), k * 1.28, k * 1.22, Object.assign({ seg: 18 }, old)); W.cone(t.p(0, 0, 0.141), t.p(0, 0, 0.146), k, k, { lay: T.flat, kind: 'stone', tint: [0.004, 0.006, 0.005], seg: 18 }); for (let i = -2; i <= 2; i++) { const u = i * k * 0.36, h = Math.sqrt(Math.max(0.01, k * k - u * u)); t.c([u, -h, 0.17], [u, h, 0.17], 0.018, 0.018, Object.assign({ seg: 6 }, rust)); } if (y > k + 0.2) { t.b(0, (-k - y) / 2, 0.012, k * 0.9, y - k, 0.02, { lay: T.flat, kind: 'stone', tint: [0.030, 0.042, 0.026], solid: false }); t.b(0, (-k - y) / 2, 0.028, k * 0.25, y - k, 0.02, { lay: T.flat, kind: 'glass', tint: [0.35, 0.5, 0.42], solid: false }); } };
      drain(18.0, 1.0, 20.0, PI / 2, 0.55); drain(24.0, 1.5, 38.4, -PI / 2, 0.5); drain(21, 1.6, 1.02, 0, 0.9); drain(21, 1.6, 48.98, PI, 0.9); drain(2.0, 1.1, 24.6, PI / 2, 0.6); drain(39.0, 1.1, 17.4, -PI / 2, 0.6); drain(39.0, 1.1, 37.0, -PI / 2, 0.6); drain(28.6, 1.2, 4.0, 0, 0.55); drain(12.6, 1.2, 45.0, PI, 0.55);
      // rails and gratings over the middle canal
      for (const z of [11.6, 29.4, 36.6]) { B(18, 2.80, z - 0.5, 24, 2.86, z + 0.5, met([0.8, 0.8, 0.8], { lay: T.grate, scale: 0.5 })); for (const e of [-0.48, 0.48]) { B(18, 2.70, z + e - 0.03, 24, 2.86, z + e + 0.03, rust); K.cone([18, 3.62, z + e], [24, 3.62, z + e], 0.02, 0.02, Object.assign({ seg: 6 }, rust)); for (const x of [18.1, 19.6, 21, 22.4, 23.9]) K.cone([x, 2.86, z + e], [x, 3.62, z + e], 0.018, 0.018, Object.assign({ seg: 6 }, rust)); } }
      // up to the street: a shaft of light, a ladder nobody has come down for years
      for (const [x, z, h, a] of [[21, 5.4, 5, 0], [21, 43.2, 5, 0], [4.4, 14.2, 3.8, 0], [36.6, 21.4, 3.8, 0], [4.4, 34.2, 3.8, 0]]) { K.cone([x, h - 0.06, z], [x, h, z], 0.48, 0.48, Object.assign({ seg: 18 }, iron)); K.cone([x, h - 0.075, z], [x, h - 0.06, z], 0.40, 0.40, K.glow([0.40, 0.56, 0.78], { seg: 18 })); for (let i = -3; i <= 3; i++) K.beam([x + i * 0.11, h - 0.08, z - 0.4], [x + i * 0.11, h - 0.08, z + 0.4], 0.02, 0.02, iron); K.lamp(x, h - 0.5, z, cold, h > 4 ? 6.5 : 4.2, [0.16, 0, 0]); void a; }
      K.ladder(18.02, 5.4, PI / 2, 0, 5); K.ladder(2.02, 14.2, PI / 2, 0, 3.8); K.ladder(38.98, 21.4, -PI / 2, 0, 3.8);
      for (const [x, y, z, a, on] of [[18.02, 2.6, 8.6, PI / 2, 0], [23.98, 2.6, 16.6, -PI / 2, 1], [18.02, 2.6, 24.6, PI / 2, 1], [23.98, 2.6, 33.4, -PI / 2, 1], [18.02, 2.6, 41.0, PI / 2, 1], [23.98, 2.6, 47.2, -PI / 2, 1], [18.02, 2.6, 2.0, PI / 2, 1], [2.02, 2.2, 7.0, PI / 2, 1], [6.98, 2.2, 20.6, -PI / 2, 1], [2.02, 2.2, 28.6, PI / 2, 1], [6.98, 2.2, 38.8, -PI / 2, 1], [2.02, 2.2, 43.4, PI / 2, 1], [34.02, 2.2, 10.6, PI / 2, 1], [38.98, 2.2, 14.0, -PI / 2, 0], [34.02, 2.2, 30.0, PI / 2, 1], [38.98, 2.2, 34.0, -PI / 2, 1], [38.98, 2.2, 43.4, -PI / 2, 1], [38.98, 2.2, 6.0, -PI / 2, 1], [10.0, 2.2, 8.98, PI, 1], [15.6, 2.2, 4.02, 0, 1], [26.4, 2.2, 8.98, PI, 1], [32.2, 2.2, 4.02, 0, 1], [9.8, 2.2, 40.02, 0, 1], [16.4, 2.2, 44.98, PI, 1], [26.2, 2.2, 40.02, 0, 1], [32.0, 2.2, 44.98, PI, 1], [9.2, 2.2, 22.02, 0, 1], [16.6, 2.2, 26.98, PI, 1], [26.0, 2.2, 26.98, PI, 1], [32.4, 2.2, 22.02, 0, 1]]) K.cage(x, y, z, a, pick([amb, amb, pale]), 2.3, on);
      const heap = (x, z) => { K.barrel(x, z, 0, met([0.44, 0.38, 0.20])); K.crate(x + 0.8, z + 0.2, r(0.6, 0.85)); if (W.rand() < 0.6) K.crate(x + 0.7, z - 0.55, 0.55); K.rubble(x + 0.3, z, 4, 0.8); }; heap(19.0, 27.8); heap(22.4, 39.6); heap(20.0, 13.6); heap(5.4, 10.4); heap(3.4, 38.0); heap(36.8, 26.0); heap(37.0, 39.2); heap(10.0, 7.6); heap(27.0, 43.6); heap(29.6, 23.6); heap(13.6, 42.0); heap(35.4, 16.0); for (const [x, z] of [[21.6, 21], [20.4, 32.2], [4.6, 26.4], [36.6, 11.2], [15.2, 24.6], [31.2, 42.6], [30.4, 6.4]]) { K.barrel(x, z, 0, met([0.24, 0.32, 0.30])); K.barrel(x + 0.65, z + 0.2, 0, met([0.44, 0.38, 0.20])); } for (let i = 0; i < 26; i++) { const x = r(3, 38), z = pick([r(5, 8), r(41, 44), r(23, 26)]); K.beam([x, 0.10, z], [x + r(-1, 1), 0.10, z + r(-0.5, 0.5)], 0.14, 0.03, wood([0.30, 0.25, 0.20], { solid: false })); }

      // ---------- pump room
      { for (const z of [12.6, 17.4]) { const t = L(12.4, z, 0), g = met([0.16, 0.34, 0.26]); t.b(0, 0.14, 0, 3.4, 0.28, 1.5, slab); t.c([-1.2, 0.95, 0], [0.5, 0.95, 0], 0.62, 0.62, Object.assign({ seg: 18 }, g)); for (const u of [-1.25, -0.4, 0.5]) t.c([u - 0.05, 0.95, 0], [u + 0.05, 0.95, 0], 0.70, 0.70, Object.assign({ seg: 18 }, met([0.12, 0.24, 0.19]))); t.c([0.5, 0.95, 0], [1.1, 0.95, 0], 0.30, 0.24, Object.assign({ seg: 12 }, iron)); t.b(1.3, 0.70, 0, 0.5, 0.86, 0.8, g); t.c([-0.4, 1.5, 0], [-0.4, 4.98, 0], 0.24, 0.24, Object.assign({ seg: 14 }, rust)); t.b(-0.4, 1.62, 0, 0.62, 0.10, 0.62, iron); for (const v of [-0.4, 0.4]) t.b(-0.4, 0.32, v, 2.0, 0.12, 0.12, iron); K.valve(12.0, 2.2, z + 0.26, 0, 0.28); } const t = L(8.35, 15.2, PI / 2); void t; const p = L(16.72, 18.8, -PI / 2); p.b(0, 1.1, 0, 1.6, 2.2, 0.5, met([0.42, 0.46, 0.46])); for (let i = 0; i < 6; i++) { W.cone(p.p(-0.5 + (i % 3) * 0.5, 1.75 - ((i / 3) | 0) * 0.42, 0.25), p.p(-0.5 + (i % 3) * 0.5, 1.75 - ((i / 3) | 0) * 0.42, 0.27), 0.13, 0.13, pla([0.84, 0.82, 0.70], { seg: 16 })); } for (let i = 0; i < 8; i++) p.b(-0.6 + i * 0.17, 0.92, 0.27, 0.07, 0.07, 0.04, K.glow(pick([[0.9, 0.1, 0.05], [0.1, 0.8, 0.2], [0.05, 0.05, 0.05]]))); p.lamp(0, 1.4, 0.7, [0.6, 1, 0.6], 0.9);
        K.tube(12.5, 5, 15.5, 'x', pale, 6.5, 1, 0.75); K.tube(12.5, 5, 11.4, 'x', pale, 4.5, 2, 0.75); K.shelf(8.42, 19.0, PI / 2, 2.2, 2.0, 0.6); K.locker(14.4, 10.30, 0, 3, [0.32, 0.40, 0.36], 1); K.crate(16.4, 11.2, 0.8, 0, 0.1); K.barrel(16.3, 12.2); K.barrel(8.6, 11.0); K.barrel(8.6, 11.7); K.barrel(9.2, 11.2); }
      // ---------- the filter beds: tanks of black water
      { for (const [x, z] of [[27.4, 12.6], [30.8, 12.6], [27.4, 18.6], [30.8, 18.6]]) { const t = L(x, z, 0), h = 1.5; t.c([0, 0, 0], [0, h, 0], 1.05, 1.05, Object.assign({ seg: 20 }, rust)); for (const y of [0.1, 0.75, 1.44]) t.c([0, y, 0], [0, y + 0.08, 0], 1.10, 1.10, Object.assign({ seg: 20 }, met([0.30, 0.31, 0.30]))); W.cone(t.p(0, h + 0.021, 0), t.p(0, h + 0.024, 0), 0.98, 0.98, { lay: T.flat, kind: 'stone', tint: [0.012, 0.020, 0.012], seg: 20 }); t.c([0, h - 0.2, 0], [0, 4.98, 0], 0.10, 0.10, Object.assign({ seg: 10 }, rust)); } K.pipe([25.1, 3.4, 15.6], [32.9, 3.4, 15.6], 0.18); for (const x of [27.4, 30.8]) K.pipe([x, 3.4, 12.6], [x, 3.4, 18.6], 0.12); K.valve(29.1, 1.5, 20.98, PI, 0.3); K.tube(29.1, 5, 13.0, 'x', pale, 5.5, 1, 0.75); K.tube(29.1, 5, 18.2, 'x', pale, 5.5, 1, 0.75); K.shelf(32.55, 16.4, -PI / 2, 1.9, 2.0, 0.6); K.crate(25.7, 20.2, 0.8); K.crate(25.6, 11.0, 0.7); K.card(32.3, 20.3, 0.5); K.paper(29, 15); K.paper(29.6, 16.2); }
      // ---------- the cistern: a wood of columns standing in the dark
      for (const x of [10, 12.5, 15]) for (const z of [30, 33.5, 37]) K.column(x, z, 6, 0.32, { lay: T.stone, kind: 'stone', tint: [0.72, 0.76, 0.66], scale: 0.5 }); K.lamp(12.5, 5.4, 31.8, cold, 5, [0.2, 0, 0]); K.cage(8.02, 2.6, 30.4, PI / 2, amb, 2.6); K.cage(16.98, 2.6, 37.2, -PI / 2, amb, 2.6); K.cage(8.02, 2.6, 37.4, PI / 2, pale, 1.8); K.barrel(8.8, 38.2, 0, met([0.24, 0.32, 0.30])); K.barrel(16.2, 28.9, 0, met([0.44, 0.38, 0.20])); for (const [x, z] of [[11.2, 34.8], [13.8, 36.0]]) K.beam([x, 0.12, z], [x + 1.6, 0.16, z + 0.5], 0.20, 0.05, wood([0.32, 0.27, 0.21]));
      // ---------- the keeper's room
      { K.desk(26.2, 36.6, PI / 2); K.monitor(26.2, 36.2, PI / 2 - 0.2, 0.77, [0.30, 0.9, 0.42]); K.monitor(26.2, 37.1, PI / 2 + 0.2, 0.77, null); K.stool(27.2, 36.6); K.locker(31.0, 38.68, PI, 4, [0.32, 0.40, 0.36], 2); K.shelf(32.52, 30.6, -PI / 2, 2.2, 2.1, 0.75); K.desk(26.6, 28.9, 0, [0.44, 0.40, 0.34]); const t = L(31.8, 36.8, -PI / 2); t.b(0, 0.28, 0, 2.0, 0.10, 0.82, met([0.4, 0.42, 0.42])); for (const s of [-0.9, 0.9]) for (const v of [-0.35, 0.35]) t.c([s, 0, v], [s, 0.5, v], 0.02, 0.02, steel); t.b(0, 0.40, 0, 1.9, 0.15, 0.78, K.cloth([0.42, 0.40, 0.34])); t.b(-0.74, 0.51, 0, 0.36, 0.10, 0.56, K.cloth([0.6, 0.58, 0.5])); K.tube(29, 4, 33.5, 'z', [1, 0.86, 0.62], 5, 1, 0.75); K.sign('CONTROL', 29.0, 2.6, 28.02, 0, 1, 1.0, 0.2); K.crate(32.2, 33.4, 0.7, 0, 0.3); K.card(28.4, 38.3, 0.5); K.paper(28, 34); K.paper(29.6, 35.4); K.chair(27.6, 29.8, PI + 0.4, met([0.4, 0.42, 0.42]), [0.10, 0.10, 0.11]); }
      for (const [t, x, y, z, nx, nz] of [['EXIT', 21, 3.4, 48.98, 0, -1], ['NORTH CANAL', 21, 3.4, 1.02, 0, 1], ['PUMPS', 17.98, 0, 0, 0, 0]]) if (y) K.sign(t, x, y, z, nx, nz, t.length * 0.16 + 0.3, 0.28);
    }
    // ================= the hospital =================
    hospitalMap(K, m) {
      K.at(m); const { B, L, r, pick, met, wood, pla, cloth, stone, iron, steel, oak } = K, W = this, PI = Math.PI, G = [1, 1, 1], white = met([0.86, 0.88, 0.86]), green = [0.10, 0.24, 0.20], sheet = [0.74, 0.76, 0.72], tube = [0.86, 1, 0.94], cool = [0.72, 0.90, 1];
      for (const q of m.rooms) { K.trim(q, 0, 0.12, 0.03, pla([0.24, 0.30, 0.29])); if (q[5] === 'hospital') K.trim(q, 0.86, 0.98, 0.06, wood([0.42, 0.32, 0.24])); K.trim(q, q[4] - 0.06, q[4], 0.04, met([0.5, 0.54, 0.52])); }
      // doorways: a steel frame, and one leaf of a swing door hanging open
      m.doors.forEach((d, i) => { K.frame(d, 2.9, met([0.46, 0.54, 0.53]), 0.05, 0.03); const o = m.o, lx = d[2] - d[0] === d[3] - d[1] ? K.northsouth(d) : d[2] - d[0] > d[3] - d[1] || d[3] - d[1] <= 1, w = lx ? d[2] - d[0] : d[3] - d[1]; if (w > 2.4 && i % 2) return; const k = w > 2.4 ? 1.2 : 0.96, cx = d[0] - o[0], cz = d[1] - o[1], a = r(1.35, 1.62), t = lx ? L(cx + 0.06, i % 3 ? d[3] - o[1] : cz, i % 3 ? -a : a) : L(i % 3 ? d[2] - o[0] : cx, cz + 0.06, i % 3 ? -PI / 2 + a : -PI / 2 - a); t.b(k / 2, 1.28, 0, k, 2.5, 0.045, met([0.40, 0.56, 0.54])); t.b(k / 2, 1.75, 0, k * 0.46, 0.55, 0.05, { lay: T.flat, kind: 'glass', tint: [0.05, 0.07, 0.07] }); t.b(k / 2, 0.24, 0, k * 0.96, 0.36, 0.052, steel); t.b(k - 0.12, 1.05, 0, 0.03, 0.36, 0.13, steel); });
      // ---------- what wards are made of
      const bed = (x, z, a, state = 0) => { const t = L(x, z, a), w = 0.92, l = 2.02; for (const s of [-1, 1]) { t.c([s * w / 2, 0.46, -l / 2], [s * w / 2, 0.46, l / 2], 0.022, 0.022, white); for (const v of [-1, 1]) { t.c([s * w / 2, 0.06, v * l / 2], [s * w / 2, v < 0 ? 1.12 : 0.86, v * l / 2], 0.022, 0.022, white); t.c([s * w / 2 - 0.02, 0.05, v * l / 2], [s * w / 2 + 0.02, 0.05, v * l / 2], 0.05, 0.05, Object.assign({ seg: 8 }, iron)); } } for (const [v, h] of [[-1, 1.10], [-1, 0.84], [1, 0.84]]) t.c([-w / 2, h, v * l / 2], [w / 2, h, v * l / 2], 0.02, 0.02, white); for (const v of [-1, 1]) for (let i = -2; i <= 2; i++) t.c([i * 0.16, 0.48, v * l / 2], [i * 0.16, v < 0 ? 1.10 : 0.84, v * l / 2], 0.010, 0.010, Object.assign({}, white, { seg: 5 })); t.b(0, 0.50, 0, w - 0.06, 0.05, l - 0.06, met([0.4, 0.44, 0.44])); if (state < 3) t.b(0, 0.60, 0, w - 0.08, 0.15, l - 0.08, cloth([0.66, 0.66, 0.58])); if (state === 0) { t.b(0, 0.655, 0.20, w, 0.06, l - 0.55, cloth(sheet)); for (const s of [-1, 1]) t.b(s * w / 2, 0.52, 0.20, 0.03, 0.28, l - 0.55, cloth(sheet)); t.b(0, 0.73, -0.78, 0.62, 0.12, 0.36, cloth([0.80, 0.80, 0.75])); } if (state === 1) { t.b(0.1, 0.72, 0.1, 0.5, 0.14, 1.2, cloth(sheet), M.qyaw(0.2)); t.b(0, 0.682, -0.2, 0.5, 0.004, 0.8, { lay: T.flat, kind: 'fabric', tint: [0.10, 0.012, 0.008], solid: false }); } if (state === 2) { t.b(0, 0.76, 0.05, 0.46, 0.24, 1.6, cloth(sheet)); W.ball(t.p(0, 0.80, -0.78), 0.15, Object.assign({ detail: 2, smooth: 1 }, cloth(sheet))); } return t; };
      const drip = (x, z) => { const t = L(x, z, r(0, 6)); for (let i = 0; i < 5; i++) { const p = i * 1.2566; t.c([0, 0.08, 0], [Math.cos(p) * 0.26, 0.05, Math.sin(p) * 0.26], 0.014, 0.012, Object.assign({}, steel, { seg: 5 })); } t.c([0, 0.05, 0], [0, 1.85, 0], 0.012, 0.012, Object.assign({}, steel, { seg: 6 })); t.c([-0.14, 1.85, 0], [0.14, 1.85, 0], 0.009, 0.009, Object.assign({}, steel, { seg: 5 })); t.b(0.13, 1.68, 0, 0.12, 0.24, 0.04, { lay: T.flat, kind: 'glass', tint: [0.6, 0.5, 0.3] }); };
      const side = (x, z, a) => { const t = L(x, z, a); t.b(0, 0.40, 0, 0.44, 0.74, 0.40, white); t.b(0, 0.79, 0, 0.48, 0.03, 0.44, pla([0.7, 0.7, 0.64])); t.b(0, 0.58, 0.205, 0.38, 0.20, 0.015, met([0.70, 0.74, 0.72])); t.b(0, 0.58, 0.22, 0.12, 0.016, 0.02, iron); };
      const rail = (x0, z0, x1, z1, h) => { K.cone([x0, 2.35, z0], [x1, 2.35, z1], 0.014, 0.014, Object.assign({}, steel, { seg: 6 })); for (const [x, z] of [[x0, z0], [x1, z1]]) K.cone([x, 2.35, z], [x, h, z], 0.010, 0.010, Object.assign({}, steel, { seg: 5 })); }, cur = (x0, z0, x1, z1, k, h = 3.6) => { rail(x0, z0, x1, z1, h); const n = [x0 + (x1 - x0) * k, z0 + (z1 - z0) * k]; if (k > 0.05) K.curtain(x0, z0, n[0], n[1], 0.32, 2.34, cloth([0.46, 0.62, 0.58])); };
      const gurney = (x, z, a, body) => { const t = L(x, z, a); t.b(0, 0.78, 0, 0.62, 0.05, 1.9, steel); t.b(0, 0.84, 0, 0.58, 0.08, 1.85, cloth([0.10, 0.12, 0.13])); for (const s of [-1, 1]) { for (const v of [-1, 1]) { t.c([s * 0.26, 0.10, v * 0.76], [s * 0.26, 0.78, v * 0.76], 0.016, 0.016, steel); t.c([s * 0.26 - 0.015, 0.07, v * 0.76], [s * 0.26 + 0.015, 0.07, v * 0.76], 0.07, 0.07, Object.assign({ seg: 10 }, iron)); } t.c([s * 0.34, 1.0, -0.6], [s * 0.34, 1.0, 0.6], 0.014, 0.014, steel); for (const v of [-0.6, 0.6]) t.c([s * 0.34, 0.8, v], [s * 0.34, 1.0, v], 0.012, 0.012, steel); } t.b(0, 0.28, 0, 0.54, 0.03, 1.5, steel); if (body) { t.b(0, 0.99, 0.1, 0.44, 0.22, 1.5, cloth(sheet)); W.ball(t.p(0, 1.02, -0.72), 0.14, Object.assign({ detail: 2, smooth: 1 }, cloth(sheet))); t.b(0, 1.102, -0.05, 0.24, 0.004, 0.36, { lay: T.flat, kind: 'fabric', tint: [0.09, 0.010, 0.007], solid: false }); } };
      const wheelchair = (x, z, a) => { const t = L(x, z, a), k = cloth([0.09, 0.09, 0.11]); t.b(0, 0.48, 0, 0.42, 0.04, 0.42, k); t.b(0, 0.78, -0.20, 0.42, 0.48, 0.03, k, M.qaxis([1, 0, 0], -0.1)); for (const s of [-1, 1]) { const u = s * 0.27, n = 14; for (let i = 0; i < n; i++) { const p = (i / n) * 6.283, q = ((i + 1) / n) * 6.283; t.c([u, 0.30 + Math.sin(p) * 0.29, -0.06 + Math.cos(p) * 0.29], [u, 0.30 + Math.sin(q) * 0.29, -0.06 + Math.cos(q) * 0.29], 0.016, 0.016, Object.assign({}, iron, { seg: 5 })); } for (let i = 0; i < 4; i++) { const p = i * 0.785; t.c([u, 0.30 + Math.sin(p) * 0.28, -0.06 + Math.cos(p) * 0.28], [u, 0.30 - Math.sin(p) * 0.28, -0.06 - Math.cos(p) * 0.28], 0.005, 0.005, Object.assign({}, steel, { seg: 4, solid: false })); } t.c([u, 0.10, 0.34], [u + s * 0.03, 0.10, 0.34], 0.09, 0.09, Object.assign({ seg: 10 }, iron)); t.c([s * 0.23, 0.48, -0.20], [s * 0.23, 1.02, -0.27], 0.014, 0.014, steel); t.c([s * 0.23, 1.0, -0.27], [s * 0.23, 0.98, -0.40], 0.018, 0.018, iron); t.b(s * 0.24, 0.70, 0, 0.05, 0.03, 0.34, iron); t.c([s * 0.24, 0.48, 0.20], [s * 0.20, 0.12, 0.42], 0.013, 0.013, steel); t.b(s * 0.12, 0.12, 0.45, 0.16, 0.02, 0.16, steel); } };
      const cabinet = (x, z, a, w = 1.2, h = 1.9, glass = 1) => { const t = L(x, z, a); t.b(0, h / 2, -0.19, w, h, 0.03, white); for (const s of [-1, 1]) t.b(s * (w / 2 - 0.015), h / 2, 0, 0.03, h, 0.4, white); for (let i = 0; i <= 4; i++) t.b(0, 0.05 + (i * (h - 0.08)) / 4, 0, w, 0.03, 0.38, white); for (let i = 0; i < 4; i++) for (let u = -w / 2 + 0.12; u < w / 2 - 0.08; u += r(0.11, 0.24)) { const y = 0.07 + (i * (h - 0.08)) / 4, k = r(0.09, 0.20); if (W.rand() < 0.35) continue; t.c([u, y, 0], [u, y + k, 0], 0.036, 0.036, pick([{ lay: T.flat, kind: 'glass', tint: [0.6, 0.32, 0.10], seg: 7 }, { lay: T.flat, kind: 'glass', tint: [0.4, 0.66, 0.60], seg: 7 }, pla([0.8, 0.8, 0.76], { seg: 7 })])); } if (glass) for (const s of [-1, 1]) { t.b(s * w / 4, h / 2, 0.195, w / 2 - 0.02, h - 0.06, 0.012, { lay: T.flat, kind: 'glass', tint: [0.6, 0.76, 0.76] }); t.b(s * 0.03, h / 2, 0.21, 0.02, 0.24, 0.02, steel); } };
      const bench = (x, z, a, n = 3) => { const t = L(x, z, a); t.b(0, 0.36, 0, n * 0.56, 0.05, 0.06, iron); for (const s of [-1, 1]) { t.b(s * (n * 0.28 - 0.12), 0.18, 0, 0.05, 0.36, 0.05, iron); t.b(s * (n * 0.28 - 0.12), 0.015, 0, 0.06, 0.03, 0.5, iron); } for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 0.56; t.b(u, 0.42, 0.03, 0.48, 0.04, 0.44, pla([0.62, 0.36, 0.14])); t.b(u, 0.70, -0.21, 0.48, 0.48, 0.035, pla([0.62, 0.36, 0.14]), M.qaxis([1, 0, 0], -0.15)); } };
      const sink = (x, z, a) => { const t = L(x, z, a), w = { lay: T.plastic, kind: 'stone', tint: [0.86, 0.87, 0.84], scale: 0.5 }; t.b(0, 0.80, 0.24, 0.56, 0.16, 0.44, w); t.c([0, 0.30, 0.20], [0, 0.72, 0.22], 0.05, 0.08, w); t.c([0, 0.92, 0.06], [0, 1.02, 0.06], 0.02, 0.02, steel); t.c([0, 1.02, 0.06], [0, 1.0, 0.20], 0.016, 0.014, steel); t.b(0, 1.52, 0.03, 0.50, 0.66, 0.03, { lay: T.flat, kind: 'glass', tint: [0.09, 0.12, 0.12] }); };

      // ---------- the corridors
      const row = (x0, z0, x1, z1, n, st, c = tube, pw = 3.0) => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; K.tube(x0 + (x1 - x0) * t, 3.4, z0 + (z1 - z0) * t, x0 === x1 ? 'z' : 'x', c, pw, +st[i], 0.62); } }; row(2, 10, 39, 10, 6, '121011'); row(2, 40, 39, 40, 6, '110121'); row(4, 12, 4, 38, 4, '1201'); row(37, 12, 37, 38, 4, '1021'); row(20, 12, 20, 38, 4, '1121');
      gurney(9.6, 11.3, PI / 2, 1); gurney(24.4, 8.75, PI / 2 + 0.06); gurney(18.7, 27.6, 0.04, 1); gurney(5.3, 25.2, 0.03); gurney(35.8, 21.4, -0.05, 1); gurney(29.8, 41.2, PI / 2 - 0.05); wheelchair(15.8, 8.8, 0.7); wheelchair(21.3, 22.4, -1.9); wheelchair(2.8, 34.2, 1.2); wheelchair(38.2, 29.0, -1.0); wheelchair(33.4, 38.8, 2.4); bench(14.6, 41.55, PI, 4); bench(25.6, 38.45, 0, 3); bench(2.4, 14.6, PI / 2, 3); bench(38.6, 13.8, -PI / 2, 3); bench(18.4, 21.2, PI / 2, 3); bench(33.6, 11.55, PI, 3);
      for (const [x, z, a] of [[8.6, 8.42, 0], [38.62, 36.4, -PI / 2], [2.38, 21.2, PI / 2], [21.62, 13.4, -PI / 2]]) { const t = L(x, z, a); t.b(0, 0.55, 0, 0.86, 1.1, 0.5, met([0.5, 0.56, 0.55])); for (let i = 0; i < 3; i++) t.b(0, 0.24 + i * 0.31, 0.255, 0.76, 0.26, 0.012, met([0.6, 0.67, 0.66])); t.b(0, 1.11, 0, 0.9, 0.03, 0.54, steel); K.card(x, z, 0.3, 1.125); } for (const [x, z] of [[17.0, 11.4], [5.4, 13.4], [35.7, 26.4], [22.6, 41.4], [18.5, 36.8], [6.6, 38.6]]) { K.card(x, z, 0.5); K.card(x + 0.4, z - 0.1, 0.4); if (W.rand() < 0.6) K.card(x + 0.1, z, 0.4, 0.42); } for (const [x, z] of [[4.8, 18], [4, 30], [20.4, 16], [19.6, 31], [36.4, 24], [28, 10.4], [12, 39.6], [25, 39.8]]) for (let i = 0; i < 3; i++) K.paper(x + r(-0.8, 0.8), z + r(-0.8, 0.8)); drip(6.0, 31); drip(16.4, 11.4); drip(34.4, 38.6);
      const sg = (t, x, z, nx, nz, go) => K.sign(t, x, 2.98, z, nx, nz, t.length * 0.13 + 0.3, 0.24, go); sg('WARD A', 6.98, 18.5, -1, 0); sg('WARD B', 6.98, 31.5, -1, 0); sg('THEATRE', 22.02, 18.5, -1, 0); sg('MORGUE', 22.02, 30.5, -1, 0, 2); sg('PHARMACY', 7, 8.02, 0, 1); sg('X-RAY', 20, 8.02, 0, 1); sg('RECORDS', 32, 8.02, 0, 1); sg('EXIT', 2.02, 40, 1, 0, 1); sg('RECEPTION', 19.5, 41.98, 0, -1); sg('CANTEEN', 32, 41.98, 0, -1);

      // ---------- the two wards
      for (const [z0, k] of [[13, 0], [26, 1]]) { let n = 0; for (const s of [0, 1]) for (let i = 0; i < 4; i++) { const z = z0 + 1.5 + i * 2.75 - (s ? 0.0 : 0.0), x = s ? 15.7 : 8.3; if ((!s && z > z0 + 3.4 && z < z0 + 7.3) || (s && k === 0 && z < z0 + 5.4) || (s && k === 1 && z > z0 + 5.6 && z < z0 + 9.4)) { continue; } bed(x, z, s ? -PI / 2 : PI / 2, [0, 1, 2, 0, 3, 1, 0][n % 7]); side(s ? 16.6 : 7.4, z + 0.86, s ? -PI / 2 : PI / 2); if (n % 2) drip(s ? 16.5 : 7.5, z - 0.72); n++; } for (const [x, z, e] of [[8.9, 3.1, 0.9], [15.2, 3.1, 0.35], [8.9, 7.9, 0.5], [15.2, 7.9, 0.95]]) cur(x < 12 ? 7.05 : 16.95, z0 + z, x < 12 ? 9.9 : 14.2, z0 + z, e); cur(10.1, z0 + 0.4, 10.1, z0 + 3.0, k ? 0.9 : 0.4); cur(14.0, z0 + 8.2, 14.0, z0 + 10.8, k ? 0.3 : 0.9); for (const z of [2.6, 8.2]) for (const x of [9.4, 14.6]) K.tube(x, 3.6, z0 + z, 'x', cool, 3.4, (x > 10) === (z > 4) ? 2 : 1, 0.62); }
      cabinet(15.6, 13.24, 0, 1.2, 1.9); cabinet(9.6, 36.76, PI, 1.2, 1.9); wheelchair(12.4, 21.6, 0.4); K.stool(11.4, 29.4); K.desk(8.4, 26.6, 0, [0.6, 0.66, 0.64]); K.monitor(8.4, 26.5, 0, 0.77, null); K.chair(8.5, 27.6, PI, met([0.5, 0.54, 0.54]), [0.06, 0.12, 0.12]);
      // ---------- operating theatre
      { const t = L(28.5, 18.6, 0.05); t.c([0, 0, 0], [0, 0.08, 0], 0.42, 0.36, steel); t.c([0, 0.08, 0], [0, 0.78, 0], 0.13, 0.13, Object.assign({ seg: 12 }, steel)); t.b(0, 0.82, 0, 0.56, 0.06, 2.0, steel); t.b(0, 0.90, 0, 0.54, 0.10, 1.96, cloth([0.07, 0.12, 0.12])); for (const s of [-1, 1]) t.b(s * 0.62, 0.88, -0.35, 0.72, 0.06, 0.16, cloth([0.07, 0.12, 0.12])); t.b(0, 0.955, 0.1, 0.42, 0.005, 1.1, { lay: T.flat, kind: 'fabric', tint: [0.10, 0.010, 0.007], solid: false }); for (const [u, v] of [[-0.2, 0.92], [0.2, 0.92], [-0.9, -0.35], [0.9, -0.35]]) t.b(u, 0.92, v, 0.10, 0.09, 0.18, cloth([0.26, 0.17, 0.10]));
        // the big lamp
        K.cone([28.5, 3.9, 18.6], [28.5, 4.4, 18.6], 0.10, 0.14, white); K.beam([28.5, 3.95, 18.6], [29.6, 3.6, 18.6], 0.07, 0.07, white); K.beam([29.6, 3.6, 18.6], [28.6, 2.75, 18.6], 0.07, 0.07, white); K.cone([28.5, 2.50, 18.6], [28.5, 2.72, 18.6], 0.62, 0.34, Object.assign({ seg: 20 }, white)); for (let i = 0; i < 6; i++) { const p = i * 1.047; K.cone([28.5 + Math.cos(p) * 0.38, 2.485, 18.6 + Math.sin(p) * 0.38], [28.5 + Math.cos(p) * 0.38, 2.50, 18.6 + Math.sin(p) * 0.38], 0.12, 0.12, K.glow([0.92, 0.98, 0.92], { seg: 12 })); } K.lamp(28.5, 2.3, 18.6, [0.94, 1, 0.92], 9);
        const tray = (x, z, a) => { const q = L(x, z, a); for (const s of [-1, 1]) for (const v of [-1, 1]) q.c([s * 0.3, 0.04, v * 0.2], [s * 0.3, 0.86, v * 0.2], 0.012, 0.012, steel); q.b(0, 0.87, 0, 0.68, 0.03, 0.46, steel); q.b(0, 0.40, 0, 0.62, 0.02, 0.42, steel); for (let i = 0; i < 6; i++) q.b(-0.24 + i * 0.09, 0.895, r(-0.05, 0.05), 0.014, 0.012, r(0.12, 0.22), steel); q.c([0.24, 0.885, 0.1], [0.24, 0.93, 0.1], 0.06, 0.09, steel); }; tray(29.8, 18.0, 0.2); tray(27.2, 19.6, -0.3); drip(27.4, 17.2); const mach = (x, z, a, c) => { const q = L(x, z, a); q.b(0, 0.6, 0, 0.66, 1.1, 0.56, white); q.b(0, 1.36, 0, 0.56, 0.42, 0.44, white); q.b(0, 1.38, 0.225, 0.42, 0.28, 0.008, K.glow(c)); for (let i = 0; i < 4; i++) q.c([-0.22 + i * 0.145, 0.95, 0.28], [-0.22 + i * 0.145, 0.95, 0.31], 0.035, 0.035, Object.assign({ seg: 9 }, iron)); q.lamp(0, 1.38, 0.5, c, 0.8); }; mach(30.2, 16.4, -2.6, [0.1, 0.7, 0.35]); mach(26.4, 21.4, 0.7, [0.1, 0.5, 0.8]); cabinet(33.76, 21.0, -PI / 2, 1.4, 2.0); cabinet(33.76, 22.6, -PI / 2, 1.4, 2.0); cabinet(25.4, 13.24, 0, 1.4, 2.0); for (const z of [21.4, 22.6]) sink(23.02, z, PI / 2); K.stool(29.6, 19.8); gurney(32.4, 14.0, PI / 2 - 0.1); K.shelf(24.0, 23.70, PI, 1.8, 2.0, 0.6); K.tube(25.6, 4.4, 15.4, 'z', cool, 4, 1, 0.75); K.tube(32, 4.4, 21.6, 'z', cool, 4, 2, 0.75); for (const [a, b] of [[23.02, 1], [33.98, -1]]) for (const z of [14.6]) K.lamp(a + b * 0.4, 2.4, z, cool, 0.8); cur(24.0, 16.4, 26.4, 16.4, 0.8, 4.4); }
      // ---------- the morgue: three rows of doors, some not shut
      { for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const x = 24.0 + i * 0.86, y = 0.42 + j * 0.76; if (x > 30.2) continue; const out = (i === 2 && j === 1) || (i === 5 && j === 0); B(x - 0.41, y - 0.36, 36.42, x + 0.41, y + 0.36, 36.98, met([0.52, 0.58, 0.58])); if (out) { B(x - 0.33, y - 0.16, 34.6, x + 0.33, y - 0.12, 36.5, steel); B(x - 0.22, y - 0.12, 34.9, x + 0.22, y + 0.10, 36.42, cloth(sheet)); K.ball(x, y - 0.02, 34.86, 0.14, Object.assign({ detail: 2, smooth: 1 }, cloth(sheet))); B(x - 0.44, y - 0.34, 35.70, x - 0.40, y + 0.34, 36.42, steel); } else { B(x - 0.38, y - 0.33, 36.36, x + 0.38, y + 0.33, 36.43, met([0.70, 0.76, 0.75])); B(x + 0.22, y - 0.05, 36.31, x + 0.30, y + 0.05, 36.37, steel); B(x - 0.14, y + 0.12, 36.352, x + 0.10, y + 0.22, 36.362, pla([0.86, 0.85, 0.78], { solid: false })); } } B(23.55, 2.32, 36.40, 30.45, 2.60, 36.98, met([0.46, 0.52, 0.52]));
        const slab = (x, z, body) => { const t = L(x, z, 0), w = { lay: T.plate, kind: 'metal', tint: [0.72, 0.76, 0.76], scale: 1 }; t.c([0, 0, 0], [0, 0.76, 0], 0.22, 0.18, Object.assign({ seg: 14 }, w)); t.b(0, 0.80, 0, 0.86, 0.07, 2.1, w); for (const s of [-1, 1]) t.b(s * 0.41, 0.86, 0, 0.04, 0.06, 2.1, w); for (const v of [-1, 1]) t.b(0, 0.86, v * 1.03, 0.86, 0.06, 0.04, w); if (body) { t.b(0, 0.96, 0.15, 0.46, 0.22, 1.5, cloth(sheet)); W.ball(t.p(0, 0.98, -0.68), 0.15, Object.assign({ detail: 2, smooth: 1 }, cloth(sheet))); } else t.b(0.05, 0.842, 0.2, 0.42, 0.004, 0.9, { lay: T.flat, kind: 'metal', tint: [0.08, 0.008, 0.006], solid: false }); K.lamp(x, 2.7, z, [0.8, 1, 0.96], 3.4); K.cone([x, 2.82, z], [x, 3.6, z], 0.010, 0.010, iron); K.cone([x, 2.76, z], [x, 2.92, z], 0.24, 0.07, Object.assign({ seg: 14 }, white)); K.cone([x, 2.752, z], [x, 2.76, z], 0.17, 0.17, K.glow([0.9, 1, 0.95], { seg: 12 })); }; slab(26.2, 31.0, 1); slab(29.6, 31.0, 0); gurney(32.8, 27.6, 0.06, 1); gurney(33.1, 36.0 - 0.6, 0.02, 0); cabinet(24.0, 26.24, 0, 1.4, 2.0); sink(32.4, 36.98, PI); K.shelf(33.70, 30.2, -PI / 2, 1.3, 2.0, 0.6); K.tube(31.6, 3.6, 34.6, 'x', cool, 2.6, 2, 0.62); K.tube(25.0, 3.6, 27.6, 'x', cool, 2.6, 1, 0.62); for (let i = 0; i < 4; i++) K.paper(r(24, 32), r(28, 34)); }
      // ---------- pharmacy, x-ray, records
      for (const z of [2.6, 5.0]) K.shelf(5.2, z, 0, 3.6, 2.1, 0.85, [0.56, 0.62, 0.60]); K.shelf(10.6, 2.6, 0, 2.6, 2.1, 0.85, [0.56, 0.62, 0.60]); for (const z of [2.2, 5.2]) K.shelf(2.26, z, PI / 2, 2.0, 2.1, 0.8, [0.56, 0.62, 0.60]); cabinet(11.4, 6.76, PI, 1.8, 2.0); cabinet(12.76, 1.8, -PI / 2, 1.4, 2.0); K.tube(5, 3.4, 3.8, 'x', cool, 3.4, 1); K.tube(10.4, 3.4, 4.6, 'x', cool, 3.4, 2);
      { const t = L(18.0, 3.6, PI / 2); t.b(0, 0.42, 0, 0.6, 0.74, 1.2, met([0.5, 0.56, 0.56])); t.b(0, 0.83, 0, 0.8, 0.08, 2.2, white); K.beam([18.0, 3.38, 1.4], [18.0, 3.38, 6.6], 0.12, 0.10, steel); K.cone([18.4, 2.3, 3.6], [18.4, 3.36, 3.6], 0.06, 0.06, steel); K.cone([18.4, 2.0, 3.6], [18.4, 2.34, 3.6], 0.12, 0.18, Object.assign({ seg: 14 }, white)); B(18.2, 1.86, 3.4, 18.6, 2.02, 3.8, iron); for (const x of [22.0, 23.4, 24.8]) { B(x - 0.55, 1.25, 1.02, x + 0.55, 2.05, 1.10, met([0.4, 0.44, 0.44])); B(x - 0.50, 1.30, 1.10, x + 0.50, 2.0, 1.112, K.glow([0.50, 0.66, 0.78])); const s = L(x, 1.12, 0); s.b(0, 1.65, 0.0, 0.03, 0.56, 0.002, { lay: T.flat, solid: false, tint: [0.02, 0.03, 0.05] }); for (let i = 0; i < 5; i++) s.b(0, 1.82 - i * 0.08, 0.0, 0.30 - Math.abs(i - 1.5) * 0.05, 0.024, 0.002, { lay: T.flat, solid: false, tint: [0.02, 0.03, 0.05] }); K.lamp(x, 1.65, 1.6, [0.6, 0.8, 1], 1.5); } B(14.4, 0, 5.5, 14.5, 2.2, 7, met([0.42, 0.46, 0.46])); K.desk(24.6, 4.6, -PI / 2, [0.6, 0.66, 0.64]); K.monitor(24.7, 4.6, -PI / 2, 0.77, [0.25, 0.5, 0.8]); K.stool(23.6, 4.6); gurney(15.4, 4.4, 0.05); K.locker(16.0, 1.24, 0, 3, [0.36, 0.46, 0.44], 1); K.tube(20, 3.4, 5.4, 'x', cool, 2.2, 2); cabinet(25.76, 1.9, -PI / 2, 1.2, 1.9); }
      { for (const z of [2.0, 4.9]) for (let i = 0; i < 7; i++) { const x = 28.0 + i * 0.52 + (z > 3 ? 3.2 : 0), h = 1.36, t = L(x, z, 0); if (x > 37.4) continue; t.b(0, h / 2, 0, 0.48, h, 0.62, met(M.scale([0.42, 0.44, 0.38], r(0.85, 1.12)))); for (let k = 0; k < 4; k++) { const o = W.rand() < 0.14 ? r(0.1, 0.35) : 0; t.b(0, 0.19 + k * 0.33, 0.315 + o, 0.43, 0.29, 0.02, met([0.50, 0.52, 0.45])); if (o) t.b(0, 0.15 + k * 0.33, 0.31 + o / 2, 0.40, 0.20, o, met([0.40, 0.42, 0.36])); t.b(0, 0.26 + k * 0.33, 0.335 + o, 0.12, 0.018, 0.02, iron); } } K.desk(37.2, 2.6, -PI / 2, [0.44, 0.40, 0.34]); K.monitor(37.3, 2.5, -PI / 2, 0.77, null); K.chair(36.2, 2.6, PI / 2 + 0.3, met([0.4, 0.42, 0.42]), [0.09, 0.09, 0.10]); K.shelf(38.72, 5.4, -PI / 2, 2.2, 2.2, 0.85); K.card(28.4, 6.4, 0.5); K.card(29.0, 6.3, 0.45); K.card(28.6, 6.4, 0.42, 0.42); for (let i = 0; i < 12; i++) K.paper(r(28, 37), r(1.6, 6.6)); K.tube(31, 3.4, 3.5, 'x', [1, 0.90, 0.70], 3.4, 1); K.tube(36, 3.4, 4.5, 'x', [1, 0.90, 0.70], 3.4, 2); }
      // ---------- reception
      { const c = wood([0.50, 0.40, 0.30]), top = pla([0.72, 0.70, 0.62]); B(9.4, 0, 46.4, 9.9, 1.02, 50.98, c); B(9.4, 0, 46.4, 14.6, 1.02, 46.9, c); B(9.3, 1.02, 46.3, 10.0, 1.08, 50.98, top); B(9.3, 1.02, 46.3, 14.6, 1.08, 47.0, top); K.desk(12.2, 47.5, 0, [0.5, 0.42, 0.34]); K.monitor(11.8, 47.4, 0, 0.77, [0.2, 0.6, 0.8]); K.monitor(12.7, 47.4, 0.2, 0.77, null); K.chair(12.2, 48.7, PI + 0.3, met([0.4, 0.42, 0.42]), [0.07, 0.10, 0.16]); K.shelf(12.4, 50.70, PI, 2.6, 2.2, 0.8); K.locker(15.8, 50.72, PI, 2, [0.36, 0.46, 0.44]); K.sign('RECEPTION', 12.0, 2.7, 50.98, 0, -1, 2.0, 0.36, 1);
        for (const [x, z, a] of [[4.6, 45.6, 0], [4.6, 47.6, PI], [4.6, 49.6, 0], [19.0, 46.4, PI / 2], [21.2, 46.4, -PI / 2], [19.0, 49.4, PI / 2], [21.2, 49.4, -PI / 2]]) bench(x, z, a, 4); K.pot(2.7, 43.8, 1.3); K.pot(23.3, 50.3, 1.4); K.pot(16.9, 43.7, 1.2); K.pot(2.7, 50.4, 1.2); wheelchair(8.2, 44.6, 2.6); wheelchair(16.6, 45.4, -0.6); for (const x of [5, 12, 19]) { B(x - 1.0, 0, 50.9, x + 1.0, 0.02, 50.98, iron); } for (const x of [5.4, 19.2]) { B(x - 1.1, 0, 50.93, x + 1.1, 2.6, 50.99, met([0.30, 0.34, 0.34])); for (const s of [-1, 1]) B(x + s * 0.55 - 0.48, 0.2, 50.90, x + s * 0.55 + 0.48, 2.4, 50.94, { lay: T.flat, kind: 'glass', tint: [0.03, 0.05, 0.07] }); for (const [h, a] of [[0.8, 0.08], [1.5, -0.1], [2.1, 0.05]]) L(x, 50.86, 0).b(0, h, 0, 2.5, 0.22, 0.04, oak, M.qaxis([0, 0, 1], a)); K.lamp(x, 1.8, 50.4, [0.5, 0.68, 1], 1.4); } for (const [x, z, s] of [[5, 46.4, 1], [12.4, 46, 1], [19.8, 46.4, 2], [5, 49.6, 0], [12.4, 49.6, 1], [19.8, 49.6, 1]]) K.tube(x, 4, z, 'x', [1, 0.94, 0.80], 4.0, s, 0.7); for (let i = 0; i < 10; i++) K.paper(r(3, 23), r(43.6, 50.4)); K.table(4.6, 44.3 + 0.1, 0, 0.9, 0.5, 0.45, oak); { const v = L(23.62, 44.8, -PI / 2); v.b(0, 0.95, 0, 0.95, 1.9, 0.72, pla([0.12, 0.26, 0.34])); v.b(-0.12, 1.15, 0.365, 0.60, 1.2, 0.01, K.glow([0.26, 0.42, 0.50])); v.b(0.34, 1.2, 0.365, 0.16, 0.5, 0.02, iron); v.lamp(0, 1.2, 0.8, [0.6, 0.86, 1], 1.4); } }
      // ---------- canteen
      { for (const [x, z] of [[29, 45.6], [33, 45.8], [29.2, 48.8], [33.2, 48.6], [36.8, 47]]) { const t = L(x, z, r(-0.2, 0.2)); t.c([0, 0, 0], [0, 0.03, 0], 0.30, 0.30, Object.assign({ seg: 14 }, iron)); t.c([0, 0.03, 0], [0, 0.72, 0], 0.04, 0.04, steel); t.c([0, 0.72, 0], [0, 0.76, 0], 0.55, 0.55, Object.assign({ seg: 20 }, pla([0.66, 0.66, 0.60]))); for (let i = 0; i < 3; i++) { const p = i * 2.1 + r(-0.3, 0.3); K.chair(x + Math.cos(p) * 0.86, z + Math.sin(p) * 0.86, Math.atan2(-Math.cos(p), -Math.sin(p)), met([0.5, 0.54, 0.54]), [0.30, 0.10, 0.05]); } } const c = met([0.60, 0.64, 0.64]); B(26.6, 0, 50.0, 34.4, 0.92, 50.7, c); B(26.5, 0.92, 49.9, 34.5, 0.97, 50.8, steel); B(26.5, 1.35, 50.3, 34.5, 1.38, 50.8, steel); for (let i = 0; i < 7; i++) K.cone([27.2 + i * 1.1, 0.97, 50.4], [27.2 + i * 1.1, 1.35, 50.4], 0.015, 0.015, steel); for (let i = 0; i < 5; i++) B(27.0 + i * 1.5, 0.96, 50.0, 28.1 + i * 1.5, 0.99, 50.3, met([0.2, 0.22, 0.22])); const f = L(37.8, 50.6, PI); f.b(0, 1.0, 0, 0.9, 2.0, 0.72, white); f.b(0, 1.32, 0.365, 0.86, 1.2, 0.03, met([0.80, 0.83, 0.82])); f.b(-0.36, 1.2, 0.40, 0.03, 0.5, 0.03, steel); f.b(0, 0.36, 0.365, 0.86, 0.60, 0.03, met([0.80, 0.83, 0.82])); K.shelf(26.28, 44.0, PI / 2, 1.4, 2.0, 0.7); K.barrel(38.4, 43.6, 0, pla([0.3, 0.36, 0.34])); for (const [x, z, s] of [[29, 46, 1], [35.6, 46, 2], [29, 49.4, 1], [35.6, 49.4, 1]]) K.tube(x, 3.6, z, 'x', [1, 0.94, 0.80], 3.6, s, 0.7); for (let i = 0; i < 5; i++) K.paper(r(27, 38), r(44, 49)); }
    }
    // ================= the yellow halls: rooms that go on, for no reason =================
    hallsMap(K, m) {
      K.at(m); const { B, L, r, pick, met, wood, pla, cloth, iron, steel, oak } = K, W = this, PI = Math.PI, G = [1, 1, 1], o = m.o, H = 2.98, open = (x, z) => W.open(W.at(o[0] + x, o[1] + z)), lit = [1, 0.90, 0.56], beige = pla([0.60, 0.55, 0.40]), grey = met([0.46, 0.46, 0.40]);
      // light panels in a grid that does not care where the walls are
      for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const x = 3.5 + i * 4.4, z = 3.2 + j * 4.2; if (![[-0.7, -0.4], [0.7, -0.4], [-0.7, 0.4], [0.7, 0.4]].every(([a, b]) => open(x + a, z + b))) continue; const k = W.rand(), hub = Math.hypot(x - 20.5, z - 40.5) < 5; if (k < 0.70 || hub) K.panel(x, H, z, 1.2, 0.56, lit, 2.5); else if (k < 0.86) K.panel(x, H, z, 1.2, 0.56, lit, 0, 0); else { B(x - 0.65, H - 0.03, z - 0.33, x + 0.65, H, z + 0.33, met([0.66, 0.66, 0.58])); K.tube(x, H, z, 'x', lit, 2.6, 2, 0.5); } }
      // panels gone from the ceiling, cables hanging out
      for (let i = 0; i < 34; i++) { const x = Math.floor(r(2, 40) * 2) / 2, z = Math.floor(r(2, 50) * 2) / 2; if (!open(x + 0.25, z + 0.25)) continue; K.sheet([[x, H - 0.004, z], [x + 0.5, H - 0.004, z], [x + 0.5, H - 0.004, z + 0.5], [x, H - 0.004, z + 0.5]], [0, -1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], [0.012, 0.011, 0.008], T.flat); if (W.rand() < 0.5) { const l = r(0.3, 1.1); let a = [x + 0.25, H, z + 0.25]; for (let k = 1; k < 5; k++) { const e = [x + 0.25 + Math.sin(k * 1.7 + x) * 0.05 * k, H - (l * k) / 4, z + 0.25 + Math.cos(k * 1.3 + z) * 0.05 * k]; K.cone(a, e, 0.012, 0.012, { lay: T.flat, kind: 'plastic', tint: [0.03, 0.03, 0.03], seg: 5 }); a = e; } } else L(x + 0.25, z + 0.06, 0).b(0, H - 0.22, 0, 0.49, 0.02, 0.49, { lay: T.ceil, kind: 'plastic', tint: [0.9, 0.86, 0.66], scale: 0.5 }, M.qaxis([1, 0, 0], 1.1)); }
      // office dividers: high enough to hide behind, not to feel safe
      const div = (x, z, a, w, h = 1.75) => { const t = L(x, z, a), n = Math.round(w / 1.2); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 1.2; t.b(u, h / 2 + 0.04, 0, 1.14, h - 0.10, 0.06, { lay: T.rug, kind: 'fabric', tint: [1.25, 1.18, 0.98], scale: 0.8 }); t.b(u, h + 0.01, 0, 1.2, 0.05, 0.08, grey); t.b(u, 0.10, 0, 1.2, 0.05, 0.08, grey); } for (let i = 0; i <= n; i++) { const u = (i - n / 2) * 1.2; t.b(u, h / 2, 0, 0.05, h + 0.04, 0.085, grey); t.b(u, 0.02, 0, 0.06, 0.04, 0.46, grey); } };
      for (const q of [[4.4, 3.6, 0, 3.6], [11.4, 4.6, PI / 2, 2.4], [18.4, 3.6, 0.0, 2.4], [24.9, 4.3, PI / 2, 2.4], [31.2, 3.4, 0, 2.4], [37.6, 5.0, PI / 2, 2.4], [4.4, 10.0, PI / 2, 2.4], [17.6, 9.9, 0, 3.6], [31.4, 10.2, 0, 2.4], [4.6, 16.2, 0, 3.6], [18.0, 16.0, PI / 2, 2.4], [24.6, 16.4, 0, 3.6], [37.4, 16.0, 0, 2.4], [11.4, 22.4, PI / 2, 2.4], [21.4, 22.2, 0, 3.6], [31.0, 22.6, PI / 2, 2.4], [4.4, 28.0, 0, 2.4], [18.4, 28.6, 0, 2.4], [25.0, 28.4, PI / 2, 2.4], [32.0, 28.6, 0, 3.6], [37.8, 28.6, PI / 2, 2.4], [4.6, 33.8, 0, 2.4], [18.0, 33.6, 0, 3.6], [25.4, 34.6, 0, 2.4], [31.0, 34.2, PI / 2, 2.4], [4.4, 40.6, 0, 3.6], [11.4, 40.4, PI / 2, 2.4], [31.2, 40.6, 0, 3.6], [37.6, 40.8, PI / 2, 2.4], [4.4, 47.8, PI / 2, 2.4], [11.2, 47.6, 0, 2.4], [24.6, 47.6, 0, 3.6], [31.4, 48.0, PI / 2, 2.4], [37.8, 47.6, 0, 2.4]]) div(...q);
      // furniture somebody has left facing the wall
      const chair = (x, z, a, down) => { const t = L(x, z, a); if (down) { const q = M.qaxis([0, 0, 1], PI / 2); t.b(0.22, 0.24, 0, 0.42, 0.05, 0.42, pla([0.42, 0.22, 0.10]), q); t.b(0.05, 0.24, -0.22, 0.34, 0.42, 0.04, pla([0.42, 0.22, 0.10])); for (const [u, v] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) t.c([0.22, 0.24 + u * 0.18, v * 0.18], [0.62, 0.24 + u * 0.21, v * 0.20], 0.012, 0.012, steel); return; } t.b(0, 0.45, 0, 0.42, 0.04, 0.42, pla([0.42, 0.22, 0.10])); t.b(0, 0.76, -0.21, 0.42, 0.34, 0.035, pla([0.42, 0.22, 0.10]), M.qaxis([1, 0, 0], -0.12)); for (const [u, v] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) t.c([u * 0.18, 0.44, v * 0.18], [u * 0.21, 0, v * 0.20], 0.012, 0.012, steel); for (const u of [-1, 1]) t.c([u * 0.18, 0.44, -0.18], [u * 0.17, 0.74, -0.20], 0.012, 0.012, steel); };
      const file = (x, z, a, n = 1) => { const t = L(x, z, a); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 0.50, c = M.scale([0.50, 0.48, 0.36], r(0.85, 1.1)); t.b(u, 0.68, 0, 0.48, 1.36, 0.62, met(c)); for (let k = 0; k < 4; k++) { const e = W.rand() < 0.12 ? r(0.1, 0.36) : 0; t.b(u, 0.19 + k * 0.33, 0.315 + e, 0.43, 0.29, 0.02, met(M.scale(c, 1.18))); if (e) t.b(u, 0.15 + k * 0.33, 0.31 + e / 2, 0.40, 0.20, e, met(M.scale(c, 0.9))); t.b(u, 0.26 + k * 0.33, 0.335 + e, 0.12, 0.018, 0.02, iron); } } };
      const brown = [0.26, 0.17, 0.07]; K.sofa(6.9, 2.4, -PI / 2, brown); K.sofa(10.4, 12.3, 0, brown); K.sofa(26.6, 12.2, 0, brown); K.sofa(39.8, 22.0, PI / 2, brown); K.sofa(3.2, 36.2, 0, brown); K.sofa(29.7, 42.4, PI / 2, brown); K.sofa(16.0, 47.6, -PI / 2, brown); K.armchair(35.8, 2.2, -2.4, brown); K.armchair(20.2, 18.2, 0.2, brown); K.armchair(9.8, 27.0, 2.9, brown); K.armchair(39.6, 36.0, 0.4, brown);
      for (const [x, z, a] of [[16.6, 5.6, 0], [31.4, 5.9, PI], [2.2, 13.8, PI / 2], [26.8, 20.8, 0.1], [17.0, 30.4, PI], [36.2, 34.2, PI / 2], [6.4, 45.8, -PI / 2], [26.6, 49.6, PI]]) { K.desk(x, z, a, [0.50, 0.46, 0.34]); const f = [Math.sin(a), Math.cos(a)]; chair(x + f[0] * 0.9, z + f[1] * 0.9, a + PI + r(-0.6, 0.6), W.rand() < 0.35); if (W.rand() < 0.7) K.monitor(x, z, a, 0.77, W.rand() < 0.35 ? [0.55, 0.56, 0.50] : null); }
      for (const [x, z, a, n] of [[9.4, 9.2, PI / 2, 2], [27.6, 9.4, -PI / 2, 2], [15.4, 17.6, PI / 2, 2], [33.4, 16.4, -PI / 2, 1], [1.4, 24.2, PI / 2, 2], [27.5, 24.4, PI, 2], [22.5, 27.0, 0, 2], [40.6, 27.0, -PI / 2, 2], [13.6, 33.2, -PI / 2, 2], [22.4, 43.6, PI, 1], [40.6, 39.0, -PI / 2, 2], [9.4, 46.2, PI / 2, 2], [33.2, 45.4, 0, 1], [40.6, 49.8, -PI / 2, 2]]) file(x, z, a, n);
      for (const [x, z] of [[19.6, 2.0], [12.6, 2.6], [30.4, 9.0], [39.4, 10.8], [16.4, 14.6], [23.0, 14.8], [6.0, 21.0], [18.8, 20.8], [35.6, 23.8], [12.2, 29.6], [30.0, 27.0], [24.0, 32.6], [10.8, 35.6], [33.0, 38.6], [5.8, 42.6], [17.0, 42.4], [25.2, 45.6], [38.4, 45.8], [3.2, 49.6], [19.6, 49.4]]) chair(x, z, r(0, 6.2), W.rand() < 0.4); for (let i = 0; i < 5; i++) { const t = L(23.2, 38.8 + i * 0.02, 0.15 * i, i * 0.10); t.b(0, 0.45, 0, 0.42, 0.04, 0.42, pla([0.42, 0.22, 0.10])); t.b(0, 0.76, -0.21, 0.42, 0.34, 0.035, pla([0.42, 0.22, 0.10])); if (!i) for (const [u, v] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) t.c([u * 0.18, 0.44, v * 0.18], [u * 0.21, 0, v * 0.20], 0.012, 0.012, steel); }
      // a television on the floor that is still on
      for (const [x, z, a, on] of [[24.8, 1.6, 0, 1], [2.0, 30.4, PI / 2, 1], [35.6, 49.8, PI, 1], [19.8, 26.6, -PI / 2, 0]]) { const t = L(x, z, a); t.b(0, 0.27, 0, 0.66, 0.54, 0.44, wood([0.36, 0.26, 0.17])); t.b(-0.06, 0.29, 0.225, 0.46, 0.38, 0.012, on ? K.glow([0.42, 0.46, 0.50]) : { lay: T.flat, kind: 'glass', tint: [0.03, 0.04, 0.03] }); for (const h of [0.38, 0.28]) t.c([0.25, h, 0.22], [0.25, h, 0.25], 0.026, 0.026, Object.assign({ seg: 9 }, iron)); for (const s of [-1, 1]) t.c([s * 0.04, 0.54, 0], [s * 0.24, 0.98, 0], 0.006, 0.004, Object.assign({}, steel, { seg: 5 })); if (on) t.lamp(0, 0.35, 0.6, [0.66, 0.80, 1], 1.3); }
      // doors that open on to wall
      const door = (x, z, a, ajar) => { const t = L(x, z, a), f = wood([0.44, 0.33, 0.20]); for (const s of [-1, 1]) t.b(s * 0.55, 1.06, 0.03, 0.10, 2.12, 0.08, f); t.b(0, 2.15, 0.03, 1.2, 0.10, 0.08, f); if (ajar) { t.b(0, 1.03, 0.012, 1.0, 2.06, 0.02, { lay: T.paper, kind: 'stone', tint: [0.5, 0.46, 0.36], scale: 1 / 3 }); t.b(-0.13, 1.03, 0.47, 0.98, 2.04, 0.045, wood([0.52, 0.40, 0.25]), M.qyaw(-1.18)); } else { t.b(0, 1.03, 0.03, 1.0, 2.06, 0.05, wood([0.52, 0.40, 0.25])); t.s(0.40, 1.0, 0.085, 0.032, K.brass); } }; door(4.4, 1.02, 0); door(17.8, 1.02, 0, 1); door(37.8, 1.02, 0); door(1.02, 10.2, PI / 2, 1); door(40.98, 9.8, -PI / 2); door(1.02, 27.6, PI / 2); door(40.98, 29.0, -PI / 2, 1); door(40.98, 47.2, -PI / 2); door(11.2, 50.98, PI, 1); door(27.6, 50.98, PI); door(1.02, 41.6, PI / 2);
      K.sign('EXIT', 17.8, 2.45, 1.02, 0, 1, 0.8, 0.26, 1); K.sign('EXIT', 40.98, 2.45, 29.0, -1, 0, 0.8, 0.26, 1); K.sign('EXIT', 1.02, 2.45, 27.6, 1, 0, 0.8, 0.26, 1); K.sign('EXIT', 11.2, 2.45, 50.98, 0, -1, 0.8, 0.26, 1);
      for (const [x, z] of [[10.2, 1.8], [39.6, 17.8], [15.8, 22.0], [30.2, 30.2], [9.6, 38.8], [36.0, 43.0]]) { const n = 2 + ((W.rand() * 3) | 0); for (let i = 0; i < n; i++) K.card(x + (i % 2) * 0.5, z + r(-0.1, 0.1), 0.5, i > 1 ? 0.40 : 0); } for (let i = 0; i < 30; i++) { const x = r(2, 40), z = r(2, 50); if (open(x - 0.2, z) && open(x + 0.2, z)) K.paper(x, z); } for (const [x, z] of [[13.4, 24.4], [20.4, 32.6], [33.2, 12.4]]) { const t = L(x, z, 0); t.c([0, 0, 0], [0, 0.95, 0], 0.16, 0.16, Object.assign({ seg: 12 }, pla([0.7, 0.7, 0.62]))); t.c([0, 0.95, 0], [0, 1.32, 0], 0.11, 0.15, { lay: T.flat, kind: 'glass', tint: [0.5, 0.66, 0.62], seg: 12 }); }
      // pipes along the ceiling of the far rows, just to have something there
      for (const [a, b] of [[[9.1, 2.7, 1.3], [9.1, 2.7, 18.6]], [[40.7, 2.7, 26.2], [40.7, 2.7, 50.7]]]) { const dz = b[2] - a[2], n = Math.round(dz / 2); let s = null; for (let i = 0; i <= n; i++) { const z = a[2] + (dz * i) / n, ok = open(a[0], z); if (ok && s === null) s = z; if ((!ok || i === n) && s !== null) { if (z - s > 1.5) K.pipe([a[0], a[1], s], [a[0], a[1], ok ? z : z - 1.2], 0.08, pla([0.62, 0.58, 0.44])); s = null; } } } void G;
    }
    // ================= the forest at night =================
    forestMap(K, m) {
      m.moon = { dir: [0.38, 0.84, 0.40], c: [0.52, 0.68, 1.0], k: 0.62, sky: [0.040, 0.056, 0.082] };
      K.at(m); const { B, L, r, pick, met, wood, pla, cloth, stone, iron, brass } = K, W = this, PI = Math.PI, G = [1, 1, 1], o = m.o, bark = (t, e) => Object.assign({ lay: T.bark, kind: 'wood', tint: t, scale: 0.5, seg: 9, swap: 1 }, e), logw = wood([0.44, 0.36, 0.29]), dark = wood([0.30, 0.24, 0.20]), fire = [1, 0.50, 0.17], lan = [1, 0.70, 0.34], open = (x, z) => W.open(W.at(o[0] + x, o[1] + z)), leaf = (t, e) => Object.assign({ lay: T.leaves, kind: 'grass', tint: t, detail: 1, scale: 0.8 }, e);
      // a boulder: a lump of rock with flat places, felt exactly as it is seen
      const rock = (x, y, z, k, sq = 0.7, tw = r(0, 6), th = 0.94) => { let f = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [-1, 0, 0], [0, 0, 1]], [[-1, 0, 0], [0, -1, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], [[0, -1, 0], [-1, 0, 0], [0, 0, -1]], [[1, 0, 0], [0, -1, 0], [0, 0, -1]]]; for (let d = 0; d < 2; d++) { const g = []; for (const [a, b, e] of f) { const ab = M.norm(M.add(a, b)), be = M.norm(M.add(b, e)), ea = M.norm(M.add(e, a)); g.push([a, ab, ea], [ab, b, be], [ea, be, e], [ab, be, ea]); } f = g; }
        const s1 = r(0, 9), s2 = r(0, 9), q = M.qyaw(tw), at = (p) => { const n = 1 + 0.16 * Math.sin(p[0] * 2.3 + s1) * Math.sin(p[1] * 2.7 + s2) + 0.10 * Math.sin(p[2] * 4.1 + s1 * 2) + 0.05 * Math.sin(p[0] * 7 + p[2] * 6 + s2), v = M.qrot(q, [p[0] * k * n * 1.12, p[1] * k * n * sq, p[2] * k * n * th]); return v; }, c = [o[0] + x, y, o[1] + z], faces = new Float32Array(f.length * 4), N = new Map(), key = (p) => p.map((v) => v.toFixed(3)).join(), Bf = W.buf; let e = 0;
        const T3 = f.map((t) => { const p = t.map(at); let n = M.norm(M.cross(M.sub(p[1], p[0]), M.sub(p[2], p[0]))); if (M.dot(n, p[0]) < 0) { n = M.scale(n, -1); const w = p[1]; p[1] = p[2]; p[2] = w; t = [t[0], t[2], t[1]]; } t.forEach((v) => { const h = key(v), g = N.get(h) || [0, 0, 0]; N.set(h, M.add(g, n)); }); return [t, p, n]; }); T3.forEach(([t, p, n], i) => { faces.set(n, i * 4); faces[i * 4 + 3] = Math.max(M.dot(n, p[0]), M.dot(n, p[1])); const v = Bf.pos.length / 3; t.forEach((u, j) => { const nn = M.norm(N.get(key(u))), w = [Math.abs(nn[0]) ** 3, Math.abs(nn[1]) ** 3, Math.abs(nn[2]) ** 3], s = w[0] + w[1] + w[2]; e = Math.max(e, M.len(p[j])); Bf.pos.push(c[0] + p[j][0], c[1] + p[j][1], c[2] + p[j][2]); Bf.nrm.push(...nn); Bf.uv.push(nn[1] * 0.86, 0); Bf.col.push(w[0] / s, w[1] / s, w[2] / s); Bf.lay.push(T.rock); }); Bf.idx.push(v, v + 1, v + 2); });
        W.prims.push({ t: 2, c, r: e, faces, kind: 'stone', lo: M.sub(c, [e, e, e]), hi: M.add(c, [e, e, e]) }); };
      // a living fir: a leaning trunk, roots that hold the ground, dead twigs low down and everything green far out of reach
      const tree = (x, z, h = r(8.4, 11), k = r(0.22, 0.42)) => { const a = r(0, 6.283), ln = r(0, 0.6), p1 = [x + Math.cos(a) * ln * 0.4, h * 0.42, z + Math.sin(a) * ln * 0.4], p2 = [x + Math.cos(a) * ln, h, z + Math.sin(a) * ln], t = M.scale([0.80, 0.78, 0.76], r(0.8, 1.15)); K.cone([x, 0.42, z], p1, k * 1.06, k * 0.80, bark(t, { caps: false })); K.cone([x, -0.02, z], [x, 0.44, z], k * 1.42, k * 1.05, bark(t, { caps: false })); K.cone(p1, p2, k * 0.80, k * 0.22, bark(t, { caps: false, seg: 7 }));
        for (let i = 0; i < 4; i++) { const b = a + i * 1.57 + r(-0.4, 0.4), l = k * r(1.9, 3.0); K.cone([x + Math.cos(b) * k * 0.5, 0.26, z + Math.sin(b) * k * 0.5], [x + Math.cos(b) * l, -0.03, z + Math.sin(b) * l], k * 0.44, k * 0.12, bark(t, { seg: 5, caps: false })); } for (let i = 0; i < 4; i++) { const q = r(0.24, 0.62), b = r(0, 6.283), c = M.lerp([x, 0, z], p2, q), l = r(0.5, 1.7); K.cone(c, [c[0] + Math.cos(b) * l, c[1] + r(-0.3, 0.5), c[2] + Math.sin(b) * l], 0.035, 0.008, bark(M.scale(t, 0.8), { seg: 4 })); }
        // green: tier over tier of hanging branches, each a leaf shape of its own; what stops the moon is a ball or two inside them
        const n = 9, tc = M.scale([0.46, 0.60, 0.48], r(0.75, 1.15)); for (let i = 0; i < n; i++) { const q = 0.44 + (i / (n - 1)) * 0.60, c = M.lerp([x, 0, z], p2, Math.min(q, 1.03)), l = (1.16 - q) * h * 0.36 + 0.25, m2 = i > 6 ? 5 : 8; for (let j = 0; j < m2; j++) { const b = a + i * 0.7 + (j / m2) * 6.283 + r(-0.25, 0.25), L2 = l * r(0.75, 1.15), dr = L2 * r(0.22, 0.50), ca = Math.cos(b), sa = Math.sin(b), w = L2 * r(0.20, 0.30), p = (u, v, d) => [o[0] + c[0] + ca * u - sa * v, c[1] - d + 0.1, o[1] + c[2] + sa * u + ca * v], k2 = r(0.75, 1.2), t2 = M.scale(tc, k2); W.quad(W.buf, [p(0, 0, 0), p(L2 * 0.62, w, dr * 0.62), p(L2, 0, dr), p(L2 * 0.62, -w, dr * 0.62)], M.norm([ca * 0.4, 0.9, sa * 0.4]), [[0, 0], [L2 * 0.6, w], [L2, 0], [L2 * 0.6, -w]].map((e) => [e[0] * 0.9 + b, e[1] * 0.9 + i * 0.3]), t2, T.leaves); } }
        for (const [q, k3] of [[0.55, 0.20], [0.72, 0.15], [0.88, 0.09]]) { const c = M.lerp([x, 0, z], p2, q), R1 = h * k3 * 0.86, C = [o[0] + c[0], c[1], o[1] + c[2]]; W.prims.push({ t: 2, c: C, r: R1, kind: 'grass', lo: M.sub(C, [R1, R1, R1]), hi: M.add(C, [R1, R1, R1]) }); } };
      // a dead one: only arms
      const snag = (x, z, h = r(4, 7), k = r(0.2, 0.34)) => { const t = [0.70, 0.68, 0.66], go = (p, d, l, w, n) => { const e = M.addScaled(p, d, l); K.cone(p, e, w, w * 0.62, bark(t, { seg: n > 2 ? 8 : n > 1 ? 5 : 4, caps: false })); if (n > 0) for (let i = 0; i < (n > 2 ? 3 : 2); i++) { const b = r(0, 6.283); go(M.lerp(p, e, i ? r(0.55, 0.95) : 1), M.norm([d[0] + Math.cos(b) * 0.85, d[1] * 0.7 + r(-0.1, 0.5), d[2] + Math.sin(b) * 0.85]), l * r(0.5, 0.72), w * 0.60, n - 1); } }; K.cone([x, -0.02, z], [x, 0.4, z], k * 1.5, k, bark(t, { caps: false })); go([x, 0.36, z], M.norm([r(-0.12, 0.12), 1, r(-0.12, 0.12)]), h * 0.5, k, 3); };
      const bush = (x, z, k = 1) => { const n = 3; for (let i = 0; i < n; i++) { const b = i * 2.1 + x, q = k * r(0.40, 0.62); K.ball(x + Math.cos(b) * k * 0.34, q * 0.72, z + Math.sin(b) * k * 0.34, q, leaf(M.scale([0.62, 0.78, 0.56], r(0.7, 1.15)), { scale: 1 })); } }, fallen = (x0, z0, x1, z1, k) => { K.cone([x0, k * 0.86, z0], [x1, k * 0.7, z1], k, k * 0.72, bark([0.74, 0.72, 0.70], { seg: 12 })); };
      const post = (x, z, on = 1) => { K.cone([x, 0, z], [x, 2.1, z], 0.06, 0.05, Object.assign({ seg: 7 }, dark)); K.beam([x, 2.0, z], [x + 0.42, 2.12, z], 0.05, 0.05, dark); K.cone([x + 0.38, 1.98, z], [x + 0.38, 2.1, z], 0.006, 0.006, Object.assign({ seg: 4 }, iron)); K.cone([x + 0.38, 1.92, z], [x + 0.38, 1.98, z], 0.075, 0.03, Object.assign({ seg: 8 }, iron)); K.cone([x + 0.38, 1.76, z], [x + 0.38, 1.92, z], 0.052, 0.052, on ? K.glow([1, 0.62, 0.22], { seg: 8 }) : { lay: T.flat, kind: 'glass', tint: [0.2, 0.2, 0.2], seg: 8 }); K.cone([x + 0.38, 1.73, z], [x + 0.38, 1.76, z], 0.075, 0.075, Object.assign({ seg: 8 }, iron)); if (on) K.lamp(x + 0.38, 1.70, z, lan, 3.2); };
      // walls of boards on a frame, with openings: [from, to, bottom, top] along it
      const wall = (ax, at, a, b, h, holes, t = [0.60, 0.50, 0.41]) => { const seg = (u0, u1, y0, y1) => { if (u1 - u0 < 0.02 || y1 - y0 < 0.02) return; ax === 'x' ? B(u0, y0, at - 0.07, u1, y1, at + 0.07, wood(t, { scale: 0.5 })) : B(at - 0.07, y0, u0, at + 0.07, y1, u1, wood(t, { scale: 0.5 })); }; let u = a; for (const [p, q, y0, y1] of holes.concat([[b, b, 0, h]])) { seg(u, p, 0, h); if (q > p) { seg(p, q, 0, y0); seg(p, q, y1, h); const fr = (c, d, y2, y3) => (ax === 'x' ? B(c, y2, at - 0.11, d, y3, at + 0.11, dark) : B(at - 0.11, y2, c, at + 0.11, y3, d, dark)); fr(p - 0.08, p, y0, y1 + 0.08); fr(q, q + 0.08, y0, y1 + 0.08); fr(p - 0.08, q + 0.08, y1, y1 + 0.09); if (y0 > 0) fr(p - 0.1, q + 0.1, y0 - 0.07, y0); } u = q; } };
      const house = (x0, z0, x1, z1, h, N, S, Wt, E, ridge = 1.7) => { const lx = x1 - x0 > z1 - z0; wall('x', z0, x0, x1, h, N); wall('x', z1, x0, x1, h, S); wall('z', x0, z0, z1, h, Wt); wall('z', x1, z0, z1, h, E); for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - 0.12, 0, z - 0.12, x + 0.12, h, z + 0.12, dark); K.mat(x0, z0, x1, z1, { lay: T.planks, tint: [0.52, 0.42, 0.34], scale: 0.5 }, 0.012);
        const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, rf = wood([0.26, 0.22, 0.20], { scale: 0.6 }), e = 0.55; if (lx) { for (const s of [-1, 1]) K.beam([cx, h + ridge / 2 + 0.02, cz + s * ((z1 - z0) / 4 + e / 2)], [cx + 0.01, h + ridge / 2 + 0.02, cz + s * ((z1 - z0) / 4 + e / 2)], 0.01, 0.01, { draw: false, solid: false, lay: T.flat }); const hw = (z1 - z0) / 2 + e, sl = Math.hypot(hw, ridge + e * ridge / ((z1 - z0) / 2)), an = Math.atan2(ridge, (z1 - z0) / 2); for (const s of [-1, 1]) W.box([o[0] + cx, h + ridge - Math.sin(an) * sl / 2 + 0.05, o[1] + cz + s * Math.cos(an) * sl / 2], [(x1 - x0) / 2 + e, 0.05, sl / 2], Object.assign({ q: M.qaxis([1, 0, 0], s * an) }, rf)); for (const x of [x0, x1]) for (let i = 0; i < 6; i++) { const y0 = h + (i * ridge) / 6, w = ((z1 - z0) / 2) * (1 - (i + 0.5) / 6); B(x - 0.06, y0, cz - w, x + 0.06, y0 + ridge / 6, cz + w, wood([0.52, 0.43, 0.35], { scale: 0.5 })); } } else { const hw = (x1 - x0) / 2, an = Math.atan2(ridge, hw), sl = (hw + e) / Math.cos(an); for (const s of [-1, 1]) W.box([o[0] + cx + s * Math.cos(an) * sl / 2, h + ridge - Math.sin(an) * sl / 2 + 0.05, o[1] + cz], [sl / 2, 0.05, (z1 - z0) / 2 + e], Object.assign({ q: M.qaxis([0, 0, 1], -s * an) }, rf)); for (const z of [z0, z1]) for (let i = 0; i < 6; i++) { const y0 = h + (i * ridge) / 6, w = hw * (1 - (i + 0.5) / 6); B(cx - w, y0, z - 0.06, cx + w, y0 + ridge / 6, z + 0.06, wood([0.52, 0.43, 0.35], { scale: 0.5 })); } }
        for (let i = 1; i < 4; i++) lx ? K.beam([x0 + ((x1 - x0) * i) / 4, h - 0.02, z0], [x0 + ((x1 - x0) * i) / 4, h - 0.02, z1], 0.14, 0.16, dark) : K.beam([x0, h - 0.02, z0 + ((z1 - z0) * i) / 4], [x1, h - 0.02, z0 + ((z1 - z0) * i) / 4], 0.14, 0.16, dark); };
      const taken = [[33.4, 21.4, 45.8, 32.6], [8, 23, 18.4, 32], [19.6, 16.0, 34.4, 28.2], [21.6, 40.6, 33.4, 53.4], [35.4, 39.4, 51, 52.6], [7.4, 41.4, 13, 47.4], [20.4, 32.4, 24.4, 36.4], [35.4, 5.4, 44.8, 14.8], [6.4, 6.4, 11.6, 11.6], [43, 7, 48, 11.6], [14.6, 6.4, 29.4, 13.4], [36, 52.6, 49, 56.4], [44.8, 12, 50, 20], [6, 34, 10, 41]], free = (x, z, d) => taken.every((q) => x < q[0] - d || z < q[1] - d || x > q[2] + d || z > q[3] + d);

      // ---------- the hunter's cabin
      house(35, 22.6, 44.4, 31.4, 2.7, [[38.6, 39.8, 0.9, 1.9]], [[37.5, 39.5, 0, 2.3], [41.2, 42.4, 0.9, 1.9]], [[25.6, 27.6, 0, 2.3]], [[24.4, 25.6, 0.9, 1.9], [27.5, 29.5, 0, 2.3]]); { const t = L(43.4, 24.0, -PI / 2); t.b(0, 0.24, 0, 2.0, 0.34, 1.1, dark); t.b(0, 0.46, 0, 1.94, 0.14, 1.04, cloth([0.46, 0.42, 0.34])); t.b(0.2, 0.55, 0, 1.4, 0.08, 1.1, cloth([0.20, 0.06, 0.05])); t.b(-0.76, 0.58, 0, 0.36, 0.12, 0.7, cloth([0.62, 0.58, 0.48])); } K.table(39.6, 26.8, 0.1, 1.6, 0.9, 0.74, logw); K.chair(39.4, 27.9, PI, logw, [0.12, 0.09, 0.06]); K.chair(40.9, 26.6, -PI / 2 + 0.3, logw, [0.12, 0.09, 0.06]); K.candle(39.8, 0.74, 26.8, 1, 2.2); K.shelf(36.6, 22.98, 0, 1.8, 2.0, 0.6, [0.36, 0.30, 0.24]); K.wardrobe(41.4, 23.02, 0, 1.3, 2.1, 1.0); { const t = L(35.6, 29.9, PI / 2), k = met([0.13, 0.13, 0.14]); t.b(0, 0.46, 0, 0.8, 0.60, 0.6, k); for (const s of [-1, 1]) for (const v of [-1, 1]) t.c([s * 0.32, 0, v * 0.22], [s * 0.32, 0.18, v * 0.22], 0.03, 0.03, k); t.b(0, 0.44, 0.305, 0.42, 0.26, 0.012, K.glow([1, 0.36, 0.08])); t.c([0, 0.76, 0], [0, 3.6, 0], 0.08, 0.08, k); t.lamp(0, 0.6, 0.7, fire, 2.6); } K.barrel(43.7, 30.7); K.crate(43.6, 26.6, 0.6, 0, 0.2); for (let i = 0; i < 9; i++) K.cone([36.2 + (i % 5) * 0.23, 0.12 + ((i / 5) | 0) * 0.20, 31.9], [36.2 + (i % 5) * 0.23, 0.12 + ((i / 5) | 0) * 0.20, 32.6], 0.10, 0.10, bark([0.7, 0.66, 0.6], { seg: 7 })); K.bulb(39.7, 2.35, 25.0, lan, 3.6, 0.06, 2.65); post(36.9, 32.4); post(45.2, 27.0); K.crate(45.2, 30.4, 0.7);
      // ---------- the barn: tools, straw, a place to be cornered in
      house(9.4, 24.0, 17.2, 31.0, 2.9, [[12.0, 14.4, 0, 2.5]], [[11.4, 14.6, 0, 2.5]], [[26.8, 27.8, 1.1, 1.9]], [[26.4, 28.8, 0, 2.5]], 2.0); for (const [x, z, h] of [[10.3, 25.0, 0], [10.3, 26.1, 0], [10.4, 25.5, 0.6], [16.2, 30.1, 0], [15.1, 30.3, 0]]) W.box([o[0] + x, h + 0.3, o[1] + z], [0.5, 0.3, 0.42], { q: M.qyaw(r(-0.2, 0.2)), lay: T.litter, kind: 'grass', tint: [1.45, 1.40, 0.95], scale: 1 }); K.table(16.5, 25.4, PI / 2, 1.8, 0.7, 0.85, logw); for (let i = 0; i < 5; i++) K.beam([17.08, 1.3 + (i % 2) * 0.3, 24.6 + i * 0.36], [17.06, 2.2, 24.6 + i * 0.36], 0.05, 0.03, i % 2 ? dark : met([0.4, 0.3, 0.26], { lay: T.rust })); K.barrel(9.9, 30.5); K.barrel(10.6, 30.6); K.bulb(13.3, 2.4, 27.5, lan, 3.4, 0.06, 2.85); K.crate(9.9, 28.8, 0.75, 0, 0.2); { const t = L(13.2, 26.6, 0.4); for (const s of [-1, 1]) { t.b(s * 0.45, 0.42, 0, 0.06, 0.06, 1.4, logw); t.c([s * 0.45, 0, -0.6], [s * 0.45, 0.42, -0.6], 0.03, 0.03, logw); } t.b(0, 0.52, 0.1, 0.86, 0.20, 1.0, logw); for (const s of [-1, 1]) t.c([s * 0.5, 0.26, 0.45], [s * 0.56, 0.26, 0.45], 0.26, 0.26, Object.assign({ seg: 12 }, dark)); }
      // ---------- the camp. The fire is still going
      { const cx = 27, cz = 46.6; for (let i = 0; i < 10; i++) { const a = i * 0.628; rock(cx + Math.cos(a) * 0.72, 0.06, cz + Math.sin(a) * 0.72, r(0.13, 0.19), 0.8); } for (let i = 0; i < 6; i++) { const a = i * 1.047; K.cone([cx + Math.cos(a) * 0.44, 0.06, cz + Math.sin(a) * 0.44], [cx + Math.cos(a) * 0.04, 0.44, cz + Math.sin(a) * 0.04], 0.055, 0.045, bark([0.3, 0.26, 0.24], { seg: 6 })); } for (let i = 0; i < 9; i++) K.ball(cx + r(-0.3, 0.3), 0.07, cz + r(-0.3, 0.3), r(0.03, 0.06), K.glow([1, 0.34, 0.06], { smooth: 1, detail: 1 })); for (let i = 0; i < 5; i++) { const a = i * 1.2566, h = r(0.4, 0.75); K.cone([cx + Math.cos(a) * 0.12, 0.10, cz + Math.sin(a) * 0.12], [cx + Math.cos(a) * 0.05, h, cz + Math.sin(a) * 0.05], 0.09, 0.004, K.glow([1, 0.46, 0.10], { seg: 5 })); } K.lamp(cx, 0.85, cz, fire, 14);
        for (const [a, d] of [[0.4, 2.3], [2.4, 2.4], [4.3, 2.3]]) { const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; fallen(x - Math.sin(a) * 1.0, z + Math.cos(a) * 1.0, x + Math.sin(a) * 1.0, z - Math.cos(a) * 1.0, 0.24); }
        const tent = (x, z, a, c) => { const t = L(x, z, a), l = 2.5, h = 1.5, w = 1.15, an = Math.atan2(h, w), sl = Math.hypot(w, h), k = cloth(c); for (const s of [-1, 1]) { t.b(s * w / 2, h / 2, 0, sl, 0.035, l, k, M.qaxis([0, 0, 1], -s * an)); t.c([s * w, 0, l / 2], [s * (w + 0.5), 0, l / 2 + 0.4], 0.02, 0.02, dark); } for (let i = 0; i < 5; i++) { const q = 1 - (i + 0.5) / 5; t.b(0, ((i + 0.5) * h) / 5, -l / 2 + 0.02, 2 * w * q, h / 5, 0.03, Object.assign({}, k, { draw: false })); } W.quad(W.buf, [t.p(-w, 0, -l / 2 + 0.02), t.p(0, h, -l / 2 + 0.02), t.p(0, h, -l / 2 + 0.02), t.p(w, 0, -l / 2 + 0.02)], M.qrot(t.q, [0, 0, -1]), [[0, 0], [w * 1.6, h * 1.6], [w * 1.6, h * 1.6], [w * 3.2, 0]], k.tint, k.lay); for (const v of [-1, 1]) t.c([0, 0, v * l / 2], [0, h + 0.08, v * l / 2], 0.03, 0.03, dark); t.b(0.1, 0.06, -0.2, 0.7, 0.10, 1.7, cloth([0.08, 0.14, 0.10])); }; tent(23.2, 44.6, PI / 2 - 0.3, [0.10, 0.16, 0.07]); tent(31.2, 44.4, -PI / 2 + 0.35, [0.20, 0.13, 0.05]); tent(27.6, 51.2, PI, [0.07, 0.10, 0.16]); K.crate(24.0, 48.4, 0.6); K.crate(24.6, 48.9, 0.5); K.barrel(30.2, 49.0); for (let i = 0; i < 12; i++) K.cone([31.4 + (i % 4) * 0.23, 0.12 + ((i / 4) | 0) * 0.20, 48.0], [31.4 + (i % 4) * 0.23, 0.12 + ((i / 4) | 0) * 0.20, 48.8], 0.10, 0.10, bark([0.7, 0.66, 0.6], { seg: 7 })); }
      // ---------- black water with a landing stage nobody uses
      { const cx = 27, cz = 22, n = 28, t = [0.012, 0.022, 0.024], ed = (i, k = 1) => { const a = (i / n) * 6.28319, q = k * (1 + 0.10 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 5)); return [cx + Math.cos(a) * 6.3 * q, cz + Math.sin(a) * 5.0 * q]; }; for (let i = 0; i < n; i++) { const a = ed(i), b = ed(i + 1); K.sheet([[cx, 0.03, cz], [a[0], 0.03, a[1]], [b[0], 0.03, b[1]], [cx, 0.03, cz]], [0, 1, 0], [[1999, 0], [1999, 1], [2000, 1], [2000, 0]], t, T.flat); } for (let i = 0; i < 26; i++) { const a = ed(r(0, n), r(0.98, 1.10)); if (W.rand() < 0.35) rock(a[0], 0.05, a[1], r(0.16, 0.42), 0.6); else for (let k = 0; k < 5; k++) K.beam([a[0] + r(-0.2, 0.2), 0, a[1] + r(-0.2, 0.2)], [a[0] + r(-0.35, 0.35), r(0.6, 1.1), a[1] + r(-0.35, 0.35)], 0.035, 0.008, { lay: T.leaves, kind: 'grass', tint: [0.7, 0.8, 0.5], scale: 1, solid: false }); }
        B(26.2, 0.24, 24.0, 27.8, 0.30, 28.0, logw); for (const z of [24.2, 26, 27.8]) for (const x of [26.25, 27.75]) K.cone([x, 0, z], [x, 0.62, z], 0.07, 0.06, bark([0.6, 0.56, 0.52], { seg: 7 })); const b = L(29.4, 23.6, 0.5); b.b(0, 0.10, 0, 0.9, 0.06, 2.2, logw); for (const s of [-1, 1]) { b.b(s * 0.5, 0.28, 0, 0.05, 0.40, 2.3, logw, M.qaxis([0, 0, 1], -s * 0.25)); b.b(0, 0.28, s * 1.15, 0.9, 0.40, 0.05, logw); b.b(0, 0.36, s * 0.45, 1.0, 0.04, 0.24, logw); } post(25.7, 28.4); }
      // ---------- graves
      { const st = stone([0.62, 0.65, 0.62]), g = (x, z, k) => { const t = L(x, z, r(-0.16, 0.16)), h = r(0.62, 0.95), q = M.qaxis([1, 0, 0], r(-0.16, 0.10)); if (k === 0) { t.b(0, h / 2, 0, 0.58, h, 0.13, st, q); W.cone(t.p(0, h, -0.065), t.p(0, h, 0.065), 0.29, 0.29, Object.assign({ seg: 14 }, st)); } else if (k === 1) { t.b(0, 0.55, 0, 0.16, 1.1, 0.14, st, q); t.b(0, 0.78, 0, 0.62, 0.16, 0.14, st, q); t.b(0, 0.08, 0, 0.5, 0.16, 0.4, st); } else t.b(0, h * 0.4, 0, 0.66, h * 0.8, 0.14, st, q); t.b(0, 0.05, 0.95, 0.75, 0.10, 1.6, { lay: T.dirt, kind: 'grass', tint: [0.7, 0.7, 0.66], scale: 0.5 }); }; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) if (!(i > 3 && j === 0)) g(37.6 + i * 2.05 + r(-0.15, 0.15), 41.6 + j * 3.5 + r(-0.15, 0.15), (W.rand() * 3) | 0);
        // the vault
        const v = { lay: T.stone, kind: 'stone', tint: [0.62, 0.64, 0.60], scale: 0.5 }; B(45.4, 0, 40.2, 45.7, 2.5, 43.4, v); B(49.6, 0, 40.2, 49.9, 2.5, 43.4, v); B(45.4, 0, 40.0, 49.9, 2.5, 40.3, v); B(45.4, 0, 43.1, 46.7, 2.5, 43.4, v); B(48.6, 0, 43.1, 49.9, 2.5, 43.4, v); B(45.2, 2.5, 39.8, 50.1, 2.72, 43.8, stone([0.6, 0.62, 0.58])); for (const x of [46.0, 49.3]) K.column(x, 44.0, 2.5, 0.16, stone([0.7, 0.72, 0.68])); B(45.4, 2.42, 43.4, 49.9, 2.62, 44.3, stone([0.6, 0.62, 0.58])); const c = L(47.65, 41.2, PI / 2); c.b(0, 0.34, 0, 0.9, 0.68, 0.9, stone([0.55, 0.57, 0.54])); c.b(0.1, 0.73, 0.06, 1.0, 0.10, 1.0, stone([0.66, 0.68, 0.64]), M.qyaw(0.12)); K.candle(46.2, 0, 42.6, 3, 1.4); K.candle(49.2, 0, 42.4, 1, 1.0); post(44.2, 45.0); post(36.4, 46.4);
        // iron railings, some of them down
        const rail = (x0, z0, x1, z1) => { const d = Math.hypot(x1 - x0, z1 - z0), n = Math.round(d / 0.3); for (const h of [0.25, 1.0]) K.beam([x0, h, z0], [x1, h, z1], 0.03, 0.03, iron); for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, z = z0 + ((z1 - z0) * i) / n; B(x - 0.012, 0, z - 0.012, x + 0.012, 1.2, z + 0.012, iron); } }; rail(35.9, 40.2, 35.9, 44.2); rail(35.9, 48.6, 35.9, 52.2); rail(35.9, 52.2, 40.6, 52.2); rail(43.8, 52.2, 50.2, 52.2); rail(36, 39.8, 39.2, 39.8); rail(50.6, 45.6, 50.6, 49.0); }
      // ---------- standing stones
      for (let i = 0; i < 6; i++) { const a = i * 1.0472 + 0.2, x = 40.2 + Math.cos(a) * 4.0, z = 10.2 + Math.sin(a) * 4.0, h = i === 3 ? 0.8 : r(1.8, 2.7); rock(x, h * 0.42, z, h * 0.30, 1.9, PI / 2 - a, 0.42); } rock(40.2, 0.16, 10.2, 0.72, 0.42); K.candle(40.0, 0.44, 10.2, 5, 2.6);
      // ---------- the look-out
      { const x0 = 8.6, x1 = 11.6, z0 = 42.6, z1 = 45.6, y = 3.4; for (const x of [x0, x1]) for (const z of [z0, z1]) K.cone([x, 0, z], [x, 5.4, z], 0.11, 0.09, bark([0.62, 0.58, 0.54], { seg: 7 })); B(x0 - 0.3, y - 0.10, z0 - 0.3, x1 + 0.3, y, z1 + 0.3, logw); for (const [a, b] of [[[x0, z0], [x1, z0]], [[x0, z1], [x1, z1]], [[x0, z0], [x0, z1]]]) { for (const h of [0.45, 0.9]) K.beam([a[0], y + h, a[1]], [b[0], y + h, b[1]], 0.08, 0.05, logw); K.beam([a[0], 0.4, a[1]], [b[0], 3.1, b[1]], 0.09, 0.05, logw); } for (const s of [0, 1]) K.beam([x1 + 0.9, 0, 43.8 + s * 0.6], [x1 + 0.25, y, 43.8 + s * 0.6], 0.07, 0.07, logw); for (let i = 1; i < 11; i++) { const t = i / 11; K.beam([x1 + 0.9 - 0.65 * t, y * t, 43.7], [x1 + 0.9 - 0.65 * t, y * t, 44.5], 0.05, 0.05, logw); } W.box([o[0] + 10.1, 5.5, o[1] + 44.1], [2.1, 0.05, 2.1], Object.assign({ q: M.qaxis([1, 0, 0], 0.14) }, dark)); K.bulb(10.1, 5.0, 44.1, lan, 3.0, 0.06, 5.4); }
      // ---------- the well
      { for (let i = 0; i < 12; i++) { const a = i * 0.5236; for (let j = 0; j < 3; j++) W.box([o[0] + 22.4 + Math.cos(a + j * 0.26) * 0.78, 0.13 + j * 0.25, o[1] + 34.4 + Math.sin(a + j * 0.26) * 0.78], [0.12, 0.12, 0.21], { q: M.qyaw(-(a + j * 0.26)), lay: T.concrete, kind: 'stone', tint: M.scale([0.62, 0.65, 0.62], r(0.8, 1.15)), scale: 0.7 }); } K.cone([22.4, 0.3, 34.4], [22.4, 0.31, 34.4], 0.7, 0.7, { lay: T.flat, kind: 'stone', tint: [0.003, 0.004, 0.005], seg: 16 }); for (const x of [21.5, 23.3]) K.cone([x, 0, 34.4], [x, 2.0, 34.4], 0.06, 0.05, Object.assign({ seg: 7 }, logw)); K.cone([21.5, 1.6, 34.4], [23.3, 1.6, 34.4], 0.07, 0.07, Object.assign({ seg: 8 }, logw)); for (const s of [-1, 1]) W.box([o[0] + 22.4, 2.10, o[1] + 34.4 + s * 0.40], [1.15, 0.03, 0.55], Object.assign({ q: M.qaxis([1, 0, 0], s * 0.6) }, dark)); K.cone([22.4, 1.55, 34.4], [22.4, 0.95, 34.4], 0.012, 0.012, iron); K.cone([22.4, 0.72, 34.4], [22.4, 0.95, 34.4], 0.10, 0.13, Object.assign({ seg: 10 }, logw)); }
      // ---------- the giant that came down
      fallen(15.4, 12.2, 27.6, 8.4, 0.62); K.cone([15.4, 0.55, 12.2], [14.7, 0.6, 12.4], 0.62, 1.15, bark([0.6, 0.56, 0.52], { seg: 11 })); for (let i = 0; i < 9; i++) { const a = r(0, 6.283); K.cone([14.8, 0.8, 12.4], [14.3 + r(-0.3, 0.2), Math.max(0.05, 0.8 + Math.sin(a) * 1.3), 12.5 + Math.cos(a) * 1.3], 0.09, 0.02, bark([0.6, 0.56, 0.52], { seg: 5 })); } for (const [x, z, a] of [[20, 10.8, 0.9], [23, 9.8, 2.3], [25.4, 9.1, 1.4]]) K.cone([x, 0.8, z], [x + Math.cos(a) * 1.6, r(1.4, 2.4), z + Math.sin(a) * 1.2], 0.11, 0.03, bark([0.7, 0.66, 0.62], { seg: 5 })); post(18.6, 13.8);
      // ---------- and trees, as far as you can see
      const P = [], put = (x, z, d) => { if (!open(x, z) || !open(x + 1, z) || !open(x - 1, z) || !open(x, z + 1) || !open(x, z - 1) || !free(x, z, d) || P.some((q) => Math.hypot(q[0] - x, q[1] - z) < q[2] + d)) return false; P.push([x, z, d]); return true; };
      for (let i = 0; i < 900 && P.length < 86; i++) { const e = i < 380, x = e ? pick([r(1.8, 4.6), r(50, 53), r(2, 52)]) : r(3, 52), z = e && x > 5 && x < 49.5 ? pick([r(1.8, 4.2), r(55, 58)]) : r(2, 58); if (put(x, z, e ? 1.15 : 1.55)) (W.rand() < 0.16 ? snag(x, z) : tree(x, z)); }
      const nT = P.length; for (let i = 0, n = 0; i < 700 && n < 34; i++) { const x = r(2, 53), z = r(2, 58); if (put(x, z, 1.0)) { bush(x, z, r(0.8, 1.35)); n++; } } for (let i = 0, n = 0; i < 700 && n < 22; i++) { const x = r(2, 53), z = r(2, 58); if (put(x, z, 1.05)) { const k = r(0.45, 1.05); rock(x, k * 0.32, z, k, r(0.6, 0.95)); if (W.rand() < 0.4) rock(x + k * 1.1, k * 0.16, z + r(-0.4, 0.4), k * 0.45, 0.7); n++; } } for (const [x, z, a] of [[31, 34.6, 0.4], [6, 18.6, 1.2], [48, 35.4, 2.0], [17.6, 38.2, 2.6], [44, 18.2, 0.2], [20.6, 55.6, 0.1]]) if (free(x, z, 0.4)) fallen(x - Math.cos(a) * 1.8, z - Math.sin(a) * 1.8, x + Math.cos(a) * 1.8, z + Math.sin(a) * 1.8, r(0.24, 0.36)); for (const [x, z] of [[20.4, 40.0], [33.2, 36.8], [33.0, 15.6], [19.0, 20.4], [47.6, 20.8], [5.8, 35.4], [15.6, 50.6], [47.4, 32.8], [30.6, 5.0]]) post(x, z, W.rand() < 0.85 ? 1 : 0); void nT; void G; void pla; void brass;
    }

    // ================= where monsters can walk =================
    navigation() {
      const n = (this.nav = new Uint8Array(W * D));
      for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) {
        const i = z * W + x; if (!this.open(i) || this.F[i] > 0 || this.C[i] < 2.6) continue;
        const s = STYLE[this.K[i]].name; if (s === 'lobby' || s === 'safe room' || s === 'caves' || s === 'monster room') continue;
        const d = Math.min(this.dist(x + 0.5, 0.75, z + 0.5), this.dist(x + 0.5, 1.3, z + 0.5), this.dist(x + 0.5, 1.9, z + 0.5));
        if (d > 0.42) n[i] = d > 0.7 ? 2 : 1;
      }
      // what an ape can walk: hatches and crawl spaces too, the lobby and the safe rooms
      const a = (this.navA = new Uint8Array(W * D)); for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) { const i = z * W + x; if (!this.open(i) || this.F[i] > 0 || this.C[i] < 1.15) continue; const g = this.floorY(x + 0.5, z + 0.5), d = Math.min(this.dist(x + 0.5, g + 0.34, z + 0.5), this.dist(x + 0.5, g + 0.75, z + 0.5)); if (d > 0.27) a[i] = d > 0.335 && this.dist(x + 0.5, g + 0.6, z + 0.5) > 0.45 ? 2 : 1; }
      // two tiles next to each other with something thin standing between them: no way through. Bit 1: towards +x, bit 2: towards +z
      const shut = (i, dx, dz, g, Y, r) => { const x = (i % W) + 0.5, z = ((i / W) | 0) + 0.5; for (const y of Y) { const d = this.dist(x + dx * 0.5, g + y, z + dz * 0.5); if (d < r) return 1; if (d < r + 0.15) for (const t of [0.35, 0.65]) if (this.dist(x + dx * t, g + y, z + dz * t) < r) return 1; } return 0; }, LM = (this.linkM = new Uint8Array(W * D)), LA = (this.linkA = new Uint8Array(W * D)), Ym = [0.75, 1.3, 1.9], Ya = [0.34, 0.75], fl = (i) => this.floorY((i % W) + 0.5, ((i / W) | 0) + 0.5);
      for (let i = 0; i < W * D; i++) for (const [o, dx, dz, b] of [[1, 1, 0, 1], [W, 0, 1, 2]]) { const j = i + o; if (n[i] && n[j] && n[i] + n[j] < 4 && shut(i, dx, dz, 0, Ym, 0.3)) LM[i] |= b; if (a[i] && a[j] && shut(i, dx, dz, Math.max(fl(i), fl(j)), Ya, 0.17)) LA[i] |= b; }
      // keep only what is joined up, map by map
      const step = (i, j) => Math.abs(this.floorY((i % W) + 0.5, ((i / W) | 0) + 0.5) - this.floorY((j % W) + 0.5, ((j / W) | 0) + 0.5)) < 0.42, sn = new Uint8Array(W * D), sa = new Uint8Array(W * D);
      const fill = (g, s, at, ok) => { const L = g === n ? LM : LA, c = this.at(at[0], at[1]), q = [c]; s[c] = 1; for (let h = 0; h < q.length; h++) for (const o of [1, -1, W, -W]) { const j = q[h] + o; if (g[j] && !s[j] && this.link(q[h], j, L) && (!ok || ok(q[h], j))) { s[j] = 1; q.push(j); } } return q; };
      this.maps = V.MAPS.map((m) => ({ walk: fill(n, sn, m.seed), walkA: fill(a, sa, m.seed, step) })); for (let i = 0; i < n.length; i++) { if (!sn[i]) n[i] = 0; if (!sa[i]) a[i] = 0; }
      this.walkable = this.maps[0].walk; this.walkableA = this.maps[0].walkA;
    }
    // can you step from one tile to the next one? L: linkM for monsters, linkA for apes
    link(i, j, L) { const d = j - i; return !(d === 1 ? L[i] & 1 : d === -1 ? L[j] & 1 : d > 0 ? L[i] & 2 : L[j] & 2); }
    // and across a corner: both ways round have to be free
    slant(i, j, nav, L) { const a = ((i / W) | 0) * W + (j % W), b = ((j / W) | 0) * W + (i % W); return !!(nav[a] && nav[b]) && this.link(i, a, L) && this.link(a, j, L) && this.link(i, b, L) && this.link(b, j, L); }
    // straight walk between two points without leaving walkable cells?
    walkClear(ax, az, bx, bz, nav = this.nav) { const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 0.35), K = nav === this.nav ? this.linkM : this.linkA; let was = -1; for (let i = 0; i <= n; i++) { const t = n ? i / n : 0, c = this.at(ax + (bx - ax) * t, az + (bz - az) * t); if (!nav[c]) return false; if (was >= 0 && c !== was) { const x = c % W !== was % W, z = ((c / W) | 0) !== ((was / W) | 0); if (x && z ? !this.slant(was, c, nav, K) : !this.link(was, c, K)) return false; } was = c; } return true; }
    // can eyes at a see point b? glass does not hide you
    sees(a, b, touch) {
      const d = M.sub(b, a), L = M.len(d); if (L < 0.01) return true; M.scale(d, 1 / L, d); this.seeThrough = !touch; let t = 0, ok = true;
      for (let i = 0; i < 90 && t < L; i++) { const s = this.dist(a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t); if (s < 0.02) { ok = false; break; } t += Math.max(s, 0.05); }
      this.seeThrough = false; return ok;
    }
    path(ax, az, bx, bz, nav = this.nav, raw = false) {
      const K = nav === this.nav ? this.linkM : this.linkA, s = this.nearNav(ax, az, nav), g = this.nearNav(bx, bz, nav); if (s < 0 || g < 0) return null;
      const N = W * D, G = this._g || (this._g = new Float32Array(N)), P = this._p || (this._p = new Int32Array(N)), St = this._s || (this._s = new Int32Array(N)), stamp = (this._n = (this._n || 0) + 2);
      const gx = g % W, gz = (g / W) | 0, H = (i) => { const x = Math.abs((i % W) - gx), z = Math.abs(((i / W) | 0) - gz); return Math.max(x, z) + 0.414 * Math.min(x, z); };
      const heap = [[H(s), s]]; G[s] = 0; P[s] = -1; St[s] = stamp;
      const push = (e) => { let i = heap.length; heap.push(e); while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= e[0]) break; heap[i] = heap[p]; i = p; } heap[i] = e; };
      const pop = () => { const r = heap[0], e = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c; } heap[i] = e; } return r; };
      while (heap.length) {
        const i = pop()[1]; if (St[i] === stamp + 1) continue; St[i] = stamp + 1; if (i === g) break;
        const x = i % W; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dz) continue; const j = i + dz * W + dx; if (x + dx < 0 || x + dx >= W || !nav[j] || St[j] === stamp + 1) continue; if (dx && dz ? !this.slant(i, j, nav, K) : !this.link(i, j, K)) continue; const c = G[i] + (dx && dz ? 1.414 : 1) * (nav[j] === 1 ? 1.8 : 1); if (St[j] === stamp && G[j] <= c) continue; G[j] = c; P[j] = i; St[j] = stamp; push([c + H(j), j]); }
      }
      if (St[g] !== stamp + 1) return null;
      const cells = []; for (let i = g; i >= 0; i = P[i]) cells.push([(i % W) + 0.5, ((i / W) | 0) + 0.5]); cells.reverse();
      if (raw) return cells; // tile by tile: for whoever has got caught on a corner
      // pull the string tight
      const out = [cells[0]]; let a = 0; while (a < cells.length - 1) { let b = Math.min(cells.length - 1, a + 24); while (b > a + 1 && !this.walkClear(cells[a][0], cells[a][1], cells[b][0], cells[b][1], nav)) b--; out.push(cells[b]); a = b; }
      return out;
    }
    nearNav(x, z, nav = this.nav) { const c = this.at(x, z); if (c >= 0 && nav[c]) return c; let best = -1, bd = 1e9; for (let r = 1; r < 9 && best < 0; r++) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const j = this.at(x + a, z + b); if (j >= 0 && nav[j]) { const d = a * a + b * b; if (d < bd) { bd = d; best = j; } } } return best; }

    // ================= split the picture into blocks so only what is near gets drawn =================
    chunk() {
      const b = this.buf, S = 12, m = new Map();
      for (let t = 0; t < b.idx.length; t += 3) { let x = 0, z = 0; for (let k = 0; k < 3; k++) { x += b.pos[b.idx[t + k] * 3]; z += b.pos[b.idx[t + k] * 3 + 2]; } const k = this.region(x / 3, z / 3) * 1e4 + Math.floor(x / 3 / S) * 100 + Math.floor(z / 3 / S); let a = m.get(k); if (!a) m.set(k, (a = [])); a.push(b.idx[t], b.idx[t + 1], b.idx[t + 2]); }
      const idx = []; this.chunks = [];
      for (const [key, a] of m) { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const i of a) for (let k = 0; k < 3; k++) { const v = b.pos[i * 3 + k]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; } this.chunks.push({ start: idx.length, count: a.length, lo, hi, map: Math.floor(key / 1e4) }); for (const i of a) idx.push(i); }
      b.idx = idx;
    }

    // ================= collision queries =================
    index() {
      for (let i = 0; i < this.prims.length; i++) {
        const p = this.prims[i]; p.id = i;
        for (let x = Math.floor((p.lo[0] - CAP) / CELL); x <= Math.floor((p.hi[0] + CAP) / CELL); x++)
          for (let z = Math.floor((p.lo[2] - CAP) / CELL); z <= Math.floor((p.hi[2] + CAP) / CELL); z++) {
            const k = (x + 64) * 256 + z + 64; let a = this.grid.get(k); if (!a) this.grid.set(k, (a = [])); a.push(p);
          }
      }
    }
    primDist(p, x, y, z) {
      if (p.t === 0) {
        const dx = x - p.c[0], dy = y - p.c[1], dz = z - p.c[2], q = p.iq, qx = q[0], qy = q[1], qz = q[2], qw = q[3];
        const tx = 2 * (qy * dz - qz * dy), ty = 2 * (qz * dx - qx * dz), tz = 2 * (qx * dy - qy * dx);
        const a = Math.abs(dx + qw * tx + qy * tz - qz * ty) - p.h[0], b = Math.abs(dy + qw * ty + qz * tx - qx * tz) - p.h[1], c = Math.abs(dz + qw * tz + qx * ty - qy * tx) - p.h[2];
        const A = a > 0 ? a : 0, B = b > 0 ? b : 0, C = c > 0 ? c : 0;
        return Math.sqrt(A * A + B * B + C * C) + Math.min(Math.max(a, b, c), 0);
      }
      if (p.t === 2) { // balls: close up, the real flat faces of the model
        const dx = x - p.c[0], dy = y - p.c[1], dz = z - p.c[2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) - p.r, f = p.faces; if (!f || d > 0.12) return d;
        let m = -1e9; for (let i = 0; i < f.length; i += 4) { const e = f[i] * dx + f[i + 1] * dy + f[i + 2] * dz - f[i + 3]; if (e > m) m = e; } return m;
      }
      // capped cone (after Inigo Quilez)
      const dx = x - p.a[0], dy = y - p.a[1], dz = z - p.a[2], h = dx * p.y[0] + dy * p.y[1] + dz * p.y[2];
      let rad = Math.sqrt(Math.max(0, dx * dx + dy * dy + dz * dz - h * h)), ra = p.ra, rb = p.rb; const L = p.L;
      if (rad < Math.max(ra, rb) + 0.12) { // close up: the flat sides of the model instead of a perfect circle
        const st = (Math.PI * 2) / p.seg, u = dx * p.x[0] + dy * p.x[1] + dz * p.x[2], v = dx * p.z[0] + dy * p.z[1] + dz * p.z[2]; let an = (Math.atan2(v, u) - p.tw) / st; an -= Math.floor(an) + 0.5; rad *= Math.cos(an * st); ra = p.ia; rb = p.ib;
      }
      const rba = rb - ra;
      const cax = Math.max(0, rad - (h < L * 0.5 ? ra : rb)), cay = Math.abs(h - L * 0.5) - L * 0.5;
      const f = M.clamp((rba * (rad - ra) + h * L) / (rba * rba + L * L), 0, 1), cbx = rad - ra - f * rba, cby = h - f * L;
      const s = cbx < 0 && cay < 0 ? -1 : 1;
      return s * Math.sqrt(Math.min(cax * cax + cay * cay, cbx * cbx + cby * cby));
    }
    // distance to the nearest solid (at most CAP); fills this.near with what it was
    dist(x, y, z) {
      let best = CAP, near = null;
      if (y < best) { best = y; near = 'ground'; }
      const a = this.grid.get((Math.floor(x / CELL) + 64) * 256 + Math.floor(z / CELL) + 64);
      if (a) for (let k = 0; k < a.length; k++) {
        const p = a[k];
        if (p.off) continue;
        if (this.seeThrough && p.kind === 'glass') continue;
        if (x < p.lo[0] - best || x > p.hi[0] + best || y < p.lo[1] - best || y > p.hi[1] + best || z < p.lo[2] - best || z > p.hi[2] + best) continue;
        const d = this.primDist(p, x, y, z); if (d < best) { best = d; near = p; }
      }
      if (z > 52 && x < 47.02 && this.cv) { const i = this.at(x, z); if (i >= 0 && (this.C[i] > 0 ? this.K[i] === ID.caves : best > 0)) { const d = this.cave(x, y, z); if (d < best) { best = d; near = this.cv; } } }
      this.near = near;
      return best;
    }
    normal(near, x, y, z) {
      if (near === 'ground' || !near) return [0, 1, 0]; if (near.t === 9) return this.caveNormal(x, y, z);
      const e = 0.0008, D = (a, b, c) => this.primDist(near, a, b, c);
      const n = [D(x + e, y, z) - D(x - e, y, z), D(x, y + e, z) - D(x, y - e, z), D(x, y, z + e) - D(x, y, z - e)];
      return M.len(n) < 1e-9 ? [0, 1, 0] : M.norm(n);
    }
    kindOf(near, x, z) { return !near ? 'stone' : near === 'ground' ? this.groundKind(x, z) : near.kind; }

    // how far a ball at p must move to stop overlapping anything
    pushOut(p, r) {
      const o = [0, 0, 0];
      for (let i = 0; i < 6; i++) {
        const x = p[0] + o[0], y = p[1] + o[1], z = p[2] + o[2], d = this.dist(x, y, z) - r;
        if (d > -0.0005) break;
        M.addScaled(o, this.normal(this.near, x, y, z), -d + 0.0004, o);
      }
      return o;
    }
    // sweep a ball; {hit, pos, n, kind, inside}
    sphereCast(from, to, r) {
      const res = { hit: false, pos: to, n: null, kind: null, inside: false }, p = from.slice();
      let d = this.dist(p[0], p[1], p[2]) - r;
      if (d < -0.004) { const o = this.pushOut(p, r); M.add(p, o, p); res.inside = true; }
      const dir = M.sub(to, p), len = M.len(dir);
      const stop = (deep) => {
        if (deep) M.add(p, this.pushOut(p, r), p);
        this.dist(p[0], p[1], p[2]);
        res.hit = true; res.pos = p; res.n = res.n || this.normal(this.near, p[0], p[1], p[2]); res.kind = this.kindOf(this.near, p[0], p[2]);
        return res;
      };
      if (len < 1e-7) { if (res.inside) return stop(); res.pos = p; return res; }
      M.scale(dir, 1 / len, dir);
      let t = 0;
      for (let i = 0; i < 160; i++) {
        d = this.dist(p[0], p[1], p[2]) - r;
        if (d < 0.0015) {
          const n = this.normal(this.near, p[0], p[1], p[2]);
          if (M.dot(dir, n) < -1e-3) { res.n = n; return stop(d < -0.0005); }
        }
        const s = Math.min(Math.max(d, 0.01), len - t);
        t += s; M.addScaled(p, dir, s, p);
        if (t >= len - 1e-7) {
          d = this.dist(p[0], p[1], p[2]) - r;
          if (d < -0.0005) { res.n = this.normal(this.near, p[0], p[1], p[2]); return stop(true); }
          res.pos = p; return res;
        }
      }
      return stop(true);
    }
  }
  V.World = World;
})(globalThis.V || (globalThis.V = {}));

// ===== models.js =====
// The small things you can pick up, and the ore they come from: the player's own models. Only the bits of eggshell and the
// splinters of rock are built from simple shapes here.
(function (V) {
  'use strict';
  const M = V.m, T = V.T;
  // a little world of its own to build one thing in: the same boxes, cones and balls the building is made of
  class Kit {
    constructor(seed = 1) { this.w = Object.create(V.World.prototype); const b = (this.b = { pos: [], nrm: [], uv: [], col: [], lay: [], idx: [] }); this.w.buf = this.w.glass = b; this.w.prims = []; this.w.rand = M.rng(seed); this.R = M.rng(seed * 7 + 3); }
    v(p, n, uv, c, lay) { const b = this.b; b.pos.push(...p); b.nrm.push(...n); b.uv.push(...uv); b.col.push(...c); b.lay.push(lay); return b.lay.length - 1; }
    // rings of points joined into a skin. rings: [{c, x, y, a, b}], drawn round the axes x and y
    skin(rings, seg, o) {
      const b = this.b, s = o.scale || 2, c = o.tint || [1, 1, 1], n = rings.length, first = b.lay.length; let run = 0; const per = 2 * Math.PI * Math.max(...rings.map((r) => Math.max(r.a, r.b)));
      const sq = (v) => (o.e ? Math.sign(v) * Math.pow(Math.abs(v), o.e) : v), at = (r, k) => { const t = (k / seg) * Math.PI * 2, u = sq(Math.cos(t)), w = sq(Math.sin(t)); return [r.c[0] + r.x[0] * u * r.a + r.y[0] * w * r.b, r.c[1] + r.x[1] * u * r.a + r.y[1] * w * r.b, r.c[2] + r.x[2] * u * r.a + r.y[2] * w * r.b]; };
      for (let i = 0; i < n; i++) { const r = rings[i], p = rings[Math.max(0, i - 1)], q = rings[Math.min(n - 1, i + 1)]; if (i) run += M.dist(r.c, rings[i - 1].c) + Math.abs(r.a - rings[i - 1].a); const tint = r.tint || c; for (let k = 0; k <= seg; k++) { const P = at(r, k), a = M.sub(at(q, k), at(p, k)), e = M.sub(at(r, k + 1), at(r, k - 1)); let m = M.cross(e, a); if (M.len(m) < 1e-9) m = M.sub(P, r.c); if (M.len(m) < 1e-9) m = M.scale(M.cross(r.x, r.y), i ? 1 : -1); this.v(P, M.norm(m), o.swap ? [run * s + (o.us || 0), o.band ? (o.uo || 0) + o.band * Math.abs(1 - (2 * k) / seg) : (k / seg) * per * s + (o.uo || 0)] : [(k / seg) * per * s, run * s], tint, o.lay); } }
      for (let i = 0; i + 1 < n; i++) for (let k = 0; k < seg; k++) { const p = first + i * (seg + 1) + k, q = p + seg + 1; b.idx.push(p, p + 1, q + 1, p, q + 1, q); } return this;
    }
    // a lump: a ball with its corners pushed in and out. flat: broken faces, otherwise worn smooth
    lump(c, r, o) {
      const R = this.R, sq = o.sq || [1, 1, 1], s = o.scale || 2, q = o.q || M.qnorm([R() - 0.5, R() - 0.5, R() - 0.5, R() - 0.5]); let f = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [-1, 0, 0], [0, 0, 1]], [[-1, 0, 0], [0, -1, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], [[0, -1, 0], [-1, 0, 0], [0, 0, -1]], [[1, 0, 0], [0, -1, 0], [0, 0, -1]]];
      for (let d = 0; d < (o.detail || 1); d++) { const g = []; for (const [a, b, e] of f) { const ab = M.norm(M.add(a, b)), be = M.norm(M.add(b, e)), ea = M.norm(M.add(e, a)); g.push([a, ab, ea], [ab, b, be], [ea, be, e], [ab, be, ea]); } f = g; }
      const key = (p) => p.map((v) => Math.round(v * 999)).join(), H = new Map(), w = o.rough === undefined ? 0.2 : o.rough; const put = (p) => { const k = key(p); let h = H.get(k); if (!h) { const e = 1 + (R() - 0.5) * 2 * w, z = M.qrot(q, [p[0] * r * sq[0] * e, p[1] * r * sq[1] * e, p[2] * r * sq[2] * e]); h = { p: M.add(c, z), n: [0, 0, 0] }; H.set(k, h); } return h; };
      const F = f.map((t) => t.map(put)); for (const t of F) { const n = M.cross(M.sub(t[1].p, t[0].p), M.sub(t[2].p, t[0].p)); t.n = M.norm(n); for (const h of t) M.add(h.n, n, h.n); }
      for (const t of F) { const sh = o.flat ? 0.82 + 0.36 * R() : 1, tint = M.scale(o.tint || [1, 1, 1], sh).map((v) => Math.min(1.45, v)), a = t.n.map(Math.abs), ids = t.map((h) => this.v(h.p, o.flat ? t.n : M.norm(h.n), a[1] > a[0] && a[1] > a[2] ? [h.p[0] * s, h.p[2] * s] : a[0] > a[2] ? [h.p[2] * s, h.p[1] * s] : [h.p[0] * s, h.p[1] * s], tint, o.lay)); this.b.idx.push(...ids); } return this;
    }
    done() { const b = this.b; return { aPos: new Float32Array(b.pos), aNrm: new Float32Array(b.nrm), aUV: new Float32Array(b.uv), aCol: new Float32Array(b.col), aLay: new Float32Array(b.lay), idx: new Uint32Array(b.idx) }; }
  }
  const arc = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));

  // ---------- the player's own models
  const bytes = (s) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); return a; };
  const own = (name) => V.MODELS[name].lod.map((l) => { const p = new Int16Array(bytes(l.p).buffer), n = new Int8Array(bytes(l.n).buffer), c = bytes(l.c), m = bytes(l.m), u = l.u ? new Uint16Array(bytes(l.u).buffer) : null, k = p.length / 3, o = { aPos: new Float32Array(k * 3), aNrm: new Float32Array(k * 3), aUV: new Float32Array(k * 2), aCol: new Float32Array(k * 3), aLay: new Float32Array(k), idx: new Uint16Array(bytes(l.i).buffer) }; for (let v = 0; v < k * 3; v++) { o.aPos[v] = (p[v] / 32767) * l.r; o.aNrm[v] = n[v] / 127; o.aCol[v] = (c[v] / 255) ** 2; } for (let v = 0; v < k; v++) { o.aLay[v] = m[v * 2] + m[v * 2 + 1] / 256; if (u) { o.aUV[v * 2] = u[v * 2] / 65535; o.aUV[v * 2 + 1] = u[v * 2 + 1] / 65535; } } return o; });
  // balls that fill a lump, for it to touch the world with: one at each far corner and one in the middle
  V.fit = (name, n = 11) => { const d = V.MODELS[name], l = d.lod[0], q = new Int16Array(bytes(l.p).buffer), P = [], half = Math.min(...[0, 1, 2].map((k) => (d.hi[k] - d.lo[k]) / 2)), r = half * 0.36; for (let i = 0; i < q.length; i += 3) P.push([q[i], q[i + 1], q[i + 2]].map((v) => (v / 32767) * l.r)); const L = [], mid = d.lo.map((v, k) => (v + d.hi[k]) / 2); let D = P.map((p) => -M.dist(p, mid)); for (let k = 0; k < n; k++) { let b = 0; for (let i = 1; i < P.length; i++) if (k ? D[i] > D[b] : D[i] < D[b]) b = i; const p = P[b], e = M.sub(p, mid), g = M.len(e) || 1; L.push([...M.add(mid, M.scale(e, Math.max(0, 1 - r / g))), r]); D = P.map((v, i) => Math.min(k ? D[i] : 9, M.dist(v, p))); } L.push([...mid, half * 0.8]); return L; };

  const GRIP = -0.13; // where a fist goes on the pickaxe's handle
  const MAKE = {
    shell: () => { const k = new Kit(12); k.skin(arc(4, (t) => ({ c: [0, 0.004 * Math.cos(t * 1.4), 0], x: [1, 0, 0], y: [0, 0, -1], a: 0.012 * Math.sin(t * 1.4) + 1e-5, b: 0.009 * Math.sin(t * 1.4) + 1e-5 })), 7, { lay: T.flat, tint: [0.80, 0.70, 0.56] }); return [k.done()]; },
    chip: () => { const k = new Kit(13); k.lump([0, 0, 0], 0.012, { lay: T.rock, tint: [1, 1, 1], flat: 1, detail: 0, rough: 0.3, scale: 3 }); return [k.done()]; },
  };
  for (const k in V.MODELS) MAKE[k] = () => own(k);
  V.Kit = Kit; V.PICKGRIP = GRIP; V.HINGE = V.MODELS.flap.at;
  // built the first time it is needed. near: how far away you are, so a distant screw costs next to nothing
  class Models { constructor(gfx) { this.g = gfx; this.m = {}; } get(name, d = 0) { const o = V.MODELS[name], L = this.m[name] || (this.m[name] = MAKE[name]().map((x) => Object.assign(this.g.mesh(x), { own: !!o }))); return L.length === 1 ? L[0] : L[d < o.near[0] ? 0 : d < o.near[1] ? 1 : 2]; } warm(list) { for (const n of list) this.get(n); } }
  V.Models = Models;
})(globalThis.V || (globalThis.V = {}));

// ===== loco.js =====
// Gorilla Tag style movement, following the open-source Gorilla Locomotion player:
// a hand sticks where it touches, your body moves opposite to the hand, and letting go keeps
// your recent speed (that is the jump). Your eyes ride at a height worked out from your REAL
// height, low enough that your hands reach the ground without crouching.
(function (V) {
  'use strict';
  const M = V.m;

  const DEF = (V.LOCO = {
    gravity: 9.8,
    handR: 0.05,        // hand contact ball
    headR: 0.13,
    bodyR: 0.1,         // kept thin so walls and tight gaps never shove you around
    maxArm: 1.5,
    unstick: 1.0,
    velLimit: 0.3,      // below this a push is not a jump
    jumpMul: 1.25,
    maxJump: 7.5,
    histTime: 0.08,     // seconds of movement averaged for a jump
    ratio: 0.42,        // eye height in the game = this * your real standing eye height
    minBody: 0.24,
  });

  class Loco {
    constructor(world, opts = {}) {
      this.w = world; this.o = Object.assign({}, DEF, opts);
      this.rigPos = [0, 0, 0]; this.rigYaw = 0; this.vel = [0, 0, 0];
      this.realEye = 1.5; this.offset = 0; this.armScale = 1;
      this.crawl = false; this.stump = [0, 0]; this.bends = [false, false]; this.sh = [null, null]; // stump: how long that arm still is. bends: it still has its elbow
      this.H = this.targetH; this.S = this.H; this.B = this.standH;
      this.hist = []; this.lastRig = [0, 0, 0]; this.lastHead = [0, 0, 0]; this.lastHeadY = null;
      this.lastHand = [[0, 0, 0], [0, 0, 0]]; this.handW = [[0, 0, 0], [0, 0, 0]]; this.headW = [0, 0, 0];
      this.touching = [false, false]; this.was = [false, false]; this.first = [[0, 0, 0], [0, 0, 0]];
      this.normals = [[0, 1, 0], [0, 1, 0]]; this.kinds = [null, null];
      this.taps = []; this.grounded = false; this.settle = 0; this.resetHands = true; this.ready = false;
      this.roomPrev = [null, null]; this.roomSpeed = [0, 0]; this.offFor = [1, 1]; this.lastTap = [-1, -1]; this.clock = 0;
    }
    // grown: as a monster everything about you is so many times bigger. null: an ape again
    grow(b) { this.big = b; this.o = Object.assign({}, DEF, b ? { handR: 0.07, headR: 0.2, bodyR: 0.17, maxArm: 1.95, jumpMul: b.jump, maxJump: b.top, unstick: 1.6, minBody: 0.5 } : null); }
    get quick() { return this.boost || 1; } // a monster in a rush
    // your eye height in the game, in metres
    get standH() { return M.clamp(this.realEye * this.o.ratio + this.offset, 0.36, 1.3) * (this.big ? this.big.eye : 1); }
    get targetH() { return this.crawl ? Math.min(0.31, this.standH * 0.5) : this.standH; } // no lower body: you lie on your chest

    toWorld(l, o = [0, 0, 0]) {
      const c = Math.cos(this.rigYaw), s = Math.sin(this.rigYaw);
      o[0] = this.rigPos[0] + l[0] * c + l[2] * s; o[1] = this.rigPos[1] + l[1]; o[2] = this.rigPos[2] - l[0] * s + l[2] * c;
      return o;
    }
    toWorldQ(q, o = [0, 0, 0, 1]) { return M.qmul(M.qyaw(this.rigYaw), q, o); }

    spawn(headL) {
      const [x, , z] = this.w.spawn;
      this.rigYaw = this.w.spawnYaw - this.headYaw0(); this.rigPos = [0, 0, 0];
      this.H = this.targetH; this.S = this.H; this.B = this.standH;
      const h = this.toWorld(headL);
      this.rigPos = [x - h[0], this.w.heightAt(x, z) + this.H - headL[1], z - h[2]];
      this.vel = [0, 0, 0]; this.jumped(headL); this.ready = true;
    }
    headYaw0() { return this.yawL || 0; }
    // after any teleport: forget old hand positions and speeds so nothing flings you
    jumped(headL) {
      this.hist.length = 0; M.copy(this.rigPos, this.lastRig); this.toWorld(headL, this.lastHead); this.lastHeadY = headL[1]; this.resetHands = true; this.settle = 3;
    }
    turn(angle, headL) {
      const a = this.toWorld(headL); this.rigYaw += angle; const b = this.toWorld(headL);
      M.add(this.rigPos, M.sub(a, b), this.rigPos);
      // stuck and free hands swing round with you, and so does your momentum
      const c = Math.cos(angle), s = Math.sin(angle), rot = (p, o) => { const x = p[0] - o[0], z = p[2] - o[2]; p[0] = o[0] + x * c + z * s; p[2] = o[2] - x * s + z * c; };
      rot(this.vel, [0, 0, 0]); for (const h of this.hist) rot(h.v, [0, 0, 0]);
      M.copy(this.rigPos, this.lastRig); this.toWorld(headL, this.lastHead);
      this.resetHands = true; this.settle = Math.max(this.settle, 1);
    }

    // i: which arm. With a piece missing, the stump is where that arm ends
    hand(headW, handL, o, i) {
      this.toWorld(handL, o);
      const as = this.armScale * (this.big ? this.big.reach : 1), x = (o[0] - headW[0]) * as, y0 = (o[1] - headW[1]) * as, y = this.big && y0 < -this.B ? -this.B + (y0 + this.B) * 0.3 : y0, z = (o[2] - headW[2]) * as, /* something this big does not bounce: what your arms push down past the floor lifts it only a little */ d = Math.hypot(x, y, z), k = d > this.o.maxArm ? this.o.maxArm / d : 1;
      o[0] = headW[0] + x * k; o[1] = headW[1] + y * k; o[2] = headW[2] + z * k; const L = i === undefined ? 0 : this.stump[i], S = this.sh[i]; if (L && S) { const a = o[0] - headW[0] - S[0], b = o[1] - headW[1] - S[1], c = o[2] - headW[2] - S[2], d = Math.hypot(a, b, c) || 1, q = this.bends[i] ? Math.min(1, L / d) : L / d; o[0] = headW[0] + S[0] + a * q; o[1] = headW[1] + S[1] + b * q; o[2] = headW[2] + S[2] + c * q; } return o;
    }

    // how high its head may be here and half a step further on
    under(head) {
      const w = this.w, r = this.o.headR, f = w.heightAt(head[0], head[2]) + 0.95, v = this.go || [0, 0], s = Math.hypot(v[0], v[1]); let lid = 99; if (head[1] - f > 2.6) return lid;
      for (const d of s > 0.4 ? [0, 0.35, 0.7] : [0]) { const x = head[0] + (d ? (v[0] / s) * d : 0), z = head[2] + (d ? (v[1] / s) * d : 0), y = Math.min(f, head[1]), c = w.sphereCast([x, y, z], [x, head[1] + 0.5, z], r); if (c.inside) continue; if (c.hit) lid = Math.min(lid, c.pos[1] - 0.015); } return lid;
    }
    // headL / hands[i].pos: positions in your real room, floor at y = 0
    update(dt, headL, hands) {
      const o = this.o, w = this.w;
      dt = Math.min(Math.max(dt, 1e-3), 1 / 30); this.taps.length = 0; this.clock += dt;
      this.H += M.clamp(this.targetH - this.H, -0.8 * dt, 0.8 * dt); this.B += M.clamp(this.standH - this.B, -0.8 * dt, 0.8 * dt); const crawl = this.crawl, low = crawl ? 0.16 : o.minBody;

      // ---- crouching and leaning in real life lowers you; standing back up stops at your game height
      const dy = this.lastHeadY === null ? 0 : headL[1] - this.lastHeadY; this.lastHeadY = headL[1];
      this.S = M.clamp(this.S + dy, low, this.H);

      // ---- fall, then rest on whatever is under your head
      this.vel[1] -= o.gravity * dt;
      const sp = M.len(this.vel); if (sp > 25) M.scale(this.vel, 25 / sp, this.vel);
      M.addScaled(this.rigPos, this.vel, dt, this.rigPos);
      let head = this.toWorld(headL), lift = 0; this.grounded = false;
      const down = w.sphereCast(head, [head[0], head[1] - this.S - 0.02, head[2]], 0.09);
      if (down.hit && !down.inside) {
        const d = head[1] - down.pos[1] + 0.09, n = down.n;
        if (d < this.S) {
          const vn = M.dot(this.vel, n);
          if (n[1] > 0.6) {
            this.grounded = true;
            if (this.vel[1] < 0) this.vel[1] = 0;
            const f = Math.exp((crawl ? -16 : -9) * dt); this.vel[0] *= f; this.vel[2] *= f; // no sliding about on your belly
          } else if (vn < 0) M.addScaled(this.vel, n, -vn, this.vel);
          const gap = this.S - d;
          lift = d < low ? low - d : Math.min(gap, Math.max(0.6, gap * 14) * dt);
          if (lift > 0) { const up = w.sphereCast(head, [head[0], head[1] + lift, head[2]], o.headR); lift = up.hit ? Math.max(0, up.pos[1] - head[1]) : lift; this.rigPos[1] += lift; }
        }
      }
      // slim body: only ever nudged sideways
      if (this.S > 0.45) {
        head = this.toWorld(headL);
        const push = w.pushOut([head[0], head[1] - 0.28, head[2]], o.bodyR);
        const l = Math.hypot(push[0], push[2]);
        if (l > 1e-5) { this.rigPos[0] += push[0]; this.rigPos[2] += push[2]; const nx = push[0] / l, nz = push[2] / l, vn = this.vel[0] * nx + this.vel[2] * nz; if (vn < 0) { this.vel[0] -= nx * vn; this.vel[2] -= nz * vn; } }
      }

      head = this.toWorld(headL);
      if (this.resetHands) {
        for (let i = 0; i < 2; i++) { this.hand(head, hands[i].pos, this.lastHand[i], i); M.add(this.lastHand[i], w.pushOut(this.lastHand[i], o.handR), this.lastHand[i]); this.was[i] = false; }
        M.copy(head, this.lastHead); this.resetHands = false;
      }

      // ---- first pass: do the hands touch, and how far must the body move to keep them there
      const cur = [[0, 0, 0], [0, 0, 0]], bias = 2 * o.gravity * dt * dt;
      for (let i = 0; i < 2; i++) {
        this.touching[i] = false; M.set(this.first[i], 0, 0, 0);
        this.hand(head, hands[i].pos, cur[i], i); if (!hands[i].ok) continue;
        const hit = w.sphereCast(this.lastHand[i], [cur[i][0], cur[i][1] - bias, cur[i][2]], o.handR);
        if (hit.hit) {
          if (hit.inside && !this.was[i]) this.settle = Math.max(this.settle, 2);
          M.sub(this.was[i] ? this.lastHand[i] : hit.pos, cur[i], this.first[i]);
          this.vel[0] = this.vel[1] = this.vel[2] = 0;
          this.touching[i] = true; this.normals[i] = hit.n; this.kinds[i] = hit.kind;
        }
      }
      if (this.big) this.lid = this.under(head); // under a lintel or a pipe it keeps its head down
      const both = (this.touching[0] || this.was[0]) && (this.touching[1] || this.was[1]);
      let move = M.add(this.first[0], this.first[1]); if (both) M.scale(move, 0.5, move); if (crawl) { const l = Math.hypot(move[0], move[2]), k = Math.min(0.6, (1.8 * dt) / (l || 1)); move[0] *= k; move[2] *= k; if (move[1] > 0) move[1] *= 0.3; } // dead weight: every pull drags you only part of the way, and there is nothing to jump with

      if (this.big && head[1] + move[1] > this.lid) move[1] = Math.max(-5 * dt, Math.min(move[1], this.lid - head[1]));
      // ---- the head never goes through anything
      if (move[0] || move[1] || move[2]) {
        const hit = w.sphereCast(this.lastHead, M.add(head, move), o.headR);
        if (hit.hit) {
          // slide along the surface instead of stopping dead
          const want = M.add(head, move), rest = M.sub(want, hit.pos), along = M.addScaled(rest, hit.n, -M.dot(rest, hit.n));
          const s2 = w.sphereCast(hit.pos, M.add(hit.pos, along), o.headR);
          M.sub(s2.pos, head, move);
        }
        M.add(this.rigPos, move, this.rigPos);
      }
      head = this.toWorld(headL);
      const hp = w.pushOut(head, o.headR), hl = M.len(hp);
      if (hl > 0) { M.add(this.rigPos, hp, this.rigPos); const n = M.scale(hp, 1 / hl), vn = M.dot(this.vel, n); if (vn < 0) M.addScaled(this.vel, n, -vn, this.vel); }
      this.toWorld(headL, this.headW); M.copy(this.headW, this.lastHead);

      // ---- where the hands end up
      for (let i = 0; i < 2; i++) {
        this.hand(this.headW, hands[i].pos, cur[i], i);
        if (!hands[i].ok) { M.copy(cur[i], this.lastHand[i]); this.touching[i] = false; continue; }
        const hit = w.sphereCast(this.lastHand[i], cur[i], o.handR);
        if (hit.hit) { M.copy(crawl && hit.n[1] > 0.5 ? w.sphereCast(hit.pos, [cur[i][0], hit.pos[1] + 0.004, cur[i][2]], o.handR).pos : hit.pos, this.lastHand[i]); this.touching[i] = true; this.normals[i] = hit.n; this.kinds[i] = hit.kind; }
        else M.copy(hit.pos, this.lastHand[i]);
      }

      // ---- speed history and the jump
      const v = M.sub(this.rigPos, this.lastRig); v[1] -= lift; M.scale(v, 1 / dt, v); if (this.big) this.go = [v[0], v[2]]; M.copy(this.rigPos, this.lastRig);
      if (this.settle > 0) { this.settle--; this.hist.length = 0; }
      else { this.hist.push({ v, dt }); let t = 0; for (const h of this.hist) t += h.dt; while (this.hist.length > 1 && t - this.hist[0].dt >= o.histTime) t -= this.hist.shift().dt; }
      if ((this.touching[0] || this.touching[1]) && this.hist.length) {
        const a = [0, 0, 0]; let t = 0; for (const h of this.hist) { M.addScaled(a, h.v, h.dt, a); t += h.dt; } M.scale(a, 1 / t, a);
        const s = M.len(a);
        if (s > o.velLimit) { const mx = crawl ? 1.5 : o.maxJump * this.quick, mu = crawl ? 0.8 : o.jumpMul * this.quick; M.scale(a, s * mu > mx ? mx / s : mu, this.vel); if (crawl) this.vel[1] = Math.min(this.vel[1], 0.5); }
      }

      // ---- free a hand that got left behind, and report new touches (for sound and buzz)
      for (let i = 0; i < 2; i++) {
        if (this.touching[i] && M.dist(cur[i], this.lastHand[i]) > o.unstick && !w.sphereCast(this.headW, cur[i], o.handR * 0.95).hit) { M.copy(cur[i], this.lastHand[i]); this.touching[i] = false; }
        const rp = hands[i].pos, pr = this.roomPrev[i];
        this.roomSpeed[i] = Math.max(pr ? M.dist(rp, pr) / dt : 0, this.roomSpeed[i] * 0.6); this.roomPrev[i] = rp.slice();
        if (this.touching[i] && !this.was[i] && this.offFor[i] > 0.04 && this.clock - this.lastTap[i] > 0.08) { this.lastTap[i] = this.clock; this.taps.push({ hand: i, speed: Math.max(this.roomSpeed[i], M.len(this.vel) * 0.5), kind: this.kinds[i], pos: this.lastHand[i].slice() }); }
        this.offFor[i] = this.touching[i] ? 0 : this.offFor[i] + dt;
        this.was[i] = this.touching[i]; M.copy(this.lastHand[i], this.handW[i]);
      }
      if (this.rigPos[1] < -60 || !isFinite(this.rigPos[0] + this.rigPos[1] + this.rigPos[2])) this.spawn(headL);
    }
  }

  // ---- finds your real height by itself: a quick reading as you arrive, and it corrects itself upwards
  // if you were still sitting down or putting the headset on. Leaning down never shrinks it.
  class HeightFinder {
    constructor() { this.reset(); }
    reset() { this.eye = 0; this.win = []; this.t = 0; }
    // y: headset height above your real floor. Returns true when the answer changed.
    feed(y, dt) {
      this.t += dt; this.win.push([this.t, y]); while (this.win.length && this.t - this.win[0][0] > 0.7) this.win.shift();
      if (this.t < 0.7) return false;
      const s = this.win.map((a) => a[1]).sort((a, b) => a - b), steady = M.clamp(s[(s.length * 0.25) | 0], 0.95, 1.95); // held for most of the window, so a hop does not count
      if (steady > this.eye + (this.eye ? 0.03 : 0)) { this.eye = steady; return true; }
      return false;
    }
  }
  V.Loco = Loco; V.HeightFinder = HeightFinder;
})(globalThis.V || (globalThis.V = {}));

// ===== rig.js =====
// Poses the Ape from your headset, hands and finger values, and the monsters from their walk (they share its bones).
// Trigger bends the index bones, grip bends the middle bones, thumb touch bends the thumb bones,
// using the rig's own L_/R_ Trigger and Grip clips. When a hand touches something its palm lies flat on it.
(function (V) {
  'use strict';
  V.SIZE = 0.64; // every player and every stand-in: metres to one unit of the rig
  const M = V.m, FLIP = M.qyaw(Math.PI); // the rig faces +Z, headsets look down -Z

  class RigPose {
    constructor(tpl, opts = {}) {
      this.tpl = tpl; const J = tpl.joints, n = J.length, B = tpl.byName; this.n = n;
      this.lr = J.map((j) => j.r.slice()); this.wp = J.map(() => [0, 0, 0]); this.wq = J.map(() => [0, 0, 0, 1]);
      this.ws = new Float32Array(n).fill(1); this.st = new Float32Array(n).fill(1); this.bones = new Float32Array(n * 16); this.full = new Float32Array(n * 16); this.tmp = new Float32Array(16);
      const rp = [], rq = [];
      for (const j of tpl.order) { const p = J[j].parent; if (p < 0) { rp[j] = J[j].t.slice(); rq[j] = J[j].r.slice(); } else { rq[j] = M.qmul(rq[p], J[j].r); rp[j] = M.add(rp[p], M.qrot(rq[p], J[j].t)); } }
      const b = (name) => { if (B[name] === undefined) throw new Error('Rig is missing bone ' + name); return B[name]; };
      this.root = b('Root'); this.chest = b('Chest'); this.neck = b('Neck'); this.head = b('Head');
      this.eye = M.sub(M.lerp(rp[b('Eye.L')], rp[b('Eye.R')], 0.5), rp[this.head]);
      this.eyeHeight = 0.98; // from the eyes down to the bottom of the torso, in rig units
      this.toChest = rp[this.chest][1] - rp[this.root][1];
      this.sides = ['L', 'R'].map((S, k) => {
        const ua = b('UpperArm.' + S), fa = b('Forearm.' + S), hd = b('Hand.' + S), sg = k ? -1 : 1;
        const hinge = M.norm(M.cross(M.sub(rp[fa], rp[ua]), M.sub(rp[hd], rp[fa])));
        const clip = (nm, re) => (tpl.clips[S + '_' + nm] || []).filter((c) => re.test(J[c.j].name));
        // hand frame in the rig: fingers +Y, palm towards -X (left) / +X (right), thumb side -Z
        return { k, ua, fa, hd, L1: M.len(J[fa].t), L2: M.len(J[hd].t), hUA: M.qrot(M.qconj(rq[ua]), hinge), hFA: M.qrot(M.qconj(rq[fa]), hinge), sg, f: [0, 1, 0], p: [-sg, 0, 0], th: [0, 0, -1], palm: [0, opts.palm || 0.095, 0], skin: opts.skin || 0.064,
          fingers: [clip('Trigger', /Index/), clip('Grip', /Middle/), clip('Grip', /Thumb/)], flat: 0, fn: [0, 1, 0], tilt: [0, 0, 0, 1] };
      });
      this.arms = this.sides.map((sd) => J.map((_, j) => j).filter((j) => { while (j >= 0) { if (j === sd.ua) return true; j = J[j].parent; } return false; }));
      this.rest = { rp, rq };
      const under = (j, a) => { while (j >= 0) { if (j === a) return true; j = J[j].parent; } return false; };
      this.headSet = J.map((_, j) => j).filter((j) => under(j, this.head));
      this.bodyYaw = null;
    }
    // 30 degrees lines open fingers up with the forearm for how controllers sit in the fist; the setting adds to it
    setTilt(deg) { for (const s of this.sides) s.tilt = M.qaxis([1, 0, 0], ((deg + 30) * Math.PI) / 180); }

    // p: {head, headQ, hands:[{pos,q}], fingers:[[index,middle,thumb]x2], touch:[bool x2], normals, scale, hideHead, dt}
    pose(p) {
      this.scale = p.scale; const J = this.tpl.joints, s = p.scale, lr = this.lr, wp = this.wp, wq = this.wq, dt = p.dt || 1 / 72;
      if (p.root) { // monsters: the body leads and the head follows
        const qb = M.qmul(p.root.q, FLIP), qn = M.qmul(qb, J[this.neck].r); this.ws.fill(s); this.st.fill(1); for (let j = 0; j < this.n; j++) M.qcopy(J[j].r, lr[j]);
        M.qcopy(qb, lr[this.root]); lr[this.head] = M.qmul(M.qconj(qn), M.qmul(p.headQ, FLIP)); this.curl(p); this.fk(p.root.pos); this.armsTo(p, qb, s, dt); this.fk(p.root.pos); this.write(p); return;
      }
      const qh = M.qmul(p.headQ, FLIP), yaw = M.yawOf(p.headQ);
      if (this.bodyYaw === null) this.bodyYaw = yaw; if (p.yaw !== undefined) this.bodyYaw = p.yaw;
      const dy = M.angWrap(yaw - this.bodyYaw); this.bodyYaw += dy * Math.min(1, (Math.abs(dy) > 0.9 ? 10 : Math.abs(dy) > 0.3 ? 4 : 1) * dt);
      const pitch = Math.asin(M.clamp(M.qrot(p.headQ, [0, 0, -1])[1], -1, 1)), lean0 = M.clamp(-pitch * 0.3, -0.2, 0.35) * (1 - (p.flat || 0)) + (p.flat || 0) * 1.12; // eyes: how high they are above the ground. Lower than the body is tall, and it bends forwards instead of sinking into the floor
      const [hd, tr] = p.trunk || [0.19, 0.79], bow = p.eyes > 0 ? Math.acos(M.clamp((p.eyes / s + 0.05 - hd) / tr, 0.12, 1)) : 0; this.bow = (this.bow || 0) + (bow - (this.bow || 0)) * Math.min(1, dt * 8); const lean = Math.max(lean0, this.bow);
      const qb = M.qmul(M.qmul(M.qyaw(this.bodyYaw), FLIP), M.qaxis([1, 0, 0], lean));
      const headPos = M.sub(p.head, M.qrot(qh, M.scale(this.eye, s)));
      const qn = M.qmul(qb, J[this.neck].r), neckPos = M.sub(headPos, M.qrot(qn, M.scale(J[this.head].t, s)));
      const chestPos = M.sub(neckPos, M.qrot(qb, M.scale(J[this.neck].t, s))), rootPos = M.sub(chestPos, M.qrot(qb, [0, this.toChest * s, 0]));
      this.ws.fill(s);
      for (let j = 0; j < this.n; j++) M.qcopy(J[j].r, lr[j]);
      M.qcopy(qb, lr[this.root]); lr[this.head] = M.qmul(M.qconj(qn), qh);
      this.curl(p); this.fk(rootPos); this.armsTo(p, qb, s, dt); this.fk(rootPos); this.write(p);
    }
    curl(p) { this.curlNow = p.fingers.map((f) => f.slice()); for (const sd of this.sides) sd.fingers.forEach((ch, i) => { const v = p.fingers[sd.k][i]; for (const c of ch) M.qslerp(c.a, c.b, M.clamp(v, 0, 1), this.lr[c.j]); }); }
    armsTo(p, qb, s, dt) {
      const J = this.tpl.joints, { lr, wp, wq } = this;
      for (const sd of this.sides) {
        const h = p.hands[sd.k], gq = M.qmul(h.q, sd.tilt);
        // controller grip: fingers point along -Y, the thumb side along -Z, palm faces inwards
        const gf = M.qrot(gq, [0, -1, 0]), gp = M.qrot(gq, [sd.sg, 0, 0]), gt = M.qrot(gq, [0, 0, -1]);
        const frame = (f, pm) => { const a = M.qfromBasis(sd.f, sd.p, M.cross(sd.f, sd.p)), b = M.qfromBasis(f, pm, M.cross(f, pm)); return M.qmul(b, M.qconj(a)); };
        let q = frame(gf, gp), wrist = M.sub(h.pos, M.qrot(q, M.scale(sd.palm, s)));
        // touching: lay the palm on the surface, fingers forward
        const on = p.touch && p.touch[sd.k];
        if (on) { if (sd.flat < 0.02) M.copy(p.normals[sd.k], sd.fn); else { M.lerp(sd.fn, p.normals[sd.k], Math.min(1, dt * 20), sd.fn); M.norm(sd.fn, sd.fn); } }
        sd.flat += ((on ? 1 : 0) - sd.flat) * Math.min(1, dt * (on ? 28 : 16));
        if (sd.flat > 0.02) {
          const nn = sd.fn, into = Math.max(0, -M.dot(gf, nn));
          let f = M.addScaled(gf, gt, into * 1.4); f = M.addScaled(f, nn, -M.dot(f, nn));
          if (M.len(f) < 0.05) f = M.addScaled(gt, nn, -M.dot(gt, nn)); if (M.len(f) < 0.05) f = M.addScaled(gf, nn, 0.5);
          f = M.norm(M.addScaled(f, nn, -M.dot(f, nn)));
          const q2 = frame(f, M.scale(nn, -1)), c2 = M.addScaled(h.pos, nn, sd.skin * s - V.LOCO.handR + 0.004), w2 = M.sub(c2, M.qrot(q2, M.scale(sd.palm, s)));
          q = M.qslerp(q, q2, sd.flat); wrist = M.lerp(wrist, w2, sd.flat);
        }
        // two-bone arm; it stretches a little rather than leaving your hand behind
        const S = wp[sd.ua]; let to = M.sub(wrist, S), d = M.len(to); const dir = d > 1e-6 ? M.scale(to, 1 / d) : M.qrot(qb, [0, -1, 0]);
        const k = M.clamp(d / ((sd.L1 + sd.L2) * s * 0.99), 1, 2.2); this.st[sd.ua] = this.st[sd.fa] = k;
        const L1 = sd.L1 * s * k, L2 = sd.L2 * s * k; d = M.clamp(d, 0.12 * (L1 + L2), (L1 + L2) * 0.999);
        const pole = p.poles ? p.poles[sd.k] : M.qrot(qb, [sd.sg * 0.8, -0.25, -0.65]); let perp = M.addScaled(pole, dir, -M.dot(pole, dir)); if (M.len(perp) < 1e-4) perp = M.qrot(qb, [0, 0, -1]); M.norm(perp, perp);
        const ca = M.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1), E = M.add(S, M.add(M.scale(dir, L1 * ca), M.scale(perp, L1 * Math.sqrt(1 - ca * ca)))), W = M.addScaled(S, dir, d), hg = M.norm(M.cross(perp, dir));
        const aim = (hl, dw) => { const Y = [0, 1, 0], a = M.norm(M.addScaled(hl, Y, -hl[1])), b = M.norm(M.addScaled(hg, dw, -M.dot(hg, dw))); return M.qmul(M.qfromBasis(dw, b, M.cross(dw, b)), M.qconj(M.qfromBasis(Y, a, M.cross(Y, a)))); };
        const qU = aim(sd.hUA, M.norm(M.sub(E, S))), qF = aim(sd.hFA, M.norm(M.sub(W, E)));
        // share the wrist twist with the forearm so the skin never wrings like a towel
        const rel = M.qmul(M.qconj(qF), q), tw = M.qnorm([0, rel[1], 0, rel[3] || 1e-6]); if (tw[3] < 0) { tw[1] *= -1; tw[3] *= -1; }
        const qF2 = M.qmul(qF, M.qslerp([0, 0, 0, 1], tw, 0.55));
        lr[sd.ua] = M.qmul(M.qconj(wq[J[sd.ua].parent]), qU); lr[sd.fa] = M.qmul(M.qconj(qU), qF2); lr[sd.hd] = M.qmul(M.qconj(qF2), q);
      }
    }
    write(p) {
      this.toBones(this.full); if (p.hideHead) { for (const j of this.headSet) this.ws[j] = 0.0001; this.toBones(this.bones); } else this.bones.set(this.full);
    }
    toBones(out) { const ibm = this.tpl.ibm; for (let j = 0; j < this.n; j++) { const e = this.ws[j]; M.m4compose(this.wp[j], this.wq[j], [e, e * this.st[j], e], this.tmp); M.m4mul(this.tmp, ibm.subarray(j * 16, j * 16 + 16), out.subarray(j * 16, j * 16 + 16)); } }
    fk(root) {
      const J = this.tpl.joints, { wp, wq, ws, st, lr } = this;
      for (const j of this.tpl.order) { const p = J[j].parent; if (p < 0) { M.copy(root, wp[j]); M.qcopy(lr[j], wq[j]); continue; } M.qmul(wq[p], lr[j], wq[j]); const t = J[j].t, r = M.qrot(wq[p], [t[0], t[1] * st[p], t[2]]); M.addScaled(wp[p], r, ws[p], wp[j]); }
    }
  }
  V.RigPose = RigPose;
})(globalThis.V || (globalThis.V = {}));

// ===== gfx.js =====
// Small WebGL2 renderer for the facility: layered surfaces with relief and shine, light baked into a 3D grid of air
// (so you, the monsters and the walls are all lit the same way), flickering lamps, contact shadows,
// a real mirror, and only the blocks of building near you are drawn.
(function (V) {
  'use strict';
  const M = V.m, NL = 32;
  const VOL = `uniform highp sampler3D uLight, uDir, uSdf;
uniform float uDim;
vec3 vp3(vec3 q){ return vec3(q.x / ${V.MAP.W}.0, q.z / ${V.MAP.D}.0, q.y / 11.0); }
vec3 air(vec3 q){ vec3 c = textureLod(uLight, vp3(q), 0.0).rgb; return c * c * (4.0 * uDim); }
float room(vec3 q){ return textureLod(uSdf, vp3(q), 0.0).r * 1.5 - 0.5; }
uniform vec3 uFog;`;
  const LIGHT = VOL + `
uniform vec3 uCam; uniform vec4 uBlob[8]; uniform vec4 uLampP[4]; uniform vec3 uLampC[4]; uniform vec4 uGlow, uTorch[3], uTorchD[3];
// haze picks up the colour of the light it hangs in
vec3 haze(vec3 c, vec3 w, float dist){ float f = exp(-pow(dist * 0.031, 1.6)); vec3 m = air(mix(uCam, w, 0.35)) + air(mix(uCam, w, 0.8)); return mix(uFog + m * 0.028, c, f); }
// a flashlight on a spot l away: a bright middle, a soft ring round it, and nothing past the wall it first meets
vec3 beam(int i, vec3 l, float k){ float a = 1.0 - k / uTorch[i].w, c = dot(-l, uTorchD[i].xyz), b = smoothstep(0.74, 0.93, c) * 0.34 + smoothstep(0.905, 0.985, c) * 0.80 + smoothstep(0.975, 1.0, c) * 0.30; return vec3(1.0, 0.93, 0.80) * (uTorchD[i].w * b * min(a * 2.2, 1.0) / (2.10 + k * k * 0.030)); }
vec4 MET = vec4(0.0); // the colour a metal gives back, and how much of a metal it is
vec3 lit(vec3 alb, vec3 n, vec3 w, float gloss, float self, vec3 v, float dist){
  vec3 q = w + n * 0.28, L = air(q), d = textureLod(uDir, vp3(q), 0.0).xyz * 2.0 - 1.0; float dl = length(d);
  // how open is the space in front of this spot: dark corners, under shelves, behind crates
  float ao = mix(0.30, 1.0, clamp(room(w + n * 0.13) / 0.13, 0.0, 1.0)) * mix(0.42, 1.0, clamp(room(w + n * 0.46) / 0.46, 0.0, 1.0));
  vec3 sum = L * (1.0 - 0.62 * dl + 1.3 * max(dot(n, d), 0.0));
  vec3 r = reflect(-v, n); float nv = max(dot(n, v), 0.0), fr = 0.18 + 0.82 * pow(1.0 - nv, 4.0), pw = mix(7.0, 110.0, gloss * gloss), pk = 0.7 + pw * 0.045; vec3 sp = L * dl * pow(max(dot(r, d / max(dl, 0.01)), 0.0), pw) * pk * 1.15;
  if (gloss > 0.16) { float t = r.y > 0.02 ? (3.0 - w.y) / r.y : 2.5; t = clamp(t, 0.5, 6.0); vec3 h1 = min(air(w + r * t) * 0.6 + air(w + r * t * 0.55) * 0.4, vec3(0.8)); sp += h1 * 0.4 * min(gloss, 1.0); } // soft mirror of the lamps above
  for (int i = 0; i < 4; i++) { vec3 l = uLampP[i].xyz - w; float k = length(l), a = max(1.0 - k / uLampP[i].w, 0.0); if (a > 0.0) { l /= max(k, 0.01); vec3 c = uLampC[i] * a * a / (0.35 + k * k * 0.22); sum += c * (0.2 + max(dot(n, l), 0.0)); sp += c * pow(max(dot(r, l), 0.0), pw) * pk; } }
  for (int i = 0; i < 3; i++) if (uTorch[i].w > 0.0) { vec3 l = uTorch[i].xyz - w; float k = length(l); if (k < uTorch[i].w) { l /= max(k, 0.01); vec3 e = beam(i, l, k); sum += e * (0.10 + 0.90 * max(dot(n, l), 0.0)); sp += e * pow(max(dot(r, l), 0.0), pw) * min(pk, 2.4) * 0.35; } }
  vec3 h = uGlow.xyz - w; float hk = length(h); sum += vec3(0.80, 0.92, 1.0) * uGlow.w * (0.35 + 0.65 * max(dot(n, h / max(hk, 0.01)), 0.0)) / (1.0 + hk * hk * 0.32);
  float occ = 1.0; if (dist < 14.0) for (int i = 0; i < 8; i++) { vec3 b = uBlob[i].xyz - w; float l = length(b); if (l < uBlob[i].w) occ *= 1.0 - self * 0.62 * smoothstep(uBlob[i].w, uBlob[i].w * 0.12, l) * clamp(dot(n, b / max(l, 0.001)) * 1.4 + 0.25, 0.0, 1.0); }
  return haze((alb * (sum + vec3(0.013, 0.018, 0.020)) + sp * gloss * mix(vec3(fr), MET.rgb * (2.0 + fr), MET.a)) * occ * ao, w, dist);
}
vec3 tone(vec3 c){ c *= 1.75; c = c * (1.0 + c * 0.10) / (1.0 + c * 0.46); c = mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 1.12); return sqrt(max(c, 0.0)); }`;
  const HEAD = '#version 300 es\nprecision highp float; precision highp sampler2DArray;\n';
  const WORLD_VS = HEAD + `in vec3 aPos, aNrm, aCol; in vec2 aUV; in float aLay; uniform mat4 uVP;
out vec3 vN, vCol, vW; out vec2 vUV; flat out float vLay;
void main(){ vW = aPos; vN = aNrm; vCol = aCol.r > 1.5 ? aCol : mix(vec3(dot(aCol, vec3(0.3, 0.5, 0.2))), aCol, 0.62) * 0.94; vUV = aUV; vLay = aLay; gl_Position = uVP * vec4(aPos, 1.0); }`;
  const PROP_VS = WORLD_VS.replace('uniform mat4 uVP;', 'uniform mat4 uVP, uM;').replace('vW = aPos; vN = aNrm;', 'vec4 m = uM * vec4(aPos, 1.0); vW = m.xyz; vN = mat3(uM) * aNrm;').replace('vec4(aPos, 1.0); }', 'm; }');
  const CLIP = `uniform vec4 uClip;`, CUT = `if (dot(vec4(vW, 1.0), uClip) < 0.0) discard;`;
  const ROCK = `
  if (vLay == 25.0) { vec3 j = texture(uGrain, vec3(vW.xz * 0.31 + vW.y * vec2(0.27, 0.19), 0.0)).rgb - 0.5; tint = vec3(0.94);
    // from the front, the side and above, whichever faces the spot; two pictures at once only where one takes over from the other
    // and never from an angle that would draw it out into streaks
    vec3 G = cross(sx, sy); float gn = length(G); G = gn > 1e-14 ? abs(G) / gn : vec3(1.0);
    vec3 k = pow(max(vCol + j * 0.30, 0.01), vec3(3.2)) * (smoothstep(0.06, 0.26, G) + 0.004); k /= k.x + k.y + k.z; k = max(k - 0.06, 0.0); k /= k.x + k.y + k.z; shade = 0.60 + 0.84 * texture(uGrain, vec3(vW.xz * 0.043 + vW.y * vec2(0.051, 0.037), 0.0)).b; t = vec4(0.0); K = uMat[25];
    float up = vUV.x + (j.b + j.r) * 0.34, dirt = smoothstep(0.74, 0.79, up); vec2 st = vec2(0.0); U = vec3(0.0); B = vec3(0.0);
    if (dirt > 0.0) { vec2 q = vW.xz * 0.3333; vec2 a = sx.xz * 0.3333, b = sy.xz * 0.3333; t = textureGrad(uTex, vec3(q, 26.0), a, b) * dirt; vec2 r = (textureGrad(uRel, vec3(q, 26.0), a, b).rg * 255.0 - 127.5) / 127.0; U += vec3(r.x, 0.0, r.y) * dirt; shade = mix(shade, 1.0, dirt * 0.4); }
    if (dirt < 1.0) { float z = 1.0 - dirt;
      if (k.x > 0.0) { vec2 q = vW.zy * 0.25, a = sx.zy * 0.25, b = sy.zy * 0.25; t += textureGrad(uTex, vec3(q, 25.0), a, b) * (k.x * z); vec2 r = (textureGrad(uRel, vec3(q, 25.0), a, b).rg * 255.0 - 127.5) / 127.0; U += vec3(0.0, r.y, r.x) * (k.x * z); }
      if (k.y > 0.0) { vec2 q = vW.xz * 0.25, a = sx.xz * 0.25, b = sy.xz * 0.25; t += textureGrad(uTex, vec3(q, 25.0), a, b) * (k.y * z); vec2 r = (textureGrad(uRel, vec3(q, 25.0), a, b).rg * 255.0 - 127.5) / 127.0; U += vec3(r.x, 0.0, r.y) * (k.y * z); }
      if (k.z > 0.0) { vec2 q = vW.xy * 0.25, a = sx.xy * 0.25, b = sy.xy * 0.25; t += textureGrad(uTex, vec3(q, 25.0), a, b) * (k.z * z); vec2 r = (textureGrad(uRel, vec3(q, 25.0), a, b).rg * 255.0 - 127.5) / 127.0; U += vec3(r.x, r.y, 0.0) * (k.z * z); } }
    vec2 q = k.y > max(k.x, k.z) ? vW.xz : k.x > k.z ? vW.zy : vW.xy; gr = texture(uGrain, vec3(q * 1.6, 0.0)).rgb; }`;
  const world = (clip, vs) => [vs || WORLD_VS.replace('aCol.r > 1.5 ?', 'aCol.r > 1.5 || aLay == 25.0 ?'), HEAD + LIGHT + (clip ? CLIP : '') + `uniform sampler2DArray uTex, uRel, uGrain; uniform vec4 uMat[${NL}]; uniform float uTime; in vec3 vN, vCol, vW; in vec2 vUV; flat in float vLay; out vec4 o;
void main(){ ${clip ? CUT : ''}
  // colour + shine, slope of the surface, and a finer grain that fades in when your face is close
  vec3 P = vec3(vUV, vLay), gr, sx = dFdx(vW), sy = dFdy(vW); vec2 ux = dFdx(vUV), uy = dFdy(vUV), sl = vec2(0.5); vec4 t, K; float shade = 1.0; vec3 U, B, tint = vCol;${vs ? '' : ROCK + ' else'}
  { K = uMat[int(vLay)]; t = texture(uTex, P); sl = texture(uRel, P).rg; gr = texture(uGrain, vec3(vUV * K.w, K.y)).rgb; } vec2 s = (sl * 255.0 - 127.5) / 127.0;
  vec3 e = uCam - vW; float dist = length(e); vec3 v = e / dist;
  if (vCol.r > 1.5) { o = vec4(tone(mix(uFog, ((vCol - 2.0) * (vCol - 2.0) * 3.0 + 0.03) * (0.04 + 0.96 * uDim), exp(-pow(dist * 0.017, 2.0)))), 1.0); return; }
  float near = K.z * smoothstep(4.2, 0.6, dist); vec3 n = normalize(gl_FrontFacing || vLay == 25.0 ? vN : -vN), a = t.rgb * t.rgb * tint * shade * (1.0 + (gr.b - 0.48) * 1.7 * near);
  s = s / sqrt(max(1.0 - s * s, 0.04)) * 1.15 + (gr.rg - 0.5) * 1.9 * near;
  ${vs ? '' : 'if (vLay == 25.0) { U *= 1.35; vec3 g = normalize(vec3(-n.y, n.x, 0.02)); n = normalize(n - (U - n * dot(U, n)) + (g * (gr.r - 0.5) + cross(n, g) * (gr.g - 0.5)) * 1.7 * near); } else'} {
  vec3 r1 = cross(sy, n), r2 = cross(n, sx); float sd = sign(dot(sx, r1)); U = (r1 * ux.x + r2 * uy.x) * sd; B = (r1 * ux.y + r2 * uy.y) * sd;
  n = normalize(n - U * (s.x / max(length(U), 1e-9)) - B * (s.y / max(length(B), 1e-9))); }
  float gl = t.a * K.x * (1.0 + (gr.b - 0.5) * 0.7 * near);
  if (vLay == 4.0 && vN.y > 0.9) { // damp concrete: puddles gather in the low patches and mirror the lamps
    vec2 q = vW.xz; float wet = sin(q.x * 0.83 + sin(q.y * 0.61) * 1.7) * sin(q.y * 0.97 + sin(q.x * 0.47 + 2.0) * 1.9) + 0.35 * sin(q.x * 2.9 + q.y * 1.3) * sin(q.y * 3.3 - q.x * 0.8); wet = smoothstep(0.42, 0.62, wet - (dot(t.rgb, vec3(0.6)) - 0.72) * 0.8 - (gr.b - 0.5) * 0.12); a *= mix(1.0, 0.40, wet); gl = mix(gl, 0.95, wet); n = normalize(mix(n, normalize(vN), wet * 0.95)); }
  ${vs ? '' : `if (vLay == 19.0 && vUV.x > 500.0) { // standing water: dark, with slow ripples that catch the lamps
    vec2 q = vW.xz; vec3 g1 = texture(uGrain, vec3(q * 0.31 + vec2(uTime * 0.021, uTime * 0.013), 0.0)).rgb, g2 = texture(uGrain, vec3(q * 0.19 - vec2(uTime * 0.016, -uTime * 0.011), 0.0)).rgb; vec2 w2 = (g1.rg + g2.rg - 1.0) * 0.17 * smoothstep(30.0, 2.0, dist); n = normalize(vec3(w2.x, 1.0, w2.y)); vec3 r = reflect(-v, n); r.y = abs(r.y) + 0.004; float fr = 0.025 + 0.975 * pow(1.0 - max(dot(n, v), 0.0), 5.0), h = 0.12; for (int i = 0; i < 9; i++) { float d = room(vW + r * h); if (d < 0.03) break; h += max(d, 0.09); } // what the wall it would show looks like: lit brick
    vec3 P = vW + r * h, L = air(vW + r * max(h - 0.30, 0.05)), tx = textureLod(uTex, vec3((abs(r.x) > abs(r.z) ? P.zy : P.xy) * 0.25, vUV.x > 1500.0 ? 17.0 : 21.0), vUV.x > 1500.0 ? 3.6 : 1.5).rgb, c = vCol * (0.7 + 0.6 * g1.b * g2.b) * (air(vW + vec3(0.0, 0.3, 0.0)) + 0.01) * 0.55 + L * tx * tx * vec3(0.95, 0.98, 0.82) * min(fr * 1.25, 1.0) + pow(min(L, vec3(2.4)), vec3(3.0)) * 0.10 * fr;
    for (int i = 0; i < 3; i++) if (uTorch[i].w > 0.0) { vec3 l = uTorch[i].xyz - vW; float k = length(l); if (k < uTorch[i].w) { l /= max(k, 0.01); vec3 e = beam(i, l, k); c += e * (vCol * 1.6 + 0.35 * pow(max(dot(r, l), 0.0), 60.0)); } }
    o = vec4(tone(haze(c, vW, dist)), 1.0); return; }`}
  o = vec4(tone(lit(a, n, vW, gl, 1.0, v, dist)), 1.0); }`];
  // the player's own small models: their pictures (squares on one sheet), and what each part is made of.
  // aLay: square + 32 x metal in sevenths, and how rough it is behind the point. Square 31: no picture
  const THING_VS = HEAD + `in vec3 aPos, aNrm, aCol; in vec2 aUV; in float aLay; uniform mat4 uVP, uM; out vec3 vN, vCol, vW, vP, vR; out vec2 vUV; flat out float vLay;
void main(){ vec4 m = uM * vec4(aPos, 1.0); vW = m.xyz; vP = aPos; vR = aNrm; vN = mat3(uM) * aNrm; vCol = aCol; vUV = aUV; vLay = aLay; gl_Position = uVP * m; }`;
  const thing = (clip) => [THING_VS, HEAD + LIGHT + (clip ? CLIP : '') + `uniform sampler2DArray uWrap, uGrain; in vec3 vN, vCol, vW, vP, vR; in vec2 vUV; flat in float vLay; out vec4 o;
void main(){ ${clip ? CUT : ''} float c = floor(vLay), rough = fract(vLay), metal = floor(c / 32.0) / 7.0, cell = mod(c, 32.0); vec3 e = uCam - vW; float dist = length(e); vec3 v = e / dist, n = normalize(gl_FrontFacing ? vN : -vN), a = vCol, sx = dFdx(vW), sy = dFdy(vW), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1), nr = smoothstep(2.6, 0.3, dist);
  if (cell < 30.5) { vec2 ux = dFdx(vUV), uy = dFdy(vUV); vec3 t = textureGrad(uWrap, vec3(vUV, cell), ux, uy).rgb; a *= t * t;
    // what is darker lies a little deeper
    if (dist < 5.0) { const vec3 W = vec3(0.4, 0.4, 0.2); float l = dot(t, W), p = dot(textureGrad(uWrap, vec3(vUV + ux, cell), ux, uy).rgb, W) - l, q = dot(textureGrad(uWrap, vec3(vUV + uy, cell), ux, uy).rgb, W) - l; n = normalize(abs(det) * n - sign(det) * (p * r1 + q * r2) * 0.0045); } }
  vec3 w = abs(vR); vec2 q = w.y > max(w.x, w.z) ? vP.xz : w.x > w.z ? vP.zy : vP.xy; vec3 gr = texture(uGrain, vec3(q * 5.2, rough > 0.7 ? 0.0 : 1.0)).rgb; float grime = texture(uGrain, vec3(q * 1.7 + 0.37, 0.0)).b;
  // plain metal and paint have been lying about for years: paint chips, steel goes brown in places, dirt settles on everything
  if (cell > 30.5 && metal > 0.1) { float chip = smoothstep(0.545, 0.60, grime * 0.62 + gr.b * 0.38); a = mix(a, metal > 0.45 ? a * 0.45 + vec3(0.055, 0.021, 0.008) : vec3(0.10, 0.078, 0.065), chip * (metal > 0.45 ? 0.7 : 0.88)); rough = mix(rough, 0.66, chip * 0.7); if (metal < 0.45) metal = mix(metal, 0.7, chip); }
  a *= mix(cell > 30.5 ? 0.44 : 0.62, 0.84, smoothstep(0.30, 0.66, grime)); vec3 g = normalize(vec3(-n.y, n.x, 0.02)); n = normalize(n + (g * (gr.r - 0.5) + cross(n, g) * (gr.g - 0.5)) * 1.2 * nr); a *= 1.0 + (gr.b - 0.48) * 1.1 * nr;
  float gl = pow(1.0 - rough, 1.25) * (1.0 + (gr.b - 0.5) * 0.8 * nr); MET = vec4(a, metal); vec3 rf = reflect(-v, n), mir = (air(vW + rf * 0.6) + air(vW + rf * 2.2)) * mix(0.14, 0.72, smoothstep(-0.55, 0.75, rf.y)); // a metal shows the room rather than itself: lamps above, a dark floor below
  o = vec4(tone(lit(a * mix(1.0, 0.34, metal), n, vW, gl, 1.0, v, dist) + mir * a * metal * (1.5 - rough)), 1.0); }`];
  const skin = (clip) => [HEAD + `in vec3 aPos, aNrm; in vec2 aUV; in vec4 aJ, aWt; uniform mat4 uVP; uniform mat4 uBones[30]; out vec3 vN, vW, vP, vR; out vec2 vUV; out mat3 vM;
void main(){ mat4 m = aWt.x * uBones[int(aJ.x)] + aWt.y * uBones[int(aJ.y)] + aWt.z * uBones[int(aJ.z)] + aWt.w * uBones[int(aJ.w)]; vec4 w = m * vec4(aPos, 1.0); vW = w.xyz; vM = mat3(m); vN = vM * aNrm; vR = aNrm; vP = aPos; vUV = aUV; gl_Position = uVP * w; }`,
    HEAD + LIGHT + (clip ? CLIP : '') + `uniform sampler2D uTex; uniform sampler2DArray uGrain; uniform vec3 uTint, uEmit; in vec3 vN, vW, vP, vR; in vec2 vUV; in mat3 vM; out vec4 o;
void main(){ ${clip ? CUT : ''} vec3 n = normalize(gl_FrontFacing ? vN : -vN), e = uCam - vW; float dist = length(e); vec3 v = e / dist, a = texture(uTex, vUV).rgb; float hot = dot(uEmit, vec3(1.0)), nr = smoothstep(9.0, 1.6, dist);
  // folds and pores: old, damp hide pulled over something that is not an ape
  vec3 w = pow(abs(normalize(vR)), vec3(5.0)); w /= w.x + w.y + w.z; const float K = 2.7; vec3 x = texture(uGrain, vec3(vP.zy * K, 3.0)).rgb, y = texture(uGrain, vec3(vP.xz * K, 3.0)).rgb, z = texture(uGrain, vec3(vP.xy * K, 3.0)).rgb; float tn = x.b * w.x + y.b * w.y + z.b * w.z; x.rg = x.rg * 2.0 - 1.0; y.rg = y.rg * 2.0 - 1.0; z.rg = z.rg * 2.0 - 1.0; vec3 g = vec3(0.0, x.g, x.r) * w.x + vec3(y.r, 0.0, y.g) * w.y + vec3(z.r, z.g, 0.0) * w.z; float bare = 1.0 - min(hot * 4.0, 1.0);
  n = normalize(n - normalize(vM * vec3(1.0, 0.0, 0.0)) * g.x * 1.5 * nr * bare - normalize(vM * vec3(0.0, 1.0, 0.0)) * g.y * 1.5 * nr * bare - normalize(vM * vec3(0.0, 0.0, 1.0)) * g.z * 1.5 * nr * bare); a = a * a * uTint * mix(1.0, 0.42 + 1.15 * tn, bare);
  vec3 c = lit(a * 1.25, n, vW, mix(0.30, 0.62, smoothstep(0.35, 0.75, tn)) * bare, 0.0, v, dist); c += c * pow(1.0 - max(dot(n, v), 0.0), 3.0) * 0.8; if (!gl_FrontFacing) c *= smoothstep(0.1, 1.2, dist) * 0.5; o = vec4(tone(c + uEmit * exp(-dist * 0.03)), 1.0); }`]; // a claw closed over your face is dark inside
  const SRC = {
    world: world(false), worldM: world(true), prop: world(false, PROP_VS), propM: world(true, PROP_VS), thing: thing(false), thingM: thing(true), skin: skin(false), skinM: skin(true),
    glass: [WORLD_VS, HEAD + LIGHT + `in vec3 vN, vCol, vW; in vec2 vUV; flat in float vLay; out vec4 o;
void main(){ vec3 n = normalize(vN), e = uCam - vW; float dist = length(e); vec3 v = e / dist; if (dot(n, v) < 0.0) n = -n; float fr = pow(1.0 - abs(dot(n, v)), 3.0);
  vec3 c = lit(vCol * vCol, n, vW, 0.9, 0.0, v, dist) + vCol * 0.012; float sm = 0.5 + 0.5 * sin(vUV.x * 7.0 + sin(vUV.y * 5.0) * 2.0) * sin(vUV.y * 4.0); float a = 0.15 + fr * 0.5 + 0.1 * sm;
  for (int i = 0; i < 3; i++) a = max(a, 0.5 * smoothstep(uBlob[i].w * 0.6, 0.0, length(uBlob[i].xyz - vW)));
  o = vec4(tone(c * 1.5), a); }`],
    quad: [HEAD + `in vec3 aPos; in vec2 aUV; uniform mat4 uVP; uniform vec3 uC, uR, uU; out vec2 vUV; void main(){ vUV = aUV; gl_Position = uVP * vec4(uC + uR * aPos.x + uU * aPos.y, 1.0); }`,
    HEAD + `uniform sampler2D uTex; uniform vec4 uCol; in vec2 vUV; out vec4 o; void main(){ vec4 t = texture(uTex, vUV) * uCol; if (t.a < 0.02) discard; o = t; }`],
  };
  // halos and shafts of light round every working lamp; dust drifting in the beams
  SRC.glow = [HEAD + `in vec3 aPos, aNrm, aCol; in vec2 aUV; in float aLay; uniform mat4 uVP; uniform vec3 uCam; uniform float uDim; out vec2 vUV; out vec3 vCol; flat out float vK;
void main(){ vec3 e = uCam - aPos; float dist = length(e); vUV = aUV; vK = aLay; vec3 p; float f = exp(-pow(dist * 0.034, 1.6));
  if (aLay < 0.5) { vec3 z = e / dist, x = normalize(cross(vec3(0.0, 1.0, 0.0), z)), y = cross(z, x); p = aPos + z * min(0.25, dist * 0.3) + (x * aUV.x + y * aUV.y) * aNrm.x; f *= smoothstep(0.3, 1.2, dist); }
  else { vec3 x = normalize(vec3(e.z, 0.0, -e.x)); float w = mix(aNrm.x, aNrm.y, 0.5 - aUV.y * 0.5); p = aPos + x * aUV.x * w - vec3(0.0, (0.5 - aUV.y * 0.5) * aNrm.z, 0.0); f *= smoothstep(0.5, 2.6, length(e.xz)); }
  vCol = aCol * f * uDim; gl_Position = uVP * vec4(p, 1.0); }`,
    HEAD + `in vec2 vUV; in vec3 vCol; flat in float vK; out vec4 o; void main(){ float a; if (vK < 0.5) { float r = length(vUV); a = pow(max(1.0 - r, 0.0), 2.4); } else { float s = 1.0 - abs(vUV.x); a = s * s * (3.0 - 2.0 * s) * pow(0.5 + vUV.y * 0.5, 1.5) * smoothstep(1.0, 0.92, vUV.y); } o = vec4(vCol * a, 1.0); }`];
  SRC.dust = [HEAD + VOL + `in vec3 aPos; uniform mat4 uVP; uniform vec3 uCam; uniform float uTime, uPx; out vec3 vC;
void main(){ vec3 s = aPos * 7.0 + vec3(sin(uTime * 0.13 + aPos.y * 40.0), sin(uTime * 0.09 + aPos.z * 50.0) - uTime * 0.03, cos(uTime * 0.11 + aPos.x * 45.0)) * 0.35; vec3 p = uCam + (fract((s - uCam) / 7.0) - 0.5) * 7.0; float d = length(p - uCam);
  vC = air(p) * 0.5 * smoothstep(3.5, 2.2, d) * smoothstep(0.25, 0.7, d); gl_Position = uVP * vec4(p, 1.0); gl_PointSize = clamp(uPx * (0.0035 + aPos.z * 0.003) / d, 1.0, 6.0); }`,
    HEAD + `in vec3 vC; out vec4 o; void main(){ vec2 c = gl_PointCoord * 2.0 - 1.0; o = vec4(vC * max(1.0 - dot(c, c), 0.0), 1.0); }`];
  const ATTR = ['aPos', 'aNrm', 'aUV', 'aCol', 'aLay', 'aJ', 'aWt'], SIZE = [3, 3, 2, 3, 1, 4, 4];
  // per surface: shine, which grain (0 mineral, 1 paint and metal, 2 fibres), how much of it, grain repeats per picture
  const MAT = [[1, 0, 1, 7], [1, 0, 1, 7], [1, 1, 0.5, 7], [1, 1, 0.8, 7], [1.05, 0, 1.1, 7], [1, 1, 0.8, 7], [1, 1, 0.9, 7], [1, 2, 0.8, 7], [1, 0, 1.1, 7], [1, 1, 0.8, 7], [1, 1, 0.8, 4], [1, 2, 0.8, 3], [1, 2, 0.8, 4], [1, 1, 0.6, 4], [1, 2, 0.8, 3], [1, 0, 0.8, 7], [1, 0, 1.2, 4], [1, 1, 0.3, 4], [1, 0, 0.8, 4], [0.2, 1, 0.3, 3], [1, 0, 1, 4], [1, 0, 1.2, 7], [1, 2, 0.6, 4], [1, 2, 0.6, 7], [1, 1, 0.7, 2], [1, 0, 1.3, 6], [1, 0, 1.2, 5], [1, 0, 0.5, 2], [1, 2, 0.6, 6], [1, 2, 0.7, 5], [1, 2, 0.5, 7], [1, 0, 0.9, 6]].flat();

  V.GLSL = { HEAD, VOL, LIGHT, CLIP, CUT };
  class GFX {
    constructor(canvas) {
      const gl = (this.gl = canvas.getContext('webgl2', { antialias: true, alpha: false, stencil: true, xrCompatible: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!V.TEST }));
      if (!gl) throw new Error('This browser has no WebGL 2');
      this.P = {}; for (const k in SRC) this.P[k] = this.program(...SRC[k]);
      this.blobs = new Float32Array(32).fill(-99); this.lampP = new Float32Array(16); this.lampC = new Float32Array(12); this.torch = new Float32Array(12); this.torchD = new Float32Array(12); this.fog = [0.010, 0.016, 0.018]; this.glow = 0.05; this.time = 0; this.dim = 1; this.sky = null;
      this.unit = this.mesh({ aPos: new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), aUV: new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]), idx: new Uint16Array([0, 1, 2, 0, 2, 3]) });
      this.white = this.texture(null); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.clearColor(0.03, 0.045, 0.05, 1); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    }
    program(vs, fs) {
      const gl = this.gl, p = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error('Shader: ' + gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
      ATTR.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Link: ' + gl.getProgramInfoLog(p));
      const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); }
      return { p, u };
    }
    mesh(d) {
      const gl = this.gl, vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      ATTR.forEach((n, i) => { if (!d[n]) return; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d[n], gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, SIZE[i], d[n] instanceof Uint8Array ? gl.UNSIGNED_BYTE : gl.FLOAT, false, 0, 0); });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.idx, gl.STATIC_DRAW); gl.bindVertexArray(null);
      return { vao, n: d.idx.length, t: d.idx instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
    }
    worldMesh(b) { return this.mesh({ aPos: new Float32Array(b.pos), aNrm: new Float32Array(b.nrm), aUV: new Float32Array(b.uv), aCol: new Float32Array(b.col), aLay: new Float32Array(b.lay), idx: new Uint32Array(b.idx) }); }
    texture(src, o = {}) {
      const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
      const w = o.clamp ? gl.CLAMP_TO_EDGE : gl.REPEAT; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
      if (src) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, src ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); this.aniso(gl.TEXTURE_2D);
      return t;
    }
    aniso(target) { const gl = this.gl, e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameteri(target, e.TEXTURE_MAX_ANISOTROPY_EXT, 4); }
    update(t, src) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); }

    // one array texture, filled square by square straight from the sheets
    stack(fmt, size, n) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.log2(size) + 1, fmt, size, size, n); return t; }
    finish() { const gl = this.gl; gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); this.aniso(gl.TEXTURE_2D_ARRAY); }
    // the pictures of the player's own models, cut from one sheet, two squares to a row
    wraps(img) { const gl = this.gl, S = V.LOWTEX ? 512 : 1024, c = V.canvas(S, S), x = c.getContext('2d', { willReadFrequently: true }); const n = V.SQUARES || 4; this.wrap = this.stack(gl.RGBA8, S, n); for (let k = 0; k < n; k++) { x.drawImage(img, (k & 1) * 1024, (k >> 1) * 1024, 1024, 1024, 0, 0, S, S); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, k, S, S, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(x.getImageData(0, 0, S, S).data.buffer)); } this.finish(); gl.texParameterf(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAX_LOD, 4); if (img.close) img.close(); }
    // the painted surfaces: colour sheets (2 x 4 squares), relief sheets (slope across | slope up, 4 rows), one sheet of shine
    async surfaces(get, step) {
      const gl = this.gl, full = 1024, S = (this.TS = V.LOWTEX ? 512 : 1024), c = V.canvas(S * 2, S), x = c.getContext('2d', { willReadFrequently: true }), h = S / 2, R = V.LOWTEX || /Android|Quest|Pico|OculusBrowser/i.test(navigator.userAgent) ? 512 : S, one = (img, sx, sy, sw, sh, w, hh) => { x.drawImage(img, sx, sy, sw, sh, 0, 0, w, hh); return x.getImageData(0, 0, w, hh).data; };
      this.layers = this.stack(gl.RGBA8, S, NL); this.relief = this.stack(gl.RG8, R, NL); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      const shine = await get('shine'), out = new Uint8Array(R * R * 2); let at = 0;
      for (let f = 0; f * 8 < NL; f++) { const img = await get('surface_' + (f + 1)); for (let k = 0; k < 8 && f * 8 + k < NL; k++) { const l = f * 8 + k, g = one(shine, (l % 5) * 512, ((l / 5) | 0) * 512, 512, 512, S, S), a = one(img, (k & 1) * full, (k >> 1) * full, full, full, S, S); for (let i = 0; i < a.length; i += 4) a[i + 3] = g[i]; gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.layers); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, l, S, S, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(a.buffer)); step(++at / (NL * 2)); if (k & 1) await new Promise((r) => setTimeout(r)); } if (img.close) img.close(); }
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.layers); this.finish();
      for (let f = 0; f * 4 < NL; f++) { const img = await get('relief_' + (f + 1)); for (let k = 0; k < 4 && f * 4 + k < NL; k++) { const a = one(img, 0, k * full, full * 2, full, R * 2, R); for (let y = 0, o = 0; y < R; y++) for (let i = 0, p = y * R * 8; i < R; i++, p += 4) { out[o++] = a[p]; out[o++] = a[p + R * 4]; } gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.relief); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, f * 4 + k, R, R, 1, gl.RG, gl.UNSIGNED_BYTE, out); step(++at / (NL * 2)); if (k & 1) await new Promise((r) => setTimeout(r)); } if (img.close) img.close(); }
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.relief); this.finish(); if (shine.close) shine.close();
      const g = await get('grain'), G = 512, cg = V.canvas(G * 3, G), xg = cg.getContext('2d', { willReadFrequently: true }), gd = new Uint8Array(G * G * 4), n = Math.round(g.height / G); this.grain = this.stack(gl.RGBA8, G, n);
      for (let l = 0; l < n; l++) { xg.drawImage(g, 0, l * G, G * 3, G, 0, 0, G * 3, G); const a = xg.getImageData(0, 0, G * 3, G).data; for (let y = 0, o = 0; y < G; y++) for (let i = 0; i < G; i++, o += 4) { const p = (y * G * 3 + i) * 4; gd[o] = a[p]; gd[o + 1] = a[p + G * 4]; gd[o + 2] = a[p + G * 8]; gd[o + 3] = 255; } gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, l, G, G, 1, gl.RGBA, gl.UNSIGNED_BYTE, gd); }
      this.finish(); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    }
    // light and lightdir are sheets of 11 x 2 floors
    setWorld(w, pic) {
      const gl = this.gl; this.world = w; this.map = this.worldMesh(w.buf); this.chunks = w.chunks; this.at = 0; w.buf = null; // what is only looked through, and the glow round the lamps, map by map
      { const g = w.glass, n = V.MAPS.length, L = Array.from({ length: n }, () => []); for (let t = 0; t < g.idx.length; t += 3) { const a = g.idx[t] * 3; L[w.region(g.pos[a], g.pos[a + 2])].push(g.idx[t], g.idx[t + 1], g.idx[t + 2]); } this.glass = L.map((idx) => (idx.length ? this.worldMesh(Object.assign({}, g, { idx })) : null)); w.glass = null; }
      const px = (img, x, y, a, b) => { const c = V.canvas(a, b), k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(img, x, y, a, b, 0, 0, a, b); return k.getImageData(0, 0, a, b).data; };
      const vol = (img) => { const t = gl.createTexture(), X = V.MAP.W * 2, Z = V.MAP.D * 2; gl.bindTexture(gl.TEXTURE_3D, t); gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RGBA8, X, Z, 22); for (let y = 0; y < 22; y++) gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, y, X, Z, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(px(img, (y % 11) * X, ((y / 11) | 0) * Z, X, Z).buffer)); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_3D, k, v); return t; };
      this.vol = vol(pic.light); this.volDir = vol(pic.lightdir);
      { // distance to the nearest solid thing, every 25 cm: gives soft contact shadows everywhere
        const X = V.MAP.W * 4, Z = V.MAP.D * 4, t = (this.sdf = gl.createTexture()); gl.bindTexture(gl.TEXTURE_3D, t); gl.texStorage3D(gl.TEXTURE_3D, 1, gl.R8, X, Z, 44); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        for (let y = 0; y < 44; y++) { const a = px(pic.space, (y % 8) * X, ((y / 8) | 0) * Z, X, Z), b = new Uint8Array(X * Z); for (let i = 0; i < b.length; i++) b[i] = a[i * 4]; gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, y, X, Z, 1, gl.RED, gl.UNSIGNED_BYTE, b); }
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_3D, k, v);
      }
      this.halos = V.MAPS.map((_, at) => { const g = { pos: [], nrm: [], uv: [], col: [], lay: [], idx: [] }, card = (p, size, c, k) => { const v = g.pos.length / 3; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.pos.push(...p); g.nrm.push(...size); g.uv.push(a, b); g.col.push(...c); g.lay.push(k); } g.idx.push(v, v + 1, v + 2, v, v + 2, v + 3); };
      for (const l of w.lamps) { if (l.bare || w.region(l.p[0], l.p[2]) !== at) continue; const tube = M.len(l.half) > 0.1, big = Math.min(1, l.pw / 9); card(l.p, [tube ? 0.9 + big * 0.7 : 0.25 + Math.min(l.pw, 6) * 0.13, 0, 0], M.scale(l.c, tube ? 0.17 : 0.3), 0); if (tube && l.pw > 1) card([l.p[0], l.p[1] + 0.08, l.p[2]], [0.5, 1.5 + big, Math.min(l.p[1] - 0.1, 3.2 + big * 3)], M.scale(l.c, 0.05 + big * 0.02), 1); }
      return g.idx.length ? this.worldMesh(g) : null; }); const dp = new Float32Array(900), R = M.rng(8); for (let i = 0; i < 900; i++) dp[i] = R(); this.dust = this.mesh({ aPos: dp, idx: new Uint16Array([0]) });
    }
    // the four nearest flickering tubes; each stutters to its own rhythm, and badly when a monster is near
    flicker(at, t, things = []) {
      const L = this.world.flickers; for (const l of L) { let scare = 0; for (const m of things) scare = Math.max(scare, 1 - Math.hypot(l.p[0] - m.p[0], l.p[2] - m.p[2]) / 9); const s = l.seed, a = Math.sin(t * 13 + s) * Math.sin(t * 7.3 + s * 2) * Math.sin(t * 2.1 + s * 3); l.on = a > 0.18 - scare * 0.5 ? 0.04 : a > 0.08 - scare * 0.4 ? 0.5 : 1; l.d = M.dist(l.p, at); }
      this.lampC.fill(0); const n = L.filter((l) => l.d < 26 && this.world.region(l.p[0], l.p[2]) === this.at).sort((a, b) => a.d - b.d).slice(0, 4); n.forEach((l, i) => { this.lampP.set([...l.p, 8.5], i * 4); const k = l.on * Math.min(3.4, 0.7 + l.pw * 0.32) * this.dim; this.lampC.set([l.c[0] * k, l.c[1] * k, l.c[2] * k], i * 3); });
      return L.filter((l) => l.d < 40 && this.world.region(l.p[0], l.p[2]) === this.at);
    }
    use(name, vp, cam, clip) {
      const gl = this.gl, { p, u } = this.P[name]; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, vp);
      if (u.uCam) { gl.uniform3fv(u.uCam, cam); if (u.uGlow) gl.uniform4f(u.uGlow, this.eye[0], this.eye[1] + 0.1, this.eye[2], this.glow); if (u.uBlob) gl.uniform4fv(u.uBlob, this.blobs); if (u.uLampP) { gl.uniform4fv(u.uLampP, this.lampP); gl.uniform3fv(u.uLampC, this.lampC); } if (u.uTorch) { gl.uniform4fv(u.uTorch, this.torch); gl.uniform4fv(u.uTorchD, this.torchD); } if (u.uLight) { [this.vol, this.volDir, this.sdf].forEach((t, i) => { gl.activeTexture(gl.TEXTURE2 + i); gl.bindTexture(gl.TEXTURE_3D, t); }); gl.uniform1i(u.uLight, 2); if (u.uDir) gl.uniform1i(u.uDir, 3); if (u.uSdf) gl.uniform1i(u.uSdf, 4); gl.activeTexture(gl.TEXTURE0); } }
      if (u.uTime) gl.uniform1f(u.uTime, this.time); if (u.uDim) gl.uniform1f(u.uDim, this.dim); if (u.uFog) gl.uniform3fv(u.uFog, this.fog);
      if (u.uMat) { gl.uniform4fv(u.uMat, MAT); [[this.layers, u.uTex], [this.relief, u.uRel], [this.grain, u.uGrain]].forEach(([t, l], i) => { gl.activeTexture(gl.TEXTURE7 + i); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.uniform1i(l, 7 + i); }); gl.activeTexture(gl.TEXTURE0); }
      if (u.uWrap) { [[this.wrap, u.uWrap], [this.grain, u.uGrain]].forEach(([t, l], i) => { gl.activeTexture(gl.TEXTURE8 + i); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.uniform1i(l, 8 + i); }); gl.activeTexture(gl.TEXTURE0); } if (clip && u.uClip) gl.uniform4fv(u.uClip, clip);
      return u;
    }
    draw(m) { const gl = this.gl; gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.n, m.t, 0); }
    // blocks inside the view and not lost in the dark, nearest first
    visible(vp, cam, far) {
      const out = [];
      for (const c of this.chunks) {
        if (c.map !== this.at) continue; const d = Math.hypot(Math.max(c.lo[0] - cam[0], 0, cam[0] - c.hi[0]), Math.max(c.lo[2] - cam[2], 0, cam[2] - c.hi[2])); if (d > far) continue;
        let in_ = true; for (let p = 0; p < 5 && in_; p++) { const s = p & 1 ? -1 : 1, r = p < 4 ? p >> 1 : 3, k = p < 4 ? s : 0; const A = vp[3] + k * vp[r], B = vp[7] + k * vp[4 + r], C = vp[11] + k * vp[8 + r], E = vp[15] + k * vp[12 + r]; if (A * (A > 0 ? c.hi[0] : c.lo[0]) + B * (B > 0 ? c.hi[1] : c.lo[1]) + C * (C > 0 ? c.hi[2] : c.lo[2]) + E < 0) in_ = false; }
        if (in_) { c.d = d; out.push(c); }
      }
      return out.sort((a, b) => a.d - b.d);
    }
    drawWorld(name, vp, cam, clip, far) { const gl = this.gl; this.use(name, vp, cam, clip); gl.bindVertexArray(this.map.vao); const v = this.visible(vp, cam, far); for (const c of v) gl.drawElements(gl.TRIANGLES, c.count, gl.UNSIGNED_INT, c.start * 4); this.drawn = v.length; }
    drawSkins(name, vp, cam, list, clip, full) { const gl = this.gl; for (const a of list) { const u = this.use(name, vp, cam, clip); gl.uniformMatrix4fv(u.uBones, false, full && a.full ? a.full : a.bones); gl.uniform1i(u.uTex, 0); gl.activeTexture(gl.TEXTURE9); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.grain); gl.uniform1i(u.uGrain, 9); gl.activeTexture(gl.TEXTURE0); for (const m of a.meshes) { gl.bindTexture(gl.TEXTURE_2D, m.tex); gl.uniform3fv(u.uTint, m.tint); gl.uniform3fv(u.uEmit, m.emit); this.draw(m.mesh); } } }
    // moving solid things: [{mesh, m}]
    drawProps(name, vp, cam, clip, far = 45) { const gl = this.gl, L = (this.props || []).filter((p) => { const m = p.m, x = m[12], y = m[13], z = m[14], r = p.r || 0.5, d = M.dist([x, y, z], cam); if (d > far) return false; const w = vp[3] * x + vp[7] * y + vp[11] * z + vp[15], e = w + r * 2; return w > -r && Math.abs(vp[0] * x + vp[4] * y + vp[8] * z + vp[12]) < e && Math.abs(vp[1] * x + vp[5] * y + vp[9] * z + vp[13]) < e; }); for (const own of [true, false]) { const K = L.filter((p) => !!p.mesh.own === own); if (!K.length) continue; const u = this.use(own ? name.replace('prop', 'thing') : name, vp, cam, clip); for (const p of K) { gl.uniformMatrix4fv(u.uM, false, p.m); this.draw(p.mesh); } } }
    drawQuads(vp, list) { if (!list.length) return; const gl = this.gl, u = this.use('quad', vp); gl.uniform1i(u.uTex, 0); for (const q of list) { gl.bindTexture(gl.TEXTURE_2D, q.tex); gl.uniform4fv(u.uCol, q.col || [1, 1, 1, 1]); gl.uniform3fv(u.uC, q.pos); gl.uniform3fv(u.uR, M.scale(q.right, q.w)); gl.uniform3fv(u.uU, M.scale(q.up, q.h)); this.draw(this.unit); } }

    // skins: [{bones, full (with the head), meshes}], quads: [{tex, pos, right, up, w, h, col, top}]
    scene(vp, cam, skins, quads) {
      const gl = this.gl; this.eye = cam; this.at = this.world.region(cam[0], cam[2]);
      this.drawSkins('skin', vp, cam, skins); if (this.gore) this.gore.solid(vp, cam, null); const m = this.pane(vp, cam); this.drawWorld('world', vp, cam, null, this.short ? 30 : this.lite ? 38 : 48); if (this.props) this.drawProps('prop', vp, cam); if (m) gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); if (this.gore) this.gore.marks(vp, cam);
      if (m) this.mirror(vp, cam, skins, quads, m);
      gl.enable(gl.BLEND); const flat = quads.filter((q) => !q.top); this.drawQuads(vp, flat);
      gl.depthMask(false); if (this.sky && this.sky[this.at]) this.drawQuads(vp, this.sky[this.at]); if (this.glass[this.at]) { this.use('glass', vp, cam); this.draw(this.glass[this.at]); }
      if (!this.lite) { gl.blendFunc(gl.ONE, gl.ONE); if (this.halos[this.at]) { this.use('glow', vp, cam); this.draw(this.halos[this.at]); } const du = this.use('dust', vp, cam); gl.uniform1f(du.uPx, this.vh || 1000); gl.bindVertexArray(this.dust.vao); gl.drawArrays(gl.POINTS, 0, 300); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); }
      if (this.fx && this.fx.length) { this.drawQuads(vp, this.fx.filter((q) => !q.add)); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); this.drawQuads(vp, this.fx.filter((q) => q.add)); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); }
      gl.depthMask(true);
      if (this.ghosts && this.ghosts.length && this.gore) { gl.disable(gl.BLEND); this.gore.ghosts(vp, cam, this.ghosts); gl.enable(gl.BLEND); }
      gl.disable(gl.DEPTH_TEST); this.drawQuads(vp, quads.filter((q) => q.top)); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    }
    // The mirror goes in before the building does, so the wall behind it costs nothing. Whatever stands in front of it cuts it out
    pane(vp, cam) {
      const gl = this.gl, m = this.world.mirror; if (!m || M.dot(M.sub(cam, m.c), m.n) < 0.02 || M.dist(cam, m.c) > 16 || this.world.zone(cam) !== 'lobby') return null; if (this.stencil === undefined) this.stencil = gl.getParameter(gl.STENCIL_BITS) > 0; if (!this.stencil) return null;
      const r = [Math.abs(m.right[0]) * m.w / 2, m.h / 2, Math.abs(m.right[2]) * m.w / 2]; for (let p = 0; p < 5; p++) { const s = p & 1 ? -1 : 1, k = p < 4 ? p >> 1 : 3, e = p < 4 ? s : 0; let v = vp[15] + e * vp[12 + k]; for (let i = 0; i < 3; i++) { const a = vp[3 + i * 4] + e * vp[k + i * 4]; v += a * m.c[i] + Math.abs(a) * r[i]; } if (v < 0) return null; } // out of view
      const q = m.pane || (m.pane = { tex: this.white, pos: m.c, right: m.right, up: [0, 1, 0], w: m.w, h: m.h });
      gl.enable(gl.STENCIL_TEST); gl.stencilMask(255); gl.clear(gl.STENCIL_BUFFER_BIT); gl.stencilFunc(gl.ALWAYS, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); gl.colorMask(false, false, false, false); this.drawQuads(vp, [q]); gl.colorMask(true, true, true, true); gl.stencilOp(gl.KEEP, gl.KEEP, gl.ZERO); return m;
    }
    mirror(vp, cam, skins, quads, m) {
      const gl = this.gl, pane = { tex: this.white, pos: m.c, right: m.right, up: [0, 1, 0], w: m.w, h: m.h };
      gl.stencilFunc(gl.EQUAL, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); gl.colorMask(false, false, false, false); gl.depthFunc(gl.ALWAYS); gl.depthRange(1, 1); this.drawQuads(vp, [pane]); gl.depthRange(0, 1); gl.depthFunc(gl.LEQUAL); gl.colorMask(true, true, true, true);
      const n = m.n, d = M.dot(n, m.c), R = new Float32Array(16); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) R[c * 4 + r] = (c === r ? 1 : 0) - 2 * n[r] * n[c]; for (let r = 0; r < 3; r++) R[12 + r] = 2 * d * n[r]; R[15] = 1;
      const rv = M.m4mul(vp, R), rc = M.m4point(R, cam), clip = [n[0], n[1], n[2], -d]; gl.frontFace(gl.CW);
      this.drawSkins('skinM', rv, rc, skins, clip, true); if (this.gore) this.gore.solid(rv, rc, clip); this.drawWorld('worldM', rv, rc, clip, this.lite ? 15 : 24); this.drawProps('propM', rv, rc, clip, 12); gl.enable(gl.BLEND); this.drawQuads(rv, quads.filter((q) => !q.top && q.wall)); gl.frontFace(gl.CCW);
      gl.depthFunc(gl.ALWAYS); this.drawQuads(vp, [Object.assign(pane, { col: [0.5, 0.62, 0.62, 0.1] })]); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST);
    }
    // a picture of one creature, as a canvas (for the case files in the lobby)
    portrait(skins, vp, cam, w, h) {
      const gl = this.gl, f = gl.createFramebuffer(), t = gl.createTexture(), r = gl.createRenderbuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
      gl.viewport(0, 0, w, h); gl.clearColor(0.27, 0.31, 0.3, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.clearColor(0.03, 0.045, 0.05, 1); this.eye = cam; const g = this.glow; this.glow = 2.6; this.drawSkins('skin', vp, cam, skins); this.glow = g;
      const px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteTexture(t); gl.deleteRenderbuffer(r);
      const c = V.canvas(w, h), x = c.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0); return c;
    }
  }
  V.canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  V.GFX = GFX;
})(globalThis.V || (globalThis.V = {}));

// ===== gore.js =====
// Draws the apes: skin cut into 22 parts along ragged tears, and everything inside them (torn flesh, bones, teeth,
// brain, spine, organs), plus blood strings, drops and stains. The shapes and their textures were made from the
// Ape model itself, so every wound sits exactly where its skin opens.
(function (V) {
  'use strict';
  const M = V.m;
  const SL = 124, PT = SL, SP = PT + 22, OR = SP + 17, NM = OR + 11; // matrices: skin slots, parts, spine, organs
  V.PAL = { SL, PT, SP, OR, NM };
  const UB = `layout(std140) uniform Bones { vec4 uB[${NM * 3}]; };`;

  function sources() {
    const { HEAD, LIGHT, CLIP, CUT } = V.GLSL;
    const WET = `
// raw wet surfaces: sharp glints from the lamps on top of the soft shine, and light bleeding through as red
float GK = 1.0; vec3 raw(vec3 a, vec3 n, vec3 w, float gl, vec3 v, float dist){
  vec3 q = w + n * 0.28, L = air(q), d = textureLod(uDir, vp3(q), 0.0).xyz * 2.0 - 1.0; float dl = length(d); vec3 r = reflect(-v, n), sp = L * dl * pow(max(dot(r, d / max(dl, 0.01)), 0.0), 110.0) * 5.0;
  vec3 h = uGlow.xyz - w; float hk = length(h); h /= max(hk, 0.01); vec3 hv = normalize(h + v); sp += GK * vec3(0.80, 0.92, 1.0) * uGlow.w * pow(max(dot(n, hv), 0.0), 80.0) * 2.0 / (1.0 + hk * hk * 0.32);
  for (int i = 0; i < 4; i++) { vec3 l = uLampP[i].xyz - w; float k = length(l), z = max(1.0 - k / uLampP[i].w, 0.0); sp += uLampC[i] * z * z / (0.35 + k * k * 0.22) * pow(max(dot(r, l / max(k, 0.01)), 0.0), 90.0) * 2.4; }
  for (int i = 0; i < 3; i++) if (uTorch[i].w > 0.0) { vec3 l = uTorch[i].xyz - w; float k = length(l); if (k < uTorch[i].w) { l /= max(k, 0.01); sp += beam(i, l, k) * pow(max(dot(n, normalize(l + v)), 0.0), 70.0) * 0.9 * GK; } }
  float fz = 0.022 + 0.9 * pow(1.0 - max(dot(n, v), 0.0), 5.0); vec3 up = air(w + r * 1.2); sp += up * (0.10 + 0.9 * smoothstep(0.35, 0.95, r.y) * smoothstep(0.3, 0.8, 0.5 + 0.5 * sin(r.x * 9.0) * sin(r.z * 9.0))) * fz;
  vec3 c = lit(a + a * vec3(0.22, 0.0, 0.0), n, w, gl * 0.42, 0.0, v, dist); return c + min(sp, vec3(1.6)) * gl * exp(-dist * 0.09) + a * vec3(0.030, 0.006, 0.005); }`;
    // blood on the coat lives in a small block of air wrapped round the body at rest: thin amounts show as specks, more as soaked patches
    const SOAK = `uniform highp sampler3D uSoak, uYolk; uniform float uEgg; float egged(vec3 p, vec3 nz){ return texture(uYolk, (p - vec3(-0.95, 0.24, -0.22)) / vec3(1.90, 1.56, 0.56)).r * (0.80 + 0.45 * nz.g); } float soaked(vec3 p, vec3 nz, float all){ float k = texture(uSoak, (p - vec3(-0.95, 0.24, -0.22)) / vec3(1.90, 1.56, 0.56)).r, f = nz.g * 0.62 + nz.r * 0.38; return max(smoothstep(f, f + 0.13, k * 1.25), smoothstep(1.0 - all, 1.0 - all + 0.07, nz.g)); }
const vec3 OLD = vec3(0.034, 0.0085, 0.0045), NEW = vec3(0.062, 0.0010, 0.0013);`;
    // which way the hair lies (T), a grid stretched along it (Q), and how long it grows
    const COAT = `uniform highp sampler3D uHair;
void coat(vec3 p, vec3 n, out vec3 T, out vec3 Q, out float len){
  float sx = p.x < 0.0 ? -1.0 : 1.0, ax = abs(p.x), hd = smoothstep(1.27, 1.38, p.y) * (1.0 - smoothstep(0.31, 0.35, ax)), arm = smoothstep(0.17, 0.34, ax) * (1.0 - hd);
  T = normalize(mix(mix(vec3(0.0, -1.0, -0.10), vec3(sx * 0.62, -0.78, -0.03), arm), vec3(p.x * 2.4, -0.42, -0.80), hd)); vec3 o = mix(vec3(sx * 0.22, 1.2, 0.0), vec3(0.0, 1.46, 0.0), hd);
  Q = mat3(0.612, 0.354, 0.707, -0.500, 0.866, 0.0, -0.612, -0.354, 0.707) * (p - T * dot(p - o, T) * 0.87) * 13.6; len = mix(mix(0.030, 0.034, arm), 0.021, hd) * (1.0 - 0.60 * smoothstep(0.74, 0.86, ax)); T = normalize(T - n * dot(n, T) * 0.96); }`;
    const SKINNED = `ivec4 j = ivec4(aJ + 0.5) * 3; vec4 a = uB[j.x] * aWt.x + uB[j.y] * aWt.y + uB[j.z] * aWt.z + uB[j.w] * aWt.w, b = uB[j.x + 1] * aWt.x + uB[j.y + 1] * aWt.y + uB[j.z + 1] * aWt.z + uB[j.w + 1] * aWt.w, c = uB[j.x + 2] * aWt.x + uB[j.y + 2] * aWt.y + uB[j.z + 2] * aWt.z + uB[j.w + 2] * aWt.w;`;
    const APE_VS = HEAD + UB + COAT + `in vec4 aPos, aNrm, aJ, aWt; in vec2 aUV; uniform mat4 uVP; uniform vec4 uFace; out vec3 vN, vW, vP, vQ, vA, vB, vC; out vec2 vUV; flat out float vL;
void main(){ vec4 p = vec4(aPos.xyz * 2.0, 1.0); vec3 T; float len; vL = floor(aNrm.w * 127.0 + 0.5); vP = p.xyz; coat(vP, aNrm.xyz, T, vQ, len); if (vL > 4.5 && vL < 6.5) { vec3 o = vec3(p.x < 0.0 ? -0.103 : 0.103, 1.512, 0.199); p.xyz = o + (p.xyz - o) * uFace.x; }
  ${SKINNED} vA = a.xyz; vB = b.xyz; vC = c.xyz;
  vW = vec3(dot(a, p), dot(b, p), dot(c, p)); vec3 n = aNrm.xyz; vN = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); vUV = aUV; gl_Position = uVP * vec4(vW, 1.0); }`;
    // uFace: how big the eyes are, 1 when a coat of hair is drawn on top
    const ape = (clip) => [APE_VS, HEAD + LIGHT + WET + SOAK + (clip ? CLIP : '') + `uniform highp sampler3D uHair; uniform sampler2DArray uSkin, uGrain; uniform sampler2D uNoise; uniform vec3 uFur; uniform vec4 uLook, uFace; in vec3 vN, vW, vP, vQ, vA, vB, vC; in vec2 vUV; flat in float vL; out vec4 o;
vec3 hide(vec3 p, vec3 w, out float tone){ const float K = 4.3; vec3 x = texture(uGrain, vec3(p.zy * K, 3.0)).rgb, y = texture(uGrain, vec3(p.xz * K, 3.0)).rgb, z = texture(uGrain, vec3(p.xy * K, 3.0)).rgb; tone = x.b * w.x + y.b * w.y + z.b * w.z; x.rg = x.rg * 2.0 - 1.0; y.rg = y.rg * 2.0 - 1.0; z.rg = z.rg * 2.0 - 1.0; return vec3(0.0, x.g, x.r) * w.x + vec3(y.r, 0.0, y.g) * w.y + vec3(z.r, z.g, 0.0) * w.z; }
void main(){ ${clip ? CUT : ''} vec3 nz = texture(uNoise, vP.xy * 1.9 + vP.z * 1.3).rgb; if (nz.r < uLook.z) discard;
  vec3 n = normalize(gl_FrontFacing ? vN : -vN), e = uCam - vW; float dist = length(e), rim = step(7.5, vL); if (uLook.w > 0.5 && (gl_FrontFacing ? dist < 0.17 && abs(vP.x) < 0.24 && vP.y > 1.0 : dist < 0.34)) discard; // your own collar, right under your eyes
  vec3 v = e / dist, a = texture(uSkin, vec3(vUV, rim > 0.5 ? 5.0 : min(vL, 4.0))).rgb; float shine = 0.05, m = 0.0; vec3 fine = texture(uNoise, vP.xy * 6.1 + vP.z * 4.3).rgb;
  if (rim < 0.5) {
    if (vL > 4.5) { // eyes: wet, faintly veined, with a brown iris
      vec2 q = vec2(abs(vP.x) - 0.102, vP.y - 1.512); float r = length(q), an = atan(q.y, q.x); shine = 0.95;
      if (vL > 5.5) { float k = r / 0.031, fb = texture(uNoise, vec2(an * 1.9, k * 0.16)).b; a = mix(vec3(0.56, 0.35, 0.17), vec3(0.30, 0.17, 0.09), fb) * (0.75 + 0.5 * fb); a = mix(a, vec3(0.72, 0.50, 0.24), smoothstep(0.62, 0.50, k) * 0.45); a = mix(vec3(0.015), a, smoothstep(0.42, 0.50, k)); a *= 1.0 - 0.75 * smoothstep(0.80, 1.02, k); }
      else { float vein = smoothstep(0.60, 0.74, texture(uNoise, vec2(an * 0.55 + r * 2.0, r * 3.6)).b) * smoothstep(0.030, 0.052, r); a = mix(vec3(0.90, 0.87, 0.80), vec3(0.72, 0.42, 0.36), vein * 0.55); a *= 1.0 - 0.42 * smoothstep(0.034, 0.056, r); }
    } else { m = clamp((a.g - max(a.r, a.b)) * 5.0, 0.0, 1.0); vec3 hq = texture(uHair, vQ).rgb;
      if (m < 0.98 && gl_FrontFacing) { // bare skin: thick, creased, a little oily
        vec3 w = abs(normalize(vec3(dot(vec3(vA.x, vB.x, vC.x), n), dot(vec3(vA.y, vB.y, vC.y), n), dot(vec3(vA.z, vB.z, vC.z), n)))); w = pow(w, vec3(5.0)); w /= w.x + w.y + w.z; float tn, sh = dot(a, vec3(0.333)), dk = dot(texture(uSkin, vec3(vUV, min(vL, 4.0)), 3.2).rgb, vec3(0.333)); dk = mix(clamp(dk, 0.50, 0.66), sh, smoothstep(0.40, 0.24, sh)); vec3 g = hide(vP, w, tn);
        if (vL > 2.5 && vL < 3.5 && vP.z > 0.08) { vec2 q = vec2(abs(vP.x) - 0.103, vP.y - 1.512); float r = length(q), f = (nz.g - 0.5) * 2.6 + (fine.r - 0.5) * 1.2, c0 = smoothstep(0.112, 0.074, r) * smoothstep(0.046, 0.060, r); g.xy += q / max(r, 0.001) * vec2(sign(vP.x), 1.0) * cos(r * 520.0 + f * 2.0) * c0 * 0.55; tn -= c0 * 0.10 * (0.5 + 0.5 * sin(r * 520.0 + f * 2.0)); // rings under the eyes, furrows on the brow, folds by the mouth
          float br = smoothstep(1.565, 1.59, vP.y) * smoothstep(1.66, 1.62, vP.y), mu = smoothstep(1.44, 1.41, vP.y) * smoothstep(0.05, 0.10, abs(vP.x)); g.y += cos(vP.y * 430.0 + f * 3.0 + abs(vP.x) * 40.0) * br * 0.45; g.x += sign(vP.x) * cos(abs(vP.x) * 300.0 + vP.y * 120.0 + f * 3.0) * mu * 0.35; tn -= 0.12 * smoothstep(0.052, 0.046, r) + 0.16 * smoothstep(0.066, 0.052, r); }
        float nr = smoothstep(6.0, 1.2, dist); g *= nr * 1.7; n = normalize(n - vec3(dot(vA, g), dot(vB, g), dot(vC, g)) / max(length(vA), 0.01)); vec3 sk = mix(vec3(0.60, 0.505, 0.455), vec3(0.50, 0.44, 0.42), nz.g) * (dk / 0.60) * (0.36 + 1.25 * mix(0.5, tn, nr)) * (0.88 + 0.24 * nz.b); a = mix(sk, a, m); shine = mix(0.36, 0.05, m); }
      vec3 fur = uFur * (0.62 + 0.62 * hq.r) * (0.80 + 0.40 * hq.g) * (0.90 + 0.22 * nz.r); if (uFace.y > 0.5) fur *= 0.60; else n = normalize(n + (hq.xyz - 0.5) * 0.55 * smoothstep(9.0, 2.0, dist)); a = mix(a, fur, m); }
  }
  a *= a; float w = soaked(vP, vec3(nz.r, mix(fine.g, texture(uHair, vQ).r, m * 0.45), nz.b), uLook.x) * (rim > 0.5 ? 0.35 : vL > 4.5 ? 0.75 : 1.0);
  if (!gl_FrontFacing) { a = vec3(0.12, 0.012, 0.010); w = 0.5; }
  vec3 blood = mix(OLD, NEW, uLook.y) * (0.6 + 0.8 * nz.b); if (rim > 0.5) a *= 0.62; else if (w > 0.02 && gl_FrontFacing) { vec3 z = texture(uNoise, vP.xy * vec2(9.0, 5.0) + vP.zz * 7.0).rgb; n = normalize(n + (z - 0.42) * 0.9 * w); blood *= 0.45 + 1.1 * z.g; } a = mix(a, blood + a * vec3(0.16, 0.02, 0.02), w * 0.97);
  if (uEgg > 0.5 && gl_FrontFacing) { float y = egged(vP, nz), k = smoothstep(0.16, 0.26, y); if (k > 0.0) { float q = smoothstep(0.52, 0.64, y); a = mix(a, mix(vec3(0.62, 0.60, 0.50), vec3(0.86, 0.36, 0.012) * (0.8 + 0.4 * nz.b), q), k * mix(0.74, 0.96, q)); w = max(w, k * 0.85); } }
  vec3 c; if (w + rim > 0.04 || vL > 4.5 && vL < 6.5) c = raw(a, n, vW, mix(vL > 4.5 ? 0.55 : 0.06, 0.12 + (rim > 0.5 ? 0.5 : 0.30) * uLook.y, max(w, rim * 0.8)), v, dist); else c = lit(a, n, vW, shine, 0.0, v, dist);
  c += c * pow(1.0 - max(dot(n, v), 0.0), 3.0) * 0.7 * (1.0 - w) * m; if (uFace.z > 0.0 && vL > 4.5 && vL < 6.5) { float r = length(vec2(abs(vP.x) - 0.102, vP.y - 1.512)); c = mix(c, vec3(2.6, 0.10, 0.03) * (0.35 + 1.4 * smoothstep(0.045, 0.010, r)), uFace.z * exp(-dist * 0.02)); } o = vec4(tone(c), 1.0); }`];
    // somebody seen through a wall: only a glowing outline
    const ghost = [HEAD + UB + `in vec4 aPos, aNrm, aJ, aWt; uniform mat4 uVP; uniform vec3 uCam; out vec3 vN, vE; void main(){ vec4 p = vec4(aPos.xyz * 2.0, 1.0); ${SKINNED} vec3 w = vec3(dot(a, p), dot(b, p), dot(c, p)), n = aNrm.xyz; vN = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); vE = uCam - w; gl_Position = uVP * vec4(w, 1.0); }`,
      HEAD + `in vec3 vN, vE; uniform vec4 uCol; out vec4 o; void main(){ float k = 1.0 - abs(dot(normalize(vN), normalize(vE))); o = vec4(uCol.rgb * (0.16 + 0.95 * k * k), uCol.a); }`];
    // the coat: thin shells of hair tips, outermost first, lit at the corners because there is so much of it
    const fur = (clip) => [HEAD + UB + LIGHT + COAT + `in vec4 aPos, aNrm, aJ, aWt; in vec2 aUV; uniform mat4 uVP; uniform vec4 uShell; out vec3 vL, vS, vP, vQ, vW; out vec2 vUV; out float vH; flat out float vK;
void main(){ vec3 p = aPos.xyz * 2.0, n = aNrm.xyz, T; float len, h = 1.0 - float(gl_InstanceID) / uShell.x; coat(p, n, T, vQ, len); vP = p; vK = floor(aNrm.w * 127.0 + 0.5); vH = h; vUV = aUV; float cl = textureLod(uHair, p * 2.3, 0.0).b; len *= uShell.y * (0.55 + 0.9 * cl); vec3 side = cross(n, T);
  vec4 q = vec4(p + (n * (h * 0.56 + uShell.z) + T * h * h * 0.92 + side * (cl - 0.5) * h * h * 0.9) * len, 1.0); ${SKINNED}
  vec3 w = vec3(dot(a, q), dot(b, q), dot(c, q)); w.y -= h * h * len * 0.16; vW = w; vec3 N = normalize(vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n))), D = normalize(vec3(dot(a.xyz, T), dot(b.xyz, T), dot(c.xyz, T))), e = uCam - w; float dist = length(e); vec3 v = e / dist;
  vec3 k = w + N * 0.28, L = air(k), d = textureLod(uDir, vp3(k), 0.0).xyz * 2.0 - 1.0; float dl = length(d), ao = mix(0.35, 1.0, clamp(room(w + N * 0.2) / 0.2, 0.0, 1.0)); vec3 ld = d / max(dl, 0.01); vL = L * (1.0 - 0.62 * dl + 1.3 * max(dot(N, d), 0.0)); vec3 hv = normalize(ld + v); float th = dot(D, hv); vS = L * dl * pow(max(1.0 - th * th, 0.0), 22.0) * smoothstep(-0.25, 0.35, dot(N, ld));
  for (int i = 0; i < 4; i++) { vec3 l = uLampP[i].xyz - w; float r = length(l), z = max(1.0 - r / uLampP[i].w, 0.0); if (z > 0.0) { l /= max(r, 0.01); vec3 g = uLampC[i] * z * z / (0.35 + r * r * 0.22); vL += g * (0.2 + max(dot(N, l), 0.0)); th = dot(D, normalize(l + v)); vS += g * pow(max(1.0 - th * th, 0.0), 22.0) * smoothstep(-0.25, 0.35, dot(N, l)); } }
  for (int i = 0; i < 3; i++) if (uTorch[i].w > 0.0) { vec3 l = uTorch[i].xyz - w; float r = length(l); if (r < uTorch[i].w) { l /= max(r, 0.01); vec3 g = beam(i, l, r); vL += g * (0.10 + 0.90 * max(dot(N, l), 0.0)); th = dot(D, normalize(l + v)); vS += g * pow(max(1.0 - th * th, 0.0), 22.0) * smoothstep(-0.25, 0.35, dot(N, l)) * 0.5; } }
  vec3 g = uGlow.xyz - w; float hk = length(g); vL += vec3(0.80, 0.92, 1.0) * uGlow.w * (0.35 + 0.65 * max(dot(N, g / max(hk, 0.01)), 0.0)) / (1.0 + hk * hk * 0.32); float rl = pow(1.0 - max(dot(N, v), 0.0), 2.5); vL = (vL + vec3(0.013, 0.018, 0.020)) * ao * (1.0 + 0.55 * rl); vS *= ao; gl_Position = uVP * vec4(w, 1.0); }`,
    HEAD + LIGHT + WET + SOAK + (clip ? CLIP : '') + `uniform highp sampler3D uHair; uniform sampler2DArray uSkin; uniform sampler2D uNoise; uniform vec3 uFur; uniform vec4 uLook; in vec3 vL, vS, vP, vQ, vW; in vec2 vUV; in float vH; flat in float vK; out vec4 o;
void main(){ ${clip ? CUT : ''} if (vK > 3.5 || !gl_FrontFacing) discard; vec3 t = texture(uSkin, vec3(vUV, vK)).rgb, s = texture(uHair, vQ).rgb; float m = clamp((t.g - max(t.r, t.b)) * 5.0, 0.0, 1.0), cut = mix(0.30, 0.735, vH) + (1.0 - m) * 0.6, al = (s.r - cut) / max(fwidth(s.r), 0.02) + 0.5; if (al < 0.3) discard;
  vec3 e = uCam - vW; float dist = length(e); if (uLook.w > 0.5 && dist < 0.20 && abs(vP.x) < 0.25 && vP.y > 1.0) discard; vec3 nz = texture(uNoise, vP.xy * 1.9 + vP.z * 1.3).rgb, fine = texture(uNoise, vP.xy * 6.1 + vP.z * 4.3).rgb; if (nz.r < uLook.z) discard;
  float w = soaked(vP, vec3(nz.r, mix(fine.g, s.r, 0.45), nz.b), uLook.x); if (w > 0.5 && vH > 0.72) discard; // wet hair lies flat
  vec3 a = uFur * mix(0.40, 1.10, vH) * (0.66 + 0.72 * s.g) * (0.88 + 0.24 * nz.r); a = mix(a, vec3(dot(a, vec3(0.35)) + 0.10), 0.16 * vH * s.b); a *= a; vec3 bl = mix(OLD, NEW, uLook.y) * (0.20 + 1.35 * s.g) * (0.45 + 1.0 * vH); a = mix(a, bl, w * 0.97); if (uEgg > 0.5) { float y = egged(vP, nz), k = smoothstep(0.16, 0.26, y); if (k > 0.5 && vH > 0.55) discard; float q = smoothstep(0.52, 0.64, y); a = mix(a, mix(vec3(0.60, 0.58, 0.48), vec3(0.84, 0.34, 0.012), q) * (0.45 + 0.8 * s.g), k * mix(0.6, 0.95, q)); w = max(w, k); }
  vec3 c = a * vL + vS * (0.10 + 1.30 * w * uLook.y) * vH * s.g * (a * 3.0 + 0.10); o = vec4(tone(haze(c, vW, dist)), min(al, 1.0)); }`];
    // insides. uMode 0: one part. 1: a row of spine bones. 2: the soft discs, half on the bone above and half on the one below
    const IN_VS = HEAD + UB + `in vec4 aPos, aNrm; in vec2 aUV; uniform mat4 uVP; uniform vec3 uWho; uniform vec4 uPulse; uniform float uBend; out vec3 vN, vW, vR0, vR1, vR2, vP; out vec2 vUV;
void main(){ vec3 q = aPos.xyz * 2.0; vec3 n = aNrm.xyz; q.x *= uWho.y; n.x *= uWho.y; if (uPulse.w != 0.0) q = uPulse.xyz + (q - uPulse.xyz) * (1.0 + uPulse.w * (uPulse.w < 0.0 ? 1.0 : 0.5 + 0.5 * sin(q.y * 60.0))); int j = (int(uWho.x + 0.5) + gl_InstanceID) * 3; vec4 a = uB[j], b = uB[j + 1], c = uB[j + 2]; vP = q;
  if (uBend > 0.0) { float t = max(q.z - 0.075, 0.0), g = t * uBend, h = q.y - 1.362; if (t > 0.0) { q.y = 1.362 - (1.0 - cos(g)) / uBend + h * cos(g); q.z = 0.075 + sin(g) / uBend + h * sin(g); n = vec3(n.x, n.y * cos(g) - n.z * sin(g), n.z * cos(g) + n.y * sin(g)); vec4 d = b; } }
  vec4 p = vec4(q, 1.0);
  if (uWho.z > 1.5) { float k = smoothstep(-0.012, 0.012, -q.y); vec4 u = vec4(q.x, q.y - 0.0254, q.z, 1.0), l = vec4(q.x, q.y + 0.0254, q.z, 1.0); vec3 A = vec3(dot(a, u), dot(b, u), dot(c, u)), B = vec3(dot(uB[j + 3], l), dot(uB[j + 4], l), dot(uB[j + 5], l)); vW = mix(A, B, k); a = mix(a, uB[j + 3], k); b = mix(b, uB[j + 4], k); c = mix(c, uB[j + 5], k); }
  else vW = vec3(dot(a, p), dot(b, p), dot(c, p));
  vR0 = a.xyz; vR1 = b.xyz; vR2 = c.xyz; vN = vec3(dot(vR0, n), dot(vR1, n), dot(vR2, n)); vUV = aUV; gl_Position = uVP * vec4(vW, 1.0); if (uWho.z > 1.5 && dot(uB[j].xyz, uB[j].xyz) * dot(uB[j + 3].xyz, uB[j + 3].xyz) < 0.001) gl_Position = vec4(0.0, 0.0, -2.0, 1.0); }`; // no disc beside a hidden bone
    const inside = (clip) => [IN_VS, HEAD + LIGHT + WET + (clip ? CLIP : '') + `uniform sampler2D uGore, uBump, uNoise; uniform vec3 uWho; uniform vec4 uLook; uniform float uBend; in vec3 vN, vW, vR0, vR1, vR2, vP; in vec2 vUV; out vec4 o;
void main(){ ${clip ? CUT : ''} if (uLook.w > 1.5 ? vP.y > 1.0 && abs(vP.x) > 0.150 : uLook.w > 0.5 && (vP.z < 0.05 || vP.y < 1.325)) discard; vec3 nz = texture(uNoise, vP.xy * 1.9 + vP.z * 1.3).rgb; if (nz.r < uLook.z) discard; vec3 a = texture(uGore, vUV).rgb, b = texture(uBump, vUV).rgb * 2.0 - 1.0; b.x *= uWho.y; vec3 e = uCam - vW; float dist = length(e); vec3 v = e / dist;
  vec3 n = vec3(dot(vR0, b), dot(vR1, b), dot(vR2, b)); n = dist < 9.0 && uBend <= 0.0 ? n : vN; if (dot(n, n) < 1e-8) n = vN; n = normalize(n); if (dot(n, v) < -0.25) n = normalize(vN + v * 0.4);
  float red = clamp((a.r - a.g) * 2.2, 0.0, 1.0); a *= a; a = mix(a, a * vec3(0.50, 0.42, 0.36), (1.0 - uLook.y) * 0.8); o = vec4(tone(raw(a * mix(vec3(0.60), vec3(0.62, 0.42, 0.42), red), n, vW, mix(0.42, 0.9, red) * (0.35 + 0.65 * uLook.y), v, dist)), 1.0); }`];
    // strands, guts, blood strings and drops: ribbons that always face the eye, shaded as if they were round
    const strand = (clip) => [HEAD + `in vec3 aPos, aNrm; in vec4 aUV, aCol, aWt; uniform mat4 uVP; uniform vec3 uCam; out vec3 vW, vX, vZ, vT; out vec4 vCol, vUV; flat out vec3 vRef;
void main(){ vec3 z = normalize(uCam - aPos), t = normalize(aNrm), x = cross(t, z); float l = length(x); x = l > 0.05 ? x / l : normalize(cross(vec3(0.3, 1.0, 0.2), z)); vX = x; vZ = normalize(cross(x, t)); vT = t; vUV = aUV; vCol = aCol; vRef = aWt.xyz; vW = aPos + x * aUV.y * aUV.z; gl_Position = uVP * vec4(vW, 1.0); }`,
    HEAD + LIGHT + WET + (clip ? CLIP : '') + `uniform sampler2DArray uSkin; in vec3 vW, vX, vZ, vT; in vec4 vCol, vUV; flat in vec3 vRef; out vec4 o;
void main(){ ${clip ? CUT : ''} float s = clamp(vUV.y, -1.0, 1.0), k = floor(vUV.w + 0.5); float th = 1.0; if (k < 0.5) { float x = vUV.x, w = sqrt(max(1.0 - x * x, 0.0)) * (x < 0.0 ? 1.0 - 0.72 * smoothstep(0.0, -1.0, x) : 1.0); if (abs(s) > w) discard; th = w; s /= max(w, 0.001); }
  vec3 n = vX * s + vZ * sqrt(max(1.0 - s * s, 0.0)); if (k < 0.5) { n = normalize(n * sqrt(max(1.0 - vUV.x * vUV.x, 0.0)) + vT * vUV.x); th *= sqrt(max(1.0 - s * s, 0.0)); } vec3 e = uCam - vW; float dist = length(e); vec3 v = e / dist, a = vCol.rgb;
  if (k > 4.5) { float g = atan(dot(n, vRef), dot(n, cross(vT, vRef))) * 0.15915; a *= texture(uSkin, vec3(vUV.x, g, k)).rgb; }
  if (k < 0.5) { a = mix(vec3(0.62, 0.030, 0.022), vec3(0.085, 0.0016, 0.0020), smoothstep(0.05, 0.85, th)); vec3 lt = air(vW - v * 0.4); vec3 c = raw(a, n, vW, 1.0, v, dist) + lt * vec3(0.30, 0.010, 0.008) * pow(1.0 - th, 2.0); o = vec4(tone(c), 1.0); return; }
  a *= a * (0.42 + 0.58 * sqrt(max(1.0 - s * s, 0.0))); o = vec4(tone(raw(a * (k > 5.5 && k < 6.5 ? 0.78 : 0.6), n, vW, vCol.a * 0.9, v, dist)), 1.0); }`];
    const mark = [HEAD + `in vec2 aUV; in vec3 aPos, aNrm, aCol; in vec4 aJ; uniform mat4 uVP; out vec3 vW, vA, vB; out vec2 vUV; flat out vec4 vD;
void main(){ vec2 q = aUV * 2.0 - 1.0; vW = aPos + aNrm * q.x + aCol * q.y; vA = normalize(aNrm); vB = normalize(aCol); vec2 c = vec2(mod(aJ.x + 0.01, 4.0), floor(aJ.x * 0.25 + 0.01)); vUV = (floor(c) + aUV * 0.985 + 0.0075) * 0.25; vD = aJ; gl_Position = uVP * vec4(vW, 1.0); }`,
    HEAD + LIGHT + WET + `uniform sampler2D uBlood, uNoise; in vec3 vW, vA, vB; in vec2 vUV; flat in vec4 vD; out vec4 o;
// thin films let the light back through and look bright; deep blood is nearly black; old blood goes brown and dull, darkest where its edge dried first
void main(){ vec3 t = texture(uBlood, vUV).rgb; float g = texture(uNoise, vW.xz * 0.9 + vW.y * 0.7).r, h = t.r - (1.0 - vD.y) * (0.30 + g * 0.6), a = smoothstep(0.015, 0.085, h); if (a < 0.02) discard; vec2 b = t.gb * 2.0 - 1.0; vec3 e = uCam - vW; float dist = length(e); vec3 v = e / dist, N = cross(vB, vA); if (dot(N, v) < 0.0) N = -N; vec3 n = normalize(N * sqrt(max(1.0 - dot(b, b), 0.05)) + vA * b.x + vB * b.y);
  if (vD.w > 1.5) { float r = length(vUV * 4.0 - floor(vUV * 4.0) - 0.5) * 2.0, s = smoothstep(1.0, 0.25, r + (g - 0.5) * 0.9); if (s < 0.02) discard; o = vec4(tone(lit(vec3(0.0035, 0.0032, 0.003) * (0.6 + g), normalize(N), vW, 0.05, 0.0, v, dist)), s * 0.94 * vD.y); return; }
  if (vD.w > 0.5) { vec2 m = vUV * 4.0 - floor(vUV * 4.0) - 0.5; float yk = smoothstep(0.155, 0.13, length(m + (t.gb - 0.5) * 0.05)); vec3 e2 = mix(vec3(0.60, 0.58, 0.47), vec3(0.84, 0.33, 0.012) * (0.85 + 0.3 * g), yk); vec2 dm = yk > 0.0 ? m * 5.0 : b; vec3 en = normalize(N + vA * dm.x * 0.8 + vB * dm.y * 0.8 + (vA * b.x + vB * b.y) * (1.0 - yk)); GK = 0.7; o = vec4(tone(raw(e2, en, vW, 0.75 * vD.z + 0.1, v, dist)), a * mix(0.58, 0.98, yk)); return; }
  GK = 0.12; float k = exp(-h * 3.4), rim = smoothstep(0.30, 0.06, h); vec3 fresh = mix(vec3(0.040, 0.0008, 0.0010), vec3(0.185, 0.0045, 0.0038), k), old = mix(vec3(0.021, 0.0058, 0.0040), vec3(0.074, 0.0205, 0.0115), k) * (1.0 - 0.45 * rim); vec3 c = mix(old, fresh, vD.z) * (0.85 + 0.3 * g);
  o = vec4(tone(raw(c, n, vW, mix(0.08, 0.60, vD.z) * smoothstep(0.04, 0.45, h), v, dist)), a * mix(0.97, 0.74, k * smoothstep(0.35, 0.0, h))); }`];
    return { ape: ape(false), apeM: ape(true), fur: fur(false), furM: fur(true), inside: inside(false), insideM: inside(true), strand: strand(false), strandM: strand(true), mark, ghost };
  }

  // parts with hair on them: every one of your own that you can see, the big ones on others
  const COATED = [0, 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 2, 3, 4, 5], COATED2 = [0, 1, 2, 3, 4, 5, 10, 11, 12, 16, 17, 18];
  // a colour as real hair would wear it: softer, a little darker
  const TC = [0, 0, 0], tint = (c) => { const g = c[0] * 0.35 + c[1] * 0.45 + c[2] * 0.2; for (let i = 0; i < 3; i++) TC[i] = (g + (c[i] - g) * 0.70) * 0.86 + 0.035; return TC; };
  const LOC = { aPos: 0, aNrm: 1, aUV: 2, aCol: 3, aLay: 4, aJ: 5, aWt: 6 }, MARKS = 940, VERTS = 9000;
  class Gore {
    constructor(G, pic, tpl) { // pic: gore, gorebump, goretile, blood pictures; tpl: the Ape's own textures
      this.G = G; const gl = (this.gl = G.gl), src = sources(); for (const k in src) { G.P[k] = G.program(...src[k]); const b = gl.getUniformBlockIndex(G.P[k].p, 'Bones'); if (b !== gl.INVALID_INDEX) gl.uniformBlockBinding(G.P[k].p, b, 0); }
      const D = V.GORE_META, bin = V.b64ToBuffer(V.GORE_BIN); V.GORE_BIN = null; this.meta = D; this.bodies = []; this.lit = 1;
      const view = (T, at, n) => new T(bin, at, n);
      this.lods = D.lods.map((l) => ({ vao: this.vao([['aPos', view(Int16Array, l.pos, l.n * 4), 4, gl.SHORT, true], ['aNrm', view(Int8Array, l.nrm, l.n * 4), 4, gl.BYTE, true], ['aUV', view(Float32Array, l.uv, l.n * 2), 2, gl.FLOAT, false], ['aJ', view(Uint8Array, l.j, l.n * 4), 4, gl.UNSIGNED_BYTE, false], ['aWt', view(Uint8Array, l.w, l.n * 4), 4, gl.UNSIGNED_BYTE, true]], view(Uint16Array, l.idx, l.ni)), ranges: l.ranges, rims: l.rims }));
      // the insides twice over: in full for bodies close by, and a light copy for the rest
      this.in = [[D.gore, D.pieces, pic.gore, pic.gorebump], [D.gore2, D.pieces2, pic.gorefar, pic.gorefarbump]].map(([g, pieces, a, b]) => ({ vao: this.vao([['aPos', view(Int16Array, g.pos, g.n * 4), 4, gl.SHORT, true], ['aNrm', view(Int8Array, g.nrm, g.n * 4), 4, gl.BYTE, true], ['aUV', view(Uint16Array, g.uv, g.n * 2), 2, gl.UNSIGNED_SHORT, true]], view(Uint16Array, g.idx, g.ni)), pieces, atlas: G.texture(a, { clamp: true }), bump: G.texture(b, { clamp: true }) })); for (const k in D.pieces) { const q = D.pieces[k][3]; D.pieces[k].r = Math.hypot(q[3] - q[0], q[4] - q[1], q[5] - q[2]) / 2; }
      this.blood = G.texture(pic.blood, { clamp: true }); this.skins(tpl, pic.goretile); this.noise = this.makeNoise(); this.hair = this.makeHair(); this.clean = this.block(1, 1, 1, new Uint8Array(1));
      // strands and drops, rebuilt every frame
      this.sv = new Float32Array(VERTS * 12); this.sb = new Uint8Array(this.sv.buffer); this.sn = new Int8Array(this.sv.buffer); this.svb = gl.createBuffer(); this.svao = gl.createVertexArray(); gl.bindVertexArray(this.svao); gl.bindBuffer(gl.ARRAY_BUFFER, this.svb); gl.bufferData(gl.ARRAY_BUFFER, this.sv.byteLength, gl.DYNAMIC_DRAW);
      for (const [n, c, t, nz, o] of [['aPos', 3, gl.FLOAT, false, 0], ['aNrm', 3, gl.FLOAT, false, 12], ['aUV', 4, gl.FLOAT, false, 24], ['aCol', 4, gl.UNSIGNED_BYTE, true, 40], ['aWt', 4, gl.BYTE, true, 44]]) { gl.enableVertexAttribArray(LOC[n]); gl.vertexAttribPointer(LOC[n], c, t, nz, 48, o); }
      this.sib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.sib); this.si = new Uint16Array(VERTS * 3); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this.si.byteLength, gl.DYNAMIC_DRAW); gl.bindVertexArray(null); this.sc = this.ic = 0;
      // stains
      this.mk = new Float32Array(MARKS * 13); this.mvb = gl.createBuffer(); this.mvao = gl.createVertexArray(); gl.bindVertexArray(this.mvao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.mvb); gl.bufferData(gl.ARRAY_BUFFER, this.mk.byteLength, gl.DYNAMIC_DRAW); for (const [n, c, o] of [['aPos', 3, 0], ['aNrm', 3, 12], ['aCol', 3, 24], ['aJ', 4, 36]]) { gl.enableVertexAttribArray(LOC[n]); gl.vertexAttribPointer(LOC[n], c, gl.FLOAT, false, 52, o); gl.vertexAttribDivisor(LOC[n], 1); } gl.bindVertexArray(null); this.mn = 0; this.mDirty = false;
    }
    vao(list, idx) { const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v); for (const [n, d, c, t, nz] of list) { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(LOC[n]); gl.vertexAttribPointer(LOC[n], c, t, nz, 0, 0); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); gl.bindVertexArray(null); return v; }
    skins(imgs, tile) {
      const gl = this.gl, W = 1024, H = 512, t = (this.skin = gl.createTexture()); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 11, gl.RGBA8, W, H, 8);
      const c = V.canvas(W, H), x = c.getContext('2d', { willReadFrequently: true }), put = (i) => gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, W, H, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(x.getImageData(0, 0, W, H).data.buffer));
      imgs.forEach((im, i) => { x.drawImage(im, 0, 0, W, H); put(i); }); for (let i = 0; i < 3; i++) { x.drawImage(tile, 0, i * H, W, H, 0, 0, W, H); put(5 + i); }
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); this.G.aniso(gl.TEXTURE_2D_ARRAY);
    }
    block(x, y, z, d) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, x, y, z, 0, gl.RED, gl.UNSIGNED_BYTE, d); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_3D, k, v); return t; }
    // hair: every cell a strand of its own height (r), colour (g), and slow drifting clumps (b)
    makeHair() { const N = 64, d = new Uint8Array(N * N * N * 4), R = M.rng(77), g = 8, c = new Float32Array(g * g * g); for (let i = 0; i < c.length; i++) c[i] = R(); const at = (x, y, z) => c[(((z % g) * g + (y % g)) * g) + (x % g)], S = (t) => t * t * (3 - 2 * t);
      for (let z = 0, k = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, k += 4) { d[k] = R() * 255; d[k + 1] = R() * 255; const X = x / 8, Y = y / 8, Z = z / 8, i = X | 0, j = Y | 0, l = Z | 0, a = S(X - i), b = S(Y - j), e = S(Z - l), P = (u, v, w) => at(i + u, j + v, l + w); d[k + 2] = 255 * (((P(0, 0, 0) * (1 - a) + P(1, 0, 0) * a) * (1 - b) + (P(0, 1, 0) * (1 - a) + P(1, 1, 0) * a) * b) * (1 - e) + ((P(0, 0, 1) * (1 - a) + P(1, 0, 1) * a) * (1 - b) + (P(0, 1, 1) * (1 - a) + P(1, 1, 1) * a) * b) * e); d[k + 3] = 255; }
      const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, N, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_3D); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); return t; }
    makeNoise() { // cloudy, speckled, streaky; repeats without a seam
      const N = 256, d = new Uint8Array(N * N * 4), R = M.rng(5), layer = (f) => { const g = new Float32Array(f * f); for (let i = 0; i < g.length; i++) g[i] = R(); return (x, y) => { x *= f / N; y *= f / N; const i = x | 0, j = y | 0; let a = x - i, b = y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const p = (u, v) => g[(v % f) * f + (u % f)]; return (p(i, j) * (1 - a) + p(i + 1, j) * a) * (1 - b) + (p(i, j + 1) * (1 - a) + p(i + 1, j + 1) * a) * b; }; };
      const L = [8, 16, 32, 64].map(layer), S = [32, 64, 128].map(layer), T = layer(48); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4; d[k] = M.clamp((L[0](x, y) * 0.45 + L[1](x, y) * 0.28 + L[2](x, y) * 0.17 + L[3](x, y) * 0.1 - 0.22) * 1.8, 0, 1) * 255; d[k + 1] = M.clamp((S[0](x, y) * 0.4 + S[1](x, y) * 0.35 + S[2](x, y) * 0.25 - 0.2) * 1.55, 0, 1) * 255; d[k + 2] = T(x, (y * 0.25) | 0) * 255; d[k + 3] = 255; }
      const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); return t;
    }

    // ---------- once a frame: send what moved
    begin(bodies) { this.bodies = bodies; const gl = this.gl; let up = 0; for (const b of bodies) if (b.yolkNew) { b.yolkNew = false; const K = V.SOAK; if (b.yolkT) gl.deleteTexture(b.yolkT); b.yolkT = this.block(K.X, K.Y, K.Z, b.yolk); } for (const b of bodies) if (b.soakNew && up < 4) { up++; b.soakNew = false; const K = V.SOAK; if (!b.soakT) b.soakT = this.block(K.X, K.Y, K.Z, b.soak); else { gl.bindTexture(gl.TEXTURE_3D, b.soakT); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, 0, K.X, K.Y, K.Z, gl.RED, gl.UNSIGNED_BYTE, b.soak); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); } }
      for (const b of bodies) if (b.fresh) { b.fresh = false; if (!b.ubo) { b.ubo = gl.createBuffer(); gl.bindBuffer(gl.UNIFORM_BUFFER, b.ubo); gl.bufferData(gl.UNIFORM_BUFFER, b.pal.byteLength, gl.DYNAMIC_DRAW); } gl.bindBuffer(gl.UNIFORM_BUFFER, b.ubo); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, b.pal); }
      if (this.sc) { gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, this.svb); gl.bufferData(gl.ARRAY_BUFFER, this.sv.byteLength, gl.DYNAMIC_DRAW); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.sv, 0, this.sc * 12); gl.bindVertexArray(this.svao); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.sib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this.si.byteLength, gl.DYNAMIC_DRAW); gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, this.si, 0, this.ic); gl.bindVertexArray(null); }
      if (this.mDirty) { this.mDirty = false; gl.bindBuffer(gl.ARRAY_BUFFER, this.mvb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.mk, 0, this.mn * 13); } }
    free(b) { if (b.ubo) { this.gl.deleteBuffer(b.ubo); b.ubo = null; } if (b.soakT) { this.gl.deleteTexture(b.soakT); b.soakT = null; } if (b.yolkT) { this.gl.deleteTexture(b.yolkT); b.yolkT = null; } }
    // ribbons: rope(points Float32Array, n, radius(i), layer, colour [r,g,b,shine] 0..255, u per metre, offset)
    clear() { this.sc = this.ic = 0; }
    node(x, y, z, tx, ty, tz, u, side, r, lay, c, ref) { const k = this.sc++, a = this.sv, o = k * 12, b = k * 48; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = tx; a[o + 4] = ty; a[o + 5] = tz; a[o + 6] = u; a[o + 7] = side; a[o + 8] = r; a[o + 9] = lay; const q = this.sb; q[b + 40] = c[0]; q[b + 41] = c[1]; q[b + 42] = c[2]; q[b + 43] = c[3]; const n = this.sn; n[b + 44] = ref[0] * 127; n[b + 45] = ref[1] * 127; n[b + 46] = ref[2] * 127; }
    rope(P, n, rad, lay, c, us, u0 = 0) {
      if (this.sc + n * 2 > VERTS) return; let u = u0, rx = 0, ry = 0, rz = 1; const base = this.sc;
      for (let i = 0; i < n; i++) {
        const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3, k = i * 3; let tx = P[b] - P[a], ty = P[b + 1] - P[a + 1], tz = P[b + 2] - P[a + 2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
        let d = rx * tx + ry * ty + rz * tz; rx -= tx * d; ry -= ty * d; rz -= tz * d; d = Math.hypot(rx, ry, rz); if (d < 0.1) { rx = ty; ry = -tx; rz = 0.01; d = Math.hypot(rx, ry, rz) || 1; } rx /= d; ry /= d; rz /= d; if (i) u += Math.hypot(P[k] - P[k - 3], P[k + 1] - P[k - 2], P[k + 2] - P[k - 1]) * us;
        const r = rad(i), ref = [rx, ry, rz]; this.node(P[k], P[k + 1], P[k + 2], tx, ty, tz, u, -1, r, lay, c, ref); this.node(P[k], P[k + 1], P[k + 2], tx, ty, tz, u, 1, r, lay, c, ref);
      }
      const I = this.si; for (let i = 0; i < n - 1; i++) { const v = base + i * 2; I[this.ic++] = v; I[this.ic++] = v + 1; I[this.ic++] = v + 2; I[this.ic++] = v + 1; I[this.ic++] = v + 3; I[this.ic++] = v + 2; }
    }
    drop(x, y, z, vx, vy, vz, r, c) { if (this.sc + 4 > VERTS) return; const s = Math.hypot(vx, vy, vz) || 1, L = r * (1.05 + Math.min(4.5, s * 0.8)); vx /= s; vy /= s; vz /= s; const v = this.sc, ref = [0, 0, 1]; for (const e of [-1, 1]) for (const k of [-1, 1]) this.node(x + vx * L * e, y + vy * L * e, z + vz * L * e, vx, vy, vz, e, k, r, 0, c, ref); const I = this.si; I[this.ic++] = v; I[this.ic++] = v + 1; I[this.ic++] = v + 2; I[this.ic++] = v + 1; I[this.ic++] = v + 3; I[this.ic++] = v + 2; }
    // stain i: middle, half-size directions along the surface, shape 0-7, amount, wetness
    mark(i, p, a, b, shape, amt, wet, kind = 0) { const m = this.mk, o = i * 13; m[o] = p[0]; m[o + 1] = p[1]; m[o + 2] = p[2]; m[o + 3] = a[0]; m[o + 4] = a[1]; m[o + 5] = a[2]; m[o + 6] = b[0]; m[o + 7] = b[1]; m[o + 8] = b[2]; m[o + 9] = shape; m[o + 10] = amt; m[o + 11] = wet; m[o + 12] = kind; if (i >= this.mn) this.mn = i + 1; this.mDirty = true; }

    // ---------- drawing
    sees(vp, c, r) { const x = vp[0] * c[0] + vp[4] * c[1] + vp[8] * c[2] + vp[12], y = vp[1] * c[0] + vp[5] * c[1] + vp[9] * c[2] + vp[13], w = vp[3] * c[0] + vp[7] * c[1] + vp[11] * c[2] + vp[15]; return w > -r && Math.abs(x) < w + r * 3 && Math.abs(y) < w + r * 3; }
    solid(vp, cam, clip) {
      const G = this.G, gl = this.gl, mir = !!clip, sfx = clip ? 'M' : ''; const list = []; for (const b of this.bodies) { b.d = M.dist(b.mid, cam); if (b.d < 42 && !b.shut && this.sees(vp, b.mid, b.size) && !(b.own && !mir && b.gone)) list.push(b); } if (!list.length && !this.sc) return; list.sort((a, b) => a.d - b.d);
      const T = (u, unit, loc, target, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(target, t); gl.uniform1i(u[loc], unit); };
      if (list.length) {
        // hair on whoever is close: shells for the nearest few, more of them the nearer they are
        const shells = (b) => (this.G.lite && !b.own ? 0 : b.own && !mir ? 9 : b.d < 1.5 ? (mir ? (this.G.lite ? 4 : 6) : 8) : b.d < 2.8 ? 5 : b.d < 5 && !mir ? 3 : 0); let hairy = 0; for (const b of list) { b.coat = hairy < 5 ? Math.min(shells(b), [9, 7, 5, 3, 2][hairy]) : 0; if (b.coat) hairy++; } // in a crowd only the first few get the full coat
        if (hairy) { const f = G.use('fur' + sfx, vp, cam, clip); T(f, 5, 'uSkin', gl.TEXTURE_2D_ARRAY, this.skin); T(f, 6, 'uNoise', gl.TEXTURE_2D, this.noise); T(f, 10, 'uHair', gl.TEXTURE_3D, this.hair); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.CULL_FACE);
          for (const b of list) { if (!b.coat) continue; const L = this.lods[(b.own && !mir) || b.d < 1.5 ? 1 : 2]; gl.bindVertexArray(L.vao); gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, b.ubo); T(f, 11, 'uSoak', gl.TEXTURE_3D, b.soakT || this.clean); T(f, 12, 'uYolk', gl.TEXTURE_3D, b.yolkT || this.clean); gl.uniform1f(f.uEgg, b.yolkT ? 1 : 0); gl.uniform3fv(f.uFur, tint(b.fur)); gl.uniform4f(f.uLook, b.splat, b.wet, b.fade, b.own && !mir ? 1 : 0); gl.uniform4f(f.uShell, b.coat, 1, (b.own && !mir) || b.d < 1.5 ? 0.13 : 0.26, 0);
            for (const p of b.own && !mir ? COATED : COATED2) { if (!b.has[p] || (b.own && !mir && b.hides(p))) continue; const r = L.ranges[p]; if (r[1]) gl.drawElementsInstanced(gl.TRIANGLES, r[1], gl.UNSIGNED_SHORT, r[0] * 2, b.coat); } }
          gl.disable(gl.CULL_FACE); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); }
        const u = G.use('ape' + sfx, vp, cam, clip); T(u, 5, 'uSkin', gl.TEXTURE_2D_ARRAY, this.skin); T(u, 6, 'uNoise', gl.TEXTURE_2D, this.noise); T(u, 9, 'uGrain', gl.TEXTURE_2D_ARRAY, G.grain); T(u, 10, 'uHair', gl.TEXTURE_3D, this.hair);
        let rank = 0; for (const b of list) { rank++; gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, b.ubo); T(u, 11, 'uSoak', gl.TEXTURE_3D, b.soakT || this.clean); T(u, 12, 'uYolk', gl.TEXTURE_3D, b.yolkT || this.clean); gl.uniform1f(u.uEgg, b.yolkT ? 1 : 0); gl.uniform3fv(u.uFur, tint(b.fur)); gl.uniform4f(u.uFace, b.eyes || 1, b.coat ? 1 : 0, b.rage || 0, 0); gl.uniform4f(u.uLook, b.splat, b.wet, b.fade, b.own && !mir ? 1 : 0);
          const lod = b.d < (b.open ? 3.2 : 2.2) || b.own ? 0 : b.d < 9 && rank < 6 ? 1 : 2, L = this.lods[lod]; gl.bindVertexArray(L.vao); let s = -1, n = 0; const flush = () => { if (n) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, s * 2); n = 0; };
          for (let p = 0; p < 22; p++) { const r = L.ranges[p]; if (!b.has[p] || (b.own && !mir && b.hides(p))) { flush(); continue; } if (!n) s = r[0]; else if (s + n !== r[0]) { flush(); s = r[0]; } n += r[1]; } flush();
          if (lod === 0 && b.open) for (const r of L.rims) if (b.torn(r[0]) && b.has[r[1]] && !(b.own && !mir && b.hides(r[1]))) gl.drawElements(gl.TRIANGLES, r[3], gl.UNSIGNED_SHORT, r[2] * 2); }
        const v = G.use('inside' + sfx, vp, cam, clip); T(v, 7, 'uNoise', gl.TEXTURE_2D, this.noise); let set = null;
        for (const b of list) { if (!b.inner.length || b.d > 26) continue; const S = this.in[b.d < 1.7 || (b.own && !mir) ? 0 : 1], tiny = b.d * 0.012; if (S !== set) { set = S; T(v, 5, 'uGore', gl.TEXTURE_2D, S.atlas); T(v, 6, 'uBump', gl.TEXTURE_2D, S.bump); gl.bindVertexArray(S.vao); } gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, b.ubo); gl.uniform4f(v.uLook, b.splat, b.wet, b.fade, 0); let trim = 0; // 1: the inside of a whole mouth, kept under the cheeks. 2: ribs, kept out of the armpits
          for (const q of b.inner) { if ((b.own && !mir && q.p >= 0 && b.hides(q.p)) || (!q.i && this.in[0].pieces[q.n].r < tiny)) continue; const r = S.pieces[q.n]; gl.uniform3f(v.uWho, q.m, q.x || 1, q.k || 0); gl.uniform1f(v.uBend, q.n === 'tong' ? b.loll : 0); const t = q.trim !== undefined ? q.trim : q.s < 0 ? 1 : q.n === 'chC' ? 2 : 0; if (t !== trim) gl.uniform4f(v.uLook, b.splat, b.wet, b.fade, (trim = t)); gl.uniform4f(v.uPulse, q.c ? q.c[0] : 0, q.c ? q.c[1] : 0, q.c ? q.c[2] : 0, q.s || 0); if (q.i) gl.drawElementsInstanced(gl.TRIANGLES, r[2], gl.UNSIGNED_SHORT, r[1] * 2, q.i); else gl.drawElements(gl.TRIANGLES, r[2], gl.UNSIGNED_SHORT, r[1] * 2); } }
      }
      if (this.sc) { const u = G.use('strand' + sfx, vp, cam, clip); T(u, 5, 'uSkin', gl.TEXTURE_2D_ARRAY, this.skin); gl.bindVertexArray(this.svao); gl.drawElements(gl.TRIANGLES, this.ic, gl.UNSIGNED_SHORT, 0); }
      gl.bindVertexArray(null); gl.activeTexture(gl.TEXTURE0);
    }
    // L: [{b: body, k: how strongly}]
    ghosts(vp, cam, L) { const G = this.G, gl = this.gl, u = G.use('ghost', vp, cam); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.depthMask(false); gl.enable(gl.CULL_FACE); const l = this.lods[2]; gl.bindVertexArray(l.vao); for (const { b, k } of L) { if (b.gone || !this.sees(vp, b.mid, b.size)) continue; gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, b.ubo); const far = 1 + Math.min(2.2, M.dist(b.mid, cam) / 11); gl.uniform4f(u.uCol, far, 0.24 * far, 0.06 * far, k); let s = -1, n = 0; for (let p = 0; p < 22; p++) { const r = l.ranges[p]; if (!b.has[p]) { if (n) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, s * 2); n = 0; continue; } if (n && s + n !== r[0]) { gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, s * 2); n = 0; } if (!n) s = r[0]; n += r[1]; } if (n) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, s * 2); } gl.disable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(null); }
    marks(vp, cam) { if (!this.mn) return; const G = this.G, gl = this.gl, u = G.use('mark', vp, cam); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, this.blood); gl.uniform1i(u.uBlood, 5); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, this.noise); gl.uniform1i(u.uNoise, 6); gl.activeTexture(gl.TEXTURE0);
      gl.enable(gl.BLEND); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -4); gl.bindVertexArray(this.mvao); gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, 4, this.mn); gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); gl.bindVertexArray(null); }
  }
  V.Gore = Gore; V.MARKS = MARKS;
})(globalThis.V || (globalThis.V = {}));

// ===== phys.js =====
// Physics for bodies and gore: jointed limp bodies (extended position based dynamics, many small steps), hands that
// grip them, stretchy strands, guts, and blood that sprays, drips in strings, pools and smears.
(function (V) {
  'use strict';
  const M = V.m, G = 9.8, rnd = (a, b) => a + Math.random() * (b - a);

  // ---------- one rigid lump. com: its middle on the unposed ape; balls: [x,y,z,r] on the unposed ape
  class Lump {
    constructor(com, mass, balls, scale) {
      this.com = com; this.s = scale; this.m = mass; this.im = 1 / mass; let R = 0.03; for (const b of balls) R = Math.max(R, Math.hypot(b[0] - com[0], b[1] - com[1], b[2] - com[2]) + b[3] * 0.6); R *= scale; this.R = R; this.ii = 1 / (0.36 * mass * R * R);
      this.balls = balls.map((b) => [(b[0] - com[0]) * scale, (b[1] - com[1]) * scale, (b[2] - com[2]) * scale, b[3] * scale]); this.far = 0; for (const b of this.balls) this.far = Math.max(this.far, Math.hypot(b[0], b[1], b[2]) + b[3]); this.kin = false; this.x = this.y = this.z = 0; this.qx = this.qy = this.qz = 0; this.qw = 1; this.vx = this.vy = this.vz = this.wx = this.wy = this.wz = 0; this.px = this.py = this.pz = 0; this.ax = this.ay = this.az = 0; this.aw = 1; this.hit = []; this.hitV = 0; this.mat = new Float32Array(12); this.grip = 0; this.floor = 0;
    }
    // where a point of the unposed ape is now
    at(p, o = [0, 0, 0]) { const m = this.mat; o[0] = m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3]; o[1] = m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7]; o[2] = m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]; return o; }
    back(w, o = [0, 0, 0]) { const m = this.mat, s2 = 1 / (this.s * this.s), x = w[0] - m[3], y = w[1] - m[7], z = w[2] - m[11]; o[0] = (m[0] * x + m[4] * y + m[8] * z) * s2; o[1] = (m[1] * x + m[5] * y + m[9] * z) * s2; o[2] = (m[2] * x + m[6] * y + m[10] * z) * s2; return o; }
    dir(d, o = [0, 0, 0]) { const m = this.mat, k = 1 / this.s; o[0] = (m[0] * d[0] + m[1] * d[1] + m[2] * d[2]) * k; o[1] = (m[4] * d[0] + m[5] * d[1] + m[6] * d[2]) * k; o[2] = (m[8] * d[0] + m[9] * d[1] + m[10] * d[2]) * k; return o; }
    place() { const { qx: x, qy: y, qz: z, qw: w, s, com: c, mat: m } = this; const a = (1 - 2 * (y * y + z * z)) * s, b = 2 * (x * y - w * z) * s, d = 2 * (x * z + w * y) * s, e = 2 * (x * y + w * z) * s, f = (1 - 2 * (x * x + z * z)) * s, g = 2 * (y * z - w * x) * s, h = 2 * (x * z - w * y) * s, i = 2 * (y * z + w * x) * s, j = (1 - 2 * (x * x + y * y)) * s;
      m[0] = a; m[1] = b; m[2] = d; m[3] = this.x - a * c[0] - b * c[1] - d * c[2]; m[4] = e; m[5] = f; m[6] = g; m[7] = this.y - e * c[0] - f * c[1] - g * c[2]; m[8] = h; m[9] = i; m[10] = j; m[11] = this.z - h * c[0] - i * c[1] - j * c[2]; }
    // take a pose from a bone: turn (unposed to world) and where the point p of the unposed ape is
    pose(q, p, w, dt) { const o = M.qrot(q, [(this.com[0] - p[0]) * this.s, (this.com[1] - p[1]) * this.s, (this.com[2] - p[2]) * this.s]), nx = w[0] + o[0], ny = w[1] + o[1], nz = w[2] + o[2]; if (dt > 0) { const k = 1 / dt; let vx = (nx - this.x) * k, vy = (ny - this.y) * k, vz = (nz - this.z) * k; const v = Math.hypot(vx, vy, vz); if (v > 9) { vx *= 9 / v; vy *= 9 / v; vz *= 9 / v; } this.vx = vx; this.vy = vy; this.vz = vz; this.spin(q, k); } else { this.vx = this.vy = this.vz = this.wx = this.wy = this.wz = 0; } this.x = nx; this.y = ny; this.z = nz; this.qx = q[0]; this.qy = q[1]; this.qz = q[2]; this.qw = q[3]; this.place(); }
    spin(q, k) { let x = q[3] * -this.qx + q[0] * this.qw + q[1] * -this.qz - q[2] * -this.qy, y = q[3] * -this.qy + q[1] * this.qw + q[2] * -this.qx - q[0] * -this.qz, z = q[3] * -this.qz + q[2] * this.qw + q[0] * -this.qy - q[1] * -this.qx; const w = q[3] * this.qw + q[0] * this.qx + q[1] * this.qy + q[2] * this.qz, s = w < 0 ? -2 * k : 2 * k; const l = Math.hypot(x, y, z) * 2 * k, c = l > 14 ? 14 / l : 1; this.wx = x * s * c; this.wy = y * s * c; this.wz = z * s * c; }
    turn(ax, ay, az) { const { qx: x, qy: y, qz: z, qw: w } = this; let a = x + 0.5 * (ax * w + ay * z - az * y), b = y + 0.5 * (ay * w + az * x - ax * z), c = z + 0.5 * (az * w + ax * y - ay * x), d = w - 0.5 * (ax * x + ay * y + az * z); const l = 1 / Math.sqrt(a * a + b * b + c * c + d * d); this.qx = a * l; this.qy = b * l; this.qz = c * l; this.qw = d * l; }
    kick(x, y, z, sx = 0, sy = 0, sz = 0) { this.vx += x; this.vy += y; this.vz += z; this.wx += sx; this.wy += sy; this.wz += sz; }
  }
  V.Lump = Lump;
  // turn a vector by a lump's turn
  const T = [0, 0, 0], U = [0, 0, 0], Z3 = [0, 0, 0];
  const rot = (b, x, y, z, o) => { const { qx, qy, qz, qw } = b, tx = 2 * (qy * z - qz * y), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * y - qy * x); o[0] = x + qw * tx + qy * tz - qz * ty; o[1] = y + qw * ty + qz * tx - qx * tz; o[2] = z + qw * tz + qx * ty - qy * tx; return o; };

  // push two lumps so that the points at ra and rb close the gap (dx,dy,dz); gives back how hard that was
  const close = (V.close = function (a, b, ra, rb, dx, dy, dz, soft) {
    const c = Math.sqrt(dx * dx + dy * dy + dz * dz); if (c < 1e-9) return 0; const nx = dx / c, ny = dy / c, nz = dz / c; let wa = 0, wb = 0, ax = 0, ay = 0, az = 0, bx = 0, by = 0, bz = 0;
    if (a && !a.kin) { ax = ra[1] * nz - ra[2] * ny; ay = ra[2] * nx - ra[0] * nz; az = ra[0] * ny - ra[1] * nx; wa = a.im + a.ii * (ax * ax + ay * ay + az * az); }
    if (b && !b.kin) { bx = rb[1] * nz - rb[2] * ny; by = rb[2] * nx - rb[0] * nz; bz = rb[0] * ny - rb[1] * nx; wb = b.im + b.ii * (bx * bx + by * by + bz * bz); }
    const w = wa + wb + soft; if (w < 1e-12) return 0; const p = c / w;
    if (wa > 0) { const k = p * a.im; a.x += nx * k; a.y += ny * k; a.z += nz * k; const j = p * a.ii; a.turn(ax * j, ay * j, az * j); }
    if (wb > 0) { const k = -p * b.im; b.x += nx * k; b.y += ny * k; b.z += nz * k; const j = -p * b.ii; b.turn(bx * j, by * j, bz * j); }
    return p;
  });
  // twist a against b by the vector (x,y,z)
  function wring(a, b, x, y, z, soft) { const wa = a && !a.kin ? a.ii : 0, wb = b && !b.kin ? b.ii : 0, w = wa + wb; if (w <= 0) return; const k = 1 / (w * (1 + soft)); if (wa) a.turn(x * wa * k, y * wa * k, z * wa * k); if (wb) b.turn(-x * wb * k, -y * wb * k, -z * wb * k); }

  // ---------- joints between lumps. o: {at (on the unposed ape), axis, mid, swing, twist, hinge, lo, hi}
  class Joint {
    constructor(a, b, o, id) { this.a = a; this.b = b; this.id = id; Object.assign(this, { gap: 0, slack: 0, f: 0, stiff: 0, drive: null }, o); const s = a.s; this.ra = [(o.at[0] - a.com[0]) * s, (o.at[1] - a.com[1]) * s, (o.at[2] - a.com[2]) * s]; this.rb = [(o.at[0] - b.com[0]) * s, (o.at[1] - b.com[1]) * s, (o.at[2] - b.com[2]) * s]; this.sum = 0; }
    solve(h) {
      const { a, b } = this, A = rot(a, this.ra[0], this.ra[1], this.ra[2], [0, 0, 0]), B = rot(b, this.rb[0], this.rb[1], this.rb[2], [0, 0, 0]); let dx = b.x + B[0] - a.x - A[0], dy = b.y + B[1] - a.y - A[1], dz = b.z + B[2] - a.z - A[2];
      const room = this.gap + this.slack; if (room > 0) { const l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l <= room) dx = dy = dz = 0; else { const k = 1 - room / l; dx *= k; dy *= k; dz *= k; } }
      this.sum += close(a, b, A, B, dx, dy, dz, 0) / (h * h);
      if (this.loose) return; // torn halfway: nothing holds the angle any more
      if (this.hinge) { // elbow: one axis, never backwards
        const u = rot(a, this.hinge[0], this.hinge[1], this.hinge[2], [0, 0, 0]), v = rot(b, this.hinge[0], this.hinge[1], this.hinge[2], T); wring(a, b, u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0], 0.4);
        const p = rot(a, this.axis[0], this.axis[1], this.axis[2], T), q = rot(b, this.axis[0], this.axis[1], this.axis[2], U), s = (p[1] * q[2] - p[2] * q[1]) * u[0] + (p[2] * q[0] - p[0] * q[2]) * u[1] + (p[0] * q[1] - p[1] * q[0]) * u[2], c = p[0] * q[0] + p[1] * q[1] + p[2] * q[2], an = Math.atan2(s, c); const e = an < this.lo ? an - this.lo : an > this.hi ? an - this.hi : 0; if (e) wring(a, b, u[0] * e, u[1] * e, u[2] * e, 0.25); return;
      }
      if (this.swing) { // a cone the limb cannot leave, and no wringing round and round
        const p = rot(a, this.mid[0], this.mid[1], this.mid[2], T), q = rot(b, this.axis[0], this.axis[1], this.axis[2], U), c = p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; if (c < this.cos) { let x = p[1] * q[2] - p[2] * q[1], y = p[2] * q[0] - p[0] * q[2], z = p[0] * q[1] - p[1] * q[0]; const l = Math.sqrt(x * x + y * y + z * z); if (l > 1e-5) { const e = (Math.atan2(l, c) - this.swing) / l; wring(a, b, x * e, y * e, z * e, 0.3); } }
        const rw = a.qw * b.qw + a.qx * b.qx + a.qy * b.qy + a.qz * b.qz, rx = a.qw * b.qx - a.qx * b.qw - a.qy * b.qz + a.qz * b.qy, ry = a.qw * b.qy - a.qy * b.qw - a.qz * b.qx + a.qx * b.qz, rz = a.qw * b.qz - a.qz * b.qw - a.qx * b.qy + a.qy * b.qx, t = rx * this.axis[0] + ry * this.axis[1] + rz * this.axis[2]; let an = 2 * Math.atan2(t, rw); if (an > Math.PI) an -= 6.28318; if (an < -Math.PI) an += 6.28318; const e = an > this.twist ? an - this.twist : an < -this.twist ? an + this.twist : 0; if (e) { const q2 = rot(b, this.axis[0], this.axis[1], this.axis[2], U); wring(a, b, q2[0] * e, q2[1] * e, q2[2] * e, 0.3); }
      }
    }
    // living muscle: turn the lower part towards the wanted angle to the upper one, no harder than muscle can
    pullTo(q, k, most) { const { a, b } = this, w = M.qmul([a.qx, a.qy, a.qz, a.qw], q), d = M.qmul([b.qx, b.qy, b.qz, b.qw], M.qconj(w)); let s = d[3] < 0 ? -2 : 2; const l = Math.hypot(d[0], d[1], d[2]); if (l < 1e-5) return; const an = Math.min(Math.min(2 * Math.asin(Math.min(1, l)), 0.9) * k, most * ((a.kin ? 0 : a.ii) + (b.kin ? 0 : b.ii))), f = (an / l) * Math.sign(s); wring(a, b, d[0] * f, d[1] * f, d[2] * f, 0); }
    damp(k) { const { a, b } = this, x = b.wx - a.wx, y = b.wy - a.wy, z = b.wz - a.wz, wa = a.kin ? 0 : a.ii, wb = b.kin ? 0 : b.ii, w = wa + wb; if (w <= 0) return; const fa = k * wa / w, fb = k * wb / w; if (wa) { a.wx += x * fa; a.wy += y * fa; a.wz += z * fa; } if (wb) { b.wx -= x * fb; b.wy -= y * fb; b.wz -= z * fb; } }
  }
  V.Joint = Joint;

  // ---------- a hand (yours or a monster's) holding a spot on a lump
  class Grip { constructor(lump, world, k) { this.b = lump; this.l = [0, 0, 0]; this.set(lump, world); this.to = world.slice(); this.was = world.slice(); this.k = k; this.F = [0, 0, 0]; this.f = 0; this.q = null; this.max = 1e9; }
    set(lump, w) { this.b = lump; const c = rot({ qx: -lump.qx, qy: -lump.qy, qz: -lump.qz, qw: lump.qw }, w[0] - lump.x, w[1] - lump.y, w[2] - lump.z, [0, 0, 0]); this.l = c; }
    at() { const r = rot(this.b, this.l[0], this.l[1], this.l[2], [0, 0, 0]); r[0] += this.b.x; r[1] += this.b.y; r[2] += this.b.z; return r; }
    solve(h, t) { const b = this.b, r = rot(b, this.l[0], this.l[1], this.l[2], [0, 0, 0]), x = this.was[0] + (this.to[0] - this.was[0]) * t, y = this.was[1] + (this.to[1] - this.was[1]) * t, z = this.was[2] + (this.to[2] - this.was[2]) * t; close(b, null, r, r, x - b.x - r[0], y - b.y - r[1], z - b.z - r[2], 1 / (this.k * h * h));
      if (this.q) { const w = this.q, d = M.qmul(w, [-b.qx, -b.qy, -b.qz, b.qw]), l = Math.hypot(d[0], d[1], d[2]); if (l > 1e-5) { const an = 2 * Math.asin(Math.min(1, l)) * Math.sign(d[3] || 1), f = an / l * this.turn; b.turn(d[0] * f, d[1] * f, d[2] * f); } } }
    force() { const p = this.at(); for (let i = 0; i < 3; i++) this.F[i] = (this.to[i] - p[i]) * this.k; this.f = Math.hypot(...this.F); return this.f; }
  }
  V.Grip = Grip;

  // ---------- strands: flesh, tendon, blood strings, guts. One end may hang free.
  // kinds: colour + shine, texture layer (0 none), thickness, how far it stretches before it snaps
  const KIND = {
    flesh: { c: [255, 255, 255, 250], lay: 7, r: [0.0035, 0.008], max: [0.10, 0.26], g: 1 },
    sinew: { c: [232, 208, 188, 235], lay: 1, r: [0.0014, 0.0028], max: [0.14, 0.32], g: 1 },
    nerve: { c: [236, 214, 150, 230], lay: 1, r: [0.001, 0.0018], max: [0.2, 0.42], g: 1 },
    vessel: { c: [196, 96, 84, 255], lay: 1, r: [0.002, 0.0034], max: [0.1, 0.22], g: 1 },
    blood: { c: [98, 3, 5, 255], lay: 1, r: [0.0016, 0.0042], max: [0.22, 0.62], g: 0.75 },
    cord: { c: [240, 228, 200, 240], lay: 1, r: [0.0045, 0.0055], max: [0.4, 0.6], g: 1 },
    gut: { c: [255, 255, 255, 255], lay: 6, r: [0.0165, 0.0165], max: [99, 99], g: 1 },
  };
  V.STRAND = KIND;
  class Strand {
    constructor(kind, n, a, b, pa, pb, slack, owner) { const K = KIND[kind]; this.kind = kind; this.K = K; this.n = n; this.a = a; this.b = b; this.owner = owner; this.x = new Float32Array(n * 3); this.o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const t = i / (n - 1); for (let k = 0; k < 3; k++) this.x[i * 3 + k] = this.o[i * 3 + k] = pa[k] + (pb[k] - pa[k]) * t; } const L = M.dist(pa, pb); this.L = Math.max(L * slack, 0.012); this.L0 = this.L; this.max = rnd(...K.max); this.r = rnd(...K.r); this.age = 0; this.seed = Math.random() * 9; this.life = kind === 'blood' ? 4 : 1e9; this.dead = false; this.u = Math.random(); this.still = 0; }
    len() { const x = this.x, e = (this.n - 1) * 3; return Math.hypot(x[e] - x[0], x[e + 1] - x[1], x[e + 2] - x[2]); }
    // bind an end to a spot on a lump, given where it is now
    static hold(lump, w) { return { b: lump, l: lump.back(w) }; }
    step(dt, ph) {
      const { x, o, n, K } = this; this.age += dt; const liquid = this.kind === 'blood', g = -G * K.g * dt * dt, d = liquid ? 0.965 : 0.985; let moving = 0;
      for (let i = 0; i < n * 3; i += 3) { const vx = (x[i] - o[i]) * d, vy = (x[i + 1] - o[i + 1]) * d, vz = (x[i + 2] - o[i + 2]) * d; o[i] = x[i]; o[i + 1] = x[i + 1]; o[i + 2] = x[i + 2]; x[i] += M.clamp(vx, -0.2, 0.2); x[i + 1] += M.clamp(vy, -0.2, 0.2) + g; x[i + 2] += M.clamp(vz, -0.2, 0.2); moving = Math.max(moving, Math.abs(vx) + Math.abs(vy) + Math.abs(vz)); }
      const A = this.a ? this.a.b.at(this.a.l, T) : null, B = this.b ? this.b.b.at(this.b.l, U) : null, e = (n - 1) * 3; if (A) { x[0] = A[0]; x[1] = A[1]; x[2] = A[2]; } if (B) { x[e] = B[0]; x[e + 1] = B[1]; x[e + 2] = B[2]; }
      let L = this.L; if (A && B) { const D = this.len(); if (D > L) L = liquid ? (this.L = D) : D; if (D > this.max) { ph.snap(this); return; } } else if (liquid && (A || B)) L = this.L = Math.min(this.max * 1.6, this.L + dt * 0.55 * (0.4 + this.age)); // a drip runs down its own string
      const H = this.grip; if (H) for (const i in H) { const p = H[i], k = i * 3; x[k] = p[0]; x[k + 1] = p[1]; x[k + 2] = p[2]; } const seg = L / (n - 1), it = this.kind === 'gut' ? 6 : 3;
      for (let k = 0; k < it; k++) for (let i = 0; i < n - 1; i++) { const p = i * 3, q = p + 3; let dx = x[q] - x[p], dy = x[q + 1] - x[p + 1], dz = x[q + 2] - x[p + 2]; const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6; if (l < seg && !this.firm) continue; const wa = (i === 0 && A) || (H && H[i]) ? 0 : 1, wb = (i === n - 2 && B) || (H && H[i + 1]) ? 0 : 1, w = wa + wb; if (!w) continue; const f = (l - seg) / l / w; dx *= f; dy *= f; dz *= f; if (wa) { x[p] += dx; x[p + 1] += dy; x[p + 2] += dz; } if (wb) { x[q] -= dx; x[q + 1] -= dy; x[q + 2] -= dz; } }
      if (this.kind === 'gut') for (let i = 0; i < n - 2; i++) { const p = i * 3, q = p + 6, dx = x[q] - x[p], dy = x[q + 1] - x[p + 1], dz = x[q + 2] - x[p + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, m = seg * 1.25; if (l < m && !(H && (H[i] || H[i + 2]))) { const f = (l - m) / l * 0.25; x[p] += dx * f; x[p + 1] += dy * f; x[p + 2] += dz * f; x[q] -= dx * f; x[q + 1] -= dy * f; x[q + 2] -= dz * f; } } // a tube cannot fold flat
      const r = this.r, fl = this.floor === undefined ? (this.floor = ph.floorAt(x[0], x[1], x[2])) : this.floor; for (let i = 0; i < n * 3; i += 3) if (x[i + 1] < fl + r) { if (o[i + 1] - x[i + 1] > 0.02 && liquid) ph.stain([x[i], fl, x[i + 2]], [0, 1, 0], r * rnd(4, 8), 3, 0.7); x[i + 1] = fl + r; const f = this.kind === 'gut' ? 0.5 : 0.35; o[i] += (x[i] - o[i]) * f; o[i + 2] += (x[i + 2] - o[i + 2]) * f; o[i + 1] = x[i + 1]; }
      if (this.age > 0.5 && Math.random() < 0.05) this.floor = undefined;
      if (liquid) { if (!A && !B && this.fly === undefined) this.life -= dt * 2.2; if ((A || B) && !(A && B)) { const y = A ? e : 0; if (this.L >= this.max * 1.55 || (x[y + 1] <= fl + r * 1.5 && this.age > 0.4)) { ph.drop([x[y], x[y + 1] + 0.01, x[y + 2]], [0, -0.6, 0], this.r * 1.5); this.dead = true; if (this.L > 0.1) ph.drop([(x[0] + x[e]) / 2, (x[1] + x[e + 1]) / 2, (x[2] + x[e + 2]) / 2], [0, -0.3, 0], this.r); } } }
      this.life -= dt; if (this.life <= 0) { this.dead = true; if (this.fly !== undefined) { ph.src = this.fly; for (let i = 0; i < n; i += 2) { const k = i * 3; ph.drop([x[k], x[k + 1], x[k + 2]], [(x[k] - o[k]) * 72, (x[k + 1] - o[k + 1]) * 72, (x[k + 2] - o[k + 2]) * 72], this.r * rnd(0.6, 1.1)); } } } this.still = moving < 0.0012 ? this.still + dt : 0;
    }
    draw(R) { const { K, n, r } = this, blood = this.kind === 'blood', s = blood ? Math.sqrt(Math.min(1, this.L0 * 1.6 / Math.max(this.L, 0.01))) * 0.8 + 0.2 : Math.min(1, Math.sqrt(this.L0 * 1.5 / Math.max(this.L0, this.len()))), sd = this.seed, A = !!this.a, B = !!this.b, dry = this.owner ? this.owner.wet : 1; let c = K.c; if (dry < 0.98 && !blood) c = [c[0] * (0.6 + 0.4 * dry), c[1] * (0.45 + 0.55 * dry), c[2] * (0.45 + 0.55 * dry), c[3] * (0.35 + 0.65 * dry)];
      if (this.kind === 'gut') { const N = n * 2 - 1, y = this.fine || (this.fine = new Float32Array(N * 3)), x = this.x, g = (i, c) => x[M.clamp(i, 0, n - 1) * 3 + c]; for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) { y[i * 6 + c] = (g(i - 1, c) + g(i, c) * 4 + g(i + 1, c)) / 6; if (i < n - 1) y[i * 6 + 3 + c] = (g(i, c) + g(i + 1, c)) * 0.5625 - (g(i - 1, c) + g(i + 2, c)) * 0.0625; } R.rope(y, N, (i) => r * (0.88 + 0.13 * Math.sin(i * 1.3 + sd) + 0.12 * Math.sin(i * 0.4 + sd)), K.lay, c, 5.5, this.u); return; }
      R.rope(this.x, n, (i) => { const t = i / (n - 1), m = Math.min(1, Math.abs(t * 2 - 1)); let w = blood ? 0.34 + 0.66 * m * m * m + 0.22 * Math.max(0, Math.sin(t * 19 + sd)) : 0.62 + 0.38 * m + 0.14 * Math.sin(t * 11 + sd); if (!B && !blood) w *= 1 - t * 0.72; if (!A && !blood) w *= 0.28 + t * 0.72; if (this.fly !== undefined) w = Math.sqrt(Math.max(0, Math.sin(t * Math.PI))) * (0.45 + 0.75 * Math.abs(Math.sin(t * 7 + sd))); else if (blood && !B && t > 0.75) w = 0.5 + 1.5 * Math.sin((t - 0.75) * 12.5); return Math.max(0.0002, r * s * w); }, K.lay, c, 5, this.u); }
  }
  V.Strand = Strand;

  // ---------- the world of it all
  const DROPS = 560, SPLAT = [4, 5, 10, 4, 5, 8, 3, 9, 12], DRIP = [3, 3, 9, 3], GROW = [1, 1, 1, 0.62, 0.95, 1.2, 1.25, 1.25, 0.85, 1.3, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25]; // a drop that only fell leaves a round mark, one that was thrown bursts
  const LITTLE = 560, pick = (l) => l[(Math.random() * l.length) | 0];
  class Phys {
    constructor(world, app) {
      this.w = world; this.app = app; this.bodies = []; this.strands = []; this.grips = []; this.leaks = []; this.hands = [null, null]; this.dn = 0;
      this.D = { x: new Float32Array(DROPS * 3), v: new Float32Array(DROPS * 3), r: new Float32Array(DROPS), l: new Float32Array(DROPS), s: new Float32Array(DROPS), b: new Array(DROPS).fill(null), i: 0 }; this.src = null; this.marks = []; this.mi = 0; this.pools = [];
    }
    floorAt(x, y, z) { const W = this.w, f = W.heightAt(x, z); if (f <= y + 0.02) { let d = 0; for (let k = 0; k < 8 && d < 1.4; k++) { const s = W.dist(x, y - d, z); if (s < 0.01) return Math.max(f, y - d - s); d += Math.max(s, 0.02); } } return f; }

    // ---------- blood: drops in the air
    drop(p, v, r) { const D = this.D, i = D.i; D.i = (i + 1) % DROPS; D.x[i * 3] = p[0]; D.x[i * 3 + 1] = p[1]; D.x[i * 3 + 2] = p[2]; D.v[i * 3] = v[0]; D.v[i * 3 + 1] = v[1]; D.v[i * 3 + 2] = v[2]; D.r[i] = r; D.l[i] = 3; D.s[i] = 0; D.b[i] = this.src; }
    spray(p, n, count, speed, spread, r, add) { r *= 0.52; count = Math.ceil(count * 1.4); const q = [0, 0, 0]; for (let i = 0; i < count; i++) { let x = rnd(-1, 1), y = rnd(-1, 1), z = rnd(-1, 1); const l = Math.hypot(x, y, z) || 1, k = spread * Math.random() / l; x = n[0] + x * k; y = n[1] + y * k; z = n[2] + z * k; const m = speed * Math.pow(rnd(0.12, 1), 0.8) / (Math.hypot(x, y, z) || 1); q[0] = x * m + (add ? add[0] : 0); q[1] = y * m + (add ? add[1] : 0); q[2] = z * m + (add ? add[2] : 0); this.drop([p[0] + rnd(-r, r) * 3, p[1] + rnd(-r, r) * 3, p[2] + rnd(-r, r) * 3], q, r * (0.22 + 0.9 * Math.pow(Math.random(), 3))); } }
    drops(dt) {
      const { x, v, r, l, s, b } = this.D, W = this.w, near = this.bodies.filter((q) => !q.gone && !q.shut); let live = 0;
      for (let i = 0; i < DROPS; i++) { if (l[i] <= 0) continue; live++; l[i] -= dt; const k = i * 3; v[k + 1] -= G * dt; const dg = 1 - 0.5 * dt; v[k] *= dg; v[k + 2] *= dg; x[k] += v[k] * dt; x[k + 1] += v[k + 1] * dt; x[k + 2] += v[k + 2] * dt; const sp = Math.hypot(v[k], v[k + 1], v[k + 2]);
        // on whoever is in the way: it soaks into their fur
        let hit = false; for (const q of near) { if (q === b[i] && l[i] > 2.7) continue; const m = q.mid, z = q.size, dx = x[k] - m[0], dy = x[k + 1] - m[1], dz = x[k + 2] - m[2]; if (dx * dx + dy * dy + dz * dz > z * z) continue; if (q.lands(x, k, Math.max(0.010, r[i] * rnd(3.2, 6.5)), rnd(0.45, 0.95))) { hit = true; break; } } if (hit) { l[i] = 0; continue; }
        s[i] -= sp * dt; if (s[i] > 0) continue; const d = W.dist(x[k], x[k + 1], x[k + 2]); s[i] = d * 0.8; if (d > 0.012) continue; const n = W.normal(W.near, x[k], x[k + 1], x[k + 2]); l[i] = 0; const into = -(v[k] * n[0] + v[k + 1] * n[1] + v[k + 2] * n[2]) / (sp || 1); if (r[i] < 0.0012 && Math.random() < 0.6) continue;
        const size = Math.max(0.011, r[i] * rnd(12, 26)) * (1 + sp * 0.06), wall = Math.abs(n[1]) < 0.4; if (this.app.splat) this.app.splat(x[k], x[k + 1], x[k + 2], size, sp); this.stain([x[k] - n[0] * d, x[k + 1] - n[1] * d, x[k + 2] - n[2] * d], n, size, into < 0.5 ? (Math.random() < 0.2 ? 13 : 6) : wall && size > 0.05 && Math.random() < 0.6 ? 14 : pick(sp < 3.3 || size < 0.022 ? DRIP : SPLAT), rnd(0.8, 1), into < 0.5 ? [v[k], v[k + 1], v[k + 2]] : null); }
      this.dn = live;
    }
    // a burst close to others: whoever stands near a rip is spattered on the side that faces it
    burst(p, power, src) {
      for (const q of this.bodies) { if (q === src || q.gone || q.shut) continue; const D = M.dist(p, q.mid) - q.size * 0.45; if (D > 1.9) continue; const n = Math.round(power * 34 / (1 + Math.max(0, D) ** 2 * 2.6)); for (let i = 0; i < n; i++) q.facing(p, power, Math.max(0.1, D)); }
      // sheets of blood that tear into strings and beads as they fly
      const n = Math.round(3 + power * 7); for (let i = 0; i < n && this.strands.length < 150; i++) { const a = rnd(0, 6.283), u = rnd(0.1, 0.95), v = rnd(1.1, 3.6), d = [Math.cos(a) * (1 - u * 0.5) * v, u * v, Math.sin(a) * (1 - u * 0.5) * v], L = rnd(0.03, 0.10), e = M.addScaled(p, M.norm(d), L), s = new Strand('blood', 6, null, null, p, e, 1); for (let k = 0; k < 6; k++) for (let c = 0; c < 3; c++) s.o[k * 3 + c] -= d[c] * (0.55 + 0.09 * k) / 72; s.r = rnd(0.0016, 0.0042); s.life = rnd(0.5, 0.95); s.fly = src; this.strands.push(s); }
    }
    // ---------- blood: marks on what it hit. dir: the way it was flying or being dragged
    stain(p, n, size, shape, amt, dir, long = 1, flip = 1) {
      if (!this.app.gore) return -1; let a = dir ? M.addScaled(dir, n, -M.dot(dir, n)) : null; if (!a || M.len(a) < 1e-4) { const t = Math.abs(n[1]) > 0.8 ? [Math.sin(this.mi * 2.4), 0, Math.cos(this.mi * 2.4)] : [0, 1, 0]; a = M.addScaled(t, n, -M.dot(t, n)); } M.norm(a, a); const b = M.scale(M.cross(n, a), flip); size *= GROW[shape] || 1.25; let i; if (shape < 3 || size > 0.13) { i = LITTLE + (this.bi = ((this.bi || 0) + 1) % (V.MARKS - LITTLE)); this.mi++; if (this.mi >= LITTLE) this.mi = 0; } else { i = this.mi; this.mi = (i + 1) % LITTLE; } // the big marks are not washed away by a shower of small ones
      const m = (this.marks[i] = { p: M.addScaled(p, n, 0.002 + (i % 7) * 0.0004), n, a, b, size, long: shape === 6 ? 1.5 : long, shape, amt, age: 0 }); this.put(i, m, 1); return i;
    }
    put(i, m, wet) { this.app.gore.mark(i, m.p, M.scale(m.a, m.size * m.long), M.scale(m.b, m.size), m.shape, m.amt, wet, m.kind || 0); }
    // a mark that is not blood: 1 egg, 2 soot
    smear(p, n, size, kind, shape, dir) { const i = this.stain(p, n, 0.2 + size * 0, shape, 1, dir); if (i < 0) return; const m = this.marks[i]; m.kind = kind; m.size = size; this.put(i, m, 1); }
    // a puddle that spreads for a while under a wound
    pool(p, n, size, time) { const near = this.pools.find((q) => q.t < q.T && M.dist(q.p, p) < 0.16); if (near) { near.goal = Math.min(0.55, Math.hypot(near.goal, size * 0.55)); near.T = Math.max(near.T, near.t + time * 0.5); return; } const i = this.stain(p, n, 0.02, (Math.random() * 3) | 0, 1); if (i >= 0) { this.pools.push({ i, m: this.marks[i], p: p.slice(), goal: size, t: 0, T: time }); if (this.pools.length > 24) this.pools.shift(); } }
    dry(dt) { // puddles grow, stains go from wet red to dull brown, and very old ones fade
      for (const q of this.pools) { if (q.t >= q.T || this.marks[q.i] !== q.m) continue; q.t += dt; const k = Math.min(1, q.t / q.T); q.m.size = q.goal * (0.12 + 0.88 * Math.sqrt(k)); this.put(q.i, q.m, 1); }
      this.dt = (this.dt || 0) + dt; if (this.dt < 0.25) return; const e = this.dt * 12; this.dt = 0; this.ds = ((this.ds || 0) + 1) % 12; for (let i = this.ds; i < this.marks.length; i += 12) { const m = this.marks[i]; if (!m) continue; m.age += e; if (m.age > 300) { m.amt = Math.max(0, m.amt - 0.12); if (m.amt <= 0) { m.size = 0; this.marks[i] = null; } } this.put(i, m, M.clamp(1.15 - m.age / 210, 0.22, 1)); }
    }
    // ---------- wounds that go on bleeding for a while: spurts in time with the heart, then strings and drips
    leak(b, l, d, power, time, size, alive) { this.leaks.push({ b, l, d, power, time, size, t: 0, acc: 0, drip: 0.2, alive, pd: 0 }); if (this.leaks.length > 22) this.leaks.shift(); }
    bleed(dt) {
      for (const k of this.leaks) { this.src = k.b.owner; k.t += dt; const e = k.t / k.time; if (e >= 1) { k.dead = true; continue; } if (k.b.asleep && e > 0.6) { k.dead = true; continue; }
        const p = k.b.at(k.l), n = k.b.dir(k.d), f = Math.pow(1 - e, 1.6), beat = k.alive ? 0.12 + 0.88 * Math.pow(0.5 + 0.5 * Math.sin(k.t * 9.5), 3) : 0.55 + 0.2 * Math.sin(k.t * 5); const vb = [k.b.vx, k.b.vy, k.b.vz];
        if (k.t < k.time * 0.55) { k.acc += k.power * 95 * f * beat * dt; while (k.acc > 1) { k.acc--; this.spray(p, n, 1, 0.6 + k.power * 2.6 * f * beat, 0.35, k.size * 0.21 * (0.45 + 0.55 * f), vb); } }
        k.drip -= dt; if (k.drip < 0) { k.drip = rnd(0.08, 0.22) * (1 + e * 5); this.string(k.b, k.l, k.size); }
        k.pd -= dt; if (k.pd < 0) { k.pd = 0.5; const h = this.floorAt(p[0], p[1], p[2]); if (p[1] - h < 1.3) this.pool([p[0], h + 0.001, p[2]], [0, 1, 0], k.size * rnd(9, 15) * (0.6 + f), 5); } }
      this.leaks = this.leaks.filter((k) => !k.dead);
    }
    // one thick string of blood running down from a wound
    string(b, l, size) { if (this.strands.length > 150) return; const p = b.at([l[0] + rnd(-0.03, 0.03), l[1] + rnd(-0.03, 0.03), l[2] + rnd(-0.03, 0.03)]), s = new Strand('blood', 7, Strand.hold(b, p), null, p, [p[0], p[1] - 0.012, p[2]], 1); s.r = M.clamp(size * rnd(0.10, 0.24), 0.0012, 0.0048); s.max = rnd(0.10, 0.42); s.life = 5; this.strands.push(s); }
    // tie two surfaces together with strings that stretch as they part
    tie(kind, a, la, b, lb, slack = 1.1, owner) { if (this.strands.length > 170) { let i = this.strands.findIndex((q) => q.kind === 'blood'); if (i < 0) i = this.strands.findIndex((q) => q.kind !== 'gut' && !(q.a && q.b)); if (i < 0) i = this.strands.findIndex((q) => q.kind !== 'gut'); if (i >= 0) this.strands.splice(i, 1); } const pa = a.at(la), pb = b.at(lb), s = new Strand(kind, kind === 'blood' ? 8 : 6, { b: a, l: la.slice() }, { b, l: lb.slice() }, pa, pb, slack, owner); this.strands.push(s); return s; }
    snap(s) { // gives way in the middle: both ends spring back
      s.dead = true; const { x, o, n } = s, m = n >> 1, c = [x[m * 3], x[m * 3 + 1], x[m * 3 + 2]], blood = s.kind === 'blood'; this.spray(c, [0, 0.4, 0], blood ? 2 : 3, 0.9, 1, blood ? 0.003 : 0.004);
      const half = (rev, keep) => { const k = Math.max(3, m + 1), h = new Strand(s.kind, k, rev ? s.b : s.a, null, c, c, 1, s.owner); for (let i = 0; i < k; i++) { const j = (rev ? n - 1 - i : i) * 3; for (let q = 0; q < 3; q++) { h.x[i * 3 + q] = x[j + q]; h.o[i * 3 + q] = o[j + q]; } } h.r = s.r; h.u = s.u; h.L = h.L0 = Math.min(s.L0 * 0.7 + 0.012, s.max * 0.4) * keep; h.max = blood ? 0.2 : 9; if (blood) h.life = 1.4; this.strands.push(h); }; half(false, rnd(0.6, 1.2)); half(true, rnd(0.6, 1.2));
    }

    // ---------- limp bodies
    contacts(b, dt) { // planes of whatever solid each ball may touch in this frame
      const W = this.w, reach = Math.min(0.25, Math.hypot(b.vx, b.vy, b.vz) * dt + 0.03); b.hit.length = 0; for (const s of b.balls) { const r = rot(b, s[0], s[1], s[2], [0, 0, 0]), x = b.x + r[0], y = b.y + r[1], z = b.z + r[2], d = W.dist(x, y, z); if (d > s[3] + reach) continue; const n = W.normal(W.near, x, y, z); b.hit.push({ s, n, c: n[0] * x + n[1] * y + n[2] * z - d, k: W.near }); }
    }
    collide(b, h) {
      for (const t of b.hit) { const s = t.s, n = t.n, r = rot(b, s[0], s[1], s[2], [0, 0, 0]), e = s[3] - ((b.x + r[0]) * n[0] + (b.y + r[1]) * n[1] + (b.z + r[2]) * n[2] - t.c); if (e <= 0) continue; b.touch = true; const o = rot({ qx: b.ax, qy: b.ay, qz: b.az, qw: b.aw }, s[0], s[1], s[2], T), out = (b.x + r[0] - b.px - o[0]) * n[0] + (b.y + r[1] - b.py - o[1]) * n[1] + (b.z + r[2] - b.pz - o[2]) * n[2], push = Math.min(e, 1.2 * h - out); if (push <= 0) continue; const q = [r[0] - n[0] * s[3], r[1] - n[1] * s[3], r[2] - n[2] * s[3]]; close(b, null, q, q, n[0] * push, n[1] * push, n[2] * push, 0);
        // friction: hold the contact point where it was a moment ago
        let dx = b.px + o[0] - b.x - r[0], dy = b.py + o[1] - b.y - r[1], dz = b.pz + o[2] - b.z - r[2]; const dn = dx * n[0] + dy * n[1] + dz * n[2]; dx -= dn * n[0]; dy -= dn * n[1]; dz -= dn * n[2]; const l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l > 1e-7) { const lim = push * 0.55 + 1e-5, f = l > lim ? lim / l : 1; close(b, null, q, q, dx * f, dy * f, dz * f, 0); } }
    }
    // arms against the trunk and head, so nothing passes through anything
    apart(a, b, h) { if (a.kin && b.kin) return; const fx = a.x - b.x, fy = a.y - b.y, fz = a.z - b.z, fr = (a.far + b.far) * 0.95; if (fx * fx + fy * fy + fz * fz > fr * fr) return; for (const s of a.balls) { const p = rot(a, s[0], s[1], s[2], [0, 0, 0]); for (const t of b.balls) { const q = rot(b, t[0], t[1], t[2], [0, 0, 0]), dx = a.x + p[0] - b.x - q[0], dy = a.y + p[1] - b.y - q[1], dz = a.z + p[2] - b.z - q[2], R = (s[3] + t[3]) * 0.86, d2 = dx * dx + dy * dy + dz * dz; if (d2 >= R * R || d2 < 1e-9) continue; const d = Math.sqrt(d2), u = rot({ qx: a.ax, qy: a.ay, qz: a.az, qw: a.aw }, s[0], s[1], s[2], T), v = rot({ qx: b.ax, qy: b.ay, qz: b.az, qw: b.aw }, t[0], t[1], t[2], U), out = d - Math.hypot(a.px + u[0] - b.px - v[0], a.py + u[1] - b.py - v[1], a.pz + u[2] - b.pz - v[2]), e = Math.min(R - d, 0.02, 0.8 * h - out) / d; if (e > 0) close(a, b, p, q, dx * e, dy * e, dz * e, 0); } } }
    shove(b, h) { for (const g of this.hands) { if (!g || g.busy === b) continue; for (const s of b.balls) { const r = rot(b, s[0], s[1], s[2], [0, 0, 0]), dx = b.x + r[0] - g.p[0], dy = b.y + r[1] - g.p[1], dz = b.z + r[2] - g.p[2], R = s[3] + 0.045, d2 = dx * dx + dy * dy + dz * dz; if (d2 < R * R && d2 > 1e-8) { const d = Math.sqrt(d2); if (g.soft) { g.felt = Math.max(g.felt || 0, R - d); continue; } const o = rot({ qx: b.ax, qy: b.ay, qz: b.az, qw: b.aw }, s[0], s[1], s[2], T), v = g.v || Z3, out = ((b.x + r[0] - b.px - o[0] - v[0] * h) * dx + (b.y + r[1] - b.py - o[1] - v[1] * h) * dy + (b.z + r[2] - b.pz - o[2] - v[2] * h) * dz) / d, e = Math.min(R - d, 0.025, 0.5 * h - out) / d; if (e > 0) close(b, null, r, r, dx * e, dy * e, dz * e, 0); g.felt = Math.max(g.felt || 0, R - d); } } } }

    step(dt) {
      for (const g of this.grips) if (!g.live) g.was = g.was || g.to.slice(); const awake = [];
      const others = []; for (const B of this.bodies) { if (B.gone) continue; if (B.far) { if (this.app.net) this.app.net.puppet(B, dt); B.asleep = !!B.still && !B.posed; if (!B.asleep) others.push(B); continue; } let near = false; for (const g of this.hands) if (g && B.asleep && M.dist(g.p, B.mid) < B.size + 0.1) for (const b of B.lumps) if (Math.hypot(b.x - g.p[0], b.y - g.p[1], b.z - g.p[2]) < b.R * 1.4 + 0.08) near = true; if (near) B.wake(); if (!B.asleep && B.lumps.some((b) => !b.kin)) awake.push(B); }
      let busy = 0; for (const B of awake) for (const b of B.lumps) { b.touch = false; if (!b.kin) { this.contacts(b, dt); busy++; } }
      const SUB = (this.sub = busy > 40 ? 6 : 8), h = dt / SUB; // a heap of falling bodies: fewer, longer steps
      for (let i = 0; i < SUB; i++) {
        const t = (i + 1) / SUB;
        for (const B of awake) { for (const b of B.lumps) { b.px = b.x; b.py = b.y; b.pz = b.z; b.ax = b.qx; b.ay = b.qy; b.az = b.qz; b.aw = b.qw; if (b.kin) continue; b.vy -= G * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h; b.turn(b.wx * h, b.wy * h, b.wz * h); }
          if (B.muscle > 0) B.flex(h); for (const j of B.joints) j.solve(h); if (B.chain) B.chain.solve(h); }
        for (const g of this.grips) if (!g.b.kin) g.solve(h, t);
        for (const B of awake) { if (i % 2 === 0) for (const [a, b] of B.pairs) if (!a.off && !b.off) this.apart(a, b, h); const ih = 1 / h; for (const b of B.lumps) { if (b.kin) continue; if (this.hands[0] || this.hands[1]) this.shove(b, h); this.collide(b, h);
          b.vx = (b.x - b.px) * ih; b.vy = (b.y - b.py) * ih; b.vz = (b.z - b.pz) * ih; const x = b.qw * -b.ax + b.qx * b.aw + b.qy * -b.az - b.qz * -b.ay, y = b.qw * -b.ay + b.qy * b.aw + b.qz * -b.ax - b.qx * -b.az, z = b.qw * -b.az + b.qz * b.aw + b.qx * -b.ay - b.qy * -b.ax, w = b.qw * b.aw + b.qx * b.ax + b.qy * b.ay + b.qz * b.az, s = (w < 0 ? -2 : 2) * ih; b.wx = x * s; b.wy = y * s; b.wz = z * s;
          const v = Math.hypot(b.vx, b.vy, b.vz), cap = B.fast || 14; if (v > cap) { const k = cap / v; b.vx *= k; b.vy *= k; b.vz *= k; } const dv = b.touch ? 0.9985 - 0.03 * B.rest : 0.9995; b.vx *= dv; b.vz *= dv; const dw = 1 - (b.touch ? 5 + 34 * B.rest : 1.4) * h; b.wx *= dw; b.wy *= dw; b.wz *= dw; }
          for (const j of B.joints) j.damp(j.stiff * h); }
      }
      for (const g of this.grips) { M.copy(g.to, g.was); if (!g.b.kin) g.force(); }
      for (const B of awake) B.settle(dt, this); for (const B of others) B.settleFar(dt, this); if (this.app.thud) { for (const B of awake) this.landed(B, dt); for (const B of others) this.landed(B, dt); }
      for (const s of this.strands) { if (s.still > 1.2 && (!s.a || s.a.b.asleep) && (!s.b || s.b.b.asleep) && s.life > 100) continue; s.step(dt, this); } this.strands = this.strands.filter((s) => !s.dead); if (this.strands.length > 180) { let k = this.strands.length - 170; this.strands = this.strands.filter((s) => k <= 0 || s.kind === 'gut' || (s.a && s.b) || (k--, false)); }
      this.drops(dt); this.bleed(dt); this.dry(dt);
    }
    // anything heavy that was falling and now is not has just hit the floor
    landed(B, dt) { for (const l of B.lumps) { if (l.m < 1) continue; const v = (l.y - (l.y0 === undefined ? l.y : l.y0)) / dt, w = l.v0 || 0; l.y0 = l.y; l.v0 = l.kin ? 0 : v; if (!l.kin && w < -1.2 && w > -16 && v > w * 0.35) this.app.thud([l.x, l.y, l.z], -w, l.m); } }
    draw(R, cam) { R.clear(); for (const s of this.strands) { const d = Math.hypot(s.x[0] - cam[0], s.x[1] - cam[1], s.x[2] - cam[2]); if (d < (s.kind === 'gut' ? 16 : 8)) s.draw(R); } const { x, v, r, l } = this.D, c = [104, 3, 5, 255]; for (let i = 0; i < DROPS; i++) if (l[i] > 0) R.drop(x[i * 3], x[i * 3 + 1], x[i * 3 + 2], v[i * 3], v[i * 3 + 1], v[i * 3 + 2], r[i], c); }
    // everything belonging to a body that is gone
    forget(B) { this.bodies = this.bodies.filter((b) => b !== B); this.strands = this.strands.filter((s) => !(s.owner === B || (s.a && s.a.b.owner === B) || (s.b && s.b.b.owner === B))); this.leaks = this.leaks.filter((k) => k.b.owner !== B); this.grips = this.grips.filter((g) => g.b.owner !== B); }
  }
  V.Phys = Phys;
})(globalThis.V || (globalThis.V = {}));

// ===== body.js =====
// One ape's body: 22 parts, 20 places it can tear, and everything inside. It is either posed (alive, following its
// bones) or limp, and can be both at once: a torn-off arm falls while the rest runs on.
(function (V) {
  'use strict';
  const M = V.m, rnd = (a, b) => a + Math.random() * (b - a), P = V.PAL;
  const [CHEST, BELLY, HEADL, HEADR, JAWL, JAWR, EARL, EARR, EYEL, EYER, UAL, FAL, HDL, FIL, FML, FTL, UAR, FAR, HDR, FIR, FMR, FTR] = Array.from({ length: 22 }, (_, i) => i);
  const PART = (V.PART = { CHEST, BELLY, HEADL, HEADR, JAWL, JAWR, EARL, EARR, EYEL, EYER, UAL, FAL, HDL, FIL, FML, FTL, UAR, FAR, HDR, FIR, FMR, FTR });
  // tears: 0 neck, 1 waist, 2-3 shoulders, 4-5 elbows, 6-7 wrists, 8-13 fingers, 14 head down the middle, 15 jaw, 16-17 ears, 18-19 eyes
  const DAD = [-1, 0, 0, 2, 2, 3, 2, 3, 2, 3, 0, 10, 11, 12, 12, 12, 0, 16, 17, 18, 18, 18], TEAR = [-1, 1, 0, 14, 15, 15, 16, 17, 18, 19, 2, 4, 6, 8, 9, 10, 3, 5, 7, 11, 12, 13], MAIN = [2, 1, 4, 31, 30, 30, 32, 33, 5, 6, 10, 11, 12, 13, 15, 17, 20, 21, 22, 23, 25, 27];
  const OWN = new Array(34).fill(CHEST); MAIN.forEach((b, p) => { if (p !== JAWR) OWN[b] = p; }); [[0, BELLY], [7, HEADL], [8, HEADL], [14, FIL], [16, FML], [18, FTL], [24, FIR], [26, FMR], [28, FTR]].forEach(([b, p]) => (OWN[b] = p));
  const up = (p) => { const o = []; while (p >= 0) { o.push(p); p = DAD[p]; } return o; };
  const route = (a, b) => { const A = up(a), B = up(b), c = A.find((p) => B.includes(p)), o = []; for (const l of [A, B]) for (const p of l) { if (p === c) break; o.push(TEAR[p]); } if ((a === JAWR && b === JAWL) || (a === JAWL && b === JAWR)) return [14]; return o; };
  const mir = (v) => [-v[0], v[1], v[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], unit = (a, b) => M.norm(M.sub(b, a));
  const UA = [0.255, 1.22, 0], FA = [0.538, 0.863, -0.027], HD = [0.815, 0.512, 0.009], FJ = [[0.85, 0.398, 0.045], [0.866, 0.402, -0.021], [0.814, 0.45, 0.05]], FK = [[0.873, 0.325, 0.052], [0.888, 0.339, -0.026], [0.792, 0.403, 0.095]], EYE = [0.103, 1.512, 0.199], EAR = [0.246, 1.545, -0.002];
  const dU = unit(UA, FA), dF = unit(FA, HD), HINGE = M.norm(M.cross(dU, [0, 0, 1]));
  const along = (a, b, l) => l.map(([t, r]) => [...M.lerp(a, b, t), r]);
  // the shape of every part, as balls
  const BALL = []; BALL[CHEST] = [[0, 1.17, -0.012, 0.155], [0.105, 1.15, -0.012, 0.125], [-0.105, 1.15, -0.012, 0.125], [0.05, 0.98, -0.012, 0.155], [-0.05, 0.98, -0.012, 0.155], [0.07, 0.885, -0.008, 0.138], [-0.07, 0.885, -0.008, 0.138]]; BALL[BELLY] = [[0.065, 0.69, 0, 0.14], [-0.065, 0.69, 0, 0.14], [0, 0.655, 0, 0.145]];
  BALL[HEADL] = [[0.055, 1.57, -0.005, 0.18], [0.075, 1.49, -0.01, 0.155], [0.05, 1.44, 0.15, 0.115]]; BALL[JAWL] = [[0.045, 1.345, 0.2, 0.062], [0.1, 1.36, 0.12, 0.055]]; BALL[EARL] = [[0.262, 1.56, 0, 0.045], [0.262, 1.51, 0, 0.04]]; BALL[EYEL] = [[...EYE, 0.053]];
  BALL[UAL] = along(UA, FA, [[0.18, 0.115], [0.5, 0.1], [0.85, 0.088]]); BALL[FAL] = along(FA, HD, [[0.12, 0.086], [0.5, 0.078], [0.85, 0.066]]); BALL[HDL] = [[...add(HD, dF, 0.03), 0.056], [0.842, 0.45, 0.0, 0.05]]; for (let k = 0; k < 3; k++) { const d = unit(FJ[k], FK[k]); BALL[FIL + k] = [[...add(FJ[k], d, 0.035), 0.03], [...add(FK[k], d, 0.028), 0.026]]; }
  for (const [l, r] of [[HEADL, HEADR], [JAWL, JAWR], [EARL, EARR], [EYEL, EYER], [UAL, UAR], [FAL, FAR], [HDL, HDR], [FIL, FIR], [FML, FMR], [FTL, FTR]]) BALL[r] = BALL[l].map((b) => [-b[0], b[1], b[2], b[3]]);
  const MASS = [9, 4.6, 1.6, 1.6, 0.25, 0.25, 0.1, 0.1, 0.05, 0.05, 1.45, 1.05, 0.42, 0.05, 0.05, 0.05, 1.45, 1.05, 0.42, 0.05, 0.05, 0.05];
  // each tear: where, which way the outer piece leaves, how big the wound, how hard it holds (newtons), bleeding, what strings across
  const TR = []; const tear = (t, at, dir, r, hold, blood, str) => (TR[t] = { at, dir: M.norm(dir), r, hold, blood, str });
  tear(0, [0, 1.322, 0], [0, 1, 0], 0.15, 430, 1, { flesh: 12, sinew: 5, vessel: 4, nerve: 3, blood: 9 }); tear(1, [0, 0.8, 0], [0, -1, 0], 0.17, 540, 1, { flesh: 14, sinew: 5, vessel: 4, nerve: 2, blood: 12 });
  tear(2, [0.237, 1.16, 0], [1, 0, 0], 0.12, 375, 0.8, { flesh: 10, sinew: 4, vessel: 2, nerve: 3, blood: 8 }); tear(4, FA, M.norm(add(dU, dF)), 0.07, 335, 0.55, { flesh: 6, sinew: 4, vessel: 1, nerve: 2, blood: 6 }); tear(6, add(HD, dF, -0.014), dF, 0.045, 300, 0.4, { flesh: 4, sinew: 5, vessel: 1, nerve: 2, blood: 5 });
  for (let k = 0; k < 3; k++) { const d = unit(FJ[k], FK[k]); tear(8 + k, add(FJ[k], d, k === 2 ? 0.004 : 0.017), d, 0.022, 95, 0.14, { flesh: 2, sinew: 2, nerve: 1, blood: 3 }); }
  tear(14, [0, 1.52, 0.04], [-1, 0, 0], 0.17, 430, 0.9, { flesh: 12, sinew: 4, vessel: 2, nerve: 3, blood: 12 }); tear(15, [0, 1.385, 0.13], [0, -0.75, 0.5], 0.1, 190, 0.45, { flesh: 9, sinew: 4, vessel: 2, nerve: 2, blood: 9 }); tear(16, EAR, [1, 0, 0], 0.045, 85, 0.16, { flesh: 4, sinew: 2, blood: 4 }); tear(18, add(EYE, [0, 0, 1], -0.03), [0, 0, 1], 0.028, 50, 0.14, { cord: 1, flesh: 3, vessel: 1, blood: 4 });
  for (const [l, r] of [[2, 3], [4, 5], [6, 7], [8, 11], [9, 12], [10, 13], [16, 17], [18, 19]]) TR[r] = Object.assign({}, TR[l], { at: mir(TR[l].at), dir: mir(TR[l].dir) });
  V.TEARS = TR; const NAMES = (V.TEARNAMES = ['head', 'lower body', 'left arm', 'right arm', 'left forearm', 'right forearm', 'left hand', 'right hand', 'left index finger', 'left middle finger', 'left thumb', 'right index finger', 'right middle finger', 'right thumb', 'half your head', 'jaw', 'left ear', 'right ear', 'left eye', 'right eye']);
  // what each opening shows: [piece, part, mirrored]
  const SHOW = [[['nkT', CHEST], ['nkL', HEADL], ['nkR', HEADR]], [['chC', CHEST], ['beC', BELLY]], [['shT', CHEST], ['shA', UAL]], 0, [['elU', UAL], ['elF', FAL]], 0, [['wrF', FAL], ['wrH', HDL]], 0, [['knI', HDL], ['fiI', FIL]], [['knM', HDL], ['fiM', FML]], [['knT', HDL], ['fiT', FTL]], 0, 0, 0, [['hsL', HEADL], ['hsR', HEADR], ['jsL', JAWL], ['jsR', JAWR]], [['jhL', HEADL], ['jhR', HEADR], ['jjL', JAWL], ['jjR', JAWR]], [['eaH', HEADL], ['eaE', EARL]], 0, [['eyS', HEADL], ['eyB', EYEL]], 0];
  const RT = { [UAL]: UAR, [FAL]: FAR, [HDL]: HDR, [FIL]: FIR, [FML]: FMR, [FTL]: FTR, [HEADL]: HEADR, [EARL]: EARR, [EYEL]: EYER, [CHEST]: CHEST }; for (const [l, r] of [[2, 3], [4, 5], [6, 7], [8, 11], [9, 12], [10, 13], [16, 17], [18, 19]]) SHOW[r] = SHOW[l].map(([n, p]) => [n, RT[p], 1]);
  // organs: [piece, part it sits in, middle, size, mass, hold, mirrored, how it hangs on]
  const ORG = [['heart', CHEST, [0.024, 1.085, 0.05], 0.055, 0.35, 70, 0, { vessel: 5, flesh: 2, blood: 4 }], ['lung', CHEST, [0.108, 1.08, 0], 0.085, 0.5, 80, 0, { vessel: 2, flesh: 3, blood: 4 }], ['lung', CHEST, [-0.108, 1.08, 0], 0.085, 0.5, 80, 1, { vessel: 2, flesh: 3, blood: 4 }], ['liver', CHEST, [-0.05, 0.9, 0.02], 0.075, 1.2, 90, 0, { vessel: 3, flesh: 4, blood: 5 }], ['stom', CHEST, [0.082, 0.9, 0.03], 0.06, 0.5, 75, 0, { vessel: 2, flesh: 4, blood: 4 }], ['kidn', BELLY, [0.098, 0.735, -0.044], 0.035, 0.15, 45, 0, { vessel: 2, blood: 2 }], ['kidn', BELLY, [-0.098, 0.735, -0.044], 0.035, 0.15, 45, 1, { vessel: 2, blood: 2 }], ['brain', HEADL, [0.075, 1.555, -0.015], 0.085, 0.7, 60, 0, { nerve: 4, vessel: 2, blood: 4 }], ['brain', HEADR, [-0.075, 1.555, -0.015], 0.085, 0.7, 60, 1, { nerve: 4, vessel: 2, blood: 4 }], ['tong', HEADL, [0, 1.36, 0.13], 0.045, 0.2, 85, 0, { flesh: 4, vessel: 1, blood: 4 }]];
  const ONAME = ['heart', 'lung', 'lung', 'liver', 'stomach', 'kidney', 'kidney', 'brain', 'brain', 'tongue'];
  // where guts lie before anything opens: loops across the belly from the stomach's end down to the pelvis
  const NG = 46, GUT = []; for (let i = 0; i < NG; i++) { const t = i / (NG - 1), a = t * 21, rr = 0.030 + 0.075 * Math.abs(Math.sin(t * 9.4 + 0.6)), y = 0.835 - 0.215 * t + 0.012 * Math.sin(a * 1.7); const w = 0.66 + 0.34 * M.smooth(0.56, 0.78, y); GUT.push([Math.sin(a) * (rr + 0.028) * 1.1 * w, y, 0.02 + Math.cos(a) * rr * 0.68 * w]); } GUT[0] = [0.012, 0.852, 0.056]; GUT[NG - 1] = [0, 0.6, -0.02];

  // the spine's path down the back (the same curve its bones were made on)
  const NV = 16, SPN = []; let SLEN = 0; { const k = (a, b, c, d, u) => a * (1 - u) ** 3 + 3 * b * u * (1 - u) ** 2 + 3 * c * u * u * (1 - u) + d * u ** 3; for (let i = 0; i <= 200; i++) { const t = i / 200, p = [0, 1.372 - 0.812 * t, k(-0.028, -0.15, -0.085, -0.055, t) - 0.045 * Math.exp(-(((t - 0.3) / 0.2) ** 2)) * 0.6]; if (i) SLEN += M.dist(p, SPN[i - 1].p); SPN.push({ p, s: SLEN }); } }
  const spineAt = (s) => { if (s <= 0) return [0, 1.372 - s, SPN[0].p[2]]; if (s >= SLEN) return add(SPN[200].p, M.norm(M.sub(SPN[200].p, SPN[190].p)), s - SLEN); let a = 0, b = 200; while (b - a > 1) { const m = (a + b) >> 1; if (SPN[m].s <= s) a = m; else b = m; } return M.lerp(SPN[a].p, SPN[b].p, (s - SPN[a].s) / (SPN[b].s - SPN[a].s)); };
  const DS = SLEN / NV, EXIT = SPN.find((q) => q.p[1] < 1.322).s, KW = 13; // bones 13-15 sit below the waist
  V.SPINESTEP = DS; V.SPINEEXIT = EXIT;
  const frame = (p, u, f, o, i, s = 1) => { const x = M.norm(M.cross(u, f)), z = M.cross(x, u), k = i * 12; o[k] = x[0] * s; o[k + 1] = u[0] * s; o[k + 2] = z[0] * s; o[k + 3] = p[0]; o[k + 4] = x[1] * s; o[k + 5] = u[1] * s; o[k + 6] = z[1] * s; o[k + 7] = p[1]; o[k + 8] = x[2] * s; o[k + 9] = u[2] * s; o[k + 10] = z[2] * s; o[k + 11] = p[2]; };
  const VREST = new Float32Array(NV * 12); for (let i = 0; i < NV; i++) { const s = (i + 0.5) * DS; frame(spineAt(s), M.norm(M.sub(spineAt(s - 0.01), spineAt(s + 0.01))), [0, 0, 1], VREST, i); }

  // 3x4 matrices, rows, in flat arrays
  const mul = (a, i, b, j, o, k) => { for (let r = 0; r < 3; r++) { const x = a[i + r * 4], y = a[i + r * 4 + 1], z = a[i + r * 4 + 2], w = a[i + r * 4 + 3]; T[r * 4] = x * b[j] + y * b[j + 4] + z * b[j + 8]; T[r * 4 + 1] = x * b[j + 1] + y * b[j + 5] + z * b[j + 9]; T[r * 4 + 2] = x * b[j + 2] + y * b[j + 6] + z * b[j + 10]; T[r * 4 + 3] = x * b[j + 3] + y * b[j + 7] + z * b[j + 11] + w; } for (let r = 0; r < 12; r++) o[k + r] = T[r]; }, T = new Float32Array(12);
  const cp = (a, i, o, k) => { for (let r = 0; r < 12; r++) o[k + r] = a[i + r]; };
  const point = (m, i, p, o = [0, 0, 0]) => { const x = p[0], y = p[1], z = p[2]; o[0] = m[i] * x + m[i + 1] * y + m[i + 2] * z + m[i + 3]; o[1] = m[i + 4] * x + m[i + 5] * y + m[i + 6] * z + m[i + 7]; o[2] = m[i + 8] * x + m[i + 9] * y + m[i + 10] * z + m[i + 11]; return o; };
  const about = (q, c, o, k) => { const m = M.m4compose([0, 0, 0], q, 1), r = M.qrot(q, c); for (let i = 0; i < 3; i++) { o[k + i * 4] = m[i]; o[k + i * 4 + 1] = m[4 + i]; o[k + i * 4 + 2] = m[8 + i]; o[k + i * 4 + 3] = c[i] - r[i]; } }; // turn by q around the point c
  V.mat34 = { mul, cp, point, about };

  // how each joint of a limp body may bend
  const LIMB = (id, a, b, o) => ({ id, a, b, o: Object.assign({ stiff: 3 }, o, o.swing ? { cos: Math.cos(o.swing), mid: M.norm(o.mid || o.axis) } : {}) });
  const JOINT = [LIMB(1, CHEST, BELLY, { at: [0, 0.80, -0.055], axis: [0, -1, 0], swing: 0.5, twist: 0.4, stiff: 7 }), LIMB(0, CHEST, HEADL, { at: [0, 1.318, -0.03], axis: [0, 1, 0], swing: 0.95, twist: 0.9, stiff: 5 })];
  for (const s of [0, 1]) { const f = s ? mir : (v) => v; JOINT.push(LIMB(2 + s, CHEST, s ? UAR : UAL, { at: f(UA), axis: f(dU), mid: f([0.72, -0.42, 0.42]), swing: 1.75, twist: 1.0, stiff: 2.4 }), LIMB(4 + s, s ? UAR : UAL, s ? FAR : FAL, { at: f(FA), axis: f(dU), hinge: f(HINGE), lo: -9, hi: 9, stiff: 2 }), LIMB(6 + s, s ? FAR : FAL, s ? HDR : HDL, { at: f(HD), axis: f(dF), swing: 1.0, twist: 0.5, stiff: 1.6 })); }
  // which way an elbow folds: hands come forwards and up
  { const j = JOINT.find((q) => q.id === 4).o, t = M.qrot(M.qaxis(HINGE, 0.5), dF)[2] > dF[2], base = Math.atan2(M.dot(M.cross(dU, dF), HINGE), M.dot(dU, dF)); Object.assign(j, t ? { lo: base - 0.06, hi: base + 2.5 } : { lo: base - 2.5, hi: base + 0.06 }); const k = JOINT.find((q) => q.id === 5).o; k.hinge = M.scale(mir(HINGE), -1); Object.assign(k, { lo: j.lo, hi: j.hi }); V.ELBOW = { lo: j.lo, hi: j.hi, base, t }; }

  // ---------- the spine once it starts to come out: a stiff row of bones that slides up through the neck
  class Chain {
    constructor(B, head, torso, keep) { this.B = B; this.h = head; this.t = torso; this.k = keep; this.s = 0; this.max = (keep + 0.35) * DS - EXIT; this.x = new Float32Array(NV * 3); this.o = new Float32Array(NV * 3); this.out = new Uint8Array(NV); this.pop = 0; this.done = false; const p = [0, 0, 0]; for (let i = 0; i < NV; i++) { torso.at(spineAt((i + 0.5) * DS), p); this.x.set(p, i * 3); this.o.set(p, i * 3); } this.end = spineAt(EXIT); }
    solve(h) { // each substep: head and body can only part as fast as the bones let go
      if (this.done) return; const s = this.B.s, a = this.h, b = this.t, pa = a.at2(this.end), pb = b.at2(this.end), dx = pb[0] - pa[0], dy = pb[1] - pa[1], dz = pb[2] - pa[2], D = Math.hypot(dx, dy, dz), over = D - this.s * s; if (over <= 0) return; const slip = Math.min(over, (0.35 + over * 26) * h); this.s += slip / s; if (this.s >= this.max) { this.done = true; return; }
      const f = (over - slip) / D; V.close(a, b, M.sub(pa, [a.x, a.y, a.z]), M.sub(pb, [b.x, b.y, b.z]), dx * f, dy * f, dz * f, 0.0004);
    }
    // the same for a body someone else runs: the gap between head and body says how far it has come out
    trail() { if (this.done) return; const D = M.dist(this.h.at(this.end), this.t.at(this.end)) / this.B.s; if (D > this.s) this.s = Math.min(D, this.max); if (this.s >= this.max) this.done = true; }
    move(dt, ph) {
      const { x, o, k, B } = this, s = B.s, seg = DS * s, p = [0, 0, 0], kin = new Uint8Array(NV); let first = k;
      for (let i = 0; i < k; i++) { const a = (i + 0.5) * DS, j = i * 3; if (i < 2) { this.h.at(spineAt(a), p); kin[i] = 1; } else if (!this.done && a - this.s > EXIT) { this.t.at(spineAt(a - this.s), p); kin[i] = 1; } if (kin[i]) { o[j] = x[j] = p[0]; o[j + 1] = x[j + 1] = p[1]; o[j + 2] = x[j + 2] = p[2]; continue; } this.out[i] = 1; const vx = (x[j] - o[j]) * 0.985, vy = (x[j + 1] - o[j + 1]) * 0.985, vz = (x[j + 2] - o[j + 2]) * 0.985; o[j] = x[j]; o[j + 1] = x[j + 1]; o[j + 2] = x[j + 2]; x[j] += M.clamp(vx, -0.15, 0.15); x[j + 1] += M.clamp(vy, -0.15, 0.15) - 9.8 * dt * dt; x[j + 2] += M.clamp(vz, -0.15, 0.15); }
      const near = 2 * seg * Math.cos(0.105), pull = (a, b, L, wa, wb) => { const i = a * 3, j = b * 3, dx = x[j] - x[i], dy = x[j + 1] - x[i + 1], dz = x[j + 2] - x[i + 2], l = Math.hypot(dx, dy, dz) || 1e-6, w = wa + wb; if (!w) return; const f = (l - L) / l / w; x[i] += dx * f * wa; x[i + 1] += dy * f * wa; x[i + 2] += dz * f * wa; x[j] -= dx * f * wb; x[j + 1] -= dy * f * wb; x[j + 2] -= dz * f * wb; };
      const fl = ph.floorAt(x[(k - 1) * 3], x[(k - 1) * 3 + 1] + 0.03, x[(k - 1) * 3 + 2]);
      for (let it = 0; it < 10; it++) { for (let i = 0; i < k - 1; i++) pull(i, i + 1, seg, kin[i] ? 0 : 1, kin[i + 1] ? 0 : 1); for (let i = 0; i < k - 2; i++) { const a = i * 3, b = a + 6; if (Math.hypot(x[b] - x[a], x[b + 1] - x[a + 1], x[b + 2] - x[a + 2]) < near) pull(i, i + 2, near, kin[i] ? 0 : 1, kin[i + 2] ? 0 : 1); } for (let i = 0; i < k; i++) if (!kin[i] && x[i * 3 + 1] < fl + 0.018) { x[i * 3 + 1] = fl + 0.018; o[i * 3] += (x[i * 3] - o[i * 3]) * 0.12; o[i * 3 + 2] += (x[i * 3 + 2] - o[i * 3 + 2]) * 0.12; } }
      // one bone after another pops free, each with its own spurt
      const n = Math.floor((this.s + EXIT) / DS); if (n > this.pop) { this.pop = n; const e = this.t.at(this.end), d = M.norm(M.sub(this.h.at(this.end), e)); ph.spray(e, d, 9, 1.6, 0.7, 0.005); B.onPop && B.onPop(e, n / k); if (n > 1 && n < k) for (let q = 0; q < 2; q++) { const i = n * 3, w = [x[i], x[i + 1], x[i + 2]], st = new V.Strand(q ? 'blood' : 'flesh', 6, { b: this.t, l: this.t.back([e[0] + rnd(-0.02, 0.02), e[1], e[2] + rnd(-0.02, 0.02)]) }, null, e, w, 1, B); st.bone = [this, n]; st.max = rnd(0.12, 0.3); ph.strands.push(st); } }
    }
    mats(o) { // where each bone is drawn
      const { x, k, B } = this; let z = this.h.dir([0, 0, 1]); for (let i = 0; i < NV; i++) { if (i >= k || (!this.out[i] && !this.done && i >= 2 && (i + 0.5) * DS - this.s > EXIT)) { const a = (i + 0.5) * DS - (i < k ? this.s : 0); if (!B.seen(a)) { const q = (P.SP + i) * 12; o.fill(0, q, q + 12); continue; } if (i < k) { frame(spineAt(a), M.norm(M.sub(spineAt(a - 0.01), spineAt(a + 0.01))), [0, 0, 1], TMP, 0); mul(this.t.mat, 0, TMP, 0, o, (P.SP + i) * 12); } else mul((i >= KW && B.L[BELLY] ? B.L[BELLY] : this.t).mat, 0, VREST, i * 12, o, (P.SP + i) * 12); continue; }
        const a = Math.max(0, i - 1) * 3, b = Math.min(k - 1, i + 1) * 3, u = M.norm([x[a] - x[b], x[a + 1] - x[b + 1], x[a + 2] - x[b + 2]]); z = M.norm(M.addScaled(z, u, -M.dot(z, u))); frame([x[i * 3], x[i * 3 + 1], x[i * 3 + 2]], u, z, o, P.SP + i, B.s); }
    }
  }
  const TMP = new Float32Array(12);
  // exact place of a point during the small steps (the drawn matrix is only refreshed once a frame)
  V.Lump.prototype.at2 = function (p) { const c = this.com, s = this.s, r = M.qrot([this.qx, this.qy, this.qz, this.qw], [(p[0] - c[0]) * s, (p[1] - c[1]) * s, (p[2] - c[2]) * s]); return [r[0] + this.x, r[1] + this.y, r[2] + this.z]; };

  // the block of air that blood in the fur is kept in
  V.SOAK = { X: 64, Y: 52, Z: 20, lo: [-0.95, 0.24, -0.22], cx: 1.9 / 64, cy: 1.56 / 52, cz: 0.56 / 20 };
  const FACES = [0, 0, 0, 0, 1, 1, 2, 3, 2, 3, 4, 5, 10, 11, 12, 16, 17, 18];
  let UID = 0; const DEAD = 0.34;
  class Body {
    // o: {phys, rig (posed by someone), scale, fur, own}
    constructor(o) {
      this.id = ++UID; this.ph = o.phys; this.rig = o.rig; this.s = o.scale; this.fur = o.fur; this.own = !!o.own; this.pal = new Float32Array(P.NM * 12); this.bm = new Float32Array(34 * 12); this.pm = new Float32Array(22 * 12); this.fresh = true; this.has = new Array(22).fill(true); this.st = new Uint8Array(20); this.prog = new Float32Array(20); this.hold = Float32Array.from({ length: 20 }, (_, t) => (t < 8 ? rnd(0.78, 1.3) : rnd(0.85, 1.15))); this.open = false; this.inner = []; this.soak = null; this.soakT = null; this.soakNew = false; this.eyes = 1; this.splat = 0; this.wet = 1; this.fade = 0; this.mid = [0, 0, 0]; this.size = 1; this.jaw = 0; this.jawV = 0; this.loll = 0; this.agape = false; this.limpT = 0; this.age = 0; this.posed = true; this.muscle = 0; this.mix = 0; this.goal = {}; this.asleep = false; this.idle = 0; this.rest = 0; this.tough = 1; this.gone = false; this.lumps = []; this.L = []; this.joints = []; this.pairs = []; this.chain = null; this.org = ORG.map((d, i) => ({ d, i, st: 0, L: null, prog: 0 })); this.gut = null; this.beat = 1; this.bloodH = [0, 0]; this.slotT = new Float32Array(P.SL); this.curl = Array.from({ length: 6 }, () => rnd(0.25, 0.75)); this.fk = new Float32Array(34 * 12);
      const D = V.GORE_META.slots; if (!V.SLOTN) V.SLOTN = D.map(([p, b]) => { const q = new Set(b === 1 ? [...route(p, CHEST), ...route(p, BELLY)] : b === 3 ? [...route(p, CHEST), ...route(p, HEADL)] : route(p, OWN[b])); return [...q]; });
      this.build(); this.ph.bodies.push(this);
    }
    build() { // the nine lumps of a whole body and the joints between them
      this.root = DAD.map((_, p) => p); for (const p of [HEADR, JAWL, JAWR, EARL, EARR, EYEL, EYER]) this.root[p] = HEADL; for (const p of [FIL, FML, FTL]) this.root[p] = HDL; for (const p of [FIR, FMR, FTR]) this.root[p] = HDR; for (const r of [CHEST, BELLY, HEADL, UAL, FAL, HDL, UAR, FAR, HDR]) this.lump(r);
      for (const j of JOINT) this.joints.push(new V.Joint(this.L[j.a], this.L[j.b], j.o, j.id)); this.pair(); this.fingers(this.curl);
    }
    lump(r) { const ps = this.root.map((q, p) => (q === r && this.has[p] ? p : -1)).filter((p) => p >= 0), balls = [], c = [0, 0, 0]; let m = 0; for (const p of ps) { m += MASS[p]; const b = BALL[p]; for (const q of b) { balls.push(q); for (let k = 0; k < 3; k++) c[k] += (q[k] * MASS[p]) / b.length; } } const old = this.L[r], L = new V.Lump(M.scale(c, 1 / m), m, balls, this.s); L.owner = this; L.r = r; if (old) { L.mat.set(old.mat); this.from(L); L.kin = old.kin; const d = M.sub([L.x, L.y, L.z], [old.x, old.y, old.z]); L.vx = old.vx + old.wy * d[2] - old.wz * d[1]; L.vy = old.vy + old.wz * d[0] - old.wx * d[2]; L.vz = old.vz + old.wx * d[1] - old.wy * d[0]; L.wx = old.wx; L.wy = old.wy; L.wz = old.wz; this.swap(old, L); } this.L[r] = L; this.lumps = this.L.filter(Boolean).concat(this.org.filter((q) => q.L).map((q) => q.L)); return L; }
    // read a lump's place back out of its matrix
    from(L) { const m = L.mat, k = 1 / L.s, q = M.qfromBasis([m[0] * k, m[4] * k, m[8] * k], [m[1] * k, m[5] * k, m[9] * k], [m[2] * k, m[6] * k, m[10] * k]), c = L.at(L.com); L.x = c[0]; L.y = c[1]; L.z = c[2]; L.qx = q[0]; L.qy = q[1]; L.qz = q[2]; L.qw = q[3]; }
    swap(a, b) { for (const j of this.joints) { if (j.a === a) this.rejoin(j, b, j.b); if (j.b === a) this.rejoin(j, j.a, b); } for (const g of this.ph.grips) if (g.b === a) { const w = g.at(); g.set(b, w); } for (const s of this.ph.strands) { if (s.a && s.a.b === a) s.a.b = b; if (s.b && s.b.b === a) s.b.b = b; } for (const k of this.ph.leaks) if (k.b === a) k.b = b; if (this.chain) { if (this.chain.h === a) this.chain.h = b; if (this.chain.t === a) this.chain.t = b; } }
    rejoin(j, a, b) { j.a = a; j.b = b; const s = this.s; j.ra = [(j.at[0] - a.com[0]) * s, (j.at[1] - a.com[1]) * s, (j.at[2] - a.com[2]) * s]; j.rb = [(j.at[0] - b.com[0]) * s, (j.at[1] - b.com[1]) * s, (j.at[2] - b.com[2]) * s]; }
    pair() { const L = this.L; this.pairs = []; for (const a of [FAL, HDL, FAR, HDR]) for (const b of [CHEST, BELLY, HEADL]) if (L[a] && L[b]) this.pairs.push([L[a], L[b]]); for (const [a, b] of [[FAL, FAR], [HDL, HDR], [HEADL, BELLY], [HEADL, CHEST]]) if (L[a] && L[b] && !(b === CHEST && this.st[0] < 2)) this.pairs.push([L[a], L[b]]); }

    // ---------- fingers of a limp hand hang half curled
    fingers(c) { const R = this.rig, t = R.tpl, J = t.joints, rq = R.rest.rq, rp = R.rest.rp; R.sides.forEach((sd, k) => sd.fingers.forEach((ch, i) => { const done = {}; for (const cl of ch) { const j = cl.j, l = M.qslerp(cl.a, cl.b, c[k * 3 + i]), q = M.qmul(M.qmul(rq[J[j].parent], l), M.qconj(rq[j])); about(q, rp[j], this.fk, j * 12); if (done[J[j].parent]) mul(this.fk, J[j].parent * 12, this.fk, j * 12, this.fk, j * 12); done[j] = 1; } })); }

    // is this part still joined to the chest (or another part)?
    whole(p, q = CHEST) { return route(p, q).every((t) => this.st[t] === 0); }
    joined(p, q = CHEST) { return route(p, q).every((t) => this.st[t] < 2); }
    torn(t) { return this.st[t] > 0; }
    hides(p) { return p >= HEADL && p <= EYER && (this.joined(p, HEADL) || (this.st[14] === 2 && this.joined(p, HEADR))); } // your own head, from inside it, on your neck or off it
    lumpOf(p) { return this.L[this.root[p]]; }
    kid(t) { return DAD.map((_, p) => p).filter((p) => p !== CHEST && TEAR[p] === t); }
    under(t) { return DAD.map((_, p) => p).filter((p) => up(p).some((q) => q !== CHEST && TEAR[q] === t && this.joined(p, q))); }

    // ---------- where everything is this frame. Posed parts follow the rig, the rest their lumps
    sync(dt) {
      const { bm, pm, pal, L, st } = this;
      if (this.posed) { const F = this.rig.full; for (let j = 0; j < 30; j++) { const a = j * 16, k = j * 12; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) bm[k + r * 4 + c] = F[a + c * 4 + r]; } for (const j of [31, 32, 33]) cp(bm, 48, bm, j * 12); this.hinge(4 * 12, bm); if (this.mix > 0) { const k = this.mix * this.mix * (3 - 2 * this.mix), f = this.from34; for (let i = 0; i < bm.length; i++) bm[i] += (f[i] - bm[i]) * k; } }
      for (const l of this.lumps) { if (!l.kin) l.place(); }
      for (let p = 0; p < 22; p++) { const l = L[this.root[p]], k = p * 12; if (l.kin && this.posed) { cp(bm, MAIN[p] * 12, pm, k); continue; } if ((p === JAWL || p === JAWR) && this.root[p] !== p && this.root[p] !== JAWL) { cp(l.mat, 0, pm, k); this.hinge(k, pm, k); } else if (p >= FIL && this.root[p] !== p && BALL[p].length === 2 && DAD[p] !== FAL && DAD[p] !== FAR && (DAD[p] === HDL || DAD[p] === HDR)) mul(l.mat, 0, this.fk, MAIN[p] * 12, pm, k); else cp(l.mat, 0, pm, k); }
      for (let b = 0; b < 34; b++) { const p = OWN[b], l = L[this.root[p]]; if (this.posed && l.kin && b !== 1 && b !== 3) continue; if (b === 1 || b === 3) { const q = b === 1 ? BELLY : HEADL, lq = L[this.root[q]]; if (this.posed && l.kin && lq.kin) continue; if (st[b === 1 ? 1 : 0] === 0) for (let i = 0; i < 12; i++) bm[b * 12 + i] = (pm[i] + pm[q * 12 + i]) / 2; else cp(pm, (b === 1 ? BELLY : CHEST) * 12, bm, b * 12); continue; }
        if (b === 14 || b === 16 || b === 18 || b === 24 || b === 26 || b === 28) { if (this.root[p] === p) this.tip(p, b); else mul(l.mat, 0, this.fk, b * 12, bm, b * 12); } else cp(pm, p * 12, bm, b * 12); }
      const S = V.GORE_META.slots, N = V.SLOTN; for (let i = 0; i < P.SL; i++) { const [p, b] = S[i]; let off = false; for (const t of N[i]) if (st[t]) { off = true; break; } if (!off) { this.slotT[i] = 0; cp(bm, b * 12, pal, i * 12); continue; } const k = (this.slotT[i] = Math.min(1, this.slotT[i] + dt * 11)); if (k >= 1) cp(pm, p * 12, pal, i * 12); else for (let q = 0; q < 12; q++) pal[i * 12 + q] = bm[b * 12 + q] + (pm[p * 12 + q] - bm[b * 12 + q]) * k; }
      cp(pm, 0, pal, P.PT * 12); for (let i = 1; i < 22; i++) cp(pm, i * 12, pal, (P.PT + i) * 12);
      if (this.jaw > 0.012 !== this.agape) { this.agape = this.jaw > 0.012; this.list(); }
      if (this.inner.length) { if (this.chain) this.chain.mats(pal); else for (let i = 0; i < NV; i++) { const k = (P.SP + i) * 12; if (this.seen((i + 0.5) * DS)) mul(pm, (i >= KW ? BELLY : CHEST) * 12, VREST, i * 12, pal, k); else pal.fill(0, k, k + 12); } for (const o of this.org) { const k = (P.OR + o.i) * 12; if (o.L) cp(o.L.mat, 0, pal, k); else cp(pm, o.d[1] * 12, pal, k); if (o.i === 9 && !o.L) this.lick(k); } }
      // middle and reach, for deciding what to draw
      let x = 0, y = 0, z = 0; const n = this.lumps.length; for (const l of this.lumps) { x += l.x; y += l.y; z += l.z; } this.mid[0] = x / n; this.mid[1] = y / n; this.mid[2] = z / n; let r = 0; for (const l of this.lumps) r = Math.max(r, Math.hypot(l.x - this.mid[0], l.y - this.mid[1], l.z - this.mid[2]) + l.R); this.size = r + (this.chain ? 0.5 : 0.1); this.fresh = true;
    }
    seen(a) { return (this.st[0] || this.st[14]) && a < EXIT + 2.6 * DS || this.st[1] && a > 6.4 * DS && a < 14 * DS; }
    tip(p, b) { const a = TMP, m = this.fk, i = MAIN[p] * 12, s = 1; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) a[r * 4 + c] = m[i + c * 4 + r] * s; for (let r = 0; r < 3; r++) a[r * 4 + 3] = -(a[r * 4] * m[i + 3] + a[r * 4 + 1] * m[i + 7] + a[r * 4 + 2] * m[i + 11]); mul(a, 0, m, b * 12, a, 0); mul(this.pm, p * 12, a, 0, this.bm, b * 12); }
    hinge(k, m, to = 30 * 12) { if (Math.abs(this.jaw) < 0.004) { cp(m, k, m, to); return; } about(M.qaxis([1, 0, 0], this.jaw), [0, 1.43, 0.03], TMP2, 0); mul(m, k, TMP2, 0, m, to); }
    // the tongue sinks with the jaw; once that is gone it hangs, over whichever side is down
    lick(k) { const l = this.L[this.root[HEADL]], g = -l.dir([0, 1, 0])[1]; this.loll = this.org[9].L ? 5 : this.st[15] ? Math.max(0.5, 13 * -g) : 0; const a = this.st[15] ? 0.12 : this.jaw * 0.55; if (a > 0.01) { about(M.qaxis([1, 0, 0], a), [0, 1.35, 0.045], TMP2, 0); mul(this.pal, k, TMP2, 0, this.pal, k); } }

    // the living pose, handed to the lumps so that anything tied to them keeps up
    follow(dt) { const R = this.rig, rp = R.rest.rp, rq = R.rest.rq; for (const r of [CHEST, BELLY, HEADL, UAL, FAL, HDL, UAR, FAR, HDR]) { const l = this.L[r]; if (!l || !l.kin) continue; const b = MAIN[r]; l.pose(M.qmul(R.wq[b], M.qconj(rq[b])), rp[b], R.wp[b], dt); if (r === HEADL && this.L[HEADR] && this.L[HEADR].kin) this.L[HEADR].pose(M.qmul(R.wq[b], M.qconj(rq[b])), rp[b], R.wp[b], dt); } }
    kins() { for (const l of this.L) if (l) l.kin = this.posed && this.whole(l.r); }
    // everything still following the rig lets go
    limp(muscle = 0) { if (!this.posed) { this.muscle = muscle; return; } this.posed = false; this.muscle = muscle; this.kins(); this.wake(); this.limpT = 0; this.ease(); const R = this.rig; if (R.curlNow) this.curl = R.curlNow.flat(); this.fingers(this.curl); }
    ease() { for (const j of this.joints) { if (this.st[j.id] || j.id > 7) continue; j.slack = Math.min(0.12, M.dist(j.a.at2(j.at), j.b.at2(j.at))); j.sum = j.f = 0; } }
    // living muscles hold the shape the rig would have
    flex(h) { const k = this.muscle * h * 26; if (k <= 0) return; for (const j of this.joints) { const q = this.goal[j.id]; if (q && !j.loose) j.pullTo(q, Math.min(0.5, k * (j.id < 2 ? 0.8 : 1)), (3 + 22 * this.muscle) * (j.id < 2 ? 1.6 : 1) * h * h); } }
    aims() { const R = this.rig, rq = R.rest.rq, Q = (p) => { const b = MAIN[p]; return M.qmul(R.wq[b], M.qconj(rq[b])); }; for (const j of JOINT) this.goal[j.id] = M.qmul(M.qconj(Q(j.a)), Q(j.b)); }
    wake() { this.asleep = false; this.idle = 0; this.calmN = 0; for (const l of this.lumps) l.asleep = false; }

    // ---------- after each frame of physics
    settle(dt, ph) {
      let v = 0; for (const l of this.lumps) if (!l.kin) v = Math.max(v, Math.hypot(l.vx, l.vy, l.vz), Math.hypot(l.wx, l.wy, l.wz) * 0.22); const held = ph.grips.some((g) => g.b.owner === this); this.rest = v < 0.45 && !held && this.muscle <= 0 ? Math.min(1, this.rest + dt * 1.6) : 0; // nearly still: let it come to rest
      // asleep once nothing has really moved for a second, however much a joint still trembles
      this.idle += dt; if (this.idle > 0.4) { let d = v > 0.6 || held || this.muscle > 0 || this.posed || (this.chain && !this.chain.done && v > 0.1) ? 1 : 0; for (const l of this.lumps) { if (l.kin) continue; const o = l.old || (l.old = [9, 9, 9, 0, 0, 0, 1]); d = Math.max(d, Math.abs(l.x - o[0]), Math.abs(l.y - o[1]), Math.abs(l.z - o[2]), (1 - Math.abs(l.qx * o[3] + l.qy * o[4] + l.qz * o[5] + l.qw * o[6])) * 6); o[0] = l.x; o[1] = l.y; o[2] = l.z; o[3] = l.qx; o[4] = l.qy; o[5] = l.qz; o[6] = l.qw; } this.idle = 0; this.calmN = d < 0.007 ? (this.calmN || 0) + 1 : 0; if (this.calmN >= 2) { this.asleep = true; for (const l of this.lumps) l.asleep = true; } }
      // a slack mouth falls open, and swings
      if (!this.posed && this.st[15] === 0) { const l = this.L[this.root[JAWL]], d = l.dir([0, 0, 1]), u = l.dir([0, 1, 0]), c = this.L[CHEST].dir([0, 1, 0]), nod = -M.dot(d, c), want = M.clamp(0.13 + (u[1] * 0.10 - d[1] * 0.14), 0, M.clamp(0.15 - nod * 0.42, 0.015, 0.33)); this.jawV += ((want - this.jaw) * 60 - this.jawV * 9) * dt; this.jaw = M.clamp(this.jaw + this.jawV * dt, 0, 0.36); }
      if (this.chain) this.chain.move(dt, ph); if (this.gut) this.spill(dt);
      this.strain(dt, ph); this.drag(dt, ph);
    }
    settleFar(dt, ph) { if (this.chain) { this.chain.trail(); this.chain.move(dt, ph); } if (this.gut) this.spill(dt); this.drag(dt, ph); }
    // torn pieces leave smears where they are dragged over the floor
    drag(dt, ph) { for (const l of this.lumps) { if (l.kin || !l.raw) continue; const q = l.raw, p = l.at(q.p), f = ph.floorAt(p[0], p[1] + 0.02, p[2]); if (p[1] - f > q.r * this.s + 0.06) { q.last = null; continue; } if (!q.last) { q.last = p.slice(); continue; } const d = [p[0] - q.last[0], 0, p[2] - q.last[2]], L = Math.hypot(d[0], d[2]); if (L < 0.075) continue; if (L < 0.6) ph.stain([(p[0] + q.last[0]) / 2, f, (p[2] + q.last[2]) / 2], [0, 1, 0], q.r * this.s * rnd(0.7, 1.05), 7, rnd(0.55, 0.95) * (0.35 + 0.65 * q.wet), d, Math.max(1, (L / 2 + 0.05) / (q.r * this.s))); q.wet *= 0.985; q.last = p.slice(); } }

    // ---------- pulling: every joint feels how hard it is being pulled, and gives when that is too much
    strain(dt, ph) {
      this.limpT += dt;
      let lead = -1; for (let t = 0; t < 8; t++) if (this.st[t] < 2 && this.prog[t] > 0.12 && (lead < 0 || this.prog[t] > this.prog[lead])) lead = t;
      for (const j of this.joints) { j.slack = j.slack > 0.0005 ? j.slack * (1 - 7 * dt) : 0; j.f += (Math.min(j.sum / (ph.sub || 8), 2600) - j.f) * 0.2; j.sum = 0; if (this.limpT < 0.25) j.f = Math.min(j.f, 200); if (j.id > 7 || this.st[j.id] === 2) continue; this.load(j.id, Math.min(j.f, this.pulled(j.id, ph)) * (this.calm > 0 ? 0.3 : 1), lead >= 0 && lead !== j.id ? dt * 0.22 : dt); } this.calm = Math.max(0, (this.calm || 0) - dt);
      for (const g of ph.grips) { if (g.b.owner !== this || g.b.kin) continue; const p = g.part; if (g.org !== undefined) { const o = this.org[g.org]; if (o.st < 2) this.loadOrg(o, g, dt); continue; } if (p === undefined || p < 0) continue; const t = TEAR[p]; if (t >= 8 && t !== 14 && this.st[t] < 2) this.load(t, g.f, dt, g); }
      // the head comes apart only when both sides are pulled away from each other
      if (this.st[14] < 2) { const a = ph.grips.find((g) => g.b.owner === this && g.side === 1), b = ph.grips.find((g) => g.b.owner === this && g.side === -1 && g !== a); if (a && b) { const l = this.lumpOf(HEADL), x = l.dir([1, 0, 0]), f = Math.min(M.dot(a.F, x), -M.dot(b.F, x)); if (f > 0) this.load(14, f * 2, dt, b); } }
    }
    // only hands and claws tear: a fall, a bump or its own weight never does. How hard is this place being pulled from each side?
    pulled(t, ph) { let na = 0, nb = 0; const A = [0, 0, 0], B = [0, 0, 0]; for (const g of ph.grips) { if (g.b.owner !== this || g.b.kin || g.gut) continue; let p = g.part; if (g.org !== undefined) p = ORG[g.org][1]; if (p === undefined || p < 0) continue; let q = p, outer = false; while (q >= 0) { if (q !== CHEST && TEAR[q] === t) outer = true; if (q !== CHEST && this.st[TEAR[q]] === 2) break; q = DAD[q]; } if (outer) { na++; M.add(A, g.F, A); } else { nb++; M.add(B, g.F, B); } } const a = M.len(A), b = M.len(B); return na && nb ? Math.min(a, b) * 1.2 : Math.max(a, b) * (this.own && this.posed ? 1.1 : 0.62); }
    get easy() { return this.alive || this.held ? 1 : DEAD; } // the dead come apart in your hands
    load(t, f, dt, g) { const K = TR[t].hold * this.hold[t] * this.tough * (this.st[t] === 1 && this.easy < 1 ? DEAD * 0.6 : this.easy), over = f / K; if (over < 0.8) { if (this.st[t] === 0) this.prog[t] = Math.max(0, this.prog[t] - dt * 0.4); return; } this.prog[t] += dt * Math.min(9, (over - 0.8) * 4.2) * (TR[t].hold < 300 ? 1.8 : 1); if (this.prog[t] > 0.22 && this.st[t] === 0) this.crack(t, g); if (this.st[t] === 1) { this.gapTo(t); if (this.prog[t] >= 1) this.rip(t, g); } }
    gapTo(t) { const j = this.joints.find((q) => q.id === t); if (j) j.gap = this.s * TR[t].r * M.clamp((this.prog[t] - 0.2) * 1.25, 0, 1) * (t === 14 ? 0.5 : 0.95); }
    loadOrg(o, g, dt) { const over = g.f / (o.d[5] * this.tough * Math.min(1, this.easy * 1.6)); if (over < 0.7) return; o.prog += dt * Math.min(12, (over - 0.7) * 7); if (o.st === 0 && o.prog > 0.15) this.free(o); if (o.st === 1) { if (o.j) o.j.gap = this.s * 0.16 * M.clamp(o.prog, 0, 1); if (o.prog >= 1) this.pluck(o); } }

    // the skin splits and the insides show, still holding on by strings of flesh
    crack(t, by) {
      if (this.st[t]) return; this.ph.src = this; const K = TR[t]; this.st[t] = 1; this.open = true; this.prog[t] = Math.max(this.prog[t], 0.22); const kid = this.kid(t).filter((p) => this.has[p]);
      if (t >= 8) { // a piece that was one with its neighbour becomes its own
        const mine = this.under(t).filter((p) => this.root[p] === this.root[kid[0]] || p === kid[0]), r = kid[0], old = this.L[this.root[r]], host = this.root[r]; const m = new Float32Array(12); cp(this.pm, r * 12, m, 0); for (const p of mine) this.root[p] = r; const n = this.lump(host); this.L[r] = null; const l = this.lump(r); l.mat.set(m); this.from(l); l.vx = old.vx; l.vy = old.vy; l.vz = old.vz; l.wx = old.wx; l.wy = old.wy; l.wz = old.wz; l.place(); l.kin = false;
        const j = new V.Joint(n, l, { at: K.at, axis: K.dir, swing: 0.5, cos: Math.cos(0.5), mid: K.dir, twist: 0.4, stiff: 4, gap: 0.004 }, t); this.joints.push(j); for (const g of this.ph.grips) if (g.b.owner === this && g.part >= 0 && mine.includes(g.part)) g.set(l, g.at());
      } else { const j = this.joints.find((q) => q.id === t); if (j) { j.gap = 0.004; if (t !== 1) j.stiff = 1.2; } }
      this.kins(); this.pair(); this.wake(); const a = this.side(t, 0), b = this.side(t, 1); this.bind(t, a, b, K.str); const p = b.at(K.at), n = b.dir(K.dir), big = K.blood > 0.7; this.ph.spray(p, n, Math.round(34 * K.blood) + 6, 1.4 + K.blood, 1.1, 0.003 + 0.005 * K.blood); this.ph.leak(a, K.at, K.dir, 0.55 * K.blood + 0.06, 1.6, 0.012 + 0.02 * K.blood, this.alive); this.stainFur(t); this.splat = Math.min(0.30, this.splat + 0.01 + 0.02 * K.blood); if (t === 1) this.gutsOut(); if (t === 0) this.spineOut(); this.list(); if (this.onCrack) this.onCrack(t, p, big);
    }
    side(t, s) { const k = this.kid(t).find((p) => this.has[p]); return this.L[this.root[s ? k : t === 15 ? (k === JAWR ? HEADR : HEADL) : DAD[k]]]; }
    // strings from one torn face to the other
    bind(t, a, b, str) { const K = TR[t], u = M.norm(M.cross(K.dir, Math.abs(K.dir[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0])), v = M.cross(K.dir, u), flat = t === 14; for (const k in str) for (let i = 0; i < str[k]; i++) { const an = rnd(0, 6.283), q = Math.sqrt(Math.random()) * K.r * 0.92; let l = add(add(K.at, u, Math.cos(an) * q), v, Math.sin(an) * q); if (flat) l = [0, rnd(1.36, 1.7), rnd(-0.12, 0.2)]; if (t === 1 && k !== 'blood') { const e = rnd(0.82, 1.0); l = [Math.cos(an) * 0.185 * e, 0.8, Math.sin(an) * 0.14 * e - 0.005]; } if (t === 15) { const sx = i & 1 ? 1 : -1; l = Math.random() < 0.3 ? [rnd(-0.06, 0.06), 1.36, 0.045] : [sx * rnd(0.115, 0.165), rnd(1.37, 1.41), rnd(0.04, 0.2)]; } this.ph.tie(k, a, add(l, K.dir, -0.012), b, add(l, K.dir, 0.012), 1.15, this); } }

    // and off it comes
    rip(t, by, dir) {
      if (this.st[t] === 2) return; if (this.st[t] === 0) this.crack(t, by); const K = TR[t], a = this.side(t, 0), b = this.side(t, 1); this.st[t] = 2; this.prog[t] = 1; this.calm = 0.4; this.joints = this.joints.filter((j) => j.id !== t); this.kins(); this.pair(); this.wake(); const p = a.at(K.at), n = a.dir(K.dir), p2 = b.at(K.at), n2 = M.scale(b.dir(K.dir), -1), z = K.blood, d = dir || n; this.ph.src = this; this.ph.burst(M.lerp(p, p2, 0.5), z, this); const va = [a.vx * 0.3, a.vy * 0.3, a.vz * 0.3];
      this.ph.spray(p, n, Math.round(75 * z) + 10, 1.6 + 2.6 * z, 0.75, 0.0035 + 0.006 * z, va); this.ph.spray(p2, n2, Math.round(40 * z) + 6, 1.3 + 1.6 * z, 0.9, 0.0035 + 0.005 * z, va); this.ph.spray(M.lerp(p, p2, 0.5), d, Math.round(30 * z), 3 + 2 * z, 0.5, 0.004);
      this.ph.leak(a, K.at, K.dir, z, this.alive ? 7 + 9 * z : 3 + 5 * z, 0.014 + 0.028 * z, this.alive); this.ph.leak(b, K.at, M.scale(K.dir, -1), z * 0.55, 2.5 + 4 * z, 0.012 + 0.02 * z, false);
      if (z > 0.3) { a.raw = { p: K.at, r: K.r * 1.1, wet: 1 }; b.raw = { p: K.at, r: K.r * 1.1, wet: 1 }; }
      const h = this.ph.floorAt(p[0], p[1], p[2]); for (let i = 0; i < 3 + z * 6; i++) { const an = rnd(0, 6.283), q = rnd(0.05, 0.2 + z * 0.7); this.ph.stain([p[0] + Math.cos(an) * q, h, p[2] + Math.sin(an) * q], [0, 1, 0], rnd(0.05, 0.10 + z * 0.17), [3, 4, 5, 8, 9, 10, 11, 12][(Math.random() * 8) | 0], rnd(0.8, 1)); }
      this.stainFur(t); this.splat = Math.min(0.34, this.splat + 0.015 + 0.03 * z); this.list(); if (this.onRip) this.onRip(t, p, by);
    }
    // blood in the fur: a small block of numbers wrapped round the body at rest. at: a spot on the resting body, r: how far it spreads
    dye(at, r, amt, egg) {
      const K = V.SOAK, S = egg ? this.yolk || (this.yolk = new Uint8Array(K.X * K.Y * K.Z)) : this.soak || (this.soak = new Uint8Array(K.X * K.Y * K.Z)), x = (at[0] - K.lo[0]) / K.cx - 0.5, y = (at[1] - K.lo[1]) / K.cy - 0.5, z = (at[2] - K.lo[2]) / K.cz - 0.5, rx = r / K.cx + 0.5, ry = r / K.cy + 0.5, rz = r / K.cz + 0.5;
      for (let k = Math.max(0, Math.ceil(z - rz)); k <= Math.min(K.Z - 1, z + rz); k++) for (let j = Math.max(0, Math.ceil(y - ry)); j <= Math.min(K.Y - 1, y + ry); j++) for (let i = Math.max(0, Math.ceil(x - rx)); i <= Math.min(K.X - 1, x + rx); i++) { const d = Math.hypot((i - x) / rx, (j - y) / ry, (k - z) / rz); if (d >= 1) continue; const q = (k * K.Y + j) * K.X + i, v = amt * (1 - d * d) * 255; S[q] = Math.min(255, Math.max(S[q], v) + Math.min(S[q], v) * 0.45); }
      if (egg) { this.yolkNew = true; return; } this.soakNew = true; if (amt > 0.2) this.wet = Math.max(this.wet, 0.9);
    }
    // the same, from a place in the world: which part is it on?
    splash(w, r, amt, egg) { let best = null, bd = 9; const q = [0, 0, 0]; for (let p = 0; p < 22; p++) if (this.has[p]) for (const b of BALL[p]) { point(this.pm, p * 12, b, q); const d = Math.hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2]) - b[3] * this.s; if (d < bd) { bd = d; best = p; } } if (best === null || bd > 0.12) return false; const m = this.pm, k = best * 12, s2 = 1 / (this.s * this.s), dx = w[0] - m[k + 3], dy = w[1] - m[k + 7], dz = w[2] - m[k + 11]; this.dye([(m[k] * dx + m[k + 4] * dy + m[k + 8] * dz) * s2, (m[k + 1] * dx + m[k + 5] * dy + m[k + 9] * dz) * s2, (m[k + 2] * dx + m[k + 6] * dy + m[k + 10] * dz) * s2], r / this.s, amt, egg); return true; }
    // a drop at x[k..]: does it touch this body? then it soaks in where it landed
    lands(x, k, r, amt) { const q = [0, 0, 0], X = x[k], Y = x[k + 1], Z = x[k + 2], s = this.s; for (let p = 0; p < 22; p++) { if (!this.has[p] || (this.own && this.hides(p))) continue; const B = BALL[p]; for (let i = 0; i < B.length; i++) { const b = B[i]; point(this.pm, p * 12, b, q); const dx = q[0] - X, dy = q[1] - Y, dz = q[2] - Z, R = b[3] * s + 0.012; if (dx * dx + dy * dy + dz * dz < R * R) { this.splash([X, Y, Z], r, amt); return true; } } } return false; }
    // spatter from a burst at w, on a random spot turned towards it
    facing(w, power, D) { let p = 0; do p = FACES[(Math.random() * FACES.length) | 0]; while (!this.has[p] && Math.random() < 0.9); if (!this.has[p]) return; const B = BALL[p], b = B[(Math.random() * B.length) | 0], q = [0, 0, 0]; point(this.pm, p * 12, b, q); const d = M.norm([w[0] - q[0] + rnd(-0.6, 0.6) * D, w[1] - q[1] + rnd(-0.6, 0.6) * D, w[2] - q[2] + rnd(-0.6, 0.6) * D]), R = b[3] * this.s; this.splash([q[0] + d[0] * R, q[1] + d[1] * R, q[2] + d[2] * R], ...(Math.random() < 0.34 ? [rnd(0.05, 0.13), rnd(0.34, 0.50)] : [rnd(0.007, 0.022) + 0.05 * power / (0.5 + D) * Math.random() ** 3, M.clamp(rnd(0.3, 0.75) + 0.3 * power / (0.6 + D), 0.3, 1)])); }
    // fur soaked round a fresh tear
    stainFur(t) { const K = TR[t], full = this.st[t] === 2, r = (t < 8 ? K.r + (t === 1 ? 0.04 : t < 2 ? 0.105 : 0.085) : t < 14 ? 0.055 : K.r + 0.07) * (full ? 1.12 : 0.9); this.dye(K.at, r, full ? 1 : 0.8); for (let i = 0; i < (full ? 7 : 3); i++) { const q = r * rnd(0.7, 1.5); this.dye([K.at[0] + rnd(-q, q), K.at[1] + rnd(-q * 1.3, q * 0.7), K.at[2] + rnd(-q, q)], rnd(0.03, 0.075), rnd(0.4, 0.95)); } }
    // which insides can be seen
    list() {
      const o = [], st = this.st, put = (n, p, m) => { if (this.has[p]) o.push({ n, p, m: P.PT + p, x: m ? -1 : 1 }); }, mouth = this.jaw > 0.012 || st[15] || st[14];
      for (let t = 0; t < 20; t++) if (st[t]) for (const [n, p, m] of SHOW[t]) put(n, p, m); if (st[14]) { if (!st[0] && st[14] === 2) for (const [n, p] of [['nkR', HEADR], ['nkT', CHEST]]) if (this.has[p]) { put(n, p); Object.assign(o[o.length - 1], { c: [0, 1.322, -0.02], s: -0.07, trim: 0 }); } if (!st[15]) for (const [n, p] of SHOW[15]) put(n, p); } else if (mouth && !st[15]) for (const [n, p] of SHOW[15]) { put(n, p); Object.assign(o[o.length - 1], { c: [0, 1.4, 0.07], s: -0.04 }); } if (st[15] === 2 && !st[0]) put('nkT', CHEST); // c, s: a whole mouth keeps its edges under the cheeks
      const org = (i) => { const q = this.org[i]; if (q.off) return; o.push({ n: q.d[0], p: q.L ? -1 : q.d[1], m: P.OR + i, x: q.d[6] ? -1 : 1, c: i === 0 ? [0.024, 1.08, 0.05] : null, s: 0, heart: i === 0 }); }; for (const q of this.org) if (q.st || (q.i < 7 && st[1]) || ((q.i === 7 || q.i === 8) && st[14]) || (q.i === 9 && mouth)) org(q.i);
      if (st[0] || st[1] || st[14]) { const cut = this.chain ? this.chain.k : st[1] ? KW : 99; for (const [n, a, c] of [['vC', 0, 3], ['vT', 3, 8], ['vL', 11, 5]]) o.push({ n, p: -1, m: P.SP + a, i: c }); if (cut >= 15) { if (st[1] && this.chain) { o.push({ n: 'vD', p: -1, m: P.SP, i: KW - 1, k: 2 }, { n: 'vD', p: -1, m: P.SP + KW, i: 15 - KW, k: 2 }); } else o.push({ n: 'vD', p: -1, m: P.SP, i: 15, k: 2 }); } else { o.push({ n: 'vD', p: -1, m: P.SP, i: cut - 1, k: 2 }); if (cut < 15) { const e = st[1] && cut < KW ? KW - cut - 1 : 15 - cut; if (e > 0) o.push({ n: 'vD', p: -1, m: P.SP + cut, i: e, k: 2 }); if (st[1] && cut < KW) o.push({ n: 'vD', p: -1, m: P.SP + KW, i: 15 - KW, k: 2 }); } } }
      this.inner = o; this.open = st.some((v) => v > 0);
    }
    // ---------- the spine comes with the head: usually all of it, now and then it snaps part way
    spineOut(keep) { if (this.chain || this.st[14]) return; const all = this.st[1] ? KW : 16, k = keep || (Math.random() < 0.62 ? all : 5 + ((Math.random() * (all - 6)) | 0)); this.chain = new Chain(this, this.L[this.root[HEADL]], this.L[CHEST], Math.min(k, all)); const c = this.chain; if (this.posed) this.limp(0); return c; }

    // ---------- guts: they lie in the belly until it opens, then loops slide out and drag behind
    gutsOut() {
      if (this.gut) return; const c = this.L[CHEST], b = this.L[BELLY], ph = this.ph, x = GUT.map((p) => (p[1] > 0.8 ? c : b).at(p)); const g = new V.Strand('gut', NG, { b: c, l: GUT[0].slice() }, { b, l: GUT[NG - 1].slice() }, x[0], x[NG - 1], 1, this); x.forEach((p, i) => { g.x.set(p, i * 3); g.o.set(p, i * 3); }); g.r = 0.0185 * this.s / 0.69; let L = 0; for (let i = 1; i < NG; i++) L += M.dist(x[i], x[i - 1]); g.L = g.L0 = L; g.max = 99; g.pin = new Uint8Array(NG); for (let i = 1; i < NG - 1; i++) g.pin[i] = i < 8 ? 1 : i > 19 ? 2 : 0; g.firm = false; this.gut = g; ph.strands.push(g);
    }
    spill(dt) { // held loops follow their half of the trunk until the pull reaches them
      const g = this.gut; if (g.dead) { this.gut = null; return; } const { x, o, pin } = g, seg = g.L0 / (NG - 1), w = [0, 0, 0], c = this.L[CHEST], b = this.L[BELLY], u = b.dir([0, 1, 0])[1], uc = c.dir([0, 1, 0])[1]; for (let i = 1; i < NG - 1; i++) { if (!pin[i]) continue; const l = pin[i] === 1 ? c : b; l.at(GUT[i], w); const k = i * 3, near = pin[i - 1] !== pin[i] || pin[i + 1] !== pin[i]; if (near) { const j = pin[i - 1] !== pin[i] ? k - 3 : k + 3, d = Math.hypot(w[0] - x[j], w[1] - x[j + 1], w[2] - x[j + 2]); const tip = pin[i] === 2 ? u < 0.25 : uc > -0.2 && !this.st[1] === false; if (d > seg * 1.1 || (tip && Math.random() < dt * (pin[i] === 1 ? 2.2 : 5))) { pin[i] = 0; continue; } } o[k] = x[k] = w[0]; o[k + 1] = x[k + 1] = w[1]; o[k + 2] = x[k + 2] = w[2]; }
      // loose loops lie on top of the ones still in the belly, or slip over its edge: never through it
      for (let i = 1; i < NG - 1; i++) { if (pin[i]) continue; const k = i * 3; for (const [L, lo] of [[b, 1], [c, 0]]) { const p = L.back([x[k], x[k + 1], x[k + 2]]), e = (p[0] / 0.205) ** 2 + (p[2] / 0.158) ** 2; if (lo ? p[1] > 0.79 || p[1] < 0.49 : p[1] < 0.82 || p[1] > 1.34) continue; if (e > 1.3) continue; if (e < 0.72) { if (lo ? p[1] > 0.735 : p[1] < 0.9) continue; p[1] = lo ? 0.735 : 0.9; } else { const f = Math.sqrt(1.3 / e); p[0] *= f; p[2] *= f; } L.at(p, w); x[k] = w[0]; x[k + 1] = w[1]; x[k + 2] = w[2]; o[k] += (x[k] - o[k]) * 0.6; o[k + 1] += (x[k + 1] - o[k + 1]) * 0.6; o[k + 2] += (x[k + 2] - o[k + 2]) * 0.6; } }
    }

    // ---------- organs
    free(o) { const d = o.d, host = this.L[this.root[d[1]]]; o.st = 1; const r = d[3], c = d[2], L = new V.Lump(c, d[4], d[0] === 'liver' ? [[c[0] - 0.05, c[1], c[2], r * 0.75], [c[0] + 0.05, c[1], c[2], r * 0.6]] : [[...c, r]], this.s); L.mat.set(host.mat); if (this.posed && host.kin) cp(this.pm, d[1] * 12, L.mat, 0); this.from(L); L.owner = this; L.vx = host.vx; L.vy = host.vy; L.vz = host.vz; o.L = L; L.raw = { p: c, r: r * 0.8, wet: 1 }; o.j = new V.Joint(host, L, { at: c, axis: [0, 1, 0], gap: 0.01, loose: true }, 100 + o.i); this.joints.push(o.j); this.lumps.push(L); this.wake();
      for (const g of this.ph.grips) if (g.b.owner === this && g.org === o.i) g.set(L, g.at()); for (const k in d[7]) for (let i = 0; i < d[7][k]; i++) { const l = add(c, [rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)], r * 0.7); this.ph.tie(k, host, add(l, [0, 0, -1], r * 0.5), L, l, 1.1, this); } const p = L.at(c); this.ph.spray(p, [0, 0.5, 0], 14, 1.2, 1.2, 0.006); this.list(); if (this.onOrgan) this.onOrgan(o.i, p, 0); }
    pluck(o) { this.ph.src = this; o.st = 2; this.joints = this.joints.filter((j) => j !== o.j); o.j = null; const L = o.L, p = L.at(o.d[2]); this.ph.spray(p, [0, 0.6, 0], 30, 2, 1.2, 0.007, [L.vx * 0.4, L.vy * 0.4, L.vz * 0.4]); this.ph.leak(L, o.d[2], [0, 1, 0], o.i === 0 ? 0.5 : 0.22, o.i === 0 ? 5 : 3, 0.014, o.i === 0); if (o.i === 0) { this.beat = 1; this.beatT = 0; } this.splat = Math.min(0.5, this.splat + 0.04); this.list(); if (this.onOrgan) this.onOrgan(o.i, p, 1); }

    // ---------- what is under a hand here? Small things win when the hand is right on them
    // ok: which parts may be taken (all, when left out). strict: then nothing that still hangs on inside either
    find(w, reach, ok, strict) {
      if (this.gone || M.dist(w, this.mid) > this.size + reach) return null; let best = null; const s = this.s, q = [0, 0, 0], tryAt = (m, i, b, bias, o) => { point(m, i, b, q); const d = Math.hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2]) - (b[3] || o.r) * s - bias; if (d < reach && (!best || d < best.d)) best = Object.assign({ d, body: this }, o); };
      for (let p = 0; p < 22; p++) if (this.has[p] && (!ok || ok(p))) for (const b of BALL[p]) tryAt(this.pm, p * 12, b, p === EYEL || p === EYER ? 0.045 : p >= EARL && p <= EARR ? 0.05 : p >= FIL && p <= FTL || p >= FIR ? -0.012 : p === JAWL || p === JAWR ? 0.035 : 0, { part: p });
      const shut = ok && strict; for (const o of this.org) { if (shut && o.st < 2) continue; const seen = o.st || (o.i < 7 && this.st[1]) || ((o.i === 7 || o.i === 8) && this.st[14]) || (o.i === 9 && (this.st[15] || this.st[14])); if (seen) { const b = best; best = null; tryAt(this.pal, (P.OR + o.i) * 12, [...o.d[2], o.d[3]], 0.02, { org: o.i }); if (best && best.d < 0.02) best.d -= 0.25; if (!best || (b && b.d < best.d)) best = b; } } // right on an organ: that, not the ribs round it
      if (this.chain && (!shut || this.st[0] === 2)) { const c = this.chain; for (let i = 2; i < c.k; i++) if (c.out[i]) { const d = Math.hypot(c.x[i * 3] - w[0], c.x[i * 3 + 1] - w[1], c.x[i * 3 + 2] - w[2]) - 0.05; if (d < reach && (!best || d < best.d)) best = { d, body: this, part: HEADL, bone: i }; } }
      if (this.gut && !shut) { const x = this.gut.x; for (let i = 2; i < NG - 2; i++) { const d = Math.hypot(x[i * 3] - w[0], x[i * 3 + 1] - w[1], x[i * 3 + 2] - w[2]) - 0.05; if (d < reach && (!best || d < best.d)) best = { d, body: this, gut: i }; } }
      return best;
    }
    // take hold: gives back a grip
    grab(h, w, k = 4200) { const o = h.org !== undefined ? this.org[h.org] : null, L = o ? o.L || this.L[this.root[o.d[1]]] : this.L[this.root[h.part]]; const g = new V.Grip(L, w, k); g.part = h.part; g.org = h.org; g.turn = 0.05; if (h.part === HEADL || h.part === HEADR || (h.part >= EARL && h.part <= EYER)) { const x = L.back(w)[0]; if (Math.abs(x) > 0.03) g.side = Math.sign(x); } this.ph.grips.push(g); this.wake(); return g; }
    // blood on the hand that did it
    bloody(k, amt) { this.bloodH[k] = Math.min(0.24, this.bloodH[k] + amt); const x = k ? -1 : 1, f = this.bloodH[k]; this.dye([x * 0.86, 0.40, 0.02], 0.07 + f * 0.5, 0.55 + f * 1.6); this.dye([x * (0.80 - f * 0.4), 0.50 + f * 0.5, 0.0], 0.05 + f * 0.35, 0.3 + f * 1.8); }
    drop() { this.gone = true; this.ph.forget(this); }
  }
  const TMP2 = new Float32Array(12);
  Object.assign(Body, { DAD, TEAR, TR, NAMES, ONAME, BALL, MAIN, route, KW });
  V.Body = Body;
})(globalThis.V || (globalThis.V = {}));

// ===== hands.js =====
// Your hands on bodies: squeeze the grip or the trigger to take hold of whatever is under your palm, pull to tear it.
// Only the dead, and loose pieces: nobody who is alive can be grabbed or torn by another player.
(function (V) {
  'use strict';
  const M = V.m, REACH = 0.14, OWN = 0.085, LATE = 0.4;
  class Hands {
    constructor(app) { this.app = app; this.g = [null, null]; this.on = [false, false]; this.shutT = [9, 9]; this.near = [false, false]; this.buzz = [0, 0]; this.last = [null, null]; }
    // pos/q: palm in the world. press: how far each hand is closed, 0-1
    update(dt, pos, q, press, free) {
      const ph = this.app.ph, me = this.app.me; for (let i = 0; i < 2; i++) {
        const has = !me.st[2 + i] && !me.st[4 + i] && !me.st[6 + i], was = this.on[i]; this.on[i] = has && free && (was ? press[i] > 0.3 : press[i] > 0.45); this.shutT[i] = this.on[i] ? (was ? this.shutT[i] + dt : 0) : 9; let g = this.g[i]; const T = this.app.things, held = T ? T.hand(i, this.on[i], this.shutT[i] < LATE && !g && !(this.app.pull && this.app.pull.h[i]), pos[i], dt, has, free) : false;
        if (g && (!ph.grips.includes(g) || g.b.owner.gone)) { this.drop(i); g = null; } if (g && !this.on[i]) { this.drop(i); g = null; }
        if (this.on[i] && !g && !held && this.shutT[i] < LATE && !(this.app.pull && this.app.pull.h[i])) g = this.take(i, pos[i], q[i]); // closed a moment too early: it still catches what it reaches
        if (g) { M.copy(pos[i], g.to); g.q = M.qmul(q[i], g.q0); if (M.dist(g.at(), pos[i]) > 0.75) { this.drop(i); g = null; } else this.feel(i, g, dt); }
        else if (has && free && !held) { const n = !!this.under(pos[i], 0.07); if (n && !this.near[i]) { this.app.pulse(i, 0.18, 12); if (!this.told && this.app.hud) { this.told = true; this.app.hud.say('Squeeze to grab. Pull to rip.', 4500); } } this.near[i] = n; } // a tick when there is something to grab
        const l = this.last[i], v = l && dt > 0 ? M.scale(M.sub(pos[i], l), 1 / dt) : [0, 0, 0], sp = M.len(v); if (sp > 8) M.scale(v, 8 / sp, v); this.last[i] = pos[i].slice(); ph.hands[i] = has ? { p: pos[i], v, busy: g ? g.b : null, felt: 0, soft: sp < 0.8 || press[i] > 0.15 } : null; // a slap knocks a body about, a hand reaching for it does not push it away
      }
      for (const a of this.app.apes.live) { if (a.far) continue; const h = this.app.ph.grips.some((g) => (g.hand >= 0 || g.peer) && g.b.owner === a.body); if (a.state !== 'caught') a.held(h); }
    }
    under(p, r) { let b = null; for (const B of this.app.ph.bodies) { if (B.held) continue; const h = B.find(p, B.own ? Math.min(r, OWN) : r, B.own ? (k) => !B.whole(k) : B.friend || (B.ape && !B.ape.dead) ? (k) => !B.joined(k) : null, !B.own); if (h && (!b || h.d < b.d)) b = h; } return b; }
    take(i, p, q) {
      const h = this.under(p, REACH); if (!h) return null; const B = h.body; if (h.gut !== undefined) return this.pull(i, B, h.gut, p); const g = B.grab(h, p); g.hand = i; const l = g.b; g.q0 = M.qmul(M.qconj(q), [l.qx, l.qy, l.qz, l.qw]); g.turn = l.m < 1 ? 0.12 : l.m < 4 ? 0.05 : 0.01; g.q = M.qmul(q, g.q0); this.g[i] = g; this.app.pulse(i, 0.55, 30); this.app.tell('grab', g, i); return g;
    }
    // a fistful of guts: that loop follows your hand
    pull(i, B, n, p) { const o = B.gut, L = new V.Lump([0, 0, 0], 0.2, [[0, 0, 0, 0.02]], 1); L.owner = B; L.kin = true; L.x = p[0]; L.y = p[1]; L.z = p[2]; const g = new V.Grip(L, p, 1); g.hand = i; g.q0 = [0, 0, 0, 1]; g.gut = [o, n]; g.at = () => [L.x, L.y, L.z]; g.force = () => (g.f = 0); this.app.ph.grips.push(g); this.g[i] = g; o.pin[n] = 0; (o.grip || (o.grip = {}))[n] = p.slice(); this.app.pulse(i, 0.4, 30); this.app.tell('grab', g, i); return g; }
    feel(i, g, dt) {
      if (g.gut) { const [s, n] = g.gut, k = n * 3; if (s.dead) return; s.pin[n] = 0; M.copy(g.to, s.grip[n]); g.b.x = g.to[0]; g.b.y = g.to[1]; g.b.z = g.to[2]; for (let c = 0; c < 3; c++) s.x[k + c] = s.o[k + c] = g.to[c]; s.still = 0; s.owner.wake(); return; }
      this.buzz[i] -= dt; const f = Math.min(1, g.f / 500); if (f > 0.12 && this.buzz[i] <= 0) { this.buzz[i] = 0.05; this.app.pulse(i, 0.08 + f * 0.5, 40); }
    }
    drop(i) { const g = this.g[i]; this.g[i] = null; if (g && g.gut) { const s = g.gut[0]; if (s.grip) { delete s.grip[g.gut[1]]; if (!Object.keys(s.grip).length) s.grip = null; } } if (g) { this.app.ph.grips = this.app.ph.grips.filter((q) => q !== g); this.app.tell('let', null, i); } }
    clear() { this.drop(0); this.drop(1); this.on = [false, false]; if (this.app.things) this.app.things.dropAll(); }
    // is this hand busy, with a body or with a thing?
    full(i) { const T = this.app.things; return this.g[i] || (T && (T.h[i] || T.used[i])) || null; }
    // is this body being torn by you, and with which hands
    on_(body) { return [0, 1].filter((i) => this.g[i] && this.g[i].b.owner === body); }
  }
  V.Hands = Hands;
})(globalThis.V || (globalThis.V = {}));

// ===== things.js =====
// Everything you can pick up: scrap from around the building, what the machines sell, and what comes out of the rock.
// Whoever had a thing last works out where it goes; everybody else sees the same throw and is put right when it comes to rest.
(function (V) {
  'use strict';
  const M = V.m, G = 9.8, SUB = 4, REACH = 0.115, LATE = 0.4, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0];
  const ring = (n, r, y, b, o = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832 + o; return [Math.cos(a) * r, y, Math.sin(a) * r, b]; });
  // balls: the shape that touches things, [x, y, z, r] on the model. m: kilos. snd: what it sounds like when it lands. worth: what a recycler pays. price: what a depositor asks. life: seconds it lies about before it is cleared away
  const ITEMS = (V.ITEMS = {
    screw: { n: 'Screw', worth: 10, m: 0.6, tall: 1, snd: 'metal', balls: [[0, 0.076, 0, 0.012], ...ring(5, 0.028, 0.078, 0.012), [0, 0.02, 0, 0.018], [0, -0.03, 0, 0.018], [0, -0.076, 0, 0.012]] },
    nut: { n: 'Nut', worth: 15, m: 0.5, snd: 'metal', balls: [...ring(6, 0.030, 0.012, 0.013, 0.52), ...ring(6, 0.030, -0.012, 0.013, 0.52)] },
    valve: { n: 'Valve', worth: 20, m: 1.1, snd: 'metal', balls: [...ring(9, 0.106, 0, 0.0165), [0, 0, 0, 0.018]] },
    sheet: { n: 'Sheet Metal', worth: 25, m: 1.3, snd: 'metal', balls: [[-0.142, 0, -0.085, 0.007], [-0.142, 0, 0.085, 0.007], [0.142, 0.034, -0.085, 0.007], [0.142, 0, 0.085, 0.007], [0, 0, -0.085, 0.008], [0, 0, 0.085, 0.008], [-0.142, 0, 0, 0.008], [0.142, 0.002, 0, 0.008], [0, -0.002, 0, 0.009], [-0.07, 0, -0.045, 0.009], [0.07, 0, -0.045, 0.009], [-0.07, 0.001, 0.045, 0.009], [0.07, -0.001, 0.045, 0.009], [0.092, 0.018, -0.085, 0.008]] },
    egg: { n: 'Egg', price: 5, m: 0.09, snd: 'plastic', life: 300, balls: [[0, 0.007, 0, 0.0255], [0, -0.009, 0, 0.0275]] },
    trap: { n: 'Beartrap', price: 35, m: 2.4, snd: 'metal', life: 1200, balls: [...ring(8, 0.142, -0.005, 0.0115), [0.180, -0.002, 0, 0.0145], [-0.180, -0.002, 0, 0.0145], [0, 0.004, 0, 0.0205]] },
    dyn: { n: 'Dynamite', price: 60, m: 0.7, snd: 'plastic', life: 1200, balls: [[0, -0.088, 0, 0.0375], [0, -0.050, 0, 0.038], [0, -0.010, 0, 0.038], [0, 0.049, 0, 0.0378], [0.014, 0.108, -0.001, 0.010]] },
    pick: { n: 'Wooden Pickaxe', price: 100, m: 1.4, tall: 1, snd: 'wood', life: 2400, balls: [[0.002, -0.247, 0, 0.023], [0, -0.15, 0, 0.018], [-0.004, -0.03, 0, 0.017], [-0.006, 0.09, 0, 0.018], [0, 0.262, 0, 0.034], [0.09, 0.255, 0, 0.024], [-0.09, 0.248, 0, 0.023], [0.185, 0.224, 0, 0.012], [-0.165, 0.222, 0, 0.015], [-0.235, 0.187, 0, 0.008]] },
    pack: { n: 'Backpack', price: 150, m: 2.2, snd: 'fabric', life: 2400, balls: [...[-1, 1].flatMap((x) => [...[[0.114, 0.041, 0.026], [-0.022, 0.040, 0.026], [-0.165, 0.024, 0.038]].flatMap(([y, r, w]) => [-1, 1].map((z) => [x * 0.078, y, z * w, r])), [x * 0.113, -0.105, 0.004, 0.027], [x * 0.055, -0.115, 0.076, 0.030], [x * 0.058, -0.02, -0.094, 0.026]])] },
    coal0: { n: 'Small Coal', worth: 10, ore: 'a' }, coal1: { n: 'Medium Coal', worth: 20, ore: 'b' }, coal2: { n: 'Large Coal', worth: 50, ore: 'c' },
    bron0: { n: 'Small Bronze', worth: 25, ore: 'd' }, bron1: { n: 'Medium Bronze', worth: 60, ore: 'e' }, bron2: { n: 'Large Bronze', worth: 150, ore: 'f' },
  });
  const CODES = Object.keys(ITEMS), ORES = {}; for (const k of CODES) { const d = ITEMS[k]; d.key = k; if (d.ore) { const i = +k[4]; d.m = [0.12, 0.3, 0.7][i]; d.snd = 'stone'; d.life = 420; d.balls = V.fit(k); ORES[d.ore] = k; } d.r = Math.max(...d.balls.map((b) => Math.hypot(b[0], b[1], b[2]) + b[3])); }
  V.ORECODES = ORES; const SCRAP = { screw: 14, nut: 11, valve: 9, sheet: 6 }, HOLDS = 20, BED = {}, BULK = { a: 0.008, b: 0.014, c: 0.028, d: 0.008, e: 0.016, f: 0.030 }, FULLW = Object.values(SCRAP).reduce((a, b) => a + b); V.PACKFULL = HOLDS;
  // how the ore put in as number i lies in a backpack: turned and moved until it fits between the walls. low: how far down it can go
  function bed(c, i) {
    const o = BED[c + i]; if (o) return o; const k = i % 3, l = (i / 3) | 0, s = c === 'c' || c === 'f' ? 0.70 : 0.92, q = M.qmul(M.qyaw(0.16 * Math.sin(i * 5.1) + (i % 2) * Math.PI), M.qaxis([1, 0, 0], (i % 4 > 1 ? Math.PI : 0) + 0.3 * Math.sin(i * 3.7))), lo = [9, 9, 9], hi = [-9, -9, -9];
    for (const b of ITEMS[ORES[c]].balls) { const e = M.qrot(q, b); for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], (e[a] - b[3]) * s); hi[a] = Math.max(hi[a], (e[a] + b[3]) * s); } }
    const fit = (v, a, r) => (hi[a] - lo[a] > r * 2 ? -(hi[a] + lo[a]) / 2 : M.clamp(v, -r - lo[a], r - hi[a])); return (BED[c + i] = { x: fit([-0.053, 0.002, 0.055][k], 0, 0.080), z: fit((k === 1 ? -1 : 1) * (l & 1 ? -1 : 1) * 0.02, 2, 0.044), low: -0.163 - lo[1], q, s });
  }
  // how a tool sits in the fist, given on the hand bone: fingers +Y, thumb -Z. Its handle leans 30 degrees forwards, as a real one does
  const TOOLQ = M.qfromBasis([0, 0.866, 0.5], [0, 0.5, -0.866], [-1, 0, 0]), PACKQ = M.qfromBasis([-1, 0, 0], [0, -0.479, -0.878], [0, -0.878, 0.479]), FIST = (sg) => [-sg * 0.032, 0.066, 0], PALM = (sg) => [-sg * 0.016, 0.062, -0.004], SIDE = (sg) => [-sg * 0.155, 0.045, 0], I3 = (x) => Math.round(x * 1000), I2 = (x) => Math.round(x * 100);

  // the lid follows the player's own Open and Close: from where it is now, a moment further along whichever of the two leads to where it should be
  const SW = V.SWING, WIDE = SW.Open.a[SW.Open.a.length - 1];
  function swing(a, to, dt) { if (a === to) return a; const c = a < to ? SW.Open : SW.Close, A = c.a, n = A.length - 1, up = a < to; let k = 0; while (k < n - 1 && (up ? A[k + 1] <= a : A[k + 1] >= a)) k++; const x = k + M.clamp((a - A[k]) / (A[k + 1] - A[k]), 0, 1) + (dt / c.t) * n, j = Math.min(n - 1, x | 0), b = x >= n ? A[n] : A[j] + (A[j + 1] - A[j]) * (x - j); return up ? Math.min(b, to) : Math.max(b, to); }

  class Thing {
    constructor(type, id) { this.type = type; this.D = ITEMS[type]; this.id = id; const L = (this.L = new V.Lump([0, 0, 0], this.D.m, this.D.balls, 1)); L.owner = this; this.mat = new Float32Array(16); this.own = null; this.ver = 0; this.by = null; this.worn = null; this.asleep = true; this.idle = 0; this.age = 0; this.load = ''; this.lit = 0; this.arm = 0; this.jaw = 1; this.sprung = false; this.shut = false; this.look = Math.random(); this.dirty = true; this.open = false; this.lid = 0; this.peek = 0; }
    get p() { const L = this.L; return [L.x, L.y, L.z]; }
    get q() { const L = this.L; return [L.qx, L.qy, L.qz, L.qw]; }
    get up() { const L = this.L; return 1 - 2 * (L.qx * L.qx + L.qz * L.qz); }
    get free() { return !this.by && !this.worn; }
    put(p, q) { const L = this.L; L.x = p[0]; L.y = p[1]; L.z = p[2]; if (q) { L.qx = q[0]; L.qy = q[1]; L.qz = q[2]; L.qw = q[3]; } this.dirty = true; }
    wake() { this.asleep = false; this.idle = 0; }
    // how far a spot is from its surface
    dist(p) { const L = this.L, d = M.sub(p, this.p); if (M.len(d) > this.D.r + 0.3) return 9; const l = M.qrot(M.qconj(this.q), d); let m = 9; for (const b of L.balls) m = Math.min(m, Math.hypot(b[0] - l[0], b[1] - l[1], b[2] - l[2]) - b[3]); return m; }
    m() { if (this.dirty) { M.m4compose(this.p, this.q, 1, this.mat); this.dirty = false; } return this.mat; }
  }

  class Things {
    constructor(app) { this.app = app; this.w = app.world; this.list = new Map(); this.h = [null, null]; this.hist = [[], []]; this.near = [false, false]; this.used = [false, false]; this.gone = new Set(); this.next = 3; this.sayT = 2; this.pourT = 0; this.models = new V.Models(app.gfx); this.turn = 0; this.told = {}; this.models.warm(['screw', 'nut', 'valve', 'sheet', 'coal0', 'bron0', 'pick', 'pack', 'egg', 'dyn', 'trap', 'jaw0', 'jaw1', 'flap', 'coal1', 'coal2', 'bron1', 'bron2', 'ore0', 'ore1']); }
    get all() { return [...this.list.values()]; }
    get mine() { return !(this.app.net && this.app.net.guest); }
    tell(...e) { const N = this.app.net; if (N && N.link) N.post(['T', ...e]); }
    say(k, t, ms = 4500) { if (this.told[k]) return; this.told[k] = 1; this.app.hud.say(t, ms); }

    // ---------- coming into being and going again
    add(type, p, q, o = {}) { const t = new Thing(type, o.id || V.newId()); t.good = p.slice(); t.put(p, q || M.qmul(M.qyaw(rnd(0, 6.28)), [0, 0, 0, 1])); t.own = o.own || null; t.ver = o.ver || 0; t.load = o.load || ''; if (o.v) { const L = t.L; L.vx = o.v[0]; L.vy = o.v[1]; L.vz = o.v[2]; L.wx = rnd(-6, 6); L.wy = rnd(-6, 6); L.wz = rnd(-6, 6); } if (!o.still) { this.clearOf(t); t.wake(); } this.list.set(t.id, t); if (!o.quiet) this.tell('+', ...this.pack(t), o.v ? [I2(o.v[0]), I2(o.v[1]), I2(o.v[2])] : 0); return t; }
    pack(t) { const p = t.p, q = t.q; return [t.id, CODES.indexOf(t.type), t.ver, I3(p[0]), I3(p[1]), I3(p[2]), I2(q[0]), I2(q[1]), I2(q[2]), I2(q[3]), (t.open ? '!' : '') + t.load || 0]; }
    read(own, [id, c, ver, x, y, z, a, b, d, e, load, v]) { const type = CODES[c]; if (!type || this.list.has(id) || this.gone.has(id)) return null; const t = this.add(type, [x / 1000, y / 1000, z / 1000], M.qnorm([a / 100, b / 100, d / 100, e / 100 || 0.001]), { id, own, ver, quiet: 1, still: !v, v: v ? v.map((k) => k / 100) : null }); this.stock(t, load); return t; }
    // what a backpack holds, as told by whoever has it; a mark in front if it stands open
    stock(t, l) { l = String(l || ''); t.open = l[0] === '!'; t.load = l.replace(/[^a-f]/g, '').slice(0, HOLDS); }
    // how: 0 simply gone, 1 fed to a machine, 2 burst, 3 put in a backpack
    remove(t, how = 0, quiet) { if (!this.list.delete(t.id)) return; this.gone.add(t.id); if (this.gone.size > 600) this.gone = new Set([...this.gone].slice(-300)); for (let i = 0; i < 2; i++) if (this.h[i] === t) this.h[i] = null; t.dead = true; t.by = t.worn = null; if (!quiet) this.tell('-', t.id, how); }
    clear(keep) { const K = keep ? this.all.filter((t) => t.by && !t.by.f || t.worn === 'me') : []; this.list.clear(); this.gone.clear(); if (!keep) this.h = [null, null]; for (const t of K) this.list.set(t.id, t); return K; }
    // a new day: scrap everywhere, full veins
    begin(keep) { this.clear(keep); this.next = 8; this.due_ = !keep; if (!this.mine) return; for (const k in SCRAP) for (let i = 0; i < SCRAP[k]; i++) this.scatter(k); if (this.app.mine) this.app.mine.begin(); }
    // somewhere out in the building: on the floor, or on whatever stands there
    scatter(type, away) {
      const W = this.w, L = W.walkableA, app = this.app; for (let n = 0; n < 60; n++) { const c = pick(L), x = (c % V.MAP.W) + rnd(0.15, 0.85), z = ((c / V.MAP.W) | 0) + rnd(0.15, 0.85), k = W.zone([x, 0, z]); if (k === 'lobby' || k === 'vent' || k === 'caves' || k === 'cave mouth' || (k === 'corridor' && Math.random() < 0.45)) continue; if (away && app.apes.humans().some((h) => M.dist(h.p, [x, 0, z]) < 9)) continue;
        if (this.all.some((t) => Math.hypot(t.L.x - x, t.L.z - z) < (n < 40 ? 6 : 3))) continue; const top = Math.min(1.25, (W.C[c] || 3) - 0.3), hit = W.sphereCast([x, top, z], [x, 0.02, z], 0.05); if (!hit.hit || hit.inside || hit.n[1] < 0.95 || W.dist(x, hit.pos[1] + 0.08, z) < 0.09) continue; const g = hit.pos[1] - 0.05, t = this.add(type, [x, g + 0.16, z], M.qmul(M.qyaw(rnd(0, 6.28)), type === 'screw' ? M.qaxis([1, 0, 0], 1.5) : M.qaxis([1, 0, 0], rnd(-0.2, 0.2))), { quiet: 1 }); for (let i = 0; i < 90 && !t.asleep; i++) this.move([t], 1 / 60, true); if (t.L.y < g - 0.05 || t.L.y > g + 0.2) { this.list.delete(t.id); continue; } t.asleep = true; this.tell('+', ...this.pack(t), 0); return t; } return null;
    }

    // ---------- your hands
    // the hand bone of whoever holds it, and where the thing sits on it
    bone(by) { const R = by.f ? by.f.rig : this.app.rig, j = R.sides[by.i].hd; return [R.wp[j], R.wq[j]]; }
    // where things rest on somebody's back
    back(R, s) { const j = R.chest, rq = R.rest.rq[j], rp = R.rest.rp[j], q = M.qmul(R.wq[j], M.qconj(rq)), at = [0, 1.065, -0.250]; return [M.add(R.wp[j], M.qrot(q, M.scale(M.sub(at, rp), s))), M.qmul(q, M.qmul(M.qyaw(Math.PI), M.qaxis([1, 0, 0], -0.06)))]; }
    backOf(who) { if (who === 'me') { const b = this.app.me; return b && b.posed ? this.back(this.app.rig, b.s) : null; } return who && who.body && who.body.posed && who.on ? this.back(who.rig, who.body.s) : null; }
    // the thing under a hand, if there is one it can have
    under(p, r) { let b = null, bd = r; for (const t of this.list.values()) { if (t.by || (t.worn && t.worn !== 'me')) continue; const L = t.L; if (Math.abs(L.x - p[0]) > 0.6 || Math.abs(L.y - p[1]) > 0.6 || Math.abs(L.z - p[2]) > 0.6) continue; let d = t.dist(p) + (t.worn ? 0.03 : 0); if (t.worn && d > 0.06 && this.behind(p) > 0.05 && M.dist(p, t.p) < 0.36) d = 0.06; if (d < bd) { bd = d; b = t; } } return b; }
    // how far a spot is behind your head
    behind(p) { const A = this.app, f = M.qrot(M.qyaw(M.yawOf(A.headWQ || [0, 0, 0, 1])), [0, 0, -1]); return -M.dot(M.sub(p, A.loco.headW), f); }
    // on: the hand is closed. fresh: it has only just closed. Gives back whether the hand is busy with something
    hand(i, on, fresh, p, dt, able, free) {
      let t = this.h[i]; if (t && (t.dead || !t.by || t.by.f)) t = this.h[i] = null; if (t && !able) { this.let(i, 1); t = null; } if (t && !on && free) { this.let(i); t = null; }
      if (!on) this.used[i] = false; if (!t && on && fresh && able && free && this.dip(i, p)) { this.used[i] = true; t = this.h[i]; } if (this.used[i] && !t) return true;
      if (!t && on && fresh && able && free) { const u = this.under(p, REACH); if (u) { this.take(i, u); t = u; } }
      if (!t && able && !on && free) { const u = this.under(p, 0.07), n = !!u && !(u.arm > 0); if (n && !this.near[i]) { this.app.pulse(i, 0.18, 12); if (!u.worn) this.say('grab', 'Squeeze to pick it up'); } this.near[i] = n; } return !!t;
    }
    // is a spot in the mouth of a backpack, or just above it?
    mouth(t, p) { const d = M.qrot(M.qconj(t.q), M.sub(p, t.p)); return Math.abs(d[0]) < 0.14 && Math.abs(d[2]) < 0.105 && d[1] > 0.02 && d[1] < 0.28; }
    // an empty hand closing there: opens the one your other hand holds, or takes the topmost ore out
    dip(i, p) {
      for (const t of this.list.values()) { if (t.type !== 'pack' || t.own !== null || t.worn || (t.by && t.by.f) || !this.mouth(t, p)) continue; if (t.by && !t.open) { this.lift(t, true); return true; } if (!t.open || !t.load) { if (t.by) { this.lift(t, false); return true; } continue; }
        const c = t.load[t.load.length - 1]; t.load = t.load.slice(0, -1); this.tell('b', t.id, t.load); const o = this.add(ORES[c], p, null, { still: 1 }); this.take(i, o, true); this.kit(); this.app.at('stash', t.p, 0.8, 1.08); this.app.hud.say(o.D.n + ' taken out. ' + t.load.length + ' of ' + HOLDS + ' left', 1800); return true; } return false;
    }
    // open or shut the flap
    lift(t, on) { const A = this.app; t.open = on; t.peek = 0; this.tell('k', t.id, on ? 1 : 0); A.at('fabric', t.p, 0.7, on ? 1.2 : 0.95); if (t.by && !t.by.f) A.pulse(t.by.i, 0.5, 35); A.hud.say(on ? (t.load ? 'Open. Tip it over to pour ' + t.load.length + ' out' : 'Open. Drop ore in at the top') : 'Shut. Nothing falls out', 2200); }
    // B with a backpack in your hand. True if there was one
    flap() { for (const i of [1, 0]) { const t = this.h[i]; if (t && t.type === 'pack') { this.lift(t, !t.open); return true; } } return false; }
    take(i, t, quiet) {
      const by = { f: null, i }, [bp, bq] = this.bone(by), sg = this.app.rig.sides[i].sg, iq = M.qconj(bq); t.worn = null; t.by = by; t.own = null; t.ver++; t.asleep = true; t.arm = 0; t.sprung = false; this.h[i] = t; this.hist[i] = []; this.kit();
      by.p0 = M.qrot(iq, M.sub(t.p, bp)); by.q0 = M.qmul(iq, t.q); by.t = 0; this.seat(t, by, sg); this.app.pulse(i, 0.55, 30); if (!quiet) this.app.at('pickup', t.p, 0.75, rnd(0.97, 1.04)); this.tell('g', t.id, t.ver, i, by.p.map(I3), by.q.map(I2)); if (this.app.shop) this.app.shop.took(t);
      if (t.type === 'dyn') this.say('dyn', 'Press B to light it, then throw it', 5000); else if (t.type === 'trap') this.say('trap', 'Put it flat on the floor and step back', 5000); else if (t.type === 'pick') this.say('pick', 'Swing it at the ore in the caves', 5000); else if (t.type === 'pack') this.say('pack', 'B opens and shuts it. Let go of it behind your shoulders to wear it', 6500); else if (t.D.worth) this.say('worth', t.D.n + ': ' + t.D.worth + ' Ambers at a recycler', 4500);
    }
    // tools go into the fist the right way round; anything else is held by the part you took hold of
    seat(t, by, sg) {
      if (t.type === 'pick' || t.type === 'dyn') { by.q = t.type === 'pick' ? M.qmul(TOOLQ, M.qyaw(Math.PI)) : TOOLQ; by.p = M.sub(FIST(sg), M.qrot(TOOLQ, [0, t.type === 'pick' ? V.PICKGRIP : -0.03, 0])); return; }
      if (t.type === 'pack') { by.q = PACKQ; by.p = M.sub(PALM(sg), M.qrot(PACKQ, SIDE(sg))); return; } // by its side, upright, its front towards you
      by.q = by.q0; const palm = PALM(sg), iq = M.qconj(by.q); let b = null, bd = 9; for (const c of t.L.balls) { const w = M.add(by.p0, M.qrot(by.q, c)), d = M.dist(w, palm) - c[3]; if (d < bd) { bd = d; b = c; } } void iq; const c = M.add([-sg * Math.min(0.03, b[3] * 0.85), 0, 0], palm); by.p = M.sub(c, M.qrot(by.q, b));
    }
    // open the hand: it flies on as fast as it was moving
    let(i, dead) {
      const t = this.h[i]; if (!t) return; this.h[i] = null; const H = this.hist[i], L = t.L; t.by = null; t.ver++; t.wake(); L.vx = L.vy = L.vz = L.wx = L.wy = L.wz = 0; const n = H.length; if (n > 1 && !dead) { const a = H[Math.max(0, n - 5)], b = H[n - 1], T = Math.max(b.t - a.t, 0.012), k = 1.12 / T; L.vx = (b.p[0] - a.p[0]) * k; L.vy = (b.p[1] - a.p[1]) * k; L.vz = (b.p[2] - a.p[2]) * k; const v = Math.hypot(L.vx, L.vy, L.vz), m = 11; if (v > m) { L.vx *= m / v; L.vy *= m / v; L.vz *= m / v; } let d = M.qmul(b.q, M.qconj(a.q)); if (d[3] < 0) d = d.map((x) => -x); const s = Math.min(2 / T, 40); L.wx = d[0] * s; L.wy = d[1] * s; L.wz = d[2] * s; }
      t.flew = 0; t.spot = null; t.good = this.app.loco.handW[i].slice(); t.fast = Math.hypot(L.vx, L.vy, L.vz); if (this.stow(t, i)) return; this.outOfWall(t, i); if (t.type === 'pack' && t.up > 0.8 && t.fast < 1 && this.w.sphereCast(t.p, M.add(t.p, [0, -0.32, 0]), 0.03).hit) { const f = M.qrot(t.q, [0, 0, 1]); t.put(t.p, M.qyaw(Math.atan2(f[0], f[2]))); L.wx = L.wy = L.wz = 0; } this.clearOf(t); this.kit(); this.tell('r', ...this.pack(t).slice(0, 1), t.ver, ...this.pack(t).slice(3, 10), [L.vx, L.vy, L.vz, L.wx, L.wy, L.wz].map(I2)); if (t.fast > 3.2) this.app.at('whoosh', t.p, 0.25, 1.25);
    }
    // never lost inside a wall your hand went through
    outOfWall(t, i) { const W = this.w, p = t.p; if (W.dist(p[0], p[1], p[2]) < 0.02) { const c = W.sphereCast(this.app.loco.handW[i], p, 0.02); if (c.hit) t.put(c.pos); } const o = W.pushOut(t.p, 0.03); if (M.len(o) > 1e-4) t.put(M.add(t.p, o)); }
    // and not halfway into the floor either, or it would jump out of it
    clearOf(t) { const W = this.w, L = t.L; for (let k = 0; k < 5; k++) { let deep = -0.0004, n = null; for (const b of L.balls) { const r = M.qrot(t.q, b), x = L.x + r[0], y = L.y + r[1], z = L.z + r[2], d = W.dist(x, y, z) - b[3]; if (d < deep) { deep = d; n = W.normal(W.near, x, y, z).slice(); } } if (!n) return; L.x -= n[0] * deep; L.y -= n[1] * deep; L.z -= n[2] * deep; t.dirty = true; } }
    // letting go behind your shoulders: a backpack goes on, ore goes into it
    stow(t, i) {
      const A = this.app, B = this.backOf('me'); if (!B) return false; const L = A.loco, f = M.qrot(M.qyaw(M.yawOf(A.headWQ)), [0, 0, -1]), d = M.sub(t.p, L.headW), behind = M.dot(d, f), h = A.handWQ ? L.handW[i] : t.p, worn = this.all.find((x) => x.worn === 'me');
      if (t.type === 'pack' && !worn && M.dist(t.p, B[0]) < 0.36 && behind < 0.03 && t.fast < 3.2) { t.worn = 'me'; t.own = null; t.asleep = true; if (t.open) { t.open = false; this.tell('k', t.id, 0); } A.pulse(i, 0.8, 60); A.at('fabric', t.p, 0.6, 0.9); this.tell('w', t.id, t.ver); this.kit(); A.hud.say('Backpack on. Let go of ore behind you to store it', 5000); return true; }
      if (!t.D.ore || t.fast > 3.2) return false; const back = worn && (M.dist(t.p, B[0]) < 0.32 || M.dist(h, B[0]) < 0.30) && behind < 0.02, near = back ? worn : this.all.find((x) => x.type === 'pack' && x.own === null && !x.worn && (!x.by || !x.by.f) && (this.mouth(x, t.p) || this.mouth(x, h))); if (!near) return false;
      if (!back && !near.open) { A.hud.say('The backpack is shut. Press B with it in your hand', 2600); return false; } if (near.load.length >= HOLDS) { A.hud.say('Your backpack is full', 2200); return false; }
      this.fill(near, t); A.pulse(i, 0.7, 40); return true;
    }
    fill(b, t) { const A = this.app; b.load += t.D.ore; b.peek = 0.55; this.remove(t, 3); this.tell('b', b.id, b.load); this.kit(); A.at('stash', b.p, 0.8, rnd(0.97, 1.03)); if (M.dist(b.p, A.loco.headW) < 3) A.hud.say(t.D.n + ' stored: ' + b.load.length + ' of ' + HOLDS, 1800); }
    // ore that drops into a backpack standing open stays in it
    caught(t) { if (!t.D.ore || t.L.vy > 0.1) return; for (const b of this.list.values()) { if (b.type !== 'pack' || !b.open || b.own !== null || b.worn || (b.by && b.by.f) || b.up < 0.4 || b.load.length >= HOLDS) continue; const d = M.qrot(M.qconj(b.q), M.sub(t.p, b.p)); if (Math.abs(d[0]) < 0.10 && Math.abs(d[2]) < 0.055 && d[1] > -0.05 && d[1] < 0.15) { this.fill(b, t); return; } } }
    // everything you carry falls: caught, or dead
    dropAll(all) { for (let i = 0; i < 2; i++) if (this.h[i]) this.let(i, 1); if (all) for (const t of this.all) if (t.worn === 'me') { t.worn = null; t.ver++; t.wake(); t.L.vx = t.L.vy = t.L.vz = 0; this.tell('r', t.id, t.ver, ...this.pack(t).slice(3, 10), [0, 0, 0, 1, 0, 1].map(I2)); this.kit(); } }
    // what you wear, and the bought things in your hands, are still yours next time
    kit() { const A = this.app, t = this.all.find((x) => x.worn === 'me'), held = this.h.filter((x) => x && x.D.price && !x.lit).map((x) => x.type + (x.load ? ':' + x.load : '')); const pack = t ? t.load || '-' : ''; if (A.me_.pack === pack && String(A.me_.held || '') === String(held)) return; A.me_.pack = pack; A.me_.held = held; A.saveMe(); }
    wear() { const me = this.app.me_, s = me.pack, H = Array.isArray(me.held) ? me.held.slice(0, 2) : [], clean = (l) => String(l || '').replace(/[^a-f]/g, '').slice(0, HOLDS); if (s && !this.all.some((t) => t.worn === 'me')) { const B = this.backOf('me'), t = this.add('pack', B[0], B[1], { load: clean(s), still: 1 }); t.worn = 'me'; this.tell('w', t.id, t.ver); } const L = this.app.loco, f = M.qrot(M.qyaw(M.yawOf(this.app.headWQ || [0, 0, 0, 1])), [0, 0, -1]); H.forEach((k, i) => { const [type, l] = String(k).split(':'); if (ITEMS[type] && ITEMS[type].price) this.add(type, [L.headW[0] + f[0] * 0.55 + f[2] * (i - 0.5) * 0.5, Math.max(0.25, L.headW[1] - 0.25), L.headW[2] + f[2] * 0.55 - f[0] * (i - 0.5) * 0.5], null, { load: clean(l) }); }); }

    // ---------- every frame
    update(dt) {
      const app = this.app; this.clock = (this.clock || 0) + dt; if (this.due_ && app.vr && app.me && app.me.posed && app.loco.ready) { this.due_ = false; this.wear(); } for (const t of this.list.values()) { t.age += t.free ? dt : 0; if (t.type === 'trap') this.hinge(t, dt); else if (t.type === 'pack') { t.peek = Math.max(0, t.peek - dt); t.lid = swing(t.lid, t.open ? WIDE : t.peek > 0 ? 0.9 : 0, dt); } }
      // in a hand or on a back
      for (const t of this.list.values()) {
        if (t.by) { const by = t.by, f = by.f; if (f && (f.dead || !f.body || !f.body.posed || !f.on)) { if (f.dead) t.by = null; continue; } const [bp, bq] = this.bone(by); by.t = Math.min(1, by.t + dt / 0.11); const w = by.t * by.t * (3 - 2 * by.t), p = w < 1 ? M.lerp(by.p0, by.p, w) : by.p, q = w < 1 ? M.qslerp(by.q0, by.q, w) : by.q; t.put(M.add(bp, M.qrot(bq, p)), M.qmul(bq, q)); if (t.type === 'pack') { t.level = t.up; if (t.lid > 0) { const g = SIDE((f ? f.rig : app.rig).sides[by.i].sg), a = t.q, b = M.qmul(a, M.qaxis([1, 0, 0], (0.5 * t.lid) / WIDE)); t.put(M.sub(M.add(t.p, M.qrot(a, g)), M.qrot(b, g)), b); } } /* an open one leans over, so that whoever holds it can see into it */ if (!f) { const H = this.hist[by.i]; H.push({ t: this.clock, p: t.p, q: t.q }); if (H.length > 7) H.shift(); } }
        else if (t.worn) { const B = this.backOf(t.worn); if (B) t.put(B[0], B[1]); else if (t.worn !== 'me' && t.worn.dead) t.worn = null; }
      }
      const go = []; for (const t of this.list.values()) if (t.free && !t.asleep) go.push(t); if (go.length) this.move(go, dt); this.pour(dt); if (this.mine) this.keep(dt); this.heal(dt); this.hide();
    }
    // falling, bouncing, rolling, coming to rest
    move(L, dt, quiet) {
      const ph = this.app.ph, h = dt / SUB; for (const t of L) { const b = t.L; t.v0 = [b.vx, b.vy, b.vz]; b.touch = false; ph.contacts(b, dt); b.vf = Math.hypot(b.vx, b.vy, b.vz); }
      for (let i = 0; i < SUB; i++) for (const t of L) { const b = t.L, ih = 1 / h; b.px = b.x; b.py = b.y; b.pz = b.z; b.ax = b.qx; b.ay = b.qy; b.az = b.qz; b.aw = b.qw; b.vy -= G * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h; b.turn(b.wx * h, b.wy * h, b.wz * h); ph.collide(b, h); b.vx = (b.x - b.px) * ih; b.vy = (b.y - b.py) * ih; b.vz = (b.z - b.pz) * ih; const x = b.qw * -b.ax + b.qx * b.aw + b.qy * -b.az - b.qz * -b.ay, y = b.qw * -b.ay + b.qy * b.aw + b.qz * -b.ax - b.qx * -b.az, z = b.qw * -b.az + b.qz * b.aw + b.qx * -b.ay - b.qy * -b.ax, w = b.qw * b.aw + b.qx * b.ax + b.qy * b.ay + b.qz * b.az, s = (w < 0 ? -2 : 2) * ih; b.wx = x * s; b.wy = y * s; b.wz = z * s; const k = b.touch ? 1 - 5 * h : 1 - 0.4 * h, c = 60 / Math.max(60, Math.hypot(b.wx, b.wy, b.wz)); b.wx *= k * c; b.wy *= k * c; b.wz *= k * c; }
      for (const t of L) {
        const b = t.L; t.dirty = true; t.flew = (t.flew || 0) + dt; if (!(b.y > -4) || !isFinite(b.x + b.z)) { t.put([this.w.spawn[0], 0.5, this.w.spawn[2]]); b.vx = b.vy = b.vz = 0; continue; }
        // a bounce off whatever it ran into
        if (b.touch) { let n = null, m = 0; for (const c of b.hit) { const v = t.v0[0] * c.n[0] + t.v0[1] * c.n[1] + t.v0[2] * c.n[2]; if (v < m) { m = v; n = c; } } if (n && m < -0.9) { const e = Math.min(0.34, 0.12 + 0.05 / t.D.m), now = b.vx * n.n[0] + b.vy * n.n[1] + b.vz * n.n[2]; if (now < -m * e) { const a = -m * e - now; b.vx += n.n[0] * a; b.vy += n.n[1] * a; b.vz += n.n[2] * a; } if (!quiet) this.landed(t, -m, n); } }
        let still = false; if (!quiet && t.flew > 4 && t.own === null) { t.flew -= 1.5; still = !!t.spot && M.dist(t.spot, t.p) < 0.045; t.spot = t.p; if (this.w.dist(b.x, b.y, b.z) < -0.012) { still = false; const s = t.good || this.w.spawn; t.put([s[0] + rnd(-0.03, 0.03), s[1] + 0.05, s[2] + rnd(-0.03, 0.03)]); b.vx = b.vy = b.vz = b.wx = b.wy = b.wz = 0; } } const v = Math.hypot(b.vx, b.vy, b.vz), w = Math.hypot(b.wx, b.wy, b.wz); t.idle = b.touch && v < 0.07 && w < 0.9 ? t.idle + dt : 0; if (t.idle > 0.2 && t.D.tall && Math.abs(t.up) > 0.6) { b.wx += rnd(-2.5, 2.5); b.wz += rnd(-2.5, 2.5); t.idle = 0; } // nothing long and thin stays standing on its end
        if (still || t.idle > 0.35 || (quiet && t.idle > 0.15)) { t.asleep = true; b.vx = b.vy = b.vz = b.wx = b.wy = b.wz = 0; if (!quiet && t.own === null) this.tell('z', t.id, t.ver, ...this.pack(t).slice(3, 10)); }
      }
      if (quiet) return; const H = this.app.harm; if (H) for (const t of L) if (t.type === 'egg' && !t.dead && t.free) H.flying(t, dt); for (const t of L) if (!t.dead && t.own === null && t.free) { this.caught(t); if (!t.dead && this.app.shop) this.app.shop.fed(t); }
    }
    // something hit something: the sound of both, and anything that is listening has heard it
    landed(t, v, c) {
      const app = this.app, now = app.gfx.time, p = t.p; if (t.type === 'egg' && app.harm) { if (v > 1.7 && t.own === null) app.harm.crack(t, c); return; } if (now - (t.rang || 0) < 0.09) return; t.rang = now; const near = M.dist(p, app.loco.headW), k = M.clamp((v - 0.5) / 5, 0.05, 1) * M.clamp(0.45 + t.D.m * 0.35, 0.4, 1); if (near < 16) app.at(t.D.snd === 'wood' ? (Math.random() < 0.5 ? 'wood' : 'wood2') : t.D.snd === 'stone' ? 'stone2' : t.D.snd, p, k, M.clamp(1.5 - t.D.m * 0.3, 0.85, 1.6) * rnd(0.94, 1.06));
      if (this.mine && v > 1.8 && app.vr && !app.noises.some((n) => n.thing)) app.noises.push({ pos: [p[0], Math.max(0.3, p[1]), p[2]], loud: Math.min(4.2, v * (0.35 + 0.4 * t.D.m)), thing: 1 });
    }
    // tipped over while it stands open, a backpack empties. Shut, it keeps everything
    pour(dt) { for (let i = 0; i < 2; i++) { const t = this.h[i]; if (!t || t.type !== 'pack' || !t.load || !t.open) continue; if (t.level > -0.25 || (this.app.shop && this.app.shop.over(t.p))) { this.pourT = 0; continue; } this.pourT += dt; if (this.pourT < 0.28) continue; this.pourT -= 0.12; const c = t.load[t.load.length - 1]; t.load = t.load.slice(0, -1); this.tell('b', t.id, t.load); const q = t.q, p = M.add(t.p, M.qrot(q, [rnd(-0.05, 0.05), 0.19, rnd(-0.02, 0.02)])); this.add(ORES[c], p, null, { v: [rnd(-0.4, 0.4), -0.4, rnd(-0.4, 0.4)] }); this.app.at('stash', p, 0.45, rnd(1.1, 1.3)); this.app.pulse(i, 0.3, 20); } }
    // jaws: open while the trap is live, shut otherwise
    hinge(t, dt) { const want = t.arm > 0 && !t.sprung ? 1 - Math.min(1, t.arm / 1.6) : 1; t.jaw += M.clamp(want - t.jaw, -dt * 1.4, dt * 22); }

    // ---------- the one who runs the room keeps scrap about and clears away what nobody wants
    keep(dt) {
      this.next -= dt; if (this.next > 0) return; this.next = 1.5; const S = this.all.filter((t) => SCRAP[t.type]); const out = S.filter((t) => t.free && t.asleep && !['lobby', 'caves', 'cave mouth'].includes(this.w.zone(t.p))).length; this.due = this.due || []; const now = this.app.gfx.time; if (out + this.due.length < FULLW && S.length + this.due.length < FULLW * 2.2) this.due.push(now + rnd(15, 45)); while (this.due.length && this.due[0] < now) { this.due.shift(); const have = {}; for (const t of S) have[t.type] = (have[t.type] || 0) + 1; const k = Object.keys(SCRAP).sort((a, b) => (have[a] || 0) / SCRAP[a] - (have[b] || 0) / SCRAP[b])[0]; this.scatter(k, true); }
      const old = this.all.filter((t) => t.free && t.D.life && t.age > t.D.life && !t.lit && !(t.arm > 0)); for (const t of old.slice(0, 2)) this.remove(t); const rest = this.all.filter((t) => t.free && !SCRAP[t.type]); if (rest.length > 90) { rest.sort((a, b) => b.age * (b.D.price > 50 ? 0.2 : 1) - a.age * (a.D.price > 50 ? 0.2 : 1)); this.remove(rest[0]); }
    }
    // now and then say where one of yours is, so that nobody keeps a ghost
    heal(dt) { if (!this.app.net || !this.app.net.link || !this.app.net.count) return; this.sayT -= dt; if (this.sayT > 0) return; this.sayT = 0.9; const L = this.all.filter((t) => t.own === null && t.free && t.asleep); if (!L.length) return; this.turn = (this.turn + 1) % L.length; this.tell('H', ...this.pack(L[this.turn])); }
    // behind a wall: not drawn
    hide() { const A = this.app, at = A.loco.headW, L = this.all, n = L.length, now = A.gfx.time; for (let k = 0; k < Math.min(6, n); k++) { this.hi = ((this.hi || 0) + 1) % n; const t = L[this.hi], p = t.p, d = M.dist(p, at); if (d < 5 || t.by || t.worn) { t.shut = false; continue; } const s = d < 26 && this.w.sees(at, [p[0], p[1] + 0.10, p[2]]); if (s) t.seenT = now; t.shut = !s && now - (t.seenT || -9) > 0.5; } }

    // ---------- what to draw
    props(out) {
      const at = this.app.loco.headW, K = this.models; for (const t of this.list.values()) { const p = t.L, d = Math.hypot(p.x - at[0], p.y - at[1], p.z - at[2]); if (t.shut || d > 26 || d * 0.0035 > t.D.r) continue; const m = t.m(); out.push({ mesh: K.get(t.type, t.lid > 0 ? d * 0.4 : d), m, r: t.D.r + 0.05 }); if (t.type === 'trap') this.jaws(out, t.p, t.q, 1, t.jaw, d); else if (t.type === 'pack') this.lid(out, t.p, t.q, 1, t.lid, t.load, t.lid > 0 ? d * 0.4 : d); } return out;
    }

    // the two halves of a trap, shut: 1, open: 0
    jaws(out, p, q, s, shut, d) { for (const k of [0, 1]) out.push({ mesh: this.models.get('jaw' + k, d), m: M.m4compose(M.add(p, M.qrot(q, M.scale(V.MODELS.jaw0.at, s))), M.qmul(q, M.qaxis([1, 0, 0], (k ? -1.33 : 1.33) * shut)), s), r: 0.25 * s }); }
    // a backpack's lid, tipped back by so many radians, and what lies on top of the pile inside if you can see it
    lid(out, p, q, s, open, load, d = 0) { out.push({ mesh: this.models.get('flap', d), m: M.m4compose(M.add(p, M.qrot(q, M.scale(V.HINGE, s))), M.qmul(q, M.qaxis([1, 0, 0], -open)), s), r: 0.24 * s }); if (open < 0.25 || !load || d > 2.4) return; let h = 0; for (let i = 0; i < load.length; i++) { const c = load[i]; h += BULK[c]; if (i < load.length - 9) continue; const b = bed(c, i), at = [b.x, Math.max(b.low, -0.155 + 0.245 * (1 - Math.exp(-h / 0.20))), b.z]; out.push({ mesh: this.models.get(ORES[c], d), m: M.m4compose(M.add(p, M.qrot(q, M.scale(at, s))), M.qmul(q, b.q), s * b.s), r: 0.08 }); } }

    // ---------- said by another player
    heard(f, [op, ...a]) {
      const A = this.app, t = this.list.get(a[0]), mine = t && t.own === null; switch (op) {
        case '+': { const n = this.read(f.id, a); if (n) n.flew = 0; break; }
        case 'W': for (const e of a[0]) { const n = this.read(e[11] === A.net.id ? null : e[11] || f.id, e.slice(0, 11)); if (!n) continue; n.asleep = !e[12]; const who = e[13] === A.net.num ? null : [...A.net.list.values()].find((x) => x.num === e[13]); if (e[14] === 2 && who) n.worn = who; else if (e[14] !== undefined && e[14] < 2 && who) { n.by = { f: who, i: e[14], p0: e[15].map((v) => v / 1000), q0: e[16].map((v) => v / 100), p: e[15].map((v) => v / 1000), q: M.qnorm(e[16].map((v) => v / 100)), t: 1 }; } if (e[17]) n.arm = e[17]; if (e[18]) n.sprung = true; } break;
        case 'g': { if (!t) { this.tell('?', a[0]); return; } const [, ver, i, p, q] = a; if (mine && t.by && !t.by.f && (t.ver > ver || (t.ver === ver && A.net.id < f.id))) { this.tell('g', t.id, t.ver, t.by.i, t.by.p.map(I3), t.by.q.map(I2)); return; } for (let k = 0; k < 2; k++) if (this.h[k] === t) this.h[k] = null; if (t.worn === 'me') { t.worn = null; this.kit(); } t.ver = ver; t.own = f.id; t.worn = null; t.asleep = true; t.arm = 0; t.sprung = false; const to = { f, i: i ? 1 : 0, p: p.map((v) => v / 1000), q: M.qnorm(q.map((v) => v / 100)), t: 0 }, bn = f.on && f.body.posed ? this.bone(to) : null; if (bn) { const iq = M.qconj(bn[1]); to.p0 = M.qrot(iq, M.sub(t.p, bn[0])); to.q0 = M.qmul(iq, t.q); } else { to.p0 = to.p; to.q0 = to.q; to.t = 1; } t.by = to; break; }
        case 'r': { if (!t) { this.tell('?', a[0]); return; } const [, ver, x, y, z, q0, q1, q2, q3, v] = a; if (ver < t.ver) return; t.ver = ver; t.own = f.id; t.by = t.worn = null; t.put([x / 1000, y / 1000, z / 1000], M.qnorm([q0 / 100, q1 / 100, q2 / 100, q3 / 100 || 0.001])); const L = t.L; [L.vx, L.vy, L.vz, L.wx, L.wy, L.wz] = v.map((k) => k / 100); t.flew = 0; t.wake(); break; }
        case 'z': case 'H': { if (op === 'H') { if (this.gone.has(a[0])) { this.tell('-', a[0], 0); return; } if (!t) { const n = this.read(f.id, a); if (n) n.asleep = true; return; } a = [a[0], ...a.slice(2)]; } if (!t || (mine && a[1] <= t.ver) || a[1] < t.ver || (t.by && a[1] === t.ver)) return; t.ver = a[1]; t.own = f.id; t.by = t.worn = null; const p = [a[2] / 1000, a[3] / 1000, a[4] / 1000]; if (M.dist(p, t.p) > 0.004 || op === 'z') { t.put(p, M.qnorm([a[5] / 100, a[6] / 100, a[7] / 100, a[8] / 100 || 0.001])); } t.asleep = true; if (op === 'H' && t.type === 'pack') this.stock(t, a[9]); break; }
        case '-': if (t) { if (a[1] === 1 && A.shop) A.shop.ate(t); this.remove(t, a[1], true); } else this.gone.add(a[0]); break;
        case '?': if (t && t.own === null) { this.tell('+', ...this.pack(t), 0); if (t.by && !t.by.f) this.tell('g', t.id, t.ver, t.by.i, t.by.p.map(I3), t.by.q.map(I2)); if (t.worn === 'me') this.tell('w', t.id, t.ver); } else if (this.gone.has(a[0])) this.tell('-', a[0], 0); break;
        case 'w': if (!t) { this.tell('?', a[0]); return; } if (a[1] < t.ver) return; t.ver = a[1]; t.own = f.id; t.by = null; t.worn = f; t.asleep = true; break;
        case 'b': if (t) { const l = String(a[1] || '').replace(/[^a-f]/g, '').slice(0, HOLDS); if (l.length > t.load.length) t.peek = 0.55; t.load = l; if (M.dist(t.p, A.loco.headW) < 9) A.at('stash', t.p, 0.45, 1); } break;
        case 'k': if (t) { t.open = !!a[1]; if (M.dist(t.p, A.loco.headW) < 9) A.at('fabric', t.p, 0.45, 1.1); } break;
        case 'f': f.torch = !!a[0]; if (M.dist(f.head, A.loco.headW) < 8) A.at('key', f.head, 0.4, 0.8); break;
        default: if (A.harm && A.harm.heard(f, op, a, t)) return; if (A.mine && A.mine.heard(f, op, a)) return; if (A.shop) A.shop.heard(f, op, a, t);
      }
    }
    // all of it, for someone who has just come in
    world() { const N = this.app.net, e = (t) => { const o = [...this.pack(t), t.own || N.id, t.asleep ? 0 : 1], by = t.by; if (by) o.push(by.f ? by.f.num : N.num, by.i, by.p.map(I3), by.q.map(I2)); else if (t.worn) o.push(t.worn === 'me' ? N.num : t.worn.num, 2, 0, 0); else o.push(0, 9, 0, 0); if (t.arm > 0 || t.sprung) o.push(+t.arm.toFixed(1), t.sprung ? 1 : 0); return o; }; const L = this.all.map(e); for (let i = 0; i < L.length; i += 7) N.post(['T', 'W', L.slice(i, i + 7)]); if (this.app.mine) this.app.mine.world(); }
    // what a player who left was looking after falls to the one who runs the room
    orphans(id) { const N = this.app.net; for (const t of this.list.values()) { const off = (t.by && t.by.f && (id === null || t.by.f.id === id || t.by.f.dead)) || (t.worn && t.worn !== 'me' && (id === null || t.worn.id === id || t.worn.dead)); if (off) { t.by = t.worn = null; } if (t.own !== null && (id === null || t.own === id || !N.list.has(t.own))) { if (this.mine) { t.own = null; t.ver++; if (t.free) t.wake(); } else t.own = N.host_; } } }
    // somebody else runs the room now: only what you carry comes along
    follow() { const K = this.clear(true); for (const t of K) { t.own = null; this.tell('+', ...this.pack(t), 0); if (t.by) this.tell('g', t.id, t.ver, t.by.i, t.by.p.map(I3), t.by.q.map(I2)); else this.tell('w', t.id, t.ver); } if (this.app.mine) this.app.mine.clear(); }
    hello() { for (const t of this.all) if (t.own === null && !this.mine) { this.tell('+', ...this.pack(t), 0); if (t.by && !t.by.f) this.tell('g', t.id, t.ver, t.by.i, t.by.p.map(I3), t.by.q.map(I2)); if (t.worn === 'me') this.tell('w', t.id, t.ver); } if (this.app.torch) this.tell('f', 1); }
  }
  V.Things = Things; V.Thing = Thing;
})(globalThis.V || (globalThis.V = {}));

// ===== harm.js =====
// What the shop sells that can hurt: eggs, dynamite and beartraps, and the smoke, fire and splinters that go with them.
// The one who threw or lit a thing says what it hit; everybody works out for themselves what it did to them, and the one
// who runs the stand-ins does it for those.
(function (V) {
  'use strict';
  const M = V.m, P = V.PART, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0], I3 = (x) => Math.round(x * 1000), I2 = (x) => Math.round(x * 100);
  const FUSE = 4, KILL = 3.4, SET = 2, BITE = 0.15; // seconds a fuse burns, how near is too near, seconds until a trap is live, how close to its middle a hand has to land
  const HEAD = [P.HEADL, P.HEADR, P.JAWL, P.JAWR, P.EARL, P.EARR, P.EYEL, P.EYER], LEFT = [P.HDL, P.FIL, P.FML, P.FTL], RIGHT = [P.HDR, P.FIR, P.FMR, P.FTR];
  const ALL = [2, 3, 0, 1, 4, 5, 6, 7, 15, 16, 17]; // everything that comes off in a blast, the big ones first
  const CORD = [[0.0004, 0.0900, 0], [0.0035, 0.0998, -0.0008], [0.0071, 0.1096, -0.0027], [0.0118, 0.1178, -0.0034], [0.0191, 0.1248, -0.0023], [0.0252, 0.1263, -0.0016]]; // the fuse, from the stick to its end
  const gone = (b, t) => b.st[t] === 2;

  class Harm {
    constructor(app) { this.app = app; this.puffs = []; this.bits = []; this.jobs = []; this.light = null; this.paint(app.gfx); }
    paint(G) {
      const mk = (f) => { const c = V.canvas(128, 128), x = c.getContext('2d'); f(x); return G.texture(c, { clamp: true }); }, R = M.rng(77), blob = (x, a, b, r, c0, c1) => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, c0); g.addColorStop(1, c1); x.fillStyle = g; x.fillRect(0, 0, 128, 128); };
      this.smoke = mk((x) => { for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = R() * 34; blob(x, 64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 12 + R() * 20, `rgba(${200 + R() * 55 | 0},${200 + R() * 55 | 0},${200 + R() * 55 | 0},.20)`, 'rgba(230,230,230,0)'); } });
      this.fire = mk((x) => { blob(x, 64, 64, 60, 'rgba(255,190,80,.55)', 'rgba(255,90,10,0)'); for (let i = 0; i < 18; i++) { const a = R() * 6.28, d = R() * 30; blob(x, 64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 8 + R() * 18, 'rgba(255,225,150,.34)', 'rgba(255,120,20,0)'); } blob(x, 64, 64, 26, 'rgba(255,255,235,.8)', 'rgba(255,220,140,0)'); });
      this.spark = mk((x) => { blob(x, 64, 64, 62, 'rgba(255,170,60,.45)', 'rgba(255,120,20,0)'); blob(x, 64, 64, 20, 'rgba(255,255,240,1)', 'rgba(255,220,140,0)'); });
    }
    tell(...e) { this.app.things.tell(...e); }
    body(id) { const N = this.app.net; return !id ? null : id === N.num ? this.app.me : N.body(id); }
    idOf(b) { return b === this.app.me ? this.app.net.num : b.friend ? b.friend.num : b.id; }
    // is it for me to say what happens to this body?
    ours(b) { return b === this.app.me || (!b.friend && !b.far); }
    later(t, f) { this.jobs.push({ t, f }); }

    // ---------- eggs
    // where on a body, if anywhere, a small ball touches: the part and the spot
    touch(b, p, r) { if (b.gone || b.fade > 0.5) return null; const m = b.mid; if (M.dist(p, m) > b.size + 0.25) return null; if (b.skip) return M.dist(p, [m[0], m[1], m[2]]) < 0.24 ? { k: P.CHEST, p } : null; let o = null, bd = r; const w = [0, 0, 0]; for (let k = 0; k < 22; k++) { if (!b.has[k]) continue; for (const c of V.Body.BALL[k]) { V.mat34.point(b.pm, k * 12, c, w); const d = M.dist(w, p) - c[3] * b.s; if (d < bd) { bd = d; o = { k, p: M.addScaled(w, M.norm(M.sub(p, w)), c[3] * b.s) }; } } } return o; }
    flying(t) {
      if (t.own !== null || t.flew < 0.04) return; const L = t.L, v = [L.vx, L.vy, L.vz], sp = M.len(v); if (sp < 1.2) return; const p = t.p, back = M.scale(v, -1 / sp);
      for (const b of this.app.ph.bodies) { if (b === this.app.me && t.flew < 0.35) continue; const h = this.touch(b, p, 0.034); if (!h) continue; let tear = -1; if (Math.random() < 0.10) { const L = (HEAD.includes(h.k) ? [16, 17, 18, 19] : LEFT.includes(h.k) ? [8, 9, 10] : RIGHT.includes(h.k) ? [11, 12, 13] : [16, 17, 18, 19, 8, 9, 10, 11, 12, 13]).filter((x) => b.st[x] === 0 && b.has[x < 14 ? [P.FIL, P.FML, P.FTL, P.FIR, P.FMR, P.FTR][x - 8] : [P.EARL, P.EARR, P.EYEL, P.EYER][x - 16]] && !(x < 11 ? gone(b, 2) || gone(b, 4) || gone(b, 6) : x < 14 ? gone(b, 3) || gone(b, 5) || gone(b, 7) : gone(b, 0))); if (L.length) tear = pick(L); }
        const id = this.idOf(b); this.tell('E', t.id, ...h.p.map(I3), ...back.map(I2), id, tear); this.app.things.remove(t, 2, true); this.egged(h.p, back, b, tear); return; }
    }
    // it broke on a wall or the floor
    crack(t, c) { const L = t.L, n = c.n, d = n[0] * L.x + n[1] * L.y + n[2] * L.z - c.c, p = M.addScaled(t.p, n, -d); this.tell('e', t.id, ...p.map(I3), ...n.map(I2)); this.app.things.remove(t, 2, true); this.splat(p, n); }
    noiseEgg(p) { const A = this.app; if (M.dist(p, A.loco.headW) < 18) A.at('egg', p, 0.95, rnd(0.95, 1.06)); }
    shells(p, n, k = 7) { for (let i = 0; i < k; i++) this.bit('shell', p, M.add(M.scale(n, rnd(0.4, 1.4)), [rnd(-0.9, 0.9), rnd(-0.2, 1.1), rnd(-0.9, 0.9)]), rnd(0.7, 1.3), rnd(5, 9)); }
    splat(p, n) { const ph = this.app.ph; ph.smear(p, n, rnd(0.095, 0.115), 1, (Math.random() * 3) | 0); if (Math.abs(n[1]) < 0.5) { ph.smear(M.add(p, [0, -0.055, 0]), n, 0.034, 1, 3); ph.smear(M.add(p, [0, -0.10, 0]), n, 0.022, 1, 3); } else for (let i = 0; i < 3; i++) ph.smear(M.add(p, [rnd(-0.12, 0.12), 0, rnd(-0.12, 0.12)]), n, rnd(0.012, 0.024), 1, 3); this.shells(p, n); this.noiseEgg(p); }
    egged(p, n, b, tear) {
      const A = this.app; this.shells(p, n); this.noiseEgg(p); if (!b) return; if (!b.skip) { b.splash(p, 0.072, 0.5, true); b.splash(p, 0.030, 1, true); for (let i = 1; i < 4; i++) b.splash([p[0] + rnd(-0.012, 0.012), p[1] - 0.028 * i, p[2] + rnd(-0.012, 0.012)], 0.030 - i * 0.004, 0.42, true); } if (b === A.me) A.buzz(0.6, 120);
      if (!this.ours(b)) return; const a = b.ape, live = b === A.me ? b.posed && !A.attack : a && !a.dead; if (a && !a.dead) { a.fear = Math.max(a.fear, 2.5); a.scare = M.add(p, M.scale(n, 2)); a.mouth = 1; a.chat('body', 0.8); }
      if (tear >= 0 && b.st[tear] === 0) { b.rip(tear); const l = b.side(tear, 1); if (l && !l.kin) l.kick(-n[0] * 1.5, 1.2, -n[2] * 1.5, rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)); if (b === A.me && live) { A.pull.clear(); A.hud.say('An egg knocked your ' + V.TEARNAMES[tear] + ' off', 3500); } }
    }

    // ---------- dynamite
    // B: light the one in your hand. True if there was one
    lightUp() { const T = this.app.things; for (const i of [1, 0]) { const t = T.h[i]; if (t && t.type === 'dyn' && !t.lit) { this.burn(t, FUSE); this.tell('l', t.id, I2(FUSE)); this.app.pulse(i, 1, 90); this.app.hud.say('Lit. Throw it!', 2200); T.kit(); return true; } } return false; }
    burn(t, s) { t.lit = s; this.app.at('hiss', t.p, 0.75, 1, 0, 0, { ref: 1.8, follow: () => (t.dead || !(t.lit > 0) ? null : t.p) }); } // the hiss goes where the stick goes, and stops with it
    fuse(t, dt) {
      const A = this.app, was = t.lit; t.lit -= dt; const u = M.clamp(t.lit / FUSE, 0, 1) * 4.999, p = (t.tip = M.add(t.p, M.qrot(t.q, M.lerp(CORD[u | 0], CORD[(u | 0) + 1], u % 1)))); if (M.dist(p, A.loco.headW) < 22) { this.puffs.push({ p, v: [0, 0, 0], t: 0, life: 0.05, a: rnd(0.06, 0.12), b: 0.05, c: [1, 1, 1], o: 1, add: 1, tex: this.spark, s: rnd(0, 6) }); for (let i = 0; i < 2; i++) this.puffs.push({ p, v: [rnd(-1, 1), rnd(-0.2, 1.3), rnd(-1, 1)], g: 5, t: 0, life: rnd(0.12, 0.3), a: rnd(0.008, 0.016), b: 0.004, c: [1, 0.9, 0.7], o: 1, add: 1, tex: this.spark, s: 0 }); if (Math.random() < dt * 14) this.puffs.push({ p, v: [0, 0.35, 0], t: 0, life: 1.1, a: 0.02, b: 0.10, c: [0.30, 0.29, 0.28], o: 0.30, tex: this.smoke, s: rnd(0, 6) }); }
      if (t.by && !t.by.f) { const n = t.lit < 1.2 ? 0.1 : 0.33; if (Math.floor(was / n) !== Math.floor(t.lit / n)) A.pulse(t.by.i, t.lit < 1.2 ? 0.9 : 0.4, 30); }
      if (this.app.things.mine) for (const a of A.apes.live) if (!a.far && !a.dead && M.dist(a.p, t.p) < 6.5 && (M.dist(a.p, t.p) < 2 || A.world.sees(a.head, p))) { a.afraid = Math.max(a.afraid || 0, 0.8); a.scarer = () => t.p; a.fear = Math.max(a.fear, 2); a.scare = t.p; }
      if (t.lit > 0) return; if (t.own === null) { const q = t.p; this.tell('x', t.id, ...q.map(I3)); A.things.remove(t, 2, true); this.blast(q); } else if (t.lit < -2.5) A.things.remove(t, 2, true);
    }
    // everyone who could see it go off, and is close
    blast(p) {
      const A = this.app, W = A.world, ph = A.ph, me = A.me, L = A.loco, from = [p[0], p[1] + 0.10, p[2]], o = W.pushOut(from, 0.08); M.add(from, o, from); const near = (q, r = KILL) => { const d = M.dist(from, q); return d < 0.9 || (d < r && W.sees(from, q, true)); }; this.show(p); const d = M.dist(p, L.headW); A.buzz(M.clamp(1.6 - d / 9, 0, 1), 420);
      A.noises.push({ pos: [p[0], 0.8, p[2]], loud: 9 });
      if (A.vr && me.posed && !A.attack && (near(L.headW) || near([L.headW[0], L.headW[1] - 0.3, L.headW[2]]))) { A.things.dropAll(true); A.hold.clear(); A.pull.clear(); A.panel.open = false; A.attack = new Blown(A, p); }
      for (const a of A.apes.live.slice()) if (!a.far && !a.dead && a.state !== 'caught' && (near([a.p[0], a.head ? a.head[1] : 0.5, a.p[2]]) || near([a.p[0], 0.3, a.p[2]]))) { if (a.body.skip) { a.body.skip = false; a.animate(0.016); a.body.kins(); a.body.follow(0); a.body.sync(0); } a.die(); this.shred(a.body, p); }
      for (const a of A.apes.dead) if (!a.far && !this.jobs.some((j) => j.b === a.body) && near([a.body.mid[0], a.body.mid[1] + 0.1, a.body.mid[2]], KILL * 0.85)) this.shred(a.body, p);
      for (const b of ph.bodies) { if (b.far || b.posed || b.gone) continue; let hit = false; for (const l of b.lumps) if (!l.kin && this.push(l, p, KILL * 1.5, 7, 1)) hit = true; if (hit) b.wake(); }
      if (A.mine) A.mine.blast(from, KILL);
      for (const t of A.things.all) { if (!t.free || t.own !== null) continue; const e = M.dist(t.p, p); if (e > KILL * 1.4) continue; if (t.type === 'dyn' && !t.lit && e < KILL) { this.burn(t, rnd(0.15, 0.5)); this.tell('l', t.id, I2(t.lit)); } if (t.type === 'trap' && t.arm >= SET) this.spring(t, 0, 0); t.wake(); this.push(t.L, p, KILL * 1.4, 7, 0.4 + t.D.m); t.ver++; t.flew = 0.1; A.things.tell('r', t.id, t.ver, ...A.things.pack(t).slice(3, 10), [t.L.vx, t.L.vy, t.L.vz, t.L.wx, t.L.wy, t.L.wz].map(I2)); }
      for (const m of A.monsters) if (!m.far && !m.busy && M.dist([m.p[0], 1, m.p[2]], p) < KILL * 1.8 && W.sees(from, [m.p[0], 1.1, m.p[2]], true)) { m.go('roam'); m.path = null; m.quarry = null; m.calm = 8; m.energy = 0; }
    }
    push(l, p, R, v, m) { const d = [l.x - p[0], l.y - p[1] + 0.25, l.z - p[2]], e = M.len(d) || 0.1; if (e > R) return false; const k = (v * (1 - e / R) + 1.2) / m / e; l.kick(d[0] * k, d[1] * k + rnd(0.5, 2), d[2] * k, rnd(-14, 14), rnd(-14, 14), rnd(-14, 14)); return true; }
    // every limb off, one or two a frame so that nothing stutters
    shred(b, p, list = ALL) { let k = 0; for (const t of list) if (b.st[t] < 2) this.jobs.push({ t: 0.012 * k++, b, f: () => { if (b.gone || b.st[t] === 2 || (t > 14 && gone(b, 0) && t < 15)) return; b.rip(t); for (const l of [b.side(t, 0), b.side(t, 1)]) if (l && !l.kin) this.push(l, p, KILL * 2, 3.2, 1); } }); }

    // ---------- beartraps
    trap(t, dt) {
      const A = this.app, W = A.world; if (!t.free || t.sprung) return; if (!t.asleep || t.up < 0.88 || !t.ver) { t.arm = 0; return; }
      // never where everyone comes back to life, nor on the counter of a shop
      if (t.arm === 0) { const S = W.spawn; if (Math.hypot(t.L.x - S[0], t.L.z - S[2]) < 2 || V.MACHINES.some((m) => m.tray && M.dist(m.tray, t.p) < 0.6)) { if (t.own === null && t.told !== t.ver) { t.told = t.ver; A.hud.say('It will not set here', 2500); } return; } const p = t.p; if (W.dist(p[0], p[1] + 0.01, p[2]) > 0.06 || W.normal(W.near, p[0], p[1] + 0.01, p[2])[1] < 0.82) return; if (t.own === null) A.things.say('armed', 'Step back. It is live in 2 seconds', 3000); }
      const was = t.arm; t.arm += dt; if (was < SET && t.arm >= SET) { A.at('metal', t.p, 0.45, 1.7); } if (t.arm < SET) return;
      const on = (h) => { const x = h[0] - t.L.x, z = h[2] - t.L.z, y = h[1] - t.L.y; return x * x + z * z < BITE * BITE && y > -0.06 && y < 0.115; }, me = A.me, L = A.loco;
      if (A.vr && me.posed && !A.attack && A.safeT > -3.5) { for (let k = 0; k < 2; k++) if (!me.st[2 + k] && !me.st[4 + k] && !me.st[6 + k] && on(L.handW[k])) return this.spring(t, A.net.num, k); if (L.crawl && Math.hypot(L.headW[0] - t.L.x, L.headW[2] - t.L.z) < 0.22) return this.spring(t, A.net.num, me.st[2] ? 1 : 0); }
      for (const a of A.apes.live) { if (a.far || a.dead || !a.body.posed || Math.abs(a.p[0] - t.L.x) > 1 || Math.abs(a.p[2] - t.L.z) > 1) continue; if (a.body.skip) { if (Math.hypot(a.p[0] - t.L.x, a.p[2] - t.L.z) < 0.2) return this.spring(t, a.id, Math.random() < 0.5 ? 0 : 1); continue; } for (let k = 0; k < 2; k++) if (a.arm(k) >= 1 && a.h[k].s >= 0.9 && on(a.h[k].p)) return this.spring(t, a.id, k); }
      for (const q of A.things.all) if (q !== t && q.free && !q.asleep && q.own === null && q.flew > 0.05 && on(q.p)) return this.spring(t, 0, 0);
    }
    spring(t, who, k) { this.tell('s', t.id, who, k); this.snap(t); if (t.own === null) { t.wake(); t.L.vy = 0.9; } const b = this.body(who); if (b && this.ours(b)) this.bite(b, k, t); }
    snap(t) { const A = this.app, p = t.p; t.sprung = true; t.arm = 0; A.at('metal', p, 1, 0.82); A.at('duct', p, 0.7, 1.3); if (A.things.mine) A.noises.push({ pos: [p[0], 0.4, p[2]], loud: 3.2 }); }
    bite(b, k, t) {
      const A = this.app, p = [t.L.x, t.L.y + 0.05, t.L.z]; A.at('crack', p, 1, 0.95); if (b === A.me) { if (A.attack || !b.posed) return; A.things.dropAll(true); A.hold.clear(); A.pull.clear(); A.panel.open = false; A.buzz(1, 400); A.attack = new Trapped(A, k, p); return; }
      const a = b.ape; if (!a || a.dead) return; if (b.skip) { b.skip = false; a.animate(0.016); b.kins(); b.follow(0); b.sync(0); } a.mouth = 1; if (b.st[4 + k] < 2 && !gone(b, 2 + k)) b.rip(4 + k); this.later(0.10, () => { if (b.gone) return; if (b.st[3 - k] < 2) b.rip(3 - k); }); this.later(0.24, () => { if (b.gone) return; a.die(); if (b.st[2 + k] < 2) b.rip(2 + k); });
    }

    // ---------- what flies about
    bit(k, p, v, s = 1, life = 6) { if (this.bits.length > 44) this.bits.shift(); this.bits.push({ k, p: p.slice(), v, q: M.qnorm([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]), w: M.norm([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]), r: rnd(6, 22), s, t: 0, life, m: new Float32Array(16) }); }
    // how much light there is somewhere, so that smoke and dust are neither glowing nor black
    lum(p) { const W = this.app.world, L = []; for (const l of W.lamps) { const d = M.dist(l.p, p); if (d < 9) L.push([l.pw / (0.7 + d * d), l]); } L.sort((a, b) => b[0] - a[0]); let s = 0; for (const [e, l] of L.slice(0, 4)) s += W.sees(p, l.p) ? e : e * 0.12; return M.clamp(0.20 + 0.62 * Math.sqrt(s) + (this.app.torch ? 0.12 : 0), 0.2, 1); }
    dust(p, n, c, k = 5, v = 0.7) { c = M.scale(c, 2.4 * this.lum(p)); for (let i = 0; i < k; i++) this.puffs.push({ p: M.add(p, [rnd(-0.03, 0.03), rnd(-0.03, 0.03), rnd(-0.03, 0.03)]), v: M.add(M.scale(n, rnd(0.2, v)), [rnd(-0.3, 0.3), rnd(-0.1, 0.35), rnd(-0.3, 0.3)]), dr: 3, t: 0, life: rnd(0.5, 1.2), a: rnd(0.03, 0.06), b: rnd(0.10, 0.20), c, o: rnd(0.16, 0.30), tex: this.smoke, s: rnd(0, 6) }); }
    show(p) {
      const A = this.app, F = (o) => this.puffs.push(Object.assign({ p: p.slice(), v: [0, 0, 0], t: 0, s: rnd(0, 6) }, o)), lum = this.lum([p[0], p[1] + 0.4, p[2]]); this.light = { p: [p[0], p[1] + 0.35, p[2]], t: 0 }; F({ life: 0.13, a: 3.4, b: 6.5, c: [1, 0.95, 0.85], o: 1, add: 1, tex: this.spark });
      for (let i = 0; i < 20; i++) { const d = M.norm([rnd(-1, 1), rnd(-0.1, 1), rnd(-1, 1)]); F({ p: M.addScaled(p, d, rnd(0.1, 0.5)), v: M.scale(d, rnd(3, 11)), dr: 6, life: rnd(0.28, 0.68), a: rnd(0.5, 0.9), b: rnd(1.3, 2.3), c: [1, rnd(0.65, 0.95), rnd(0.4, 0.7)], o: 0.95, add: 1, tex: this.fire }); }
      for (let i = 0; i < 20; i++) { const d = M.norm([rnd(-1, 1), rnd(0, 0.9), rnd(-1, 1)]); F({ p: M.addScaled(p, d, rnd(0.1, 0.6)), v: M.scale(d, rnd(1.4, 5)), up: 0.35, dr: 2.6, wait: rnd(0.05, 0.16), life: rnd(1.8, 4.2), a: rnd(0.5, 0.9), b: rnd(1.6, 2.9), c: M.scale([1, 0.95, 0.90], rnd(0.34, 0.52) * lum), o: rnd(0.55, 0.85), tex: this.smoke }); }
      for (let i = 0; i < 26; i++) F({ v: [rnd(-6, 6), rnd(0.5, 7), rnd(-6, 6)], g: 9.8, dr: 0.6, life: rnd(0.35, 0.95), a: rnd(0.012, 0.03), b: 0.004, c: [1, 0.85, 0.55], o: 1, add: 1, tex: this.spark }); for (let i = 0; i < 12; i++) this.bit('chip', M.add(p, [0, 0.05, 0]), [rnd(-4, 4), rnd(1, 6), rnd(-4, 4)], rnd(0.8, 2.6), 9);
      const f = A.ph.floorAt(p[0], p[1] + 0.05, p[2]); if (p[1] - f < 0.9) A.ph.smear([p[0], f + 0.002, p[2]], [0, 1, 0], rnd(1.0, 1.25), 2, 0); A.at('boom', p, 1.25, rnd(0.97, 1.03), 0, 0, { ref: 9 });
    }
    update(dt) {
      const A = this.app, W = A.world; for (const t of A.things.list.values()) { if (t.lit > 0 || t.lit < 0) this.fuse(t, dt); if (t.type === 'trap') this.trap(t, dt); }
      let n = 0; const J = this.jobs; this.jobs = []; for (const j of J) { j.t -= dt; if (j.t <= 0 && n < 2) { n++; j.f(); } else this.jobs.push(j); }
      for (const q of this.puffs) { if (q.wait > 0) { q.wait -= dt; continue; } q.t += dt; const d = Math.exp(-(q.dr || 0) * dt); q.v[0] *= d; q.v[1] = q.v[1] * d - (q.g || 0) * dt + (q.up || 0) * dt; q.v[2] *= d; q.p = M.addScaled(q.p, q.v, dt); } this.puffs = this.puffs.filter((q) => q.t < q.life); if (this.puffs.length > 220) this.puffs.splice(0, this.puffs.length - 220);
      for (const b of this.bits) { b.t += dt; if (b.done) continue; b.v[1] -= 9.8 * dt; const p = M.addScaled(b.p, b.v, dt), d = W.dist(p[0], p[1], p[2]); if (d < 0.004) { const n = W.normal(W.near, p[0], p[1], p[2]), into = M.dot(b.v, n); if (into < 0) { b.v = M.scale(M.addScaled(b.v, n, -1.3 * into), 0.55); if (M.len(b.v) < 0.35) b.done = true; } b.r *= 0.5; } else b.p = p; b.q = M.qmul(M.qaxis(b.w, b.r * dt), b.q); } this.bits = this.bits.filter((b) => b.t < b.life);
      const l = this.light; if (l) { l.t += dt; if (l.t > 0.7) this.light = null; }
    }
    // the flash lights up the room: it takes the place of the furthest flickering lamp
    glare(G) {
      const l = this.light; if (!l) { let b = null, bd = 9; for (const t of this.app.things.list.values()) if (t.lit > 0 && t.tip) { const d = M.dist(t.tip, this.app.loco.headW); if (d < bd) { bd = d; b = t; } } if (b) { const k = 0.34 + 0.22 * Math.random(); G.lampP.set([...M.add(b.tip, [0, 0.02, 0]), 2.6], 12); G.lampC.set([k, k * 0.62, k * 0.26], 9); } return; } // a burning fuse lights the hand that holds it
      const k = Math.exp(-l.t * 7) * 16; G.lampP.set([...l.p, 15], 12); G.lampC.set([k, k * 0.70, k * 0.40], 9); }
    draw(out, fx, headW, headQ) {
      const r = M.qrot(headQ, [1, 0, 0]), u = M.qrot(headQ, [0, 1, 0]); for (const b of this.bits) { if (M.dist(b.p, headW) > 9) continue; const s = b.s * Math.min(1, (b.life - b.t) * 2); out.push({ mesh: this.app.things.models.get(b.k), m: M.m4compose(b.p, b.q, s, b.m), r: 0.05 }); }
      const L = this.puffs.filter((q) => !(q.wait > 0)).map((q) => [M.dist(q.p, headW), q]).sort((a, b) => b[0] - a[0]); for (const [d, q] of L) { if (d > 45 || d < 0.06) continue; const e = q.t / q.life, k = q.add ? (1 - e) : Math.min(1, e * 8) * (1 - e), w = q.a + (q.b - q.a) * Math.sqrt(e), c = Math.cos(q.s + e * 0.5), s = Math.sin(q.s + e * 0.5); fx.push({ tex: q.tex, add: q.add, pos: q.p, right: M.add(M.scale(r, c), M.scale(u, s)), up: M.add(M.scale(u, c), M.scale(r, -s)), w, h: w, col: [q.c[0], q.c[1], q.c[2], q.o * k * M.smooth(0.05, 0.5, d + (q.add ? 0.5 : 0))] }); }
    }

    // ---------- said by another player
    heard(f, op, a, t) {
      const A = this.app, v3 = (i, k) => [a[i] / k, a[i + 1] / k, a[i + 2] / k]; switch (op) {
        case 'e': A.things.gone.add(a[0]); if (t) A.things.remove(t, 2, true); this.splat(v3(1, 1000), M.norm(v3(4, 100))); return true;
        case 'E': { A.things.gone.add(a[0]); if (t) A.things.remove(t, 2, true); const b = this.body(a[7]), p = v3(1, 1000), n = v3(4, 100); let at = p; if (b && !b.skip && M.dist(p, b.mid) < 1.5) { const h = this.touch(b, p, 0.6); if (h) at = h.p; } this.later(0, () => this.egged(at, n, b, a[8])); return true; }
        case 'l': if (t && !t.lit) this.burn(t, a[1] / 100); return true;
        case 'x': A.things.gone.add(a[0]); if (t) A.things.remove(t, 2, true); { const p = v3(1, 1000); this.later(0, () => this.blast(p)); } return true;
        case 's': { if (t && !t.sprung) this.snap(t); if (t && t.own === null) { t.wake(); t.L.vy = 0.9; } const b = this.body(a[1]); if (b) A.at('crack', b.mid, 1, 0.95); return true; }
        default: return false;
      }
    }
    clear() { this.puffs = []; this.bits = []; this.jobs = []; this.light = null; }
  }

  // ---------- your own end. Both are over in a moment
  class Death {
    constructor(app, text) { this.app = app; this.T = 0; this.done = false; this.you = true; this.m = null; this.fate = { live: false }; this.text = text; this.way = { name: 'trap', k: 0, w: { say: [text] } }; const b = (this.b = app.me); b.held = this; this.y0 = app.loco.rigPos[1]; }
    say() { return this.text; }
    base(dt, headL, sink) { const L = this.app.loco; if (sink) L.rigPos[1] = this.y0 - sink; L.toWorld(headL, L.headW); L.vel = [0, 0, 0]; L.jumped(headL); }
    end() { this.done = true; this.b.held = null; this.b.tough = 1; this.app.died(this); }
    apart() { return 0; }
  }
  class Blown extends Death {
    constructor(app, p) { super(app, 'You were blown to pieces'); const b = this.b; b.limp(0); b.alive = false; b.tough = 1; b.held = null; app.play('rip', 1); app.play('crack', 1); if (app.shout) app.shout(0); app.harm.shred(b, p); for (const l of b.lumps) if (!l.kin) app.harm.push(l, p, 9, 3, 1); }
    update(dt, headL) { this.T += dt; this.base(dt, headL); if (this.T > 1.9) this.end(); }
    dark() { return M.smooth(1.0, 1.75, this.T); }
  }
  class Trapped extends Death {
    constructor(app, k, p) { super(app, 'You stepped on a beartrap'); this.k = k; this.p = p; this.n = 0; const b = this.b; b.tough = 80; app.play('crack', 1); app.play('kill', 0.7); this.high = Math.max(0, app.loco.headW[1] - app.ph.floorAt(...app.loco.headW) - 0.2); if (b.st[4 + k] < 2 && !gone(b, 2 + k)) b.rip(4 + k); app.pulse(k, 1, 500); }
    update(dt, headL) {
      const { app, b, k } = this; this.T += dt; const off = (t) => { if (b.st[t] < 2) { b.rip(t); app.buzz(1, 160); } }; if (this.n === 0 && this.T > 0.16) { this.n = 1; off(2 + k); app.play('crack', 0.9, 0.9); } if (this.n === 1 && this.T > 0.34) { this.n = 2; b.alive = false; b.limp(0.35); b.held = null; } if (this.n === 2 && this.T > 0.46) { this.n = 3; off(3 - k); app.play('crack', 0.8, 0.85); }
      this.base(dt, headL, this.T > 0.34 ? this.high * M.smooth(0.34, 0.95, this.T) : 0); if (this.T > 2.1) this.end();
    }
    dark() { return M.smooth(1.25, 1.95, this.T); }
  }
  V.Harm = Harm; V.Blown = Blown; V.Trapped = Trapped;
})(globalThis.V || (globalThis.V = {}));

// ===== mine.js =====
// The ore in the caves. The one who runs the room decides what grows where; two good blows with a pickaxe for coal, four for
// bronze, 9 and 18 for a vein, and it breaks open: one gem, or four from a vein. Dynamite is worth four blows. Seven times in ten a small one, two in ten medium, one in ten large.
(function (V) {
  'use strict';
  const M = V.m, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0];
  const MANY = 30, HITS = [[2, 4], [9, 18]], BLAST = 4, KIND = ['coal', 'bron'], ODDS = [0.7, 0.9], DUST = [[0.09, 0.09, 0.095], [0.17, 0.13, 0.10]];
  const TIPS = [[0.200, 0.224, 0], [-0.238, 0.186, 0], [0.11, 0.252, 0], [-0.12, 0.236, 0], [0, 0.290, 0]], SIZE = [[0.155, 0.045], [0.305, 0.0]], ROOM = 0.7; // how big a lump is to the touch and how far it stands out; how far a vein stays from other ore
  class Mine {
    constructor(app) { this.app = app; this.spots = (app.world.oreSpots || []).map((o, i) => { const R = M.rng(900 + i), up = M.qfromUnit([0, 1, 0], o.n); return { i, p: o.p, n: o.n, prim: o.prim, q: M.qmul(up, M.qyaw(R() * 6.28)), kind: -1, big: 0, v: 0, hp: 0, jolt: 0, m: new Float32Array(16) }; }); this.last = [null, null]; this.cool = [0, 0]; this.tick = [0, 0]; this.due = []; this.veinT = 70; this.turn = 0; }
    tell(...e) { this.app.things.tell(...e); }
    get mine() { return this.app.things.mine; }
    code(s) { return s.kind < 0 ? '.' : String.fromCharCode((s.big ? 65 : 97) + s.kind * 3 + s.v); }
    set(s, c) { if (c === '.' || !c) { s.kind = -1; if (s.prim) s.prim.off = true; return; } const big = c < 'a' ? 1 : 0, k = c.toLowerCase().charCodeAt(0) - 97; if (!(k >= 0 && k < 6)) return; s.big = big; s.kind = k > 2 ? 1 : 0; s.v = k % 3; s.hp = HITS[big][s.kind]; s.born = this.app.gfx.time; const [r, up] = SIZE[big], P = s.prim; if (P) { P.off = false; P.r = r; P.c = M.addScaled(s.p, s.n, up); P.lo = P.c.map((v) => v - r); P.hi = P.c.map((v) => v + r); } }
    grow(s, kind, big) { this.set(s, String.fromCharCode((big ? 65 : 97) + kind * 3 + ((Math.random() * 3) | 0))); this.tell('o', s.i, this.code(s)); }
    clear() { for (const s of this.spots) this.set(s, '.'); this.due = []; }
    begin() { this.clear(); this.veinT = rnd(40, 90); const L = this.spots.slice(); for (let i = 0; i < MANY && L.length; i++) this.grow(L.splice((Math.random() * L.length) | 0, 1)[0], Math.random() < 0.6 ? 0 : 1, 0); }
    // nobody watching, nothing in the way
    spare(big) { const A = this.app, H = A.apes.humans(), L = this.spots.filter((s) => s.kind < 0 && !this.spots.some((o) => o.kind >= 0 && (big || o.big) && M.dist(o.p, s.p) < ROOM) && !H.some((h) => M.dist(h.head, s.p) < 3.5) && !A.apes.live.some((a) => Math.hypot(a.p[0] - s.p[0], a.p[2] - s.p[2]) < 0.8)); return L.length ? pick(L) : null; }

    update(dt) {
      const A = this.app, now = A.gfx.time; for (const s of this.spots) if (s.jolt > 0) s.jolt = Math.max(0, s.jolt - dt * 6);
      if (this.mine && A.vr) { const have = this.spots.filter((s) => s.kind >= 0 && !s.big).length; if (have + this.due.length < MANY) this.due.push(now + rnd(55, 120)); if (this.due.length && this.due[0] < now) { this.due.shift(); const s = this.spare(); if (s) this.grow(s, Math.random() < 0.6 ? 0 : 1, 0); } this.veinT -= dt; if (this.veinT <= 0) { this.veinT = rnd(150, 280); if (this.spots.filter((s) => s.kind >= 0 && s.big).length < 2) { const s = this.spare(true); if (s) this.grow(s, Math.random() < 0.55 ? 0 : 1, 1); } } }
      for (let i = 0; i < 2; i++) this.swing(i, dt);
      for (const t of A.loco.taps) if (t.speed > 1 && !(this.toldT > now)) { const s = this.spots.find((s) => s.kind >= 0 && M.dist(s.p, t.pos) < (s.big ? 0.42 : 0.28)); if (s && !A.things.h.some((h) => h && h.type === 'pick')) { this.toldT = now + 25; A.hud.say('You need a Wooden Pickaxe for this', 2600); } }
    }
    // the head of the pickaxe in your hand, going through the air
    swing(i, dt) {
      const A = this.app, t = A.things.h[i]; this.cool[i] -= dt; this.tick[i] -= dt; if (!t || t.type !== 'pick' || !t.by || t.by.t < 1) { this.last[i] = null; return; } const p = t.p, q = t.q, at = TIPS.map((v) => M.add(p, M.qrot(q, v))), rig = A.loco.rigPos.slice(), was = this.last[i]; this.last[i] = { at, rig }; if (!was) return; const go = M.sub(rig, was.rig); if (this.cool[i] > 0) return;
      const V5 = [0, 1, 2, 3, 4].map((k) => M.len(M.sub(M.sub(at[k], was.at[k]), go)) / dt); for (let k = 0; k < 5; k++) { if (V5[k] < 1.35) continue; const s = this.under(was.at[k], at[k]); if (s) { this.cool[i] = 0.2; this.tick[i] = 0.2; this.hit(s, at[k], V5[k], i); return; } }
      if (this.tick[i] > 0) return; for (let k = 0; k < 2; k++) { const sp = V5[k]; if (sp < 1.35) continue; if ( A.world.dist(...at[k]) < 0.01 && A.world.dist(...was.at[k]) > 0.012) { this.tick[i] = 0.25; const n = A.world.normal(A.world.near, ...at[k]), kind = A.world.kindOf(A.world.near, at[k][0], at[k][2]); A.at(A.snd.kind(kind, sp * 0.4, at[k]), at[k], M.clamp(sp * 0.09, 0.15, 0.6), rnd(1.05, 1.2)); A.pulse(i, 0.5, 35); if (kind === 'stone') { A.harm.dust(at[k], n, DUST[1], 3, 0.5); if (Math.random() < 0.5) A.harm.bit('chip', at[k], M.add(M.scale(n, 1.2), [rnd(-0.6, 0.6), rnd(0, 1), rnd(-0.6, 0.6)]), rnd(0.5, 0.9), 3); } return; } }
    }
    under(a, b) { for (const s of this.spots) { if (s.kind < 0) continue; const c = s.prim ? s.prim.c : s.p, r = SIZE[s.big][0] + 0.03, d = M.sub(b, a), L = M.dot(d, d), t = L > 0 ? M.clamp(M.dot(M.sub(c, a), d) / L, 0, 1) : 0; if (M.dist(M.addScaled(a, d, t), c) < r) return s; } return null; }
    chips(s, p, k) { const A = this.app, n = s.n; A.harm.dust(p, n, DUST[s.kind], 3 + k, 0.7); for (let i = 0; i < k; i++) A.harm.bit('chip', p, M.add(M.scale(n, rnd(0.6, 2)), [rnd(-1, 1), rnd(-0.2, 1.4), rnd(-1, 1)]), rnd(0.6, 1.3), 4); }
    hit(s, p, sp, i) { if (s.kind < 0) return; const A = this.app; s.jolt = 1; A.at('mine', p, M.clamp(0.4 + sp * 0.1, 0.5, 1), rnd(0.94, 1.08)); A.pulse(i, 1, 70); this.chips(s, p, 4); if (this.mine) this.knock(s, p); this.tell('h', s.i, ...p.map((v) => Math.round(v * 1000))); }
    knock(s) { if (s.kind < 0) return; s.hp--; if (s.hp <= 0) this.open(s); }
    // dynamite near by: four blows for everything it can reach
    blast(p, R) { const A = this.app; for (const s of this.spots) { if (s.kind < 0) continue; const q = M.addScaled(s.p, s.n, SIZE[s.big][0] + SIZE[s.big][1] + 0.04), d = M.dist(p, q); if (d > R || (d > 0.7 && !A.world.sees(p, q, true))) continue; s.jolt = 1; this.chips(s, q, 5); if (this.mine) for (let i = 0; i < BLAST && s.kind >= 0; i++) this.knock(s); } }
    // it gives way
    open(s) { const { kind, big } = s, A = this.app, n = big ? 4 : 1; this.fall(s); this.set(s, '.'); this.tell('o', s.i, '.', kind, big); for (let k = 0; k < n; k++) { const r = Math.random(), z = r < ODDS[0] ? 0 : r < ODDS[1] ? 1 : 2, at = M.addScaled(s.p, s.n, 0.10 + 0.03 * k), v = M.add(M.scale(s.n, rnd(0.7, 1.3)), [rnd(-0.6, 0.6), rnd(0.6, 1.4), rnd(-0.6, 0.6)]); A.things.add(KIND[kind] + z, at, null, { v }); } }
    fall(s) { const A = this.app; A.at('crumble', s.p, s.big ? 0.8 : 0.42, s.big ? 0.95 : 1.25, 0, s.big ? 0 : 0.9); this.chips(s, s.p, s.big ? 12 : 7); for (const t of A.things.all) if (t.free && t.asleep && M.dist(t.p, s.p) < 0.5) t.wake(); }
    props(out) { const A = this.app, at = A.loco.headW, K = A.things.models, n = this.spots.length; for (let k = 0; k < 4 && n; k++) { this.turn = (this.turn + 1) % n; const s = this.spots[this.turn]; if (s.kind < 0) continue; const e = M.addScaled(s.p, s.n, 0.27), d = M.dist(e, at); s.shut = d > 24 || (d > 5 && !A.world.sees(at, e)); } for (const s of this.spots) { if (s.kind < 0 || s.shut || M.dist(s.p, at) > 24) continue; const g = Math.min(1, (A.gfx.time - s.born) / 0.5 + (s.born ? 0 : 1)), j = s.jolt > 0 ? Math.sin(s.jolt * 20) * s.jolt * 0.006 : 0; out.push({ mesh: K.get((s.big ? 'vein' : 'ore') + s.kind, M.dist(s.p, at)), m: M.m4compose(M.addScaled(s.p, s.n, j - (s.big ? 0.03 : 0.028) - (1 - g) * 0.2), M.qmul(s.q, M.qyaw(s.v * 2.1)), 0.94 + s.v * 0.06, s.m), r: s.big ? 0.48 : 0.24 }); } }
    // ---------- said by another player
    heard(f, op, a) {
      if (op === 'h') { const s = this.spots[a[0]]; if (!s || s.kind < 0) return true; const p = [a[1] / 1000, a[2] / 1000, a[3] / 1000]; s.jolt = 1; this.app.at('mine', p, 0.8, rnd(0.94, 1.08)); this.chips(s, p, 3); if (this.mine) this.knock(s); return true; }
      if (op === 'o') { if (this.mine) return true; const s = this.spots[a[0]]; if (!s) return true; if (a[1] === '.' && s.kind >= 0 && a[2] !== undefined) this.fall(s); this.set(s, a[1]); return true; }
      if (op === 'O') { if (this.mine) return true; [...String(a[0])].forEach((c, i) => { const s = this.spots[i]; if (s && this.code(s) !== c) { this.set(s, c); s.born = 0; } }); return true; } return false;
    }
    world() { this.tell('O', this.spots.map((s) => this.code(s)).join('')); }
  }
  V.Mine = Mine;
})(globalThis.V || (globalThis.V = {}));

// ===== trade.js =====
// Ambers, and the machines they come out of and go into. The recycler eats scrap and ore and pays whoever put it in;
// the depositor sells five things, one button each. Everyone sees their own Ambers on the screens.
(function (V) {
  'use strict';
  const M = V.m, rnd = (a, b) => a + Math.random() * (b - a), SELL = ['egg', 'trap', 'dyn', 'pick', 'pack'], AMB = '#ffb63c', DIM = '#b07a2a', HOT = '#fff2d2', GRN = '#8dffa6', RED = '#ff7a63', F = (s, w = 700) => `${w} ${s}px Overpass, "Trebuchet MS", sans-serif`;
  const SHOW = { egg: [1.7, 0.066, [0, 0, 0, 1]], trap: [0.62, 0.095, M.qaxis([1, 0, 0], 1.05)], dyn: [1.0, 0.138, M.qaxis([0, 0, 1], 0.16)], pick: [0.46, 0.145, M.qaxis([0, 0, 1], 0.35)], pack: [0.60, 0.116, [0, 0, 0, 1]] };
  // a lump of amber, for beside a number
  const lump = (x, a, b, s) => { x.save(); x.translate(a, b); x.scale(s / 20, s / 20); x.beginPath(); x.moveTo(0, -11); x.lineTo(8, -5); x.lineTo(9, 5); x.lineTo(2, 11); x.lineTo(-7, 8); x.lineTo(-9, -3); x.closePath(); const g = x.createLinearGradient(-8, -10, 8, 10); g.addColorStop(0, '#ffe08a'); g.addColorStop(0.5, '#ffa51f'); g.addColorStop(1, '#b85a06'); x.fillStyle = g; x.fill(); x.beginPath(); x.moveTo(-4, -6); x.lineTo(1, -8); x.lineTo(-1, -1); x.closePath(); x.fillStyle = 'rgba(255,255,255,.65)'; x.fill(); x.restore(); };
  class Shop {
    constructor(app) {
      this.app = app; const G = app.gfx, me = app.me_; me.ambers = Math.max(0, Math.min(1e9, Math.round(+me.ambers || 0))); this.R = V.canvas(1024, 524); this.D = V.canvas(1440, 230); this.B = V.canvas(1540, 224); this.L = V.MACHINES.filter((m) => m.q); this.down = [null, null]; this.upT = 0; this.t = 0; this.msg = ['', '']; this.msgT = [0, 0]; this.sum = 0; this.sumT = 0; this.eatT = 0; this.packT = 0; this.lit = -1; this.draw(); this.drawKeys();
      this.tR = G.texture(this.R, { clamp: true }); this.tD = G.texture(this.D, { clamp: true }); this.tB = G.texture(this.B, { clamp: true }); this.spin = 0;
      for (const m of this.L) { m.iq = M.qconj(m.q); m.mid = M.add(m.at, [0, 0.7, 0]); const right = M.qrot(m.q, [1, 0, 0]); m.quads = [{ tex: m.kind === 'recycler' ? this.tR : this.tD, pos: m.screen.pos, right, up: [0, 1, 0], w: m.screen.w, h: m.screen.h, wall: 1 }]; if (m.board) { m.biq = M.qconj(m.board.q); m.quads.push({ tex: this.tB, pos: M.add(m.board.o, M.qrot(m.board.q, [0, 0.0245, 0])), right: M.qrot(m.board.q, [1, 0, 0]), up: M.qrot(m.board.q, [0, 0, -1]), w: 1.54, h: 0.224, wall: 1 }); } }
    }
    get ambers() { return this.app.me_.ambers; }
    say(i, t, c) { this.msg[i] = t; (this.msgC = this.msgC || [])[i] = c; this.msgT[i] = this.t + 2.6; this.dirty = true; }
    // money in
    pay(n, what) { const A = this.app; A.me_.ambers += n; A.saveMe(); this.sum = this.t < this.sumT ? this.sum + n : n; this.sumT = this.t + 1.6; A.hud.say('+' + this.sum + ' Ambers', 2200); this.say(0, '+' + n + '   ' + what, GRN); if (A.panel) A.panel.dirty = true; }
    // ---------- the recycler
    inside(m, p, pad = 0) { const d = M.qrot(m.iq, M.sub(p, m.at)); return (Math.abs(d[0]) < 0.40 + pad && d[1] > 0.30 && d[1] < 0.69 + pad && d[2] > 0.10 && d[2] < 0.56 + pad) || (!pad && Math.abs(d[0]) < 0.47 && d[1] > -0.3 && d[1] < 0.34 && d[2] > 0.03 && d[2] < 0.60); }
    eat(m, what, n, ore) { const A = this.app; this.pay(n, what); if (this.eatT <= 0) { this.eatT = 0.16; A.at(ore ? 'sell' : 'recycle', m.mouth, 0.8, rnd(0.97, 1.04)); } A.harm.dust(m.mouth, [0, 1, 0], [0.30, 0.24, 0.16], 3, 0.5); }
    // something of yours fell in
    fed(t) {
      const m = this.L.find((m) => m.kind === 'recycler' && Math.abs(t.L.x - m.at[0]) < 1.2 && Math.abs(t.L.z - m.at[2]) < 1.2 && this.inside(m, t.p)); if (!m) return; if (t.D.worth) { this.app.things.remove(t, 1); this.eat(m, t.D.n, t.D.worth, t.D.ore); return; }
      if (t.type === 'pack' && t.load && t.open) this.empty(t, m); if (t.type === 'egg') return; const L = t.L, o = M.qrot(m.q, [rnd(-0.3, 0.3), 2.6, 1.5]); L.vx = o[0]; L.vy = o[1]; L.vz = o[2]; L.wx = rnd(-5, 5); L.wz = rnd(-5, 5); this.app.at('duct', t.p, 0.6, 1.1); if (t.type !== 'pack') this.say(0, 'Only scrap and ore', RED);
    }
    // held over a recycler: what is tipped out goes into it, not past it
    above(m, p) { const d = M.qrot(m.iq, M.sub(p, m.at)); return Math.abs(d[0]) < 0.45 && d[1] > 0.4 && d[1] < 1.10 && d[2] > -0.05 && d[2] < 0.80; }
    over(p) { return this.L.some((m) => m.kind === 'recycler' && this.above(m, p)); }
    empty(t, m) { const c = t.load[t.load.length - 1], k = V.ORECODES[c]; if (!k) { t.load = ''; return; } t.load = t.load.slice(0, -1); this.app.things.tell('b', t.id, t.load); this.eat(m, V.ITEMS[k].n, V.ITEMS[k].worth, 1); if (!t.load) this.app.things.kit(); }
    // somebody else's went in
    ate(t) { const m = this.L.filter((m) => m.kind === 'recycler').sort((a, b) => M.dist(a.at, t.p) - M.dist(b.at, t.p))[0]; if (m && this.eatT <= 0 && M.dist(m.at, this.app.loco.headW) < 16) { this.eatT = 0.16; this.app.at(t.D.ore ? 'sell' : 'recycle', m.mouth, 0.55, 1); this.app.harm.dust(m.mouth, [0, 1, 0], [0.30, 0.24, 0.16], 3, 0.5); } }
    // ---------- the depositor
    buy(k, m, hand) {
      const A = this.app, T = A.things, type = SELL[k], D = V.ITEMS[type], i = this.L.indexOf(m), tray = m.tray; if (this.ambers < D.price) { this.say(1, 'Not enough Ambers: ' + D.n + ' costs ' + D.price, RED); A.at('key', m.board.o, 0.8, 0.6); return; } const near = T.all.filter((t) => t.free && M.dist(t.p, tray) < 0.55); if (near.length > 5) { this.say(1, 'Take your things first', RED); return; }
      A.me_.ambers -= D.price; A.saveMe(); if (A.panel) A.panel.dirty = true; const q = type === 'pick' ? M.qmul(m.q, M.qaxis([0, 0, 1], 1.5708)) : type === 'dyn' ? M.qmul(m.q, M.qaxis([0, 0, 1], 1.5)) : type === 'pack' ? M.qmul(m.q, M.qaxis([1, 0, 0], -1.45)) : m.q.slice(), p = M.add(tray, M.qrot(m.q, [type === 'pick' ? 0.04 : rnd(-0.14, 0.14), type === 'pack' ? 0.10 : 0.06, type === 'pack' ? 0.05 : 0.08])); T.add(type, p, q, { v: M.qrot(m.q, [0, 0, 0.12]) }); this.say(1, D.n + ' for ' + D.price + '. Take it below', GRN); A.at('buy', tray, 0.9, 1); if (hand !== undefined) A.pulse(hand, 0.8, 60); T.tell('$', i, 1);
    }
    took() {}
    heard(f, op, a) { if (op === '$') { const m = this.L[a[0]]; if (m && M.dist(m.at, this.app.loco.headW) < 16) this.app.at('buy', m.tray || m.mouth, 0.6, 1); } }

    // ---------- every frame. tips: the ends of your fingers, or null for a hand that cannot press
    update(dt, tips) {
      const A = this.app, L = A.loco.headW, T = A.things; this.t += dt; this.eatT -= dt; this.packT -= dt; this.spin += dt * 0.7; let want = -1;
      for (const m of this.L) {
        if (M.dist(L, m.mid) > 2.2) continue; if (m.kind === 'recycler') { for (let i = 0; i < 2; i++) { const t = T.h[i]; if (!t || t.by.t < 1) continue; if (t.D.worth && this.inside(m, t.p, 0.02)) { T.remove(t, 1); A.pulse(i, 0.9, 80); this.eat(m, t.D.n, t.D.worth, t.D.ore); } else if (t.type === 'pack' && t.load && this.packT <= 0 && this.above(m, t.p)) { if (!t.open) T.say('shut', 'Press B to open the backpack, then tip it in', 4500); else if (t.level < 0.45) { this.packT = 0.13; A.pulse(i, 0.4, 25); this.empty(t, m); } } } continue; }
        for (let i = 0; i < 2; i++) { let hit = -1; if (!T.h[i]) for (const p of (tips && tips[i]) || []) { const d = M.qrot(m.biq, M.sub(p, m.board.o)), k = Math.round(d[0] / m.cw + 2); if (k < 0 || k > 4 || Math.abs(d[0] - (k - 2) * m.cw) > 0.085 || d[2] < -0.03 || d[2] > 0.10 || d[1] < -0.09) continue; if (d[1] < (this.down[i] !== null ? 0.036 : 0.024)) { hit = k; break; } } if (hit >= 0) want = hit; if (hit >= 0 && this.down[i] === null) { this.down[i] = hit; if (this.t - this.upT > 0.12) { A.pulse(i, 0.6, 30); A.at('key', m.board.o, 0.9, 1.05); this.buy(hit, m, i); } } else if (hit < 0 && this.down[i] !== null) { this.down[i] = null; this.upT = this.t; } }
      }
      if (want !== this.lit) { this.lit = want; this.drawKeys(); A.gfx.update(this.tB, this.B); } for (let i = 0; i < 2; i++) if (this.msg[i] && this.t > this.msgT[i]) { this.msg[i] = ''; this.dirty = true; } if (this.shown !== this.ambers) this.dirty = true;
      if (this.dirty && this.L.some((m) => M.dist(L, m.mid) < 14)) { this.dirty = false; this.draw(); A.gfx.update(this.tR, this.R); A.gfx.update(this.tD, this.D); }
    }
    text(x, t, a, b, s, c, al = 'left', w) { x.font = F(s); x.textAlign = al; x.textBaseline = 'alphabetic'; x.fillStyle = c; x.fillText(t, a, b, w); }
    glass(x, w, h) { x.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < h; y += 4) x.fillRect(0, y, w, 1.5); const g = x.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    purse(x, a, b, s) { const t = String(this.ambers); x.font = F(s, 900); const w = x.measureText(t).width; this.text(x, t, a, b, s, HOT, 'right'); lump(x, a - w - s * 0.55, b - s * 0.36, s * 0.92); return w + s; }
    draw() {
      this.shown = this.ambers; const I = V.ITEMS; { const x = this.R.getContext('2d'), W = 1024, H = 524; x.fillStyle = '#140c03'; x.fillRect(0, 0, W, H); this.text(x, 'RECYCLER', 40, 74, 54, AMB); this.purse(x, W - 40, 76, 62); x.fillStyle = DIM; x.fillRect(40, 98, W - 80, 4);
        [['screw', 'nut', 'valve', 'sheet']].forEach((L) => L.forEach((k, i) => { this.text(x, I[k].n, 40, 158 + i * 62, 42, AMB); this.text(x, String(I[k].worth), 438, 158 + i * 62, 44, HOT, 'right'); })); x.fillStyle = DIM; x.fillRect(478, 122, 3, 250); this.text(x, 'Small', 760, 150, 30, DIM, 'right'); this.text(x, 'Medium', 880, 150, 30, DIM, 'right'); this.text(x, 'Large', 984, 150, 30, DIM, 'right'); [['Coal', 'coal'], ['Bronze', 'bron']].forEach(([n, k], j) => { this.text(x, n, 516, 218 + j * 72, 44, AMB); [0, 1, 2].forEach((i) => this.text(x, String(I[k + i].worth), [760, 880, 984][i], 218 + j * 72, 44, HOT, 'right')); });
        if (this.msg[0]) { x.fillStyle = 'rgba(141,255,166,.10)'; x.fillRect(30, 396, W - 60, 96); this.text(x, this.msg[0], W / 2, 462, 54, this.msgC[0], 'center', W - 90); } else this.text(x, 'Drop scrap and ore in below', W / 2, 458, 44, DIM, 'center', W - 90); this.glass(x, W, H); }
      { const x = this.D.getContext('2d'), W = 1440, H = 230; x.fillStyle = '#140c03'; x.fillRect(0, 0, W, H); this.text(x, 'DEPOSITOR', 44, 94, 72, AMB); this.purse(x, W - 44, 96, 84); if (this.msg[1]) this.text(x, this.msg[1], 44, 188, 58, this.msgC[1], 'left', W - 90); else this.text(x, 'Press a button to buy', 44, 188, 56, DIM); this.glass(x, W, H); }
    }
    drawKeys() { const x = this.B.getContext('2d'), I = V.ITEMS, S = 1000; x.clearRect(0, 0, 1540, 224); SELL.forEach((k, i) => { const a = 770 + (i - 2) * 0.29 * S, on = this.lit === i; if (on) { x.fillStyle = 'rgba(255,200,90,.55)'; x.fillRect(a - 73, 99, 146, 96); } this.text(x, I[k].n, a, 88, 36, HOT, 'center', 270); x.font = F(56, 900); const w = x.measureText(String(I[k].price)).width; this.text(x, String(I[k].price), a + 22, 168, 56, '#1d1206', 'center'); lump(x, a + 22 - w / 2 - 26, 148, 42); }); }
    quads(at) { const o = []; for (const m of this.L) if (M.dist(at, m.mid) < 16 && this.app.world.zone(at) !== 'vent') o.push(...m.quads); return o; }
    // one of each, turning behind the glass
    props(out) { const at = this.app.loco.headW, K = this.app.things.models; for (const m of this.L) { if (m.kind !== 'depositor' || M.dist(at, m.mid) > 9) continue; SELL.forEach((k, i) => { const [s, y, tilt] = SHOW[k], q = M.qmul(M.qmul(m.q, M.qyaw(Math.sin(this.spin + i) * 0.7 + (k === 'pack' ? 0.3 : 0))), tilt), p = M.add(m.shelf[i], [0, y, 0]); out.push({ mesh: K.get(k, 1), m: M.m4compose(p, q, s), r: 0.2 }); if (k === 'trap') this.app.things.jaws(out, p, q, s, 0.12, 1); if (k === 'pack') this.app.things.lid(out, p, q, s, 0, ''); }); } }
  }
  V.Shop = Shop;
})(globalThis.V || (globalThis.V = {}));

// ===== pull.js =====
// Taking yourself apart. It only ever happens on purpose: stand still, close a hand on a part of your own body and
// really pull. Let go and it stays on. What comes off stays off until you respawn. Nobody else can do it to you.
(function (V) {
  'use strict';
  const M = V.m, P = V.PART, REACH = 0.13, ARMS = 0.18, LATE = 0.4, CALM = 0.15, SLOW = 1.3; // LATE: a hand closed a moment too early still catches what it reaches
  const ARM = [[P.UAL, P.FAL, P.HDL, P.FIL, P.FML, P.FTL], [P.UAR, P.FAR, P.HDR, P.FIR, P.FMR, P.FTR]], SKULL = [P.HEADL, P.HEADR], ALLHEAD = [P.HEADL, P.HEADR, P.JAWL, P.JAWR, P.EARL, P.EARR, P.EYEL, P.EYER], EARS = [P.EARL, P.EARR], TRUNK = [P.CHEST, P.BELLY];
  // seconds of a good steady pull before it gives. A hard yank is quicker
  const TIME = [0.75, 0.6, 0.36, 0.36, 0.32, 0.32, 0.26, 0.26, 0.24, 0.24, 0.24, 0.24, 0.24, 0.24, 0.75, 0.3, 0.13, 0.13, 0.16, 0.16], FROM = 0.03, FULL = 0.08;
  const SAY = { 0: 'You pulled your own head off', 14: 'You pulled your own head in half', 1: 'You pulled yourself in half' };
  class Pull {
    constructor(app) { this.app = app; this.clear(); }
    clear() { this.h = [null, null]; this.on = [false, false]; this.shutT = [9, 9]; this.still = 0; this.busy = 0; this.sp = this.sp3 = 0; this.hv = [0, 0]; this.rel = [null, null]; this.was = null; this.prog = new Float32Array(20); this.tick = 0; }
    update(dt, pos, q, press, free) {
      const { app } = this, L = app.loco, me = app.me; { const r = L.rigPos, w = this.was; this.sp += ((w ? Math.min(9, Math.hypot(r[0] - w[0], (r[1] - w[1]) * 0.3, r[2] - w[2]) / dt) : 0) - this.sp) * Math.min(1, dt * 14); this.sp3 += ((w ? Math.min(9, M.dist(r, w) / dt) : 0) - this.sp3) * Math.min(1, dt * 14); this.was = r.slice(); } // how fast you travel, whatever your real head does. Bobbing on your hands hardly counts
      this.still = this.sp > 0.9 || !free ? 0 : this.still + dt; this.busy = this.sp > 1.1 ? this.busy + dt : 0;
      for (let i = 0; i < 2; i++) { const r = M.sub(pos[i], L.headW), w = this.rel[i]; this.hv[i] += ((w ? Math.min(9, M.dist(r, w) / dt) : 0) - this.hv[i]) * Math.min(1, dt * 12); this.rel[i] = r; } // a hand that takes hold on purpose is not flying about
      for (let i = 0; i < 2; i++) {
        const has = !me.st[2 + i] && !me.st[4 + i] && !me.st[6 + i], was = this.on[i], h = this.h[i]; this.on[i] = has && free && (was ? press[i] > 0.3 : press[i] > 0.45); this.shutT[i] = this.on[i] ? (was ? this.shutT[i] + dt : 0) : 9;
        if (h && (!this.on[i] || app.hold.full(i) || me !== h.b || !me.posed || !me.joined(h.part) || this.busy > 0.1)) this.h[i] = null;
        if (this.on[i] && this.shutT[i] < LATE && !this.h[i] && !app.hold.full(i) && this.still > CALM && this.hv[i] < SLOW && me.posed) this.take(i, pos[i], me);
      }
      // both hands closed on your front together: that is your body you are holding, not your other hand
      if (this.on[0] && this.on[1] && Math.max(...this.shutT) < 0.6 && me.posed && this.still > CALM && Math.max(...this.hv) < SLOW && !app.hold.full(0) && !app.hold.full(1) && !(TRUNK.includes(this.h[0] && this.h[0].part) && TRUNK.includes(this.h[1] && this.h[1].part))) { const f = [0, 1].map((i) => this.front(pos[i], me)); if (f[0] >= 0 && f[1] >= 0 && Math.max(...this.prog) < 0.35 && ![0, 1].some((i) => this.h[i] && ALLHEAD.includes(this.h[i].part))) for (const i of [0, 1]) this.grip(i, pos[i], me, f[i]); }
      // and both on your head together, one each side: that is the whole head, unless it is one eye each
      if (this.h[0] && this.h[1] && Math.max(...this.shutT) < 0.6 && Math.max(...this.prog) < 0.35) { const [a, c] = this.h, L = [...SKULL, ...EARS]; if (ALLHEAD.includes(a.part) && ALLHEAD.includes(c.part) && L.includes(a.part) !== L.includes(c.part) && a.loc[0] * c.loc[0] < 0) for (const h of this.h) h.part = h.loc[0] >= 0 ? P.HEADL : P.HEADR; }
      let most = 0; const go = me.posed && free && this.sp3 < 0.8 ? this.tension(me, pos) : [];
      for (let t = 0; t < 20; t++) { const g = go.find((x) => x.t === t); if (!g || g.pull < FROM) { this.prog[t] = Math.max(0, this.prog[t] - dt * (g ? 0.35 : 1.2)); continue; } this.prog[t] += (dt * M.clamp((g.pull - FROM) / FULL, 0, 4)) / (TIME[t] * (g.slow || 1)); most = Math.max(most, this.prog[t] + 0.05); this.give(t, g, me, pos, q); if (app.me !== me || !me.posed) return; }
      if (most > 0) { this.tick -= dt; if (this.tick <= 0) { this.tick = 0.055 - 0.02 * Math.min(1, most); for (let i = 0; i < 2; i++) if (this.h[i]) app.pulse(i, Math.min(1, 0.12 + most * 0.75), 45); } }
    }
    // Where on your head is this hand? A headset is in the way of your face, so in front of an eye counts as on it
    face(p, b) {
      const v = b.L[P.HEADL].back(p), x = v[0], y = v[1], z = v[2], s = b.s, near = (k) => { let d = 9; for (const c of V.Body.BALL[k]) d = Math.min(d, (Math.hypot(c[0] - x, c[1] - y, c[2] - z) - c[3]) * s); return d; }, on = (k) => b.has[k] && b.joined(k), side = x >= 0 ? 0 : 1, O = [];
      const reach = (k, d, max) => { if (on(k) && d < max) O.push({ d, part: k }); };
      if (z > 0.17 && y > 1.39 && y < 1.74) for (const k of [0, 1]) { const c = k ? -0.103 : 0.103, off = Math.hypot(x - c, y - 1.51) * s; reach(P.EYEL + k, off * 0.7 - 0.045 + Math.max(0, z - 0.50) * s * 1.6, 0.08); } // out in front
      if (y < 1.43 && z > 0.02) reach(x >= 0 ? P.JAWL : P.JAWR, near(x >= 0 ? P.JAWL : P.JAWR) - 0.05, REACH);
      { const ax = Math.abs(x), l = Math.hypot(ax < 0.16 ? 0.16 - ax : ax > 0.34 ? ax - 0.34 : 0, y - 1.52, z < 0 ? z : Math.max(0, z - 0.08)); reach(P.EARL + side, (l - 0.11) * s - 0.02, 0.05); } // beside your head at ear height
      if (y > 1.42 || z < 0.06) reach(P.HEADL + side, Math.max(0, near(P.HEADL + side)) * 0.5, REACH * 0.5); return O;
    }
    // in front of your chest or belly: which of the two, or -1
    front(p, b) { const s = b.s, v = b.L[P.CHEST].back(p); if (Math.abs(v[0]) * s > 0.22 || v[2] < 0.02 || (v[2] - 0.14) * s > 0.32) return -1; if (v[1] > 0.8) return v[1] < 1.36 ? P.CHEST : -1; if (!b.joined(P.BELLY)) return -1; return v[1] > 0.28 ? P.BELLY : -1; }
    take(i, p, b) {
      const s = b.s, q = [0, 0, 0], O = this.face(p, b), f = this.front(p, b); if (f >= 0) O.push({ d: ARMS, part: f }); const calm = this.hv[1 - i] < SLOW; for (let k = 0; k < 22; k++) { if ((k >= P.UAL && !calm) || (k > P.BELLY && k < P.UAL) || !b.has[k] || !b.joined(k) || ARM[i].includes(k)) continue; const n = ARM[1 - i].indexOf(k), bias = n < 0 ? -0.035 : n > 2 ? -0.012 : n === 2 ? 0.02 : 0; for (const c of V.Body.BALL[k]) { V.mat34.point(b.pm, k * 12, c, q); const d = M.dist(q, p) - c[3] * s - bias; if (d < (n < 0 ? REACH : ARMS)) O.push({ d, part: k }); } }
      if (!O.length) return; O.sort((x, y) => x.d - y.d); this.grip(i, p, b, O[0].part); }
    grip(i, p, b, k) {
      const s = b.s, m = b.pm, o = k * 12, e = 1 / (s * s), x = p[0] - m[o + 3], y = p[1] - m[o + 7], z = p[2] - m[o + 11]; this.h[i] = { i, b, part: k, loc: [(m[o] * x + m[o + 4] * y + m[o + 8] * z) * e, (m[o + 1] * x + m[o + 5] * y + m[o + 9] * z) * e, (m[o + 2] * x + m[o + 6] * y + m[o + 10] * z) * e] };
      const c = this.h[1 - i], two = c && ((ALLHEAD.includes(k) && ALLHEAD.includes(c.part)) || (TRUNK.includes(k) && TRUNK.includes(c.part))); this.app.pulse(i, 0.6, 35); if (two || !TRUNK.includes(k)) if ((this.told = (this.told || 0) + 1) < 12) this.app.hud.say(two ? (TRUNK.includes(k) ? 'Pull your hands apart' : 'Pull up, or pull apart') : 'Your ' + (SKULL.includes(k) ? 'head: pull up' : V.TEARNAMES[V.Body.TEAR[k]] + ': pull'), 1700);
    }
    hold(i, b, part, p, q) { const { app } = this, r = b.grab({ part }, p), l = r.b; r.hand = i; r.q0 = M.qmul(M.qconj(q), [l.qx, l.qy, l.qz, l.qw]); r.turn = l.m < 1 ? 0.12 : 0.05; r.q = M.qmul(q, r.q0); app.hold.g[i] = r; app.hold.on[i] = true; app.tell('grab', r, i); }
    // which places are being pulled, and how far
    tension(b, pos) {
      const [a, c] = this.h, out = [], at = (h) => V.mat34.point(b.pm, h.part * 12, h.loc), up = b.L[P.CHEST].dir([0, 1, 0]), top = M.norm([up[0] * 0.5, up[1] * 0.5 + 0.5, up[2] * 0.5]), armless = (i) => b.st[2 + i] || b.st[4 + i] || b.st[6 + i], set = (h, l) => h && l.includes(h.part);
      if (set(a, [...SKULL, ...EARS]) && set(c, [...SKULL, ...EARS])) { // both hands on the head: up takes it off, sideways splits it
        const A = at(a), C = at(c), wide = M.dist(pos[0], pos[1]) - M.dist(A, C), lift = Math.min(M.dot(M.sub(pos[0], A), top), M.dot(M.sub(pos[1], C), top)) * 0.5 + (M.dot(M.sub(pos[0], A), top) + M.dot(M.sub(pos[1], C), top)) / 4, far = Math.sign(a.loc[0]) !== Math.sign(c.loc[0]) || Math.abs(a.loc[0] - c.loc[0]) > 0.12;
        if (lift >= wide * 0.5 || !far) { if (!b.st[0] && Math.max(lift, wide * 0.5) > 0.012) { out.push({ t: 0, pull: lift, hands: [0, 1] }); return out; } return out; } if (b.st[14] < 2) out.push({ t: 14, pull: wide * 0.55, hands: [0, 1] }); return out;
      }
      if (set(a, TRUNK) && set(c, TRUNK)) { const wide = M.dist(pos[0], pos[1]) - M.dist(at(a), at(c)); if (b.st[1] < 2) out.push({ t: 1, pull: wide * 0.6, hands: [0, 1] }); return out; }
      for (const h of [a, c]) { if (!h) continue; const i = h.i, s = M.dist(pos[i], at(h)); if (set(h, SKULL)) { if (!b.st[0]) out.push({ t: 0, pull: Math.max(0, M.dot(M.sub(pos[i], at(h)), top)), slow: armless(1 - i) ? 1.1 : 1.6, hands: [i] }); } else if (set(h, TRUNK)) { if (armless(1 - i) && b.st[1] < 2) out.push({ t: 1, pull: s * 0.7, slow: 1.3, hands: [i] }); } else { const t = V.Body.TEAR[h.part]; if (b.st[t] === 0) out.push({ t, pull: s, h, hands: [i] }); } }
      return out;
    }
    // it gives: the skin first, then the rest
    give(t, g, b, pos, q) {
      const { app } = this, z = this.prog[t], K = V.TEARS[t];
      if (g.h) { // an arm, a finger, an ear, an eye, the jaw: from here on it is a real piece in a real hand
        if (z < 0.5) return; const i = g.h.i, part = g.h.part; this.h[i] = null; this.prog[t] = 0; b.hold[t] *= 0.4; b.crack(t); b.prog[t] = Math.max(b.prog[t], 0.6); this.hold(i, b, part, pos[i], q[i]); app.buzz(0.8, 120); return;
      }
      if (z > 0.35 && !(this.wet > app.gfx.time)) { this.wet = app.gfx.time + 0.16; const p = b.side(t, 0).at(K.at), n = b.side(t, 0).dir(K.dir); app.ph.src = b; app.ph.spray(p, t === 14 ? [0, 0.6, 0] : n, 5, 1.3, 1.2, 0.006); b.dye(K.at, K.r + 0.05, 0.25 + z * 0.4); if (Math.random() < 0.5) app.goreSound('pop', p, 1); }
      if (z > 0.5 && t !== 0 && b.st[t] === 0) { b.crack(t); if (t === 1) b.lumpOf(P.BELLY).kin = false; } if (b.st[t] === 1) { b.prog[t] = 0.22 + Math.min(1, (z - 0.5) * 2) * 0.72; b.gapTo(t); }
      if (z < 1) return; this.prog[t] = 0; this.h = [null, null]; app.buzz(1, 500);
      if (t === 1) { b.rip(1, null, [0, -1, 0]); app.hud.say(SAY[1], 4000); setTimeout(() => app.vr && app.me === b && b.st[1] === 2 && app.hud.say('Drag yourself along with your arms', 4500), 5200); return; }
      app.hold.clear(); app.attack = new End(app, t); app.panel.open = false;
    }
  }
  // your head is off, or in two: a moment to see it, then the dark
  class End {
    constructor(app, t, text) {
      this.app = app; this.t = t; this.T = 0; this.done = false; this.you = true; this.m = null; this.fate = { live: false }; this.text = text || SAY[t]; this.way = { name: t ? 'split' : 'head', k: 0, w: { say: [SAY[t]] } }; const b = (this.b = app.me); b.held = this; b.tough = 80; app.play('rip', 1); if (app.shout) app.shout(t);
      if (t === 0) { b.limp(0.3); b.alive = false; b.crack(0); if (b.chain) { b.chain.k = b.st[1] ? V.Body.KW : 16; b.chain.max = (b.chain.k + 0.35) * V.SPINESTEP - V.SPINEEXIT; b.list(); } b.rip(0, null, [0, 1, 0]); const c = b.L[P.CHEST]; c.vy -= 0.4; } else { b.crack(14); b.rip(14, null, [1, 0, 0]); }
      app.hooks.lost(t);
    }
    update(dt, headL, headQ) {
      const { app, b } = this, L = app.loco; this.T += dt; L.toWorld(headL, L.headW); L.vel = [0, 0, 0]; L.jumped(headL); if (this.T > (this.t ? 1.1 : 2.4)) { this.done = true; b.held = null; b.tough = 1; app.died(this); return; }
      if (this.t === 0 && !b.posed) { const h = b.L[P.HEADL], q = M.qmul(headQ, M.qyaw(Math.PI)); if (h) { h.kin = true; h.pose(q, V.HEADPIVOT, M.sub(L.headW, M.qrot(q, M.scale(app.rig.eye, b.s))), dt); } }
    }
    dark() { return this.t ? M.smooth(0.34, 0.60, this.T) : M.smooth(1.7, 2.3, this.T); }
    apart() { return this.t ? 0.085 * M.smooth(0, 0.4, this.T) : 0; }
  }
  V.Pull = Pull;
})(globalThis.V || (globalThis.V = {}));

// ===== mind.js =====
// What the apes know and how they find their way. One shared sheet of "how long from here to everywhere" is worked out
// a little at a time every frame, so twenty of them can think without the headset noticing.
(function (V) {
  'use strict';
  const M = V.m, FAR = 65535, DX = [1, -1, 0, 0, 1, 1, -1, -1], DZ = [0, 0, 1, -1, 1, -1, 1, -1];
  class Mind {
    constructor(app) {
      this.app = app; const w = (this.w = app.world), X = (this.X = V.MAP.W), Z = (this.Z = V.MAP.D), N = (this.N = X * Z);
      this.d = new Uint16Array(N); this.from = new Int16Array(N); this.B = Array.from({ length: 64 }, () => []); this.jobs = []; this.job = null; this.t = 0;
      this.mon = Array.from({ length: V.MONS }, () => new Uint16Array(N).fill(FAR)); this.mt = this.mon.map(() => -9); this.noises = [];
      // where nothing big can follow or reach: the lobby, the safe rooms, and the insides of the crawl spaces
      this.haven = new Uint8Array(N); this.havens = []; this.rooms = {}; for (const i of w.walkableA) { const x = i % X, z = (i / X) | 0, p = [x + 0.5, 0.5, z + 0.5]; let near = false; for (let b = -2; b <= 2 && !near; b++) for (let a = -2; a <= 2; a++) { const j = (z + b) * X + x + a; if (x + a >= 0 && x + a < X && z + b >= 0 && z + b < Z && w.nav[j]) { near = true; break; } } const h = w.hidden(p) ? 2 : !near && w.C[i] < 2.4 ? 1 : 0; this.haven[i] = h; if (h) this.havens.push(i); if (w.navA[i] === 2 || h) { const k = w.zone(p); (this.rooms[k] = this.rooms[k] || []).push(i); } }
      this.names = Object.keys(this.rooms).filter((k) => this.rooms[k].length > 8 && k !== 'vent');
    }
    at(p) { return this.w.at(p[0], p[2]); }
    spot(i) { return [(i % this.X) + 0.5, 0, ((i / this.X) | 0) + 0.5]; }
    // how far a monster has to walk to get there, in metres
    reach(i, p) { const c = this.w.nearNav(p[0], p[2], this.w.nav); return c < 0 || this.mon[i][c] === FAR ? 99 : this.mon[i][c] / 10; }
    // ask for a way. job: {who, x, z, stop (cell), block(cell, cost) -> extra cost or -1, max, done(mind)}
    ask(job) { if (this.job && this.job.who === job.who) this.job = null; this.jobs = this.jobs.filter((j) => j.who !== job.who); if (job.rush) this.jobs.unshift(job); else this.jobs.push(job); }
    drop(who) { this.jobs = this.jobs.filter((j) => j.who !== who); if (this.job && this.job.who === who) this.job = null; }
    step(dt, budget = 2600) {
      this.t += dt; while (budget > 0) {
        if (!this.job) { const m = this.app.monsters; let old = -1; for (let i = 0; i < m.length; i++) if (m[i].out) { if (this.mt[i] > -9) { this.mt[i] = -9; this.mon[i].fill(FAR); } } else if (this.t - this.mt[i] > 0.45 && (old < 0 || this.mt[i] < this.mt[old])) old = i; const j = this.jobs.length && (this.jobs[0].rush || old < 0 || this.t - this.mt[old] < 1.1) ? this.jobs.shift() : old >= 0 ? { mon: old, x: m[old].p[0], z: m[old].p[2], nav: this.w.nav, max: 420 } : null; if (!j) return; this.begin(j); if (!this.job) continue; }
        budget = this.run(budget); }
    }
    begin(j) { const nav = (j.nav = j.nav || this.w.navA), s = this.w.nearNav(j.x, j.z, nav); if (j.mon !== undefined) this.mt[j.mon] = this.t; if (s < 0) { if (j.done) j.done(this, false); return; } this.d.fill(FAR); for (const b of this.B) b.length = 0; this.d[s] = 0; this.from[s] = -1; this.B[0].push(s); this.left = 1; this.c = 0; j.start = s; this.job = j; }
    run(n) {
      const { d, from, B, X, Z } = this, j = this.job, nav = j.nav, L = nav === this.w.nav ? this.w.linkM : this.w.linkA, block = j.block, max = j.max || 1400; let c = this.c, left = this.left, end = false;
      while (n > 0) {
        if (left <= 0 || c > max) { end = true; break; } const q = B[c & 63]; if (!q.length) { c++; continue; } const i = q.pop(); left--; if (d[i] !== c) continue; n--; if (i === j.stop) { end = true; break; }
        const x = i % X, z = (i / X) | 0; for (let k = 0; k < 8; k++) { const a = x + DX[k], b = z + DZ[k]; if (a < 0 || b < 0 || a >= X || b >= Z) continue; const o = b * X + a; if (!nav[o]) continue; if (k > 3) { const h = a < x ? a : x, v = (b < z ? b : z) * X; if (!nav[z * X + a] || !nav[b * X + x] || (L[z * X + h] | L[b * X + h]) & 1 || (L[v + x] | L[v + a]) & 2) continue; } else if (k < 2 ? L[k ? o : i] & 1 : L[k === 2 ? i : o] & 2) continue; let e = c + (k > 3 ? 14 : 10) + (nav[o] === 1 ? 4 : 0); if (e >= d[o]) continue; if (block) { const y = block(o, e); if (y < 0) continue; e += y; if (e >= d[o]) continue; } d[o] = e; from[o] = i; B[e & 63].push(o); left++; }
      }
      this.c = c; this.left = left; if (end) { this.job = null; if (j.mon !== undefined) this.mon[j.mon].set(d); else if (j.done) j.done(this, true); } return end ? n : 0;
    }
    // the way to a cell, pulled tight
    trail(to, pull = 20) { const c = []; for (let i = to, k = 0; i >= 0 && k < 900; i = this.from[i], k++) c.push([(i % this.X) + 0.5, ((i / this.X) | 0) + 0.5]); c.reverse(); const o = [c[0]]; let a = 0; while (a < c.length - 1) { let b = Math.min(c.length - 1, a + pull); while (b > a + 1 && !this.w.walkClear(c[a][0], c[a][1], c[b][0], c[b][1], this.w.navA)) b--; o.push(c[b]); a = b; } return o; }
    // someone has seen it and screams: everyone in earshot knows
    call(a, i) { for (const b of this.app.apes.live) { if (b === a || b.far) continue; const d = M.dist(a.p, b.p); if (d < 7 || (d < 17 && this.w.sees(a.head, b.head))) b.told.push([i, this.t + 0.12 + d * 0.02 + Math.random() * 0.3]); } }
    noise(p, loud) { this.noises.push({ p: p.slice(), loud, t: this.t }); if (this.noises.length > 6) this.noises.shift(); }
  }
  V.Mind = Mind;
})(globalThis.V || (globalThis.V = {}));

// ===== apes.js =====
// The other apes. Twenty of you share the facility: real players first, and bots for everyone who is missing. They look,
// listen, warn each other, plan a way out that the thing chasing them cannot win, hide where it cannot follow, and when
// all is quiet they explore, meet up, play tag and come to see what you are doing. Bodies stay for five minutes.
(function (V) {
  'use strict';
  const M = V.m, UP = [0, 1, 0], P = V.PART, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0];
  const KEEP = 300, MAXDEAD = 12, FULL = 20, ROUND = (app) => app.round && app.round.on; // seconds a body stays, bodies at once, apes in a room
  const NAMES = ['MOSS', 'BISCUIT', 'TANGO', 'PICKLE', 'VINE', 'NUGGET', 'BRUNO', 'PEPPER', 'SOCKS', 'TURBO', 'WOBBLE', 'GUMBO', 'RASCAL', 'MANGO', 'COCONUT', 'FIG', 'TATER', 'BEANS', 'NOODLE', 'SPROUT', 'WAFFLE', 'DUSTY', 'CLOVER', 'ACORN', 'ROOK', 'TOAST', 'MUFFIN', 'ZIGGY', 'PEBBLE', 'KIWI', 'BANJO', 'OOK', 'CHIP', 'HAZEL', 'JUNO', 'TWIG', 'BRICK', 'OTTO', 'PIP', 'GROVE'];
  // colour codes: three digits, how much red, green and blue
  const COATS = [[3, 2, 1], [2, 1, 1], [5, 3, 2], [1, 1, 1], [7, 6, 5], [4, 3, 3], [6, 4, 1], [8, 8, 8], [7, 1, 1], [1, 3, 7], [8, 4, 1], [4, 1, 6], [8, 7, 1], [1, 5, 5], [7, 2, 4], [2, 5, 2], [0, 0, 0], [6, 6, 7], [3, 4, 1], [2, 2, 4]];
  const fur = (V.furOf = (c) => c.map((v) => 0.07 + (v / 9) * 0.86));
  let NID = 1; const nid = (V.newId = () => ((Math.random() * 0x3ffffff) | 0) * 32 + (NID++ & 31) + 64);

  class Ape {
    constructor(app, at, o = {}) {
      this.app = app; this.w = app.world; const s = (this.s = o.s || V.SIZE); this.id = o.id || nid(); this.name = o.name || ''; this.code = o.code || pick(COATS); this.slot = o.slot || 0; this.far = o.far || null; this.rig = new V.RigPose(app.apeTpl); this.rig.setTilt(0); this.body = new V.Body({ phys: app.ph, rig: this.rig, scale: s, fur: o.fur || fur(this.code) }); this.body.ape = this; this.body.alive = true; this.body.id = this.id; this.hook();
      this.shape = Object.assign(Object.create(V.Shape.prototype), { rig: this.rig, parts: app.shape.parts.map((p) => Object.assign({}, p)) }); this.eye = s * 0.98; this.p = [at[0], 0, at[2]]; this.yaw = o.yaw === undefined ? rnd(0, 6.28) : o.yaw; this.v = 0; this.state = 'calm'; this.t = 0; this.path = null; this.pi = 1; this.goal = null; this.act = null; this.fast = rnd(4.4, 5.3); this.breath = 1; this.fear = 0; this.wary = 0; this.scare = null; this.look = M.qyaw(this.yaw); this.lookAt = null; this.phase = rnd(0, 9); this.think = rnd(0, 0.3); this.stuck = 0; this.dead = false; this.age = 0; this.low = 0; this.flat = 0; this.hop = 0; this.hopV = 0; this.gest = 0; this.gk = [0, 0]; this.gt = 0;
      this.far_ = rnd(0, 1); this.screamT = -9; this.bold = rnd(0, 1); this.nosy = rnd(0, 1); this.fun = rnd(0, 1); this.know = Array.from({ length: V.MONS }, () => ({ t: -99, seen: -99, p: [0, 0, 0] })); this.told = []; this.been = {}; this.called = -9; this.h = [0, 1].map((k) => { const q = this.ideal(k); return { p: q, a: q, b: q, s: 1 }; }); this.gy = this.w.floorY(this.p[0], this.p[2]); this.y = this.eye + this.gy; this.mouth = 0; this.blink = 0; this.animate(0.016); this.body.kins(); this.body.follow(0); this.body.sync(0);
    }
    hook() { const b = this.body, A = this.app; b.onCrack = (t, p, big) => { A.goreSound('open', p, big); A.tell('tear', b, t, 1); if (this.far) return; this.hurt(p); if (t === 0 || t === 14) this.die(); }; b.onRip = (t, p) => { A.goreSound(t < 4 || t === 14 ? 'big' : 'limb', p, t); A.tell('tear', b, t, 2); if (!this.far) this.lost(t); A.hooks.ripped(this, t, p); }; b.onPop = (p, k) => { A.lastPop = b; A.goreSound('pop', p, k); }; b.onOrgan = (i, p, k) => { A.goreSound(k ? 'organ' : 'open', p, i); A.tell('organ', b, i, k ? 2 : 1); if (k && !this.far && (i === 0 || i === 7 || i === 8 || i === 3)) this.die(); }; }
    ideal(k, lead = 0) { const f = [-Math.sin(this.yaw), 0, -Math.cos(this.yaw)], r = [-f[2], 0, f[0]], s = k ? 1 : -1, e = this.s / 0.69, w = 0.25 * e, a = (0.10 + lead) * 1; const x = this.p[0] + r[0] * s * w + f[0] * a, z = this.p[2] + r[2] * s * w + f[2] * a; return [x, this.floor(x, z), z]; }
    floor(x, z) { return this.w.floorY(x, z) + 0.012; }
    // arms it can still push with: 1 whole, 0.5 a stump, 0 nothing
    arm(k) { const st = this.body.st; return st[2 + k] ? 0 : st[4 + k] ? 0.45 : st[6 + k] ? 0.85 : 1; }
    get legs() { return Math.max(this.arm(0), this.arm(1)); }
    get halved() { return this.body.st[1] === 2; }
    top() { const a = this.arm(0) + this.arm(1); return (this.halved ? 1.15 : this.fast * (0.80 + 0.20 * this.breath)) * (a > 1.7 ? 1 : a > 0.9 ? 0.62 : a > 0.4 ? 0.34 : 0); }

    hurt(p) { this.fear = 9; this.scare = p.slice(); this.mouth = 1; }
    lost(t) { if (this.dead) return; if (t === 0 || t === 14) return this.die(); if (t === 1 && !this.spare) { if (Math.random() < 0.35 || this.lucky) { this.lucky = false; } else return this.die(); } this.fear = 12; this.wary = 25; if (this.legs === 0 && this.state !== 'held' && this.state !== 'caught') this.fall(); }
    die() { if (this.dead) return; this.dead = true; const b = this.body; b.alive = false; this.age = 0; b.limp(0.4); b.muscle = Math.max(b.muscle, 0.35); this.fade = rnd(1.1, 2.6); this.state = 'dead'; if (this.app.mind) this.app.mind.drop(this); this.app.apes.died(this); }
    // knocked or dropped: limp for a moment, then up again if it still can
    fall(t = rnd(0.7, 1.5)) { if (this.dead) return; this.body.limp(0.5); this.state = 'down'; this.t = t; }
    held(on) { if (this.dead || this.far) return; if (on) { if (this.state !== 'held') { this.body.limp(0.6); this.state = 'held'; this.mouth = 1; } } else if (this.state === 'held') this.fall(rnd(0.5, 1)); }
    rise() { const b = this.body, c = b.L[P.CHEST], W = this.w; let x = c.x, z = c.z; if (!W.navA[W.at(x, z)]) { const n = W.nearNav(x, z, W.navA); if (n < 0) return; if (Math.hypot((n % V.MAP.W) + 0.5 - x, ((n / V.MAP.W) | 0) + 0.5 - z) > 1.2) { this.t = 1; return; } } const f = c.dir([0, this.halved ? 1 : 0, 1]); this.p = [x, 0, z]; this.gy = W.floorY(x, z); this.yaw = Math.atan2(-f[0], -f[2]); this.y = Math.min(this.eye + this.gy, c.y + 0.2); this.h = [0, 1].map((k) => { const q = this.ideal(k); return { p: q, a: q, b: q, s: 1 }; }); b.posed = true; b.mix = 1; b.from34 = b.bm.slice(); b.kins(); b.muscle = 0; this.rig.bodyYaw = null; this.state = 'calm'; this.act = null; this.path = null; this.goal = null; this.fear = Math.max(this.fear, 4); this.wary = 14; this.told2 = null; }

    // ---------- looking and listening
    learn(i, m, seen) { const k = this.know[i], now = this.app.mind.t, news = now - k.t > 7; k.t = now; if (seen) k.seen = now; k.p = [m.p[0], 1, m.p[2]]; if (seen && (news || m.state === 'chase') && now - this.called > 2.6) { this.called = now; this.mouth = 1; this.chat('spot', news ? 0.9 : 0.35); if (news) this.screamT = now + 0.8; this.app.mind.call(this, i); if (news) this.app.noises.push({ pos: this.head.slice(), loud: 4.2, who: this }); } return news; }
    sense() {
      const { app, w } = this, now = app.mind.t, e = this.head, f = [-Math.sin(this.yaw), -Math.cos(this.yaw)]; for (const t of this.told) if (t[1] < now && this.know[t[0]].t < now - 0.3) { const m = app.monsters[t[0]]; this.know[t[0]].t = now - 1.5; this.know[t[0]].p = [m.p[0], 1, m.p[2]]; } this.told = this.told.filter((t) => t[1] >= now);
      const R = ROUND(app) ? app.round : null; app.monsters.forEach((m, i) => { if (m.out) return; const dx = m.p[0] - e[0], dz = m.p[2] - e[2], d = Math.hypot(dx, dz); if (d > 30) return; let see = d < 2.5; if (!see) { const c = (dx * f[0] + dz * f[1]) / d; if (c > -0.25 || (m.state === 'chase' && d < 9)) see = w.sees(e, [m.p[0], 1.15, m.p[2]]); } if (see || (!m.hush && m.v > 0.9 && d < 10 && app.mind.reach(i, this.p) < 15)) this.learn(i, m, see); });
      if (R && R.live) for (const q of R.hunters(this)) { const x = q[0] - e[0], z = q[2] - e[2], d = Math.hypot(x, z); if (d < 9 && (d < 2 || (x * f[0] + z * f[1]) / d > -0.2) && w.sees(e, [q[0], 0.7, q[2]])) { this.afraid = 1.4; const p = q; this.scarer = () => p.at(); } }
      // which of them matter right now
      this.near = 99; this.foes = []; const lurk = R && this.act && this.act.k === 'lurk' && this.act.there; app.monsters.forEach((m, i) => { if (m.out) return; const k = this.know[i], old = now - k.t; if (old > 9) return; const r = Math.min(app.mind.reach(i, this.p), 99), me = m.state === 'chase' && m.quarry && m.quarry.who === this, q = { i, m, r, me, old }; this.foes.push(q); this.near = Math.min(this.near, r); q.go = me || (m.state === 'chase' ? r < 17 - this.bold * 4 : m.o.blind && r > 4.5 ? false : r < 12 - this.bold * 4); q.hush = !R && m.o.blind && m.state !== 'chase' && r < 13; if (R) { const d = Math.hypot(m.p[0] - this.p[0], m.p[2] - this.p[2]), open = now - k.seen < 0.4; q.go = me || (lurk ? d < 2.6 + 1.6 * (1 - this.bold) || (open && d < 7 - this.bold * 2.5) || (m.rider && open && d < 9) : open ? r < 15 - this.bold * 3 : r < 6); if (q.go && !lurk && !me && !open && r > 3.5) q.go = false; } });
      if (this.afraid > 0) { const y = this.scarer ? this.scarer() : app.loco.headW, d = Math.hypot(y[0] - this.p[0], y[2] - this.p[2]); if (d < (R ? 6 : 7)) this.foes.push({ i: -1, m: { p: y, v: 2, name: 'you' }, r: d, me: false, old: 0, go: true }); }
      return this.foes.some((q) => q.go);
    }
    home() { return this.app.mind.haven[this.w.at(this.p[0], this.p[2])]; }

    // ---------- running for it: every spot it could get to before they do, and which of those is best to be in
    flee() {
      const mind = this.app.mind, w = this.w, sp = Math.max(0.7, this.top() * 0.93), foes = this.foes.filter((q) => q.i >= 0).map((q) => ({ f: mind.mon[q.i], k: 0.1 / (q.m.o.run * 1.16), lag: q.me ? 0 : q.m.state === 'chase' ? 0.35 : 1.0, m: q.m, i: q.i })), you = this.foes.find((q) => q.i < 0); this.waiting = true;
      mind.ask({ who: this, rush: true, x: this.p[0], z: this.p[2], max: 300, block: (j, e) => { const t = e * 0.1 / sp; for (const q of foes) { const m = q.f[j]; if (m === 65535) continue; if (m * q.k + q.lag < t + 0.18) return e < 24 ? 22 : -1; } return 0; }, done: (md, ok) => {
        this.waiting = false; this.plan = 0; if (!ok) return; const RR = ROUND(this.app), d = md.d, H = RR ? [] : md.havens, W = RR ? this.app.round.prowl.map.walkA : w.walkableA; let top = []; const put = (j, s) => { if (top.length < 6) { top.push([s, j]); top.sort((a, b) => b[0] - a[0]); } else if (s > top[5][0]) { top[5] = [s, j]; top.sort((a, b) => b[0] - a[0]); } };
        for (let n = 0; n < H.length; n++) { const j = H[n]; if (d[j] === 65535) continue; let s = 34 + md.haven[j] * 3 - d[j] * 0.1 / sp * 2.6 + Math.random() * 2; if (you) s -= 20; put(j, s); }
        for (let n = 0; n < 190; n++) { const j = W[(Math.random() * W.length) | 0]; if (d[j] === 65535) continue; const t = d[j] * 0.1 / sp; let lead = 6, wide = 22; for (const q of foes) { const m = q.f[j]; if (m === 65535) continue; lead = Math.min(lead, m * q.k + q.lag - t); wide = Math.min(wide, m * 0.1); } if (you) wide = Math.min(wide, Math.hypot((j % md.X) + 0.5 - you.m.p[0], ((j / md.X) | 0) + 0.5 - you.m.p[2]) * 1.6); put(j, lead * 3.6 + wide * 0.55 - t * 0.5 + Math.random() * 3); }
        if (!top.length) { this.corner = 0.9; this.path = null; this.goal = null; return; } for (const c of top) { const p = md.spot(c[1]); for (const q of foes) if (q.m.o.gaze && w.sees([q.m.p[0], q.m.eyeY, q.m.p[2]], [p[0], 0.7, p[2]])) c[0] -= 9; } top.sort((a, b) => b[0] - a[0]); const j = top[0][1]; this.path = md.trail(j, 9); this.pi = 1; this.goal = md.spot(j); this.refuge = md.haven[j]; } });
    }
    // an ordinary way somewhere, keeping well clear of whatever it knows is about
    go(to, pace) { const mind = this.app.mind, foes = this.foes ? this.foes.filter((q) => q.i >= 0).map((q) => mind.mon[q.i]) : [], stop = this.w.nearNav(to[0], to[2], this.w.navA); this.goal = null; this.path = null; this.pace = pace; if (stop < 0) return false; this.waiting = true; mind.ask({ who: this, x: this.p[0], z: this.p[2], stop, max: 1500, block: foes.length ? (j) => { let e = 0; for (const f of foes) { const m = f[j]; if (m < 45) return -1; if (m < 110) e += 14; } return e; } : null, done: (md, ok) => { this.waiting = false; if (!ok || md.d[stop] === 65535) { this.goal = null; if (this.act) this.act.t = 0; return; } this.path = md.trail(stop); this.pi = 1; this.goal = md.spot(stop); } }); return true; }

    // ---------- what to do when nothing is after it
    choose() {
      if (ROUND(this.app)) { const o = this.app.round.act(this); if (o) return o; }
      const { app, w } = this, mind = app.mind, all = app.apes.live, you = app.apes.humans(), z = w.zone(this.p), opt = [], add = (k, f) => { if (k > 0) opt.push([k, f]); }; this.been[z] = mind.t;
      const close = all.filter((a) => a !== this && !a.far && a.state === 'calm' && M.dist(a.p, this.p) < 13), man = you.map((h) => [M.dist(h.p, this.p), h]).sort((a, b) => a[0] - b[0])[0], body = app.apes.dead.find((d) => !(this.seenDead || []).includes(d.id) && d.body.L[0] && Math.hypot(d.body.mid[0] - this.p[0], d.body.mid[2] - this.p[2]) < 13);
      if (this.wary > 0 && !this.home() && !ROUND(app)) add(9, () => ({ k: 'rest', room: pick(['safe room', 'lobby']), t: rnd(8, 20), pace: 3 })); if (this.wary > 0 && this.home()) add(9, () => ({ k: 'hang', t: rnd(4, 8) }));
      add(ROUND(app) ? 3 : 5, () => { let best = null, bs = -1e9; for (const n of ROUND(app) ? ['lobby', 'lobby', 'monster room'] : mind.names) { const c = pick(mind.rooms[n]), p = mind.spot(c), d = M.dist(p, this.p), s = Math.min(60, mind.t - (this.been[n] === undefined ? -60 : this.been[n])) * 0.5 - d * 0.35 + rnd(0, 14) - all.filter((a) => a !== this && w.zone(a.p) === n).length * 5; if (s > bs) { bs = s; best = p; } } return { k: 'go', to: best, t: 40, pace: rnd(1.7, 3.9) }; });
      add(1.6, () => ({ k: 'hang', t: rnd(2, 7) })); if (close.length) { add(1.4, () => { const q = pick(close); return { k: 'meet', q, t: rnd(6, 12), pace: rnd(1.6, 3) }; }); add(1.3 * this.fun * (this.near > 25 ? 1 : 0), () => { const q = pick(close); q.act = { k: 'tag', q: this, it: false, t: 26, free: 0 }; q.path = q.goal = null; return { k: 'tag', q, it: true, t: 26, free: 0.8 }; }); add(0.9, () => ({ k: 'follow', q: pick(close), t: rnd(10, 22), pace: 3.4 })); }
      if (man && man[0] < 28 && !(this.afraid > 0)) add((0.5 + 2.4 * this.nosy) * (man[0] < 12 ? 1.2 : 0.7) * (this.bored > mind.t ? 0.15 : 1), () => { this.bored = mind.t + rnd(20, 50); return { k: 'visit', h: man[1], t: rnd(9, 20), pace: rnd(2.2, 3.8) }; });
      if (body) add(1.2 + 2 * this.nosy, () => { (this.seenDead = (this.seenDead || []).slice(-8)).push(body.id); return { k: 'body', b: body, t: rnd(5, 9), pace: 1.8 }; }); const n = mind.noises.find((q) => mind.t - q.t < 3 && M.dist(q.p, this.p) < 16); if (n) add(1.5 * this.nosy, () => ({ k: 'go', to: n.p, t: 15, pace: 2 }));
      let sum = 0; for (const o of opt) sum += o[0]; let r = Math.random() * sum; for (const o of opt) if ((r -= o[0]) <= 0) return o[1](); return { k: 'hang', t: 3 };
    }
    // carry on with it. Gives the speed it wants to go at
    live(dt) {
      let a = this.act; const mind = this.app.mind; if (a) a.t -= dt; if (!a || a.t <= 0 || (a.q && (a.q.dead || a.q.state !== 'calm' || a.q.far))) { this.gest = 0; this.path = this.goal = null; mind.drop(this); this.waiting = false; a = this.act = this.choose(); this.pace = a.pace || 2; if (a.to) this.go(a.to, a.pace); } const near = (p) => Math.hypot(p[0] - this.p[0], p[2] - this.p[2]), stand = (p, d) => { const q = [this.p[0] - p[0], 0, this.p[2] - p[2]], l = Math.hypot(q[0], q[2]) || 1; return [p[0] + (q[0] / l) * d, 0, p[2] + (q[2] / l) * d]; };
      this.ask -= dt; const seek = (p, d, every = 1.2) => { if (near(p) < d + 0.25) { this.path = this.goal = null; return true; } if (!this.waiting && (this.ask <= 0 || !this.goal)) { this.ask = every; this.go(stand(p, d * 0.8), a.pace); } return false; };
      switch (a.k) {
        case 'go': if (!this.waiting && !this.goal) { if (!a.stop) a.stop = rnd(0.6, 2.4); a.stop -= dt; if (a.stop <= 0) a.t = 0; } break;
        case 'lurk': { // in hiding: get there, keep low, keep still
          if (!a.went) { a.went = 1; this.go(a.to, a.pace); } else if (!this.waiting && !this.goal) { a.there = 1; this.gest = this.near < 9 && this.app.round.ph === 'hunt' ? 3 : 0; if (Math.random() < dt * 0.05 && this.near > 14) this.chat('eerie', 0.4); if (this.near < 12 && a.t < 3) a.t = 3; } break; }
        case 'vote': { const R = this.app.round, b = V.BOARD.at; if (a.n !== R.n + R.ph) { a.t = 0; break; } if (!a.went) { a.went = 1; this.go(a.to, a.pace); } else if (!this.waiting && !this.goal) { this.lookAt = [b[0] - (R.app.board ? R.app.board.key(R.o.length, this.wish) : 0), 1.7, b[2]]; this.eyeT = 0.5; this.yawTo = b; if (R.left < this.wishT && this.said_ !== a.n) { this.said_ = a.n; this.gest = 2; this.gt = 1.4; if (Math.random() < 0.4) this.jump(); this.chat('fine', 0.25); } } break; }
        case 'rest': if (!a.at) { const L = mind.rooms[a.room] || mind.rooms.lobby; let b = null, bd = 1e9; for (let i = 0; i < 8; i++) { const p = mind.spot(pick(L)), d = near(p); if (d < bd) { bd = d; b = p; } } a.at = b; this.go(b, a.pace); } else if (!this.waiting && !this.goal) this.path = null; break;
        case 'meet': if (seek(a.q.p, 0.95)) { this.lookAt = a.q.head; if (!a.hi) { a.hi = 1; this.wave(rnd(1.2, 2)); this.chat('hi', 0.7); if (a.q.act && a.q.act.k !== 'meet' && a.q.act.k !== 'tag') { a.q.act = { k: 'meet', q: this, t: a.t, hi: 0, pace: 2 }; } } else if (Math.random() < dt * 0.25) this.jump(); else if (Math.random() < dt * 0.12) this.chat(pick(['fine', 'come'])); } break;
        case 'follow': if (!seek(a.q.p, 1.6, 0.9) && near(a.q.p) > 4 && Math.random() < dt * 0.3) this.chat('wait'); this.lookAt = a.q.head; break;
        case 'tag': { a.free = Math.max(0, a.free - dt); const q = a.q; if (!q.act || q.act.k !== 'tag' || q.act.q !== this) { a.t = 0; break; } if (a.it) { a.pace = 4.3; this.lookAt = q.head; if (near(q.p) < 0.75 && a.free <= 0) { a.it = false; q.act.it = true; q.act.free = 1.4; q.path = q.goal = null; this.path = this.goal = null; this.app.apes.slap(this, q); } else seek(q.p, 0.2, 0.45); } else { a.pace = 4.1; if (!this.waiting && (!this.goal || (this.ask <= 0 && near(q.p) < 4))) { this.ask = 1.1; let b = null, bs = -1e9; const L = this.w.walkableA; for (let i = 0; i < 26; i++) { const p = mind.spot(pick(L)), d = near(p); if (d > 15 || d < 2.5) continue; const e = Math.hypot(p[0] - q.p[0], p[2] - q.p[2]), s = e - d * 0.4 + rnd(0, 4) + (((p[0] - this.p[0]) * (q.p[0] - this.p[0]) + (p[2] - this.p[2]) * (q.p[2] - this.p[2])) > 0 ? -7 : 0); if (s > bs) { bs = s; b = p; } } if (b) this.go(b, 4.1); } } break; }
        case 'visit': { const h = a.h; if (h.gone) { a.t = 0; break; } if (seek(h.p, 1.7)) { this.lookAt = h.head; if (!a.hi && near(h.p) < 4) { a.hi = 1; this.wave(rnd(1.3, 2.2)); this.chat('hi', 0.85); } else if (Math.random() < dt * 0.12) this.jump(); else if (Math.random() < dt * 0.10) this.chat(this.home() ? pick(['fine', 'come']) : pick(['come', 'eerie', 'wait'])); } else if (near(h.p) < 6) this.lookAt = h.head; break; }
        case 'body': { const m = a.b.body.mid; if (seek([m[0], 0, m[2]], 1.0)) { this.lookAt = m; this.gest = a.t < 2.5 ? 3 : 0; if (!a.said) { a.said = 1; this.chat('body', 0.8); } } break; }
        default:
      }
      return this.goal ? this.pace : 0;
    }
    wave(t) { this.gest = 1; this.gt = t; }
    jump() { if (this.hop <= 0 && this.hopV <= 0) this.hopV = rnd(1.6, 2.4); }
    // somebody waved: wave back
    greet(h) { if (this.state !== 'calm' || this.gest || this.afraid > 0 || M.dist(h.p, this.p) > 8 || !this.w.sees(this.head, h.head)) return; this.lookAt = h.head; this.eyeT = 2.5; this.yawTo = h.p; this.wave(rnd(1.2, 2.2)); this.chat('hi', 0.9); }
    // say something, if there is anybody to hear it (sound.js picks the words)
    chat(why, chance) { if (this.app.snd) this.app.snd.chat(this, why, chance); }

    update(dt) {
      this.age += dt; const b = this.body, mind = this.app.mind; this.fear = Math.max(0, this.fear - dt); this.wary = Math.max(0, this.wary - dt); this.afraid = Math.max(0, (this.afraid || 0) - dt); this.mouth = Math.max(0, this.mouth - dt * 0.7); if (this.gt > 0 && (this.gt -= dt) <= 0 && this.gest !== 3) this.gest = 0;
      if (this.far) return this.puppet(dt);
      if (this.dead) { if (b.muscle > 0) { b.muscle = Math.max(0, b.muscle - (dt * 0.4) / this.fade); if (Math.random() < dt * 5) this.twitch(0.8); } return; }
      if (b.mix > 0) b.mix = Math.max(0, b.mix - dt / 0.35);
      if (this.state === 'held' || this.state === 'caught') { this.struggle(dt); return; }
      if (this.state === 'down') { this.t -= dt; b.muscle = 0.25; if (Math.random() < dt * 4) this.twitch(0.5); if (this.t <= 0 && this.legs > 0) this.rise(); else if (this.t <= 0) { this.t = 1.5; this.stranded = (this.stranded || 0) + 1; if (this.stranded > 6) this.die(); } return; }
      if (this.inf) { this.fear = 0; this.scare = null; this.state = 'calm'; this.breath = 1; } this.think -= dt; if (this.think <= 0 && !this.inf) { this.think = this.near < 15 ? 0.12 : 0.26; const run = this.sense(), home = this.home(); if (run && !(home && !(this.afraid > 0 && this.foes.some((q) => q.i < 0)))) { this.fear = Math.max(this.fear, 3); const q = this.foes.filter((x) => x.go).sort((x, y) => x.r - y.r)[0]; this.scare = q.m.p.slice(); if (this.state !== 'flee') { this.state = 'flee'; this.act = null; this.gest = 0; this.path = this.goal = null; this.plan = 9; this.corner = 0; } } else if (this.state === 'flee' && (home || (!run && this.fear <= 0))) { this.state = 'calm'; this.act = { k: 'hang', t: home ? rnd(4, 9) + this.fear : rnd(1, 3) }; this.chat('eerie', 0.5); this.wary = 12; this.path = this.goal = null; } }
      let want = 0; this.plan = (this.plan || 0) + dt; this.pause = Math.max(0, (this.pause || 0) - dt);
      if (this.state === 'flee') { want = 9; this.breath = Math.max(0, this.breath - dt / 9); const hot = this.foes.some((q) => q.me && q.r < 5); if (!this.waiting && (this.plan > (hot ? 0.45 : 0.9) || (!this.goal && this.plan > 0.2))) this.flee(); }
      else if (this.inf) want = this.app.round.ph === 'hunt' ? this.app.round.prowl.prowl(this, dt) : 0; else { this.breath = Math.min(1, this.breath + dt / 12); want = this.live(dt); const hush = this.foes && this.foes.some((q) => q.hush); if (hush) { want = Math.min(want, 1.2); if (!this.hushed) this.chat('heard', 0.7); } this.hushed = hush; if (this.pause > 0) want = 0; else if (want && this.near < 26 && Math.random() < dt * 0.10) this.pause = rnd(0.5, 1.1); if (this.home() && this.near < 14 && this.act && this.act.k === 'go') { want = 0; this.act.t = Math.min(this.act.t, 6); } }
      let dir = null; if (want && this.goal) dir = this.steer(dt);
      // nowhere left to run, or it is right on top of it: jump aside at the last moment
      const foe = this.foes && this.foes.find((q) => q.i >= 0 && q.r < 6 && (q.me || q.m.state === 'chase')); if (foe && this.state === 'flee') { const dx = this.p[0] - foe.m.p[0], dz = this.p[2] - foe.m.p[2], d = Math.hypot(dx, dz) || 1; this.dodge = Math.max(0, (this.dodge || 0) - dt); if (d < (foe.m.o.wide ? 3.4 : 2.5) && this.dodge <= 0 && foe.m.v > 1.5) { this.dodge = 1.5; const s = [1, -1].map((k) => { const x = -dz / d * k, z = dx / d * k; let r = 0; while (r < 2.4 && this.w.navA[this.w.at(this.p[0] + x * (r + 0.4), this.p[2] + z * (r + 0.4))]) r += 0.4; return [r + rnd(0, 0.5), x, z]; }).sort((a, b) => b[0] - a[0])[0]; if (s[0] > 1) { this.side = [s[1] + dx / d * 0.35, s[2] + dz / d * 0.35]; this.sideT = 0.42; } } if (!dir && this.corner > 0) { dir = [dx, dz]; if (!this.w.navA[this.w.at(this.p[0] + dx / d * 0.7, this.p[2] + dz / d * 0.7)]) { dir = null; this.gest = 3; this.gt = 0.4; this.mouth = 1; } } }
      this.corner = Math.max(0, (this.corner || 0) - dt); if (this.sideT > 0) { this.sideT -= dt; dir = this.side; want = 9; }
      const max = this.top(); want = dir ? Math.min(want, max) : 0; let off = 0; if (dir) { off = M.angWrap(Math.atan2(-dir[0], -dir[1]) - this.yaw); const m = (this.state === 'flee' ? 9 : 6) * dt; this.yaw += M.clamp(off, -m, m); off = Math.abs(off); } else { const L = this.eyeT > 0 && this.yawTo ? this.yawTo : this.lookAt; if (L) { const o = M.angWrap(Math.atan2(-(L[0] - this.p[0]), -(L[2] - this.p[2])) - this.yaw); if (Math.abs(o) > 0.6) this.yaw += M.clamp(o, -2.8 * dt, 2.8 * dt); } }
      this.v += M.clamp(want * M.clamp(1.3 - off, 0.1, 1) - this.v, -14 * dt, 10 * dt); if (this.hopV || this.hop > 0) { this.hopV -= 9.8 * dt; this.hop += this.hopV * dt; if (this.hop <= 0) { this.hop = 0; this.hopV = 0; this.app.apeStep(this, [this.p[0], 0.02, this.p[2]], 2); } }
      const was = [this.p[0], this.p[2]]; let mx = -Math.sin(this.yaw) * this.v * dt, mz = -Math.cos(this.yaw) * this.v * dt; for (const a of this.app.apes.live) if (a !== this && a.state !== 'held') { const x = this.p[0] - a.p[0], z = this.p[2] - a.p[2]; if (x > 0.7 || x < -0.7 || z > 0.7 || z < -0.7) continue; const d = Math.hypot(x, z); if (d < 0.6 && d > 0.01) { mx += x / d * (0.6 - d) * dt * 5; mz += z / d * (0.6 - d) * dt * 5; } }
      const ok = (x, z) => this.w.navA[this.w.at(x, z)] > 0; if (ok(this.p[0] + mx, this.p[2])) this.p[0] += mx; else this.v *= 0.8; if (ok(this.p[0], this.p[2] + mz)) this.p[2] += mz; else this.v *= 0.8; const u = this.w.pushOut([this.p[0], this.gy + 0.42, this.p[2]], 0.17), l = Math.hypot(u[0], u[2]); if (l > 1e-4 && l < 0.4 && ok(this.p[0] + u[0], this.p[2] + u[2])) { this.p[0] += u[0] * Math.min(1, dt * 16); this.p[2] += u[2] * Math.min(1, dt * 16); }
      this.stuck = dir && Math.hypot(this.p[0] - was[0], this.p[2] - was[1]) < 0.1 * dt ? this.stuck + dt : 0; if (this.stuck > 0.6) { this.stuck = 0; this.goal = this.path = null; if (this.act) this.act.t = Math.min(this.act.t, 0.1); this.p[0] += (Math.floor(this.p[0]) + 0.5 - this.p[0]) * 0.3; this.p[2] += (Math.floor(this.p[2]) + 0.5 - this.p[2]) * 0.3; }
      this.show(dt);
    }
    // out of sight and not close: it moves and thinks, but nobody has to work out where its fingers are
    show(dt) { const b = this.body, at = this.app.loco.headW; b.skip = b.shut && M.dist(this.p, at) > 6 && b.mix <= 0; this.gy += (this.w.floorY(this.p[0], this.p[2]) - this.gy) * Math.min(1, dt * 12); if (b.skip) { this.y = this.eye + this.gy; this.head = [this.p[0], this.y, this.p[2]]; b.mid[0] = this.p[0]; b.mid[1] = this.y - 0.35; b.mid[2] = this.p[2]; for (let k = 0; k < 2; k++) { const q = this.ideal(k), h = this.h[k]; h.p = q; h.a = q; h.b = q; h.s = 1; } this.phase += dt; return; } this.animate(dt); }
    steer(dt) { const W = this.w, g = this.goal, d = Math.hypot(g[0] - this.p[0], g[2] - this.p[2]); if (d < 0.45) { this.goal = this.path = null; return null; } const T = this.path; if (!T) return [g[0] - this.p[0], g[2] - this.p[2]]; while (this.pi < T.length - 1 && Math.hypot(T[this.pi][0] - this.p[0], T[this.pi][1] - this.p[2]) < 0.5) this.pi++; this.cut = (this.cut || 0) - dt; if (this.cut <= 0 && this.pi < T.length - 1) { this.cut = 0.12; const q = T[this.pi + 1]; if (Math.hypot(q[0] - this.p[0], q[1] - this.p[2]) < 9 && W.walkClear(this.p[0], this.p[2], q[0], q[1], W.navA)) this.pi++; } const q = T[Math.min(this.pi, T.length - 1)]; return [q[0] - this.p[0], q[1] - this.p[2]]; }
    // eyes: on whatever matters most
    eyes() { if (this.far) return null; const dt = 1 / 72; this.eyeT = Math.max(0, (this.eyeT || 0) - dt); if (this.state === 'flee') return null; if (this.fear > 0 && this.scare) return [this.scare[0], 1, this.scare[2]]; if (this.eyeT > 0) return this.lookAt; this.blink -= dt; if (this.blink <= 0) { this.blink = rnd(1.2, 4.5); const h = this.app.apes.humans().find((q) => M.dist(q.p, this.p) < 6); this.lookAt = h && Math.random() < 0.6 ? h.head : Math.random() < 0.45 ? null : [this.p[0] + rnd(-4, 4), rnd(0.2, 1.6), this.p[2] + rnd(-4, 4)]; } return this.lookAt; }
    // a hand that is doing something else: 1 waving, 2 pointing, 3 over its face
    pose3(k, e, head) { const g = this.gest, on = (g === 1 && k === 1) || (g === 2 && k === 1) || g === 3; this.gk[k] = M.clamp(this.gk[k] + (on ? 0.09 : -0.09), 0, 1); const a = this.gk[k]; if (a <= 0) return null; const w = a * a * (3 - 2 * a), f = [-Math.sin(this.yaw), 0, -Math.cos(this.yaw)], r = [-f[2], 0, f[0]], sg = k ? 1 : -1, t = this.phase * 5.5; let to, q = M.qyaw(this.yaw); if (g === 3 || (g === 0 && this.lg === 3)) { to = M.add(M.addScaled(M.addScaled(head, f, 0.19 * e), r, sg * 0.07 * e), [0, -0.02, 0]); q = M.qmul(q, M.qaxis([1, 0, 0], 1.4)); } else { to = M.add(M.addScaled(M.addScaled(head, f, 0.16 * e), r, sg * (0.30 + 0.09 * Math.sin(t)) * e), [0, 0.13 * e, 0]); q = M.qmul(M.qmul(q, M.qaxis([1, 0, 0], 1.35)), M.qaxis([0, 0, 1], 0.45 * Math.sin(t))); } if (g) this.lg = g; const h = this.h[k].p; return { pos: M.lerp([h[0], h[1] + 0.035, h[2]], to, w), q: M.qslerp(M.qyaw(this.yaw), q, w) }; }

    // ---------- moving: hands take turns reaching forwards, the body swings after them
    animate(dt) {
      const v = this.v, half = this.halved, e = this.s / 0.69, stride = (0.30 + v * 0.21) * e, T = M.clamp(0.30 - v * 0.032, 0.13, 0.3), f = [-Math.sin(this.yaw), -Math.cos(this.yaw)], A = [this.arm(0), this.arm(1)], one = A[0] === 0 || A[1] === 0; this.flat += ((half ? 1 : 0) - this.flat) * Math.min(1, dt * 5);
      for (let k = 0; k < 2; k++) { const h = this.h[k], o = this.h[1 - k], q = this.ideal(k), behind = (q[0] - h.p[0]) * f[0] + (q[2] - h.p[2]) * f[1], far = Math.hypot(q[0] - h.p[0], q[2] - h.p[2]); if (h.s >= 1 && (behind > stride * 0.5 || far > stride * 0.5 + 0.22) && (one || o.s >= 0.55 || far > stride * 1.2)) { h.s = 0; h.a = h.p.slice(); h.T = T; } if (h.s < 1) { h.s = Math.min(1, h.s + dt / h.T); h.b = this.ideal(k, Math.min(stride * 0.5, 0.6) * M.clamp(v, 0, 1) + v * h.T * (1 - h.s)); const w = h.s * h.s * (3 - 2 * h.s); h.p = M.lerp(h.a, h.b, w); h.p[1] += Math.sin(w * Math.PI) * (0.10 + v * 0.02) * e; if (h.s >= 1 && A[k] > 0) this.app.apeStep(this, h.p, v); } }
      this.phase += dt * (1 + v * 0.6); const push = Math.max(0, Math.sin(Math.min(this.h[0].s, this.h[1].s) * Math.PI)), bob = push * v * 0.011 * e - (v < 0.2 ? 0 : 0.03), breathe = Math.sin(this.phase * 1.7) * 0.006, high = half ? 0.30 * e : this.eye * (one ? 0.86 : 1); const roof = this.w.C[this.w.at(this.p[0], this.p[2])] || 3; this.duck = (this.duck || 0) + ((this.gest === 3 ? 1 : 0) - (this.duck || 0)) * Math.min(1, dt * 5); this.y += (this.gy + Math.min(high, roof - this.gy - 0.24) - this.duck * 0.26 * e + this.hop + bob + breathe - this.y) * Math.min(1, dt * 9);
      // eyes: on whatever matters most
      let t = this.eyes ? this.eyes() : null;
      let ly = this.yaw, lp = -0.05 - v * 0.02; if (this.far && this.fly) { ly = this.yaw + this.fly[0]; lp = this.fly[1]; } else if (t) { const d = [t[0] - this.p[0], t[1] - this.y, t[2] - this.p[2]]; ly = this.yaw + M.clamp(M.angWrap(Math.atan2(-d[0], -d[2]) - this.yaw), -1.25, 1.25); lp = M.clamp(Math.atan2(d[1], Math.hypot(d[0], d[2])), -0.8, 0.6); } else if (this.state === 'flee' && Math.sin(this.phase * 1.1) > 0.78) ly += 1.1 * Math.sign(Math.sin(this.phase * 0.37)); M.qslerp(this.look, M.qmul(M.qyaw(ly), M.qaxis([1, 0, 0], lp)), Math.min(1, dt * 8), this.look);
      const lean = v * 0.028 * e + (this.duck || 0) * 0.10 * e, head = [this.p[0] + f[0] * (0.06 * e + lean), this.y, this.p[2] + f[1] * (0.06 * e + lean)]; this.head = head; const j = this.body; let scream = this.fear > 0 && (this.state === 'flee' || this.mouth > 0) ? 0.12 + 0.07 * Math.sin(this.phase * 5) + this.mouth * 0.14 : 0.0, say = this.loud || 0; if (say > 0.05) scream = 0.05 + say * 0.26; if (say || j.eyes !== 1) j.eyes += (1 + 0.45 * say - j.eyes) * Math.min(1, dt * 16); if (j.st[15] === 0) j.jaw += (scream - j.jaw) * Math.min(1, dt * 10);
      const q = M.qyaw(this.yaw), hands = [0, 1].map((k) => { const h = this.h[k], g = this.pose3(k, e, head); if (g && A[k] >= 1) return g; if (A[k] >= 1) return { pos: [h.p[0], h.p[1] + 0.035 + this.hop, h.p[2]], q }; const S = this.rig.wp[this.rig.sides[k].ua], s = this.s; if (A[k] === 0) return { pos: [h.p[0], h.p[1] + 0.2, h.p[2]], q }; const L = (this.rig.sides[k].L1 + this.rig.sides[k].L2) * s * 0.97; const d = M.norm(M.sub(h.p, S)); return { pos: M.addScaled(S, d, L), q }; }), touch = [0, 1].map((k) => A[k] >= 1 && this.h[k].s >= 1 && !(this.gk[k] > 0.05) && this.hop < 0.02);
      this.rig.pose({ head, headQ: this.look, hands, fingers: [[0.15, 0.15, 0.1], [0.15, 0.15, 0.1]], touch, normals: [UP, UP], scale: this.s, dt, flat: this.flat, eyes: half ? 0 : this.y - this.gy, yaw: this.yaw, hideHead: false });
    }
    // run by another player: go where they say, and move your own arms to get there
    puppet(dt) {
      const C = this.app.net, b = this.body; if (this.dead) return; if (b.mix > 0) b.mix = Math.max(0, b.mix - dt / 0.35); const t = C && C.when(this.far), k = t !== null && this.snap && this.snap.length ? V.pair(this.snap, t) : null; if (!k) { if (b.posed) this.show(dt); return; } const [a, c, w] = k;
      if (c.st > 1) { this.state = ['calm', 'flee', 'held', 'caught', 'down'][c.st]; if (b.posed) b.limp(0); this.p[0] = c.x; this.p[2] = c.z; this.head = [b.mid[0], b.mid[1] + 0.3, b.mid[2]]; return; }
      this.state = c.st ? 'flee' : 'calm'; const far = Math.hypot(c.x - this.p[0], c.z - this.p[2]) > 3; this.p[0] = a.x + (c.x - a.x) * w; this.p[2] = a.z + (c.z - a.z) * w; this.yaw = a.yaw + M.angWrap(c.yaw - a.yaw) * w; this.v = a.v + (c.v - a.v) * w; this.gest = c.g; this.fly = [a.ly + (c.ly - a.ly) * w, a.lp + (c.lp - a.lp) * w]; this.mouth = (c.fl & 15) / 15; if (c.fl & 16 && this.hop <= 0) this.hopV = 1.9; if (c.fl & 32) this.fear = 0.3; if (this.hopV || this.hop > 0) { this.hopV -= 9.8 * dt; this.hop += this.hopV * dt; if (this.hop <= 0) this.hop = this.hopV = 0; }
      if (!b.posed) { b.posed = true; b.mix = 1; b.from34 = b.bm.slice(); b.kins(); b.muscle = 0; this.rig.bodyYaw = null; } if (far || !b.wasPosed) { b.wasPosed = true; this.gy = this.w.floorY(this.p[0], this.p[2]); this.y = Math.min(this.eye + this.gy, Math.max(this.gy, this.y)); this.h = [0, 1].map((i) => { const q = this.ideal(i); return { p: q, a: q, b: q, s: 1 }; }); } this.show(dt);
    }
    // hanging from a hand or a claw: arms beat about, legs of nothing kick
    struggle(dt) { this.phase += dt; const b = this.body, t = this.phase, c = b.L[P.CHEST], q = [c.qx, c.qy, c.qz, c.qw], yaw = 0; this.mouth = 1; b.jaw += (0.2 + 0.12 * Math.sin(t * 13) - b.jaw) * Math.min(1, dt * 8); const base = [c.x, c.y, c.z], R = this.rig, s = this.s, H = [0, s * 0.45, 0], w = (k) => { const a = t * (5.2 + k * 0.9) + k * 2.1, sg = k ? 1 : -1; return [sg * (0.30 + 0.12 * Math.sin(a * 0.7)) * s / 0.69, (0.0 + 0.30 * Math.sin(a)) * s / 0.69, (-0.26 + 0.20 * Math.cos(a * 1.15)) * s / 0.69]; };
      R.pose({ head: M.add(base, H), headQ: M.qmul(M.qyaw(yaw + 0.5 * Math.sin(t * 3.1)), M.qaxis([1, 0, 0], 0.3 * Math.sin(t * 4.3))), hands: [0, 1].map((k) => ({ pos: M.add(base, w(k)), q: M.qyaw(yaw) })), fingers: [[0.3, 0.3, 0.2], [0.3, 0.3, 0.2]], touch: [false, false], normals: [UP, UP], scale: s, dt, yaw }); b.aims(); b.muscle = 0.55; this.fear = 9; }
    twitch(k) { const j = this.body.joints[(Math.random() * this.body.joints.length) | 0]; if (!j || !j.b || j.b.kin) return; const l = j.b; l.kick(0, 0, 0, rnd(-9, 9) * k, rnd(-9, 9) * k, rnd(-9, 9) * k); this.body.wake(); }
    prey() { const W = this.w; return { head: this.head, floor: 0, hidden: !ROUND(this.app) && W.hidden(this.head), on: !this.dead && this.state !== 'held' && this.state !== 'caught' && this.body.posed, shape: this.body.skip ? this.blob() : this.shape.place(), who: this }; }
    // a rough shape for monsters that catch it where nobody is looking
    blob() { const p = this.p, y = this.y; return { mid: [p[0], y - 0.3, p[2]], size: 0.45, inside: (a, b, c) => (a - p[0]) ** 2 + (c - p[2]) ** 2 < 0.045 && b > 0.1 && b < y + 0.1 }; }
    gone() { if (this.app.mind) this.app.mind.drop(this); this.body.drop(); this.app.gore.free(this.body); }
  }

  // ---------- how many there are, and what happens to the ones that die
  class Apes {
    constructor(app) { this.app = app; this.live = []; this.dead = []; this.wait = []; this.deaths = 0; this.peak = 0; }
    get all() { return this.live.concat(this.dead); }
    // real people, you first
    humans() { const a = this.app, L = a.loco, y = this.you || (this.you = { you: true }); y.p = [L.headW[0], 0, L.headW[2]]; y.head = L.headW; return a.vr ? [y].concat(a.friends ? a.friends.near() : []) : []; }
    players() { return 1 + (this.app.friends ? this.app.friends.count : 0); }
    want() { return Math.max(0, FULL - this.players()); }
    spot(zone, clear, far) { const W = this.app.world, R = this.app.mind && this.app.mind.rooms, L = (zone && R && R[zone] && R[zone].length ? R[zone] : W.walkableA); for (let i = 0; i < 80; i++) { const c = L[(Math.random() * L.length) | 0], x = (c % V.MAP.W) + 0.5, z = ((c / V.MAP.W) | 0) + 0.5; if (W.navA[c] < 2 || (zone && W.zone([x, 0, z]) !== zone)) continue; if (far && this.app.monsters && this.app.monsters.some((m) => Math.hypot(m.p[0] - x, m.p[2] - z) < 13)) continue; if (clear && (M.dist([x, 0.6, z], clear) < 7 || W.sees([x, 0.7, z], clear))) continue; return [x, 0, z]; } return null; }
    // a place far from every other ape, so they start out all over the building
    apart() { let best = null, bs = -1; for (let i = 0; i < 14; i++) { const p = this.spot(null, null, true); if (!p) continue; let d = 30; for (const a of this.live) d = Math.min(d, Math.hypot(a.p[0] - p[0], a.p[2] - p[2])); if (d > bs) { bs = d; best = p; } } return best || this.spot('lobby'); }
    add(at, o) { const a = new Ape(this.app, at, o); this.live.push(a); return a; }
    // someone to fill an empty place
    bot(at, who) { const used = new Set(this.live.concat(this.wait).map((a) => a.name)), free = NAMES.filter((n) => !used.has(n)), o = who || { name: pick(free.length ? free : NAMES), code: pick(COATS).map((v) => M.clamp(v + ((Math.random() * 3) | 0) - 1, 0, 9)), s: rnd(0.62, 0.74) }; const a = this.add(at, { name: o.name, code: o.code, s: o.s }); a.bot = true; this.app.tell('bot', a); return a; }
    // a body lying about from before: some pieces already missing
    corpse(at, tears = [], o = {}) { const a = this.add(at, o); a.body.alive = false; a.dead = true; a.state = 'dead'; this.live.pop(); this.dead.push(a); const b = a.body; b.onCrack = b.onRip = b.onPop = b.onOrgan = null; b.limp(0); b.sync(0); const c = b.L[P.CHEST]; c.kick(rnd(-1, 1), 0, rnd(-1, 1), rnd(-3, 3), rnd(-2, 2), rnd(-3, 3)); for (const t of tears) { b.rip(t); const l = b.side(t, 1); if (t !== 0) l.kick(rnd(-1.6, 1.6), 1, rnd(-1.6, 1.6)); } if (b.chain) { b.chain.s = b.chain.max; b.chain.done = true; b.side(0, 1).kick(rnd(-1.5, 1.5), 1.6, rnd(-1.5, 1.5)); } a.age = o.age || 0; a.hook(); return a; }
    begin() {
      for (const a of this.all) a.gone(); this.live = []; this.dead = []; this.wait = []; if ((this.app.net && this.app.net.guest) || ROUND(this.app)) return; const n = this.want(); for (let i = 0; i < n; i++) { const p = i < 3 ? this.spot('lobby') : this.apart(); if (p) this.bot(p); }
      this.corpse([54 + rnd(-0.6, 0.6), 0, 68], [pick([2, 3]), 0]); this.corpse(this.spot('hall') || [52, 0, 50], [1]); }
    died(a) { this.live = this.live.filter((q) => q !== a); if (!this.dead.includes(a)) this.dead.push(a); a.age = 0; this.deaths++; if (a.bot && !a.far) { a.bot = false; const old = a.id; a.id = a.body.id = nid(); this.app.tell('died', a, old); if (ROUND(this.app)) this.app.round.fell(a); else this.wait.push({ name: a.name, code: a.code, s: a.s, t: rnd(4, 9) }); } }
    adopt(body, fur) { // your own old body stays where you died
      const a = Object.create(Ape.prototype); Object.assign(a, { app: this.app, w: this.app.world, body, rig: body.rig, s: body.s, id: nid(), name: '', code: [0, 0, 0], dead: true, state: 'dead', age: 0, fade: 1.5, p: [0, 0, 0], fear: 0, mouth: 0, phase: 0, told: [], know: [], foes: [], gk: [0, 0], hop: 0, far: null }); body.ape = a; body.own = false; body.alive = false; body.id = a.id; a.hook(); this.dead.push(a); return a; }
    slap(a, b) { const p = [b.p[0], b.y - 0.2, b.p[2]]; if (M.dist(p, this.app.loco.headW) < 14) this.app.at('grab', p, 0.5, rnd(0.95, 1.1)); b.jump(); }
    fade(id) { const a = this.dead.find((q) => q.id === id); if (a && a.age < KEEP - 2.2) a.age = KEEP - 2.2; }
    drop(a) { this.live = this.live.filter((q) => q !== a); this.dead = this.dead.filter((q) => q !== a); a.gone(); }
    update(dt) {
      const app = this.app, mine = !(app.net && app.net.guest); for (const a of this.live.slice()) a.update(dt); for (const a of this.dead) a.update(dt);
      for (const a of this.dead) { const b = a.body; b.wet = M.clamp(1.12 - a.age / 260, 0.35, 1); if (a.age > KEEP - 2.2) { b.fade = M.clamp((a.age - KEEP + 2.2) / 2.2, 0, 1); b.fresh = true; } } const old = this.dead.filter((a) => a.age > KEEP); if (this.dead.filter((a) => a.age <= KEEP - 2.2).length > (mine ? MAXDEAD : MAXDEAD + 5)) { // one too many: whoever runs the room says which one goes. Those already fading do not count, or all of them would go
        const o = this.dead.filter((a) => a.age <= KEEP - 2.2 && !app.ph.grips.some((g) => g.b.owner === a.body)).sort((x, y) => y.age - x.age)[0]; if (o) { o.age = KEEP - 2.2; if (mine) app.tell('fade', o); } } for (const a of old) a.gone(); if (old.length) this.dead = this.dead.filter((a) => a.age <= KEEP);
      if (!mine || this.next > 100 || ROUND(app)) return; for (const w of this.wait) w.t -= dt; const want = this.want(), have = this.live.filter((a) => a.bot).length;
      if (have + this.wait.length > want) { if (this.wait.length) this.wait.pop(); else { const hs = this.humans(), o = this.live.filter((a) => a.bot && a.state === 'calm').map((a) => [Math.min(...hs.map((h) => M.dist(h.p, a.p)), 99), a]).sort((x, y) => y[0] - x[0])[0]; if (o) { app.tell('left', o[1]); this.drop(o[1]); } } }
      else if (have + this.wait.length < want) { const p = have < want - 1 ? this.apart() : this.spot('lobby'); if (p) this.bot(p); } const w = this.wait.find((q) => q.t <= 0); if (w && have < want) { this.wait = this.wait.filter((q) => q !== w); const p = this.spot(Math.random() < 0.75 ? 'lobby' : 'safe room'); if (p) this.bot(p, w); }
      // a raised hand gets a wave back
      for (const h of this.humans()) { const up = h.you ? app.loco.handW.some((q) => q && q[1] > h.head[1] + 0.13) : h.up; h.wt = up ? (h.wt || 0) + dt : 0; if (h.wt > 0.5 && !(h.wu > app.mind.t)) { h.wu = app.mind.t + 6; for (const a of this.live) if (!a.far) a.greet(h); } }
    }
    // everyone near enough to see it is afraid of whoever did that for a while
    witness(p, by) { for (const a of this.live) if (!a.far && M.dist(a.p, p) < 9 && this.app.world.sees(a.head, [p[0], p[1] + 0.2, p[2]])) { a.afraid = 22; a.scarer = by || null; a.fear = Math.max(a.fear, 8); a.scare = p.slice(); a.mouth = 1; a.think = 0; } }
  }
  V.Ape = Ape; V.Apes = Apes; V.FULL = FULL;
})(globalThis.V || (globalThis.V = {}));

// ===== ui.js =====
// The settings board (click the LEFT stick) and the short message line.
(function (V) {
  'use strict';
  const M = V.m, PW = 640, PH = 815, F = (s, w = 700) => `${w} ${s}px Overpass, "Trebuchet MS", sans-serif`;
  const C = { board: '#1d2b2a', dark: '#0b1211', cream: '#e4efe6', gold: '#f0b32e', btn: '#33504d', hov: '#a8541c' };
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  // a steel control plate with a hazard strip along the top
  const plate = (x, w, h) => { rr(x, 4, 4, w - 8, h - 8, 18); x.fillStyle = C.board; x.fill(); x.save(); x.clip(); for (let i = -1; i < w / 40; i++) { x.fillStyle = C.gold; x.beginPath(); x.moveTo(i * 44, 24); x.lineTo(i * 44 + 22, 24); x.lineTo(i * 44 + 40, 4); x.lineTo(i * 44 + 18, 4); x.fill(); } x.restore(); x.lineWidth = 8; x.strokeStyle = C.dark; rr(x, 4, 4, w - 8, h - 8, 18); x.stroke(); };

  class Panel {
    constructor(g, app) { this.g = g; this.app = app; this.cv = V.canvas(PW, PH); this.cx = this.cv.getContext('2d'); this.tex = g.texture(this.cv, { clamp: true }); this.open = false; this.hover = null; this.dirty = true; this.w = 0.46; this.h = this.w * PH / PW; this.dot = this.makeDot(); }
    makeDot() { const c = V.canvas(32, 32), x = c.getContext('2d'); x.fillStyle = C.gold; x.beginPath(); x.arc(16, 16, 13, 0, 7); x.fill(); x.lineWidth = 3; x.strokeStyle = C.dark; x.stroke(); return this.g.texture(c, { clamp: true }); }
    items() {
      const a = this.app, S = a.S, pc = (v) => Math.round(v * 100) + '%', sg = (v) => (v > 0 ? '+' : '') + v;
      return [
        { l: 'Height', v: sg(Math.round(S.height * 100)) + ' cm', d: (k) => a.set('height', S.height + k * 0.02, -0.3, 0.5) },
        { l: 'Arm length', v: pc(S.arm), d: (k) => a.set('arm', S.arm + k * 0.05, 0.7, 1.5) },
        { l: 'Hand angle', v: sg(S.tilt) + '\u00b0', d: (k) => a.set('tilt', S.tilt + k * 5, -60, 60) },
        { l: 'Turning', v: S.turn === 'snap' ? 'Snap' : S.turn === 'smooth' ? 'Smooth' : 'Off', d: (k) => { const o = ['snap', 'smooth', 'off']; a.set('turn', o[(o.indexOf(S.turn) + k + 3) % 3]); } },
        { l: 'Volume', v: pc(S.vol), d: (k) => a.set('vol', S.vol + k * 0.1, 0, 1) },
        { l: 'Music', v: pc(S.music), d: (k) => a.set('music', S.music + k * 0.1, 0, 1) },
        { l: 'Vibration', v: pc(S.buzz), d: (k) => a.set('buzz', S.buzz + k * 0.25, 0, 1) },
        { b: 'Measure my height again', act: () => a.measure() },
        { b: 'Close', act: () => this.toggle() },
      ];
    }
    draw() {
      const x = this.cx, a = this.app; x.clearRect(0, 0, PW, PH); plate(x, PW, PH); x.textBaseline = 'middle';
      x.fillStyle = C.gold; x.font = '400 50px "Saira Stencil One", Impact, sans-serif'; x.textAlign = 'center'; x.fillText('Settings', PW / 2, 66);
      x.fillStyle = C.cream; x.font = F(24, 600); x.fillText(a.finder.eye ? `Your eyes: ${Math.round(a.finder.eye * 100)} cm    In game: ${Math.round(a.loco.targetH * 100)} cm    Ambers: ${a.me_.ambers || 0}` : 'Measuring your height', PW / 2, 112, PW - 60);
      this.zones = []; let y = 142;
      const B = (bx, by, w, h, t, id, act) => { const hv = this.hover === id; rr(x, bx, by, w, h, 14); x.fillStyle = hv ? C.hov : C.btn; x.fill(); x.lineWidth = 4; x.strokeStyle = hv ? C.gold : C.dark; x.stroke(); x.fillStyle = C.cream; x.textAlign = 'center'; x.fillText(t, bx + w / 2, by + h / 2 + 3); this.zones.push({ x: bx - 4, y: by - 4, w: w + 8, h: h + 8, id, act }); };
      this.items().forEach((r, i) => {
        if (r.b) { x.font = F(29); B(36, y + 4, PW - 72, 56, r.b, 'b' + i, r.act); y += 67; return; }
        x.textAlign = 'left'; x.fillStyle = C.cream; x.font = F(32); x.fillText(r.l, 40, y + 34); x.textAlign = 'center'; x.font = F(30); x.fillText(r.v, 456, y + 34);
        x.font = F(44, 900); B(290, y + 4, 78, 58, '\u2212', 'm' + i, () => r.d(-1)); B(PW - 114, y + 4, 78, 58, '+', 'p' + i, () => r.d(1)); y += 72;
      });
      this.g.update(this.tex, this.cv); this.dirty = false;
    }
    toggle(headL, q) { this.open = !this.open; this.hover = null; this.dirty = true; if (this.open && headL) { const w = M.yawOf(q); this.at = { p: [headL[0] - Math.sin(w) * 0.62, headL[1] - 0.06, headL[2] - Math.cos(w) * 0.62], w }; } }
    frame() { const L = this.app.loco, q = M.qmul(M.qyaw(L.rigYaw + this.at.w), M.qaxis([1, 0, 0], -0.12)); return { c: L.toWorld(this.at.p), r: M.qrot(q, [1, 0, 0]), u: M.qrot(q, [0, 1, 0]), n: M.qrot(q, [0, 0, 1]) }; }
    // where a pointer ray lands: {hit, zone} or null
    ray(o, d) {
      const f = this.frame(), den = M.dot(d, f.n); if (den > -1e-3) return null;
      const t = M.dot(M.sub(f.c, o), f.n) / den; if (t < 0 || t > 4) return null;
      const hit = M.addScaled(o, d, t), rel = M.sub(hit, f.c), px = (M.dot(rel, f.r) / this.w + 0.5) * PW, py = (0.5 - M.dot(rel, f.u) / this.h) * PH;
      if (px < 0 || py < 0 || px > PW || py > PH) return null;
      return { hit, zone: (this.zones || []).find((z) => px >= z.x && px <= z.x + z.w && py >= z.y && py <= z.y + z.h) || null };
    }
    quad() { if (this.dirty) this.draw(); const f = this.frame(); return { tex: this.tex, pos: f.c, right: f.r, up: f.u, w: this.w, h: this.h, top: 1 }; }
  }

  class Hud {
    constructor(g) { this.g = g; this.cv = V.canvas(768, 128); this.tex = g.texture(this.cv, { clamp: true }); this.until = 0; this.pos = null; }
    say(t, ms = 4000) { const x = this.cv.getContext('2d'); x.clearRect(0, 0, 768, 128); rr(x, 6, 14, 756, 100, 24); x.fillStyle = 'rgba(11,18,17,.88)'; x.fill(); x.font = F(35); x.fillStyle = C.cream; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 384, 67, 720); this.g.update(this.tex, this.cv); this.until = performance.now() + ms; }
    quad(head, q, dt) {
      const left = this.until - performance.now(); if (left <= 0) { this.pos = null; return null; }
      const w = M.yawOf(q), want = [head[0] - Math.sin(w) * 1.2, head[1] - 0.22, head[2] - Math.cos(w) * 1.2];
      this.pos = !this.pos || M.dist(this.pos, want) > 2 ? want : M.lerp(this.pos, want, Math.min(1, dt * 6));
      const n = M.norm([head[0] - this.pos[0], 0, head[2] - this.pos[2]]);
      return { tex: this.tex, pos: this.pos, right: [n[2], 0, -n[0]], up: [0, 1, 0], w: 0.66, h: 0.11, top: 1, col: [1, 1, 1, Math.min(1, left / 400)] };
    }
  }
  // everything written on the walls
  const TITLE = '400 %px "Saira Stencil One", Impact, sans-serif', head = (x, px) => (x.font = TITLE.replace('%', px));
  V.signTexture = (g, s) => { const h = 128, w = Math.round(h * s.w / s.h), c = V.canvas(w, h), x = c.getContext('2d'); const bg = s.go === 1 ? '#0f6b3a' : s.go === 2 ? '#7a1a12' : '#20302f'; x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 5; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = s.go === 1 ? '#d8ffe6' : '#efe9d6'; x.textAlign = 'center'; x.textBaseline = 'middle'; head(x, 74); x.fillText(s.text, w / 2, h / 2 + 5, w - 44); return g.texture(c, { clamp: true }); };
  // the sky over the forest: stars, thin cloud, and a moon that is nearly full
  V.skyTexture = (g) => {
    const S = 1024, c = V.canvas(S, S), x = c.getContext('2d'), R = M.rng(91); let q = x.createRadialGradient(S * 0.5, S * 0.5, 40, S * 0.5, S * 0.5, S * 0.40); q.addColorStop(0, '#070c16'); q.addColorStop(0.45, '#0d1622'); q.addColorStop(0.78, '#28323f'); q.addColorStop(1, '#3a4450'); x.fillStyle = q; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 900; i++) { const a = R(), k = R() ** 6 * 1.5 + 0.35; x.fillStyle = `rgba(${200 + a * 55 | 0},${215 + a * 30 | 0},255,${0.25 + R() * 0.7})`; x.beginPath(); x.arc(R() * S, R() * S, k, 0, 7); x.fill(); }
    const mx = S * 0.70, my = S * 0.30; q = x.createRadialGradient(mx, my, 18, mx, my, 210); q.addColorStop(0, 'rgba(190,212,255,.55)'); q.addColorStop(0.22, 'rgba(120,150,205,.20)'); q.addColorStop(1, 'rgba(80,110,170,0)'); x.fillStyle = q; x.fillRect(0, 0, S, S); q = x.createRadialGradient(mx - 6, my - 6, 4, mx, my, 27); q.addColorStop(0, '#fbfdff'); q.addColorStop(0.8, '#dfe8f5'); q.addColorStop(1, '#a9b8cc'); x.fillStyle = q; x.beginPath(); x.arc(mx, my, 26, 0, 7); x.fill(); for (const [a, b, r] of [[-8, -4, 6], [6, 5, 8], [2, -12, 4], [-10, 9, 5], [12, -6, 3]]) { x.fillStyle = 'rgba(120,136,160,.30)'; x.beginPath(); x.arc(mx + a, my + b, r, 0, 7); x.fill(); }
    x.filter = 'blur(9px)'; for (let i = 0; i < 70; i++) { const a = R() * S, b = R() * S, w = 60 + R() * 170; x.fillStyle = `rgba(${70 + R() * 40 | 0},${86 + R() * 40 | 0},${110 + R() * 40 | 0},${0.05 + R() * 0.09})`; x.beginPath(); x.ellipse(a, b, w, 10 + R() * 26, -0.35 + R() * 0.3, 0, 7); x.fill(); } x.filter = 'none'; return g.texture(c, { clamp: true });
  };
  V.mapTexture = (g, w) => {
    const K = 11, W0 = V.MAP.FW, D0 = V.MAP.FD, c = V.canvas(W0 * K, D0 * K), x = c.getContext('2d'), tex = g.texture(c, { clamp: true });
    const draw = () => { x.fillStyle = '#13201f'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = 'rgba(200,230,220,.06)'; x.lineWidth = 1; for (let i = 0; i < W0; i += 4) { x.beginPath(); x.moveTo(i * K, 0); x.lineTo(i * K, c.height); x.stroke(); } for (let i = 0; i < D0; i += 4) { x.beginPath(); x.moveTo(0, i * K); x.lineTo(c.width, i * K); x.stroke(); }
    const R = (r, f) => { x.fillStyle = f; x.fillRect(r[0] * K, r[1] * K, (r[2] - r[0]) * K, (r[3] - r[1]) * K); };
    for (const r of w.rooms) R(r, r[5] === 'corridor' ? '#4d615d' : r[5] === 'monster room' ? '#7a1f16' : r[6] === 'Safe' || r[6] === 'Lobby' ? '#1f9455' : '#75877f'); for (const d of w.doors) R(d, '#4d615d'); for (const v of w.vents) if (v[4] === 0) R(v, '#35d07a');
    x.fillStyle = '#1f9455'; for (let z = 0; z < D0; z++) for (let i = 0; i < 48; i++) if (w.inCave([i + 0.5, 0, z + 0.5]) && w.C[w.at(i, z)] > 0.8) { x.beginPath(); x.arc((i + 0.5) * K, (z + 0.5) * K, K * 0.92, 0, 7); x.fill(); } for (const v of w.mouths || []) R(v, '#35d07a');
    x.textAlign = 'center'; x.textBaseline = 'middle'; for (const r of w.rooms) if (r[6]) { const safe = r[6] === 'Safe' || r[6] === 'Lobby' || r[6] === 'Monsters'; x.fillStyle = safe ? '#eafff2' : '#0d1716'; head(x, r[6] === 'Safe' || r[6] === 'Monsters' ? 32 : 40); const cx = (r[0] + r[2]) / 2 * K, cy = (r[1] + r[3]) / 2 * K, W = (r[2] - r[0]) * K - 14; r[6] === 'Loading dock' || r[6] === 'Containment' ? r[6].split(' ').forEach((t, i, a) => x.fillText(t, cx, cy + (i - (a.length - 1) / 2) * 44, W)) : x.fillText(r[6], cx, cy, W); }
    x.fillStyle = C.gold; x.font = F(34); x.fillText('You are here', 59 * K, 88.4 * K); x.fillStyle = '#35d07a'; x.textAlign = 'left'; x.textAlign = 'right'; x.fillText('Green: monsters cannot follow you', 113 * K, 93.6 * K); if (w.mouths && w.mouths.length) { x.textAlign = 'center'; x.fillStyle = '#eafff2'; head(x, 40); x.fillText('Caves', 9.4 * K, 83.5 * K); }
      g.update(tex, c); };
    draw(); return { tex, draw }; };
  V.logoTexture = (g) => { const c = V.canvas(1024, 212), x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '400 215px "Saira Stencil One", Impact, sans-serif'; x.fillStyle = 'rgba(0,0,0,.5)'; x.fillText('GORA', 520, 120); x.fillStyle = '#b3241a'; x.fillText('GORA', 512, 112); return g.texture(c, { clamp: true }); };
  V.fileTexture = (g, name, tips, pic) => { const c = V.canvas(460, 800), x = c.getContext('2d'); x.fillStyle = '#d9d2bb'; x.fillRect(0, 0, 460, 800); x.fillStyle = '#7a1a12'; x.fillRect(0, 0, 460, 96); x.fillStyle = '#efe9d6'; x.textAlign = 'center'; x.textBaseline = 'middle'; head(x, 62); x.fillText(name, 230, 54); x.drawImage(pic, 24, 118, 412, 510); x.strokeStyle = '#2b2a26'; x.lineWidth = 6; x.strokeRect(24, 118, 412, 510); x.fillStyle = '#23231f'; x.font = F(29); tips.forEach((t, i) => x.fillText(t, 230, 676 + i * 54, 424)); return g.texture(c, { clamp: true }); };
  V.Panel = Panel; V.Hud = Hud;
  // a name to float over a head
  V.nameTexture = (G, name, old) => { const c = V.canvas(480, 96), x = c.getContext('2d'); x.font = '900 58px Overpass, "Trebuchet MS", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 11; x.lineJoin = 'round'; x.strokeStyle = 'rgba(6,10,9,.85)'; x.strokeText(name, 240, 51, 460); x.fillStyle = '#f0f4ea'; x.fillText(name, 240, 51, 460); if (old) { G.update(old, c); return old; } return G.texture(c, { clamp: true }); };
})(globalThis.V || (globalThis.V = {}));

// ===== monsters.js =====
// The four things in the facility. Each one hunts its own way:
//   Stalker   sees you from very far off, steady and quick. Break its line of sight.
//   Crawler   the fastest, but only in a straight line. It turns badly and gets tired.
//   Hollow    nearly blind, hears every hard hit your hands make. Go quiet.
//   Echo      poor eyes, but a loud noise anywhere in the building reaches it, and it comes to look.
// None of them fit through crawl spaces, and none of them can climb. They only catch you by really touching you:
// points spread over their skin, moved by their bones every frame, against the shape of your head and body.
(function (V) {
  'use strict';
  const M = V.m, UP = [0, 1, 0], FAST = 1.16;
  V.MONS = 8; // the four of them, and a second one of each for when two are let in
  V.SPECS = {
    Stalker: { rig: 'STALKER', scale: 1.02, home: [52.2, 14.4], walk: 1.5, run: 4.6, tired: 4.0, stamina: 7, accel: 7, turn: 3.4, sight: 30, side: 0.1, hear: 0.8, girth: 0.3, stare: 0.9, spread: 0.62, ahead: 0.38, pitch: 1, lift: 0.34, step: 1, skin: 0.08, palm: 0.12, gaze: 1, trunk: [0.40, 1.42], tips: ['Sees you from very far away.', 'Break its line of sight.'] },
    Crawler: { rig: 'CRAWLER', scale: 1.12, foot: 'stomp', home: [56.7, 14.4], walk: 1.2, run: 5.7, tired: 3.6, stamina: 4.2, accel: 5, turn: 1.7, sight: 17, side: 0.3, hear: 0.8, girth: 0.42, stare: 1.1, spread: 0.95, ahead: 0.5, pitch: 0.5, lift: 0.3, step: 0.8, skin: 0.11, palm: 0.12, wide: 1, trunk: [0.15, 1.13], tips: ['Fastest in a straight line.', 'Dodge sideways. It tires out.'] },
    Hollow: { rig: 'HOLLOW', scale: 1.04, home: [61.2, 14.4], walk: 1.8, run: 4.2, tired: 3.8, stamina: 10, accel: 9, turn: 4.6, sight: 7, side: -0.4, hear: 2.3, girth: 0.38, stare: 0.6, spread: 0.7, ahead: 0.42, pitch: 0.9, lift: 0.42, step: 1.18, skin: 0.11, palm: 0.12, blind: 1, trunk: [0.46, 1.40], tips: ['Almost blind. Hears hard hits.', 'Move softly to lose it.'] },
    Echo: { rig: 'ECHO', scale: 1.0, foot: 'slap', home: [65.8, 14.4], walk: 1.6, run: 4.7, tired: 3.9, stamina: 6.5, accel: 8, turn: 3.6, sight: 8, side: 0.2, hear: 1.6, girth: 0.32, stare: 0.7, spread: 0.6, ahead: 0.4, pitch: 0.9, lift: 0.36, step: 1.08, skin: 0.09, palm: 0.12, blind: 1, loud: 3.4, trunk: [0.50, 1.32], tips: ['Hears loud noises from', 'across the whole map.'] },
  };

  // ---------- skin points: a couple of thousand spots about 5 cm apart all over the model, with their bones
  function skinPoints(tpl, gap) {
    const seen = new Set(), P = [], J = [], W = []; const add = (m, a, b, c, u, v) => { // a point on a triangle, blended from its corners
      const w = 1 - u - v, x = [0, 1, 2].map((k) => m.pos[a * 3 + k] * w + m.pos[b * 3 + k] * u + m.pos[c * 3 + k] * v), key = x.map((q) => Math.round(q / gap)).join(); if (seen.has(key)) return; seen.add(key);
      const g = new Map(); for (const [i, f] of [[a, w], [b, u], [c, v]]) for (let k = 0; k < 4; k++) { const q = m.wgt[i * 4 + k] * f; if (q > 0) g.set(m.jnt[i * 4 + k], (g.get(m.jnt[i * 4 + k]) || 0) + q); }
      const top = [...g].sort((q, r) => r[1] - q[1]).slice(0, 4), sum = top.reduce((q, r) => q + r[1], 0); P.push(...x); for (let k = 0; k < 4; k++) { J.push(top[k] ? top[k][0] : 0); W.push(top[k] ? top[k][1] / sum : 0); }
    };
    for (const m of tpl.meshes) for (let t = 0; t < m.idx.length; t += 3) { const [a, b, c] = [m.idx[t], m.idx[t + 1], m.idx[t + 2]], e = (i, j) => Math.hypot(m.pos[i * 3] - m.pos[j * 3], m.pos[i * 3 + 1] - m.pos[j * 3 + 1], m.pos[i * 3 + 2] - m.pos[j * 3 + 2]), n = Math.min(12, Math.max(1, Math.ceil(Math.max(e(a, b), e(b, c), e(c, a)) / gap))); for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) add(m, a, b, c, i / n, j / n); }
    return { n: P.length / 3, P: new Float32Array(P), J: new Uint8Array(J), W: new Float32Array(W) };
  }
  // your own shape, measured from the ape model: egg shapes for skull, muzzle, neck, chest and belly, each fixed to its bone.
  // Arms and hands are left out on purpose: a hand flung past a monster is not a catch.
  class Shape {
    constructor(rig) {
      const t = rig.tpl, B = t.byName; this.rig = rig; this.parts = [];
      const fit = (bone, pick, keep = 0.97) => { // tightest box round the skin that belongs to a bone, then an egg inside it
        const j = B[bone], im = t.ibm.subarray(j * 16, j * 16 + 16), pts = []; for (const m of t.meshes) for (let v = 0; v < m.count; v++) { let w = 0; for (let k = 0; k < 4; k++) if (m.jnt[v * 4 + k] === j) w += m.wgt[v * 4 + k]; if (w < 0.5) continue; const p = M.m4point(im, [m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]]); if (!pick || pick(p)) pts.push(p); }
        if (pts.length < 8) return; const ax = [0, 1, 2].map((k) => { const a = pts.map((p) => p[k]).sort((x, y) => x - y), c = Math.floor(a.length * (1 - keep) / 2); return [a[c], a[a.length - 1 - c]]; });
        this.parts.push({ j, c: ax.map(([a, b]) => (a + b) / 2), r: ax.map(([a, b]) => Math.max(0.03, (b - a) / 2)) });
      };
      fit('Head', (p) => Math.abs(p[0]) < 0.2); fit('Neck'); fit('Chest'); fit('Spine'); fit('Root');
    }
    // put the eggs where your bones are now; gives back the middle and size of the whole lot
    place() { const { wp, wq } = this.rig, s = this.rig.scale; for (const p of this.parts) { p.at = M.add(wp[p.j], M.qrot(wq[p.j], M.scale(p.c, s))); p.iq = M.qconj(wq[p.j]); p.s = s; } this.mid = this.parts[Math.min(2, this.parts.length - 1)].at; this.size = 0.75 * s + 0.15; return this; }
    inside(x, y, z) { for (const p of this.parts) { const d = M.qrot(p.iq, [x - p.at[0], y - p.at[1], z - p.at[2]]), a = d[0] / (p.r[0] * p.s), b = d[1] / (p.r[1] * p.s), c = d[2] / (p.r[2] * p.s); if (a * a + b * b + c * c < 1) return true; } return false; }
  }
  V.Shape = Shape; V.skinPoints = skinPoints;

  class Monster {
    constructor(name, tpl, meshes, world, sound) {
      this.name = name; this.o = V.SPECS[name]; this.w = world; this.sound = sound; this.meshes = meshes; this.tpl = tpl;
      this.rig = new V.RigPose(tpl, { palm: this.o.palm, skin: this.o.skin }); for (const s of this.rig.sides) s.tilt = [0, 0, 0, 1];
      const r = this.rig.rest, B = tpl.byName; this.rootY = r.rp[B.Root][1] * this.o.scale; this.eyeY = (r.rp[B['Eye.L']][1] + r.rp[B['Eye.R']][1]) / 2 * this.o.scale; this.eyeZ = r.rp[B['Eye.L']][2] * this.o.scale;
      this.skin = skinPoints(tpl, 0.05); this.arm = (this.rig.sides[0].L1 + this.rig.sides[0].L2) * this.o.scale; this.shoulder = r.rp[B['UpperArm.L']][1] * this.o.scale;
      this.top = this.shoulder + this.arm * 0.62; // eyes higher than this are out of its reach
      this.reset();
    }
    // another one of it with bones of its own, for the stand in the monster room
    twin() { const t = Object.create(Monster.prototype); for (const k of ['name', 'o', 'w', 'meshes', 'tpl', 'skin', 'arm', 'shoulder', 'top', 'rootY', 'eyeY', 'eyeZ']) t[k] = this[k]; t.sound = { step() {} }; t.rig = new V.RigPose(this.tpl, { palm: this.o.palm, skin: this.o.skin }); t.reins(); t.reset(); return t; }
    // how the hands sit: a player's hold controllers, its own do not
    reins(deg) { if (deg === undefined) for (const s of this.rig.sides) s.tilt = [0, 0, 0, 1]; else this.rig.setTilt(deg); }
    // moved by a player. w: {head, headQ, hands: [{pos, q}], fingers, touch, mine, tilt}
    ride(w, dt) {
      const o = this.o, h = w.head; this.claws = null; this.rode = w; this.reins(w.tilt); const x = h[0], z = h[2]; if (this.at_) { const v = Math.hypot(x - this.at_[0], z - this.at_[1]) / Math.max(dt, 1e-3); this.v += (Math.min(v, 9) - this.v) * Math.min(1, dt * 7); } this.at_ = [x, z];
      this.rig.pose({ head: h, headQ: w.headQ, hands: w.hands, fingers: w.fingers, touch: w.touch, normals: w.normals || [UP, UP], scale: o.scale, dt, trunk: o.trunk, eyes: h[1], hideHead: !!w.mine }); this.yaw = this.rig.bodyYaw; M.qcopy(w.headQ, this.look); this.p[0] = x + Math.sin(this.yaw) * 0.3; this.p[2] = z + Math.cos(this.yaw) * 0.3; for (let i = 0; i < 2; i++) { this.h[i].p = w.hands[i].pos.slice(); this.h[i].s = 1; }
    }
    // is any of its skin really inside you, with no wall or glass between? player.shape is your own body
    touching(player) {
      const S = player.shape; if (!S || M.dist([this.p[0], S.mid[1], this.p[2]], S.mid) > 3.4) return null; const { n, P, J, W } = this.skin, B = this.rig.full, m = S.mid, r2 = S.size * S.size;
      for (let i = 0; i < n; i++) {
        const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; let a = 0, b = 0, c = 0;
        for (let k = 0; k < 4; k++) { const w = W[i * 4 + k]; if (!w) break; const o = J[i * 4 + k] * 16; a += w * (B[o] * x + B[o + 4] * y + B[o + 8] * z + B[o + 12]); b += w * (B[o + 1] * x + B[o + 5] * y + B[o + 9] * z + B[o + 13]); c += w * (B[o + 2] * x + B[o + 6] * y + B[o + 10] * z + B[o + 14]); }
        if ((a - m[0]) ** 2 + (b - m[1]) ** 2 + (c - m[2]) ** 2 > r2 || !S.inside(a, b, c)) continue;
        const from = [this.p[0], M.clamp(player.head[1], 0.5, this.eyeY + this.air), this.p[2]]; if (this.w.sees(from, player.head, true) || this.w.sees(this.eye, player.head, true)) return [a, b, c];
      }
      return null;
    }
    reset() {
      this.rider = null; this.rode = null; this.reins(); this.at_ = null; this.seek = null; this.air = 0; this.leap = null; this.nearT = 0; this.hush = false; this.rushK = 1; this.grab = [0, 0]; this.swipe = 0; this.rest = 0; this.busy = null; this.meal = null; this.quarry = null; this.pickT = 0;
      this.p = [this.o.home[0], 0, this.o.home[1]]; this.yaw = Math.PI; this.v = 0; this.state = 'roam'; this.t = 0; this.path = null; this.think = Math.random() * 0.3; this.seen = 0; this.calm = 0; this.energy = this.o.stamina; this.last = null; this.wait = 1 + Math.random() * 3; this.look = M.qyaw(this.yaw); this.pitch = 0;
      this.h = [0, 1].map((k) => { const q = this.ideal(k); return { p: q.slice(), a: q.slice(), b: q.slice(), s: 1 }; }); this.phase = 0;
    }
    ideal(k, lead = 0) { const f = [-Math.sin(this.yaw), 0, -Math.cos(this.yaw)], r = [-f[2], 0, f[0]], s = k ? 1 : -1, o = this.o; return [this.p[0] + r[0] * s * o.spread + f[0] * (o.ahead + lead), 0.05, this.p[2] + r[2] * s * o.spread + f[2] * (o.ahead + lead)]; }
    tread(m, p, v) { if (!this.hush) this.sound.step(this, p, v); }
    get eye() { return [this.p[0] - Math.sin(this.yaw) * this.eyeZ, this.eyeY + (this.air || 0), this.p[2] - Math.cos(this.yaw) * this.eyeZ]; }

    // noise: {pos, loud}. A hand hit is as loud as it was fast, in metres a second. True when a sound from far away has set it off
    hearing(n, player) {
      if (player.hidden || this.busy || this.meal || this.state === 'chase' || this.state === 'stare') return false;
      const d = M.dist(n.pos, this.p), far = !!this.o.loud && n.loud >= this.o.loud && !(this.seek && this.earT > 0); if (!far && d > Math.min((3 + n.loud * 2.1) * this.o.hear, 26)) return false;
      if (this.o.loud) { // Echo: a loud noise reaches it wherever it is. It goes for the best one: loud, near and new
        const v = n.loud * 7 - d * 0.16; if (this.state === 'search' && v < (this.worth || 0) && M.dist(n.pos, this.last || n.pos) > 4) return false; const news = far && d > 12 && !(this.state === 'search' && this.rush && M.dist(n.pos, this.last || n.pos) < 9); if (far && this.seek) this.earT = 20; this.worth = v; this.rush = far; this.last = n.pos.slice(); this.wait = 0; const T = d / (this.o.run * 0.95) + 7; if (this.state === 'search') this.t = T; else this.go('search', T); return news;
      }
      this.last = n.pos.slice(); if (this.name === 'Hollow') { this.heard = (this.heard || 0) + 1; if (this.heard >= 2 && M.dist(n.pos, this.p) < 14) { this.notice(player); return false; } } this.go('search', 7); return false;
    }
    notice() { this.go('stare', this.o.stare * (this.seek ? 0.45 : 1)); this.calm = 0; }
    go(s, t = 0) { this.state = s; this.t = t; this.path = null; this.think = 0; }

    // which ape to go after: the nearest it can see, and it does not change its mind for a small difference
    choose(dt, list) {
      this.pickT -= dt; if (this.quarry && !list.some((p) => p.who === this.quarry.who)) { this.quarry = null; if (this.state === 'chase' || this.state === 'stare') this.go('search', 4); } const now = this.quarry && list.find((p) => p.who === this.quarry.who); if (now) this.quarry = now; if (now && this.pickT > 0) return now;
      this.pickT = 0.45; let best = null, bs = 1e9; for (const p of list) { if (!p.on || p.hidden) continue; const d = Math.hypot(p.head[0] - this.p[0], p.head[2] - this.p[2]); if (d > 34 || (this.seek && !(now && p.who === now.who) && d > this.o.sight * (p.lamp ? 1.2 : 1.1))) continue; let s = d * (p.who || this.seek ? 1 : 0.85) * (now && p.who === now.who ? 0.6 : 1); if (d > 3 && !this.w.sees(this.eye, p.head)) s = s * 2.2 + 6; if (s < bs) { bs = s; best = p; } }
      return (this.quarry = best || (this.seek && !now ? null : now) || list[0]);
    }
    // busy with what it has torn off: head down over it for a while
    feast(t, at) { this.meal = { t, at: at.slice() }; this.go('roam'); this.wait = t; this.v = 0; this.h = [0, 1].map((k) => { const q = this.ideal(k); return { p: q.slice(), a: q.slice(), b: q.slice(), s: 1 }; }); }

    // player: {head, hidden, on, shape}. True when it has caught you
    update(dt, player, others) {
      if (this.meal) { this.meal.t -= dt; this.last = [this.meal.at[0], 0.1, this.meal.at[2]]; this.v = 0; this.near = Math.hypot(player.head[0] - this.p[0], player.head[2] - this.p[2]); if (this.meal.t <= 0) { this.meal = null; this.wait = 0; } this.state = 'lurk'; this.animate(dt, player, true); this.state = 'roam'; return false; }
      const o = this.o, w = this.w, to = [player.head[0] - this.p[0], 0, player.head[2] - this.p[2]], flat = Math.hypot(to[0], to[2]); this.t -= dt; this.calm = Math.max(0, this.calm - dt); this.near = flat; if (this.earT > 0) this.earT -= dt; const sight = o.sight * (player.lamp ? 1.15 : this.dim || 1); /* in the dark a flashlight gives you away */ if (this.state === 'chase' || this.state === 'stare') this.hotT = this.clock || 0; if (this.leap) return this.fly(dt, player); if (this.worth > 0) this.worth -= dt * 1.1; if (this.state !== 'search') this.rush = false;
      // ---- can it see you?
      let sees = false; const high = player.head[1] > this.top;
      if (player.on && !player.hidden && flat < sight) { const e = this.eye, d = M.norm(M.sub(player.head, e)), f = [-Math.sin(this.yaw), 0, -Math.cos(this.yaw)], cos = d[0] * f[0] + d[2] * f[2]; if (cos > (this.state === 'chase' ? -0.3 : o.side) || flat < 2.2) sees = w.sees(e, player.head) || w.sees(e, [player.head[0], player.head[1] - 0.35, player.head[2]]); }
      if (sees) { this.last = player.head.slice(); this.seen += dt; } else this.seen = Math.max(0, this.seen - dt * 0.7);
      let goal = null, want = 0, face = null;
      switch (this.state) {
        case 'roam': case 'search':
          if (sees && this.calm <= 0 && this.seen > (flat < 6 ? 0.1 : 0.35)) { this.notice(); break; }
          if (this.state === 'search') { goal = this.last; want = this.rush ? o.run * 0.95 : o.walk * 1.7; if (this.t < 0 || (goal && Math.hypot(goal[0] - this.p[0], goal[2] - this.p[2]) < 1.6 && this.t > 3 && (this.t = 3))) { if (this.t <= 0) { this.go('roam'); this.target = null; } } if (this.t <= 3) { want = 0; face = this.yaw + Math.sin(this.t * 2.2) * 0.04; } break; }
          if (this.seek && this.wait > 0.5) this.wait = 0.5; if (this.wait > 0) { this.wait -= dt; face = this.yaw + Math.sin(this.wait * 1.3) * 0.012; break; }
          if (!this.target || Math.hypot(this.target[0] - this.p[0], this.target[2] - this.p[2]) < 1.4) { this.pick(player); this.wait = Math.random() < 0.45 ? 1.5 + Math.random() * 2.5 : 0; }
          goal = this.target; want = o.walk * (this.seek ? 2.3 : 1); break;
        case 'stare': face = Math.atan2(-to[0], -to[2]); if (this.t <= 0) { this.energy = o.stamina; this.lost = 0; this.go(player.hidden ? 'search' : 'chase', 6); } break;
        case 'chase': {
          if (!player.on) { this.go('roam'); break; }
          this.lost = sees ? 0 : this.lost + dt; this.energy -= dt; if (player.hidden) { this.go('lurk', 4.5); break; }
          if (this.seek && sees && !high && flat < 4.4 && !(this.sprang > 0)) { const c = w.nearNav(player.head[0], player.head[2]), g = c < 0 ? 9 : Math.hypot((c % V.MAP.W) + 0.5 - player.head[0], ((c / V.MAP.W) | 0) + 0.5 - player.head[2]); this.hopT = g > 1.25 ? (this.hopT || 0) + dt : 0; if (this.hopT > 1.1) { this.hopT = 0; this.leap = { t: 0, from: this.p.slice(), up: 0.95 }; break; } }
          if (high && flat < 3.2) { if (this.seek && sees && player.head[1] < 6.2 && !(this.sprang > 0)) { this.leap = { t: 0, from: this.p.slice(), up: Math.max(0.2, player.head[1] - this.shoulder * 0.86) }; break; } this.go(this.seek ? 'search' : 'lurk', 5); break; }
          if (this.lost > 1.2 && this.last && Math.hypot(this.last[0] - this.p[0], this.last[2] - this.p[2]) < 1.8) { this.go('search', 6); break; } if (this.lost > 5) { this.go('search', 7); break; }
          goal = this.lost < 0.9 ? player.head : this.last; want = this.energy > 0 ? o.run : o.tired; if (this.energy < -4) this.energy = o.stamina * 0.7;
          break; }
        case 'lurk': // you are somewhere it cannot follow: it comes as close as it can, stares, then leaves
          goal = this.last; want = o.walk * 1.6; if (goal && Math.hypot(goal[0] - this.p[0], goal[2] - this.p[2]) < 2.6) { want = 0; face = Math.atan2(-(goal[0] - this.p[0]), -(goal[2] - this.p[2])); }
          if (!player.hidden && !high && sees) { this.notice(); break; } if (this.t <= 0) { this.calm = 7; this.go('roam'); this.pick(player, true); this.wait = 0; } break;
        default:
      }
      // ---- find the way
      let dir = null;
      if (goal && want > 0) {
        this.think -= dt; if (this.strict > 0) this.strict -= dt; const direct = !(this.back > 0) && !(this.strict > 0) && Math.hypot(goal[0] - this.p[0], goal[2] - this.p[2]) < 14 && w.walkClear(this.p[0], this.p[2], goal[0], goal[2]);
        if (direct) { this.path = null; dir = [goal[0] - this.p[0], goal[2] - this.p[2]]; }
        else { if (this.think <= 0 || !this.path) { this.think = this.state === 'chase' ? 0.3 : 1.2; this.path = w.path(this.p[0], this.p[2], goal[0], goal[2], undefined, this.strict > 0); this.pi = 1; if (!this.path) this.target = null; } if (this.path) { while (this.pi < this.path.length - 1 && Math.hypot(this.path[this.pi][0] - this.p[0], this.path[this.pi][1] - this.p[2]) < (this.strict > 0 ? 0.36 : 0.75)) this.pi++; const q = this.path[Math.min(this.pi, this.path.length - 1)]; dir = [q[0] - this.p[0], q[1] - this.p[2]]; if (Math.hypot(dir[0], dir[1]) < 0.3) dir = null; } }
      }
      if (dir) face = Math.atan2(-dir[0], -dir[1]);
      let off = 0; if (face !== null) { off = M.angWrap(face - this.yaw); const m = o.turn * (this.v < 1.5 ? 1.6 : 1) * dt; this.yaw += M.clamp(off, -m, m); off = Math.abs(M.angWrap(face - this.yaw)); }
      if (this.sprang > 0) this.sprang -= dt; const target = dir ? want * FAST * (this.rushK || 1) * M.clamp(1.25 - off * 1.1, 0.08, 1) : 0; this.v += M.clamp(target - this.v, -o.accel * 1.8 * dt, o.accel * dt);
      // a kill can leave it standing between a wall and its floor: back to where it can walk
      if (!w.nav[w.at(this.p[0], this.p[2])]) { const c = w.nearNav(this.p[0], this.p[2]); if (c >= 0) { const x = (c % V.MAP.W) + 0.5 - this.p[0], z = ((c / V.MAP.W) | 0) + 0.5 - this.p[2], l = Math.hypot(x, z), s = Math.min(l, 3 * dt); if (l > 1e-4) { this.p[0] += (x / l) * s; this.p[2] += (z / l) * s; } } }
      // ---- move, sliding along anything in the way
      const was = [this.p[0], this.p[2]]; let mx = -Math.sin(this.yaw) * this.v * dt, mz = -Math.cos(this.yaw) * this.v * dt;
      for (const q of others) if (q !== this) { const x = this.p[0] - q.p[0], z = this.p[2] - q.p[2], d = Math.hypot(x, z); if (d < 1.9 && d > 0.01) { const k = (1.9 - d) * dt * 2.5 / d; mx += x * k; mz += z * k; } }
      const ok = (x, z) => w.nav[w.at(x, z)] > 0; if (ok(this.p[0] + mx, this.p[2])) this.p[0] += mx; else this.v *= 0.9; if (ok(this.p[0], this.p[2] + mz)) this.p[2] += mz; else this.v *= 0.9;
      for (const y of [this.shoulder * 0.62, this.shoulder]) { const u = w.pushOut([this.p[0], y, this.p[2]], o.girth), l = Math.hypot(u[0], u[2]); if (l > 1e-4 && l < 0.6 && ok(this.p[0] + u[0], this.p[2] + u[2])) { const k = Math.min(1, dt * 14); this.p[0] += u[0] * k; this.p[2] += u[2] * k; } }
      // pushing at a corner and going nowhere: step back to the middle of the floor tile, then find a new way
      void was; const an = this.anc || (this.anc = [0, 0, 0]); if (!dir || off > 0.9 || Math.hypot(this.p[0] - an[0], this.p[2] - an[1]) > 0.34) { an[0] = this.p[0]; an[1] = this.p[2]; an[2] = 0; if (dir && this.snags && !(this.strict > 0) && !(this.back > 0)) this.snags = Math.max(0, this.snags - 0.08); } else if ((an[2] += dt) > 0.6) { an[2] = 0; this.snags = Math.min(4, (this.snags || 0) + 1); this.back = 0.45; this.strict = 1.2 + this.snags; this.path = null; if (this.state === 'roam' && this.snags > 2) this.target = null; }
      if (this.back > 0) { this.back -= dt; this.p[0] += (Math.floor(this.p[0]) + 0.5 - this.p[0]) * dt * 4; this.p[2] += (Math.floor(this.p[2]) + 0.5 - this.p[2]) * dt * 4; }
      this.animate(dt, player, sees);
      // in a round nobody sits it out under a table: whoever stays within arm's reach for a second is dragged out
      if (this.seek) { this.nearT = player.on && (this.state === 'chase' || this.state === 'search') && flat < this.arm + 0.35 && Math.abs(player.head[1] - 0.8) < 1.5 && (sees || [0.5, 1.0, 0.25].some((y) => w.sees([this.p[0], y, this.p[2]], player.head))) ? this.nearT + dt * (this.state === 'chase' ? 1 : 0.55) : Math.max(0, this.nearT - dt * 2); if (this.nearT > 0.95) { this.nearT = 0; return true; } }
      // ---- got you? only by touch, only while hunting, never by an arm through a wall
      return player.on && !player.hidden && this.state !== 'stare' && this.state !== 'lurk' && !!this.touching(player);
    }
    // up after somebody who has climbed out of reach: a crouch, a leap with both arms out, and down again
    fly(dt, player) {
      const L = this.leap, t = (L.t += dt), k = t < 0.28 ? 0 : t < 0.62 ? M.smooth(0.28, 0.62, t) : t < 0.98 ? 1 : 1 - M.smooth(0.98, 1.36, t), to = player.head, d = Math.hypot(to[0] - this.p[0], to[2] - this.p[2]); this.air = L.up * k; this.yaw += M.clamp(M.angWrap(Math.atan2(-(to[0] - this.p[0]), -(to[2] - this.p[2])) - this.yaw), -6 * dt, 6 * dt); if (t > 0.28 && t < 0.9 && d > 0.75) { const s = Math.min(d - 0.7, 4.2 * dt), x = this.p[0] + ((to[0] - this.p[0]) / d) * s, z = this.p[2] + ((to[2] - this.p[2]) / d) * s; if (this.air > 0.7 || this.w.nav[this.w.at(x, z)]) { this.p[0] = x; this.p[2] = z; } } if (t > 0.9 && !this.w.nav[this.w.at(this.p[0], this.p[2])]) { const c = this.w.nearNav(this.p[0], this.p[2]); if (c >= 0) { const x = (c % V.MAP.W) + 0.5 - this.p[0], z = ((c / V.MAP.W) | 0) + 0.5 - this.p[2], l = Math.hypot(x, z), s = Math.min(l, 7 * dt); if (l > 1e-3) { this.p[0] += (x / l) * s; this.p[2] += (z / l) * s; } } }
      this.v = 0; this.state = 'chase'; this.last = to.slice(); this.animate(dt, player, true); const got = player.on && t > 0.34 && t < 1.1 && !!this.touching(player); if (t > 1.36 || got) { this.leap = null; this.sprang = 1.4; if (!got) this.air = 0; if (!this.w.nav[this.w.at(this.p[0], this.p[2])]) { const c = this.w.nearNav(this.p[0], this.p[2]); if (c >= 0) { this.p[0] = (c % V.MAP.W) + 0.5; this.p[2] = ((c / V.MAP.W) | 0) + 0.5; } } this.h = [0, 1].map((i) => { const q = this.ideal(i); return { p: q.slice(), a: q.slice(), b: q.slice(), s: 1 }; }); } return got;
    }
    // somewhere new to wander: usually towards the part of the building you are in, never camping the lobby
    pick(player, away) {
      if (this.seek) { this.target = this.seek(this); this.path = null; this.think = 0; return; } const w = this.w; let best = null, bs = -1e9;
      for (let i = 0; i < 14; i++) { const c = w.walkable[(Math.random() * w.walkable.length) | 0], x = (c % V.MAP.W) + 0.5, z = ((c / V.MAP.W) | 0) + 0.5, dm = Math.hypot(x - this.p[0], z - this.p[2]), dp = Math.hypot(x - player.head[0], z - player.head[2]); let s = Math.random() * 30 - Math.abs(dm - 22) * 0.5; s += away ? Math.min(dp, 40) : player.hidden ? Math.min(dp, 24) : -dp * 0.45; if (z > 64 && x > 48 && x < 70) s -= 40; if (s > bs) { bs = s; best = [x, 0, z]; } }
      this.target = best; this.path = null; this.think = 0;
    }

    // a hand never goes into a wall or a crate: it stops short of it
    room(q) { const y = 0.32, c = this.w.sphereCast([this.p[0], y, this.p[2]], [q[0], y, q[2]], 0.1); return c.hit && !c.inside ? [c.pos[0], 0.05, c.pos[2]] : q; }
    // close enough: one arm shoots out for your chest, as far as the arm really goes, then rests before the next try
    reachFor(dt, player, sees, hands) {
      this.rest -= dt; const on = player && this.state === 'chase' && sees && !player.hidden, c = player && player.shape ? player.shape.mid : null; let k = this.arming;
      const S = (i) => this.rig.wp[this.rig.sides[i].ua], far = this.arm * 0.8;
      if (on && c && this.swipe <= 0 && this.rest <= 0) { const d = [0, 1].map((i) => M.dist(S(i), c)), i = d[0] < d[1] ? 0 : 1; if (d[i] < far * 1.12 + this.v * 0.24) { this.arming = k = i; this.swipe = 0.6; } }
      if (this.swipe > 0) { this.swipe -= dt; if (this.swipe <= 0) this.rest = 0.45; }
      for (let i = 0; i < 2; i++) {
        const want = this.swipe > 0 && i === k && c && on ? 1 : 0; this.grab[i] += M.clamp(want - this.grab[i], -dt * 4, dt * 4.5); if (this.grab[i] <= 0.01) continue; if (c && on) this.aim = c.slice(); if (!this.aim) continue;
        const e = this.grab[i] * this.grab[i] * (3 - 2 * this.grab[i]), s = S(i), d = M.sub(this.aim, s), l = M.len(d), f = M.scale(d, 1 / l), at = M.addScaled(s, f, Math.min(l, far)), wall = this.w.sphereCast(s, at, 0.07), to = wall.hit && !wall.inside ? wall.pos : at, sg = i ? -1 : 1;
        let p = M.addScaled(UP, f, -M.dot(UP, f)); if (M.len(p) < 0.05) p = [1, 0, 0]; p = M.scale(M.norm(p), -1); const X = M.scale(p, sg), Y = M.scale(f, -1);
        hands[i] = { pos: M.lerp(hands[i].pos, to, e), q: M.qslerp(hands[i].q, M.qfromBasis(X, Y, M.cross(X, Y)), e) };
      }
    }

    // run by another player: stand and reach as they say
    mirror(dt, t, app) {
      const k = this.snap && this.snap.length && t !== null ? V.pair(this.snap, t) : null; if (!k) return; const [a, c, w] = k, o = this.o; this.p[0] = a.x + (c.x - a.x) * w; this.p[2] = a.z + (c.z - a.z) * w; this.yaw = a.yaw + M.angWrap(c.yaw - a.yaw) * w; this.v = a.v + (c.v - a.v) * w; this.state = c.st; M.qslerp(a.look, c.look, w, this.look); const H = [0, 1].map((i) => M.lerp(a.h[i], c.h[i], w)), you = app.loco.headW; this.near = Math.hypot(you[0] - this.p[0], you[2] - this.p[2]); this.hush = !!c.hush; this.air = !c.claw && !c.ride ? a.e[1] + (c.e[1] - a.e[1]) * w : 0; this.quarry = c.who ? { who: c.who === app.net.num ? null : app.apes.live.find((q) => q.id === c.who) || {} } : null;
      if (c.ride) { const q = a.ride ? a : c, on = [0, 1].map((i) => !!(c.tch & (1 << i))); for (let i = 0; i < 2; i++) { if (on[i] && !this.h[i].on) this.tread(this, H[i], this.v); this.h[i].on = on[i]; } const st = this.state; this.ride({ head: M.lerp(q.e, c.e, w), headQ: M.qslerp(q.look, c.look, w), hands: [0, 1].map((i) => ({ pos: H[i], q: M.qslerp(q.hq[i], c.hq[i], w) })), fingers: on.map((t) => (t ? [0.05, 0.05, 0.05] : [0.25, 0.25, 0.15])), touch: on, tilt: 0 }, dt); this.state = st; this.v = c.v; return; } if (this.rode) { this.rode = null; this.reins(); }
      if (this.air > 0.02) for (const h of H) h[1] += this.air + 0.2; for (let i = 0; i < 2; i++) { const h = this.h[i], up = H[i][1] > 0.085; if (h.up && !up && !c.claw) this.tread(this, H[i], this.v); h.up = up; h.p = H[i]; h.s = up ? 0.5 : 1; }
      this.phase += dt * (1.2 + this.v); const wantP = this.state === 'stare' ? -0.12 : (0.06 + this.v * 0.055) * o.pitch; this.pitch += (wantP - this.pitch) * Math.min(1, dt * 6); const sway = (H[0][1] - H[1][1]) * 0.22, bob = (H[0][1] + H[1][1]) * 0.09; let pos = [this.p[0] + Math.sin(this.yaw) * this.pitch * 0.5, this.rootY + bob + this.air, this.p[2] + Math.cos(this.yaw) * this.pitch * 0.5], q = M.qmul(M.qmul(M.qyaw(this.yaw), M.qaxis([1, 0, 0], -this.pitch)), M.qaxis([0, 0, 1], sway));
      if (c.claw && a.claw) { const e = M.lerp(a.e, c.e, w), B = this.tpl.byName, R = this.rig.rest.rp, off = M.scale(M.sub(M.lerp(R[B['Eye.L']], R[B['Eye.R']], 0.5), R[B.Root]), o.scale), f = [-Math.sin(this.yaw), 0, -Math.cos(this.yaw)]; pos = [e[0] - f[0] * off[2], e[1] - off[1], e[2] - f[2] * off[2]]; q = M.qmul(M.qyaw(this.yaw), M.qaxis([1, 0, 0], -0.10)); }
      if (c.claw && c.hit) { const u = ((this.beat = (this.beat || 0) + dt) / 0.085) % 1, z = u < 0.45 ? (u / 0.45) ** 2 : 1 - ((u - 0.45) / 0.55) ** 1.5; H[1] = M.lerp(H[1], M.add(H[0], [0, 0.27, 0]), z); } // fists too fast to be sent one by one
      const tilt = M.qmul(M.qyaw(this.yaw), M.qaxis([1, 0, 0], c.claw ? 1.45 : 0.45)); this.rig.pose({ root: { pos, q }, headQ: this.look, hands: H.map((p) => ({ pos: p, q: tilt })), fingers: [0, 1].map(() => (c.claw ? [0.7, 0.7, 0.55] : [0.12, 0.12, 0.08])), touch: H.map((p) => !c.claw && p[1] < 0.08), normals: [UP, UP], scale: o.scale, dt, hideHead: !!this.rider });
    }
    animate(dt, player, sees) {
      this.claws = null;
      const o = this.o, v = this.v, stride = 0.45 + v * 0.27, T = M.clamp(0.36 - v * 0.034, 0.17, 0.36), hands = [];
      for (let k = 0; k < 2; k++) {
        const h = this.h[k], other = this.h[1 - k], q = this.ideal(k), f = [-Math.sin(this.yaw), -Math.cos(this.yaw)], behind = (q[0] - h.p[0]) * f[0] + (q[2] - h.p[2]) * f[1], far = Math.hypot(q[0] - h.p[0], q[2] - h.p[2]);
        if (h.s >= 1 && (behind > stride * 0.5 || far > stride * 0.5 + 0.42) && (other.s >= 0.62 || far > stride * 1.25)) { h.s = 0; h.a = h.p.slice(); h.T = T; }
        if (h.s < 1) { h.s = Math.min(1, h.s + dt / h.T); h.b = this.room(this.ideal(k, Math.min(stride * 0.5, 0.95) * M.clamp(v, 0, 1) + v * h.T * (1 - h.s))); const e = h.s * h.s * (3 - 2 * h.s); M.lerp(h.a, h.b, e, h.p); h.p[1] = 0.05 + Math.sin(e * Math.PI) * (o.lift + v * 0.035); if (h.s >= 1) { h.p[1] = 0.05; this.tread(this, h.p, v); } }
        hands.push({ pos: this.air > 0.02 ? [h.p[0], h.p[1] + this.air + 0.25, h.p[2]] : h.p, q: M.qmul(M.qyaw(this.yaw), M.qaxis([1, 0, 0], h.s < 1 ? 0.9 : 0.45)) });
      }
      this.reachFor(dt, player, sees, hands);
      this.phase += dt * (1.2 + v); const bob = (this.h[0].p[1] + this.h[1].p[1]) * 0.09, breathe = Math.sin(this.phase * 1.3) * 0.012, sway = (this.h[0].p[1] - this.h[1].p[1]) * 0.22;
      const wantP = this.state === 'stare' ? -0.12 : (0.06 + v * 0.055) * o.pitch; this.pitch += (wantP - this.pitch) * Math.min(1, dt * 6);
      const body = M.qmul(M.qmul(M.qyaw(this.yaw), M.qaxis([1, 0, 0], -this.pitch)), M.qaxis([0, 0, 1], sway));
      // head: locked on you when it knows, otherwise searching the room
      let lookYaw = this.yaw + Math.sin(this.phase * 0.55) * (this.state === 'search' ? 0.8 : 0.35), lookPitch = -0.06; const t = sees || this.rush || this.state === 'lurk' ? this.last : null;
      if (t && this.state !== 'roam') { const e = this.eye, d = M.sub(t, e); lookYaw = this.yaw + M.clamp(M.angWrap(Math.atan2(-d[0], -d[2]) - this.yaw), -1.2, 1.2); lookPitch = M.clamp(Math.atan2(d[1], Math.hypot(d[0], d[2])), -0.9, 0.7); }
      M.qslerp(this.look, M.qmul(M.qyaw(lookYaw), M.qaxis([1, 0, 0], lookPitch)), Math.min(1, dt * (sees ? 9 : 4)), this.look);
      const grip = this.state === 'chase' ? 0.25 : 0.08;
      this.rig.pose({ root: { pos: [this.p[0] + Math.sin(this.yaw) * this.pitch * 0.5, this.rootY + bob + breathe + (this.lift || 0) + this.air - (this.leap && this.leap.t < 0.28 ? 0.22 * Math.sin((this.leap.t / 0.28) * 3.14) : 0), this.p[2] + Math.cos(this.yaw) * this.pitch * 0.5], q: body }, headQ: this.look, hands, fingers: this.grab.map((g) => [grip * (1 - g), grip * (1 - g), 0.1 * (1 - g)]), touch: [this.h[0].s >= 1 && this.grab[0] < 0.1, this.h[1].s >= 1 && this.grab[1] < 0.1], normals: [UP, UP], scale: o.scale, dt });
    }

    // both claws full: eyes at `eye`, hands where they are told, head turned on `look`, jerking with the effort
    grip(eye, hands, tight, shake, t, dt, look, poles, fist) {
      if (this.rider) { const R = this.rider; this.ride({ head: R.head, headQ: R.headQ, hands: hands.map((h) => ({ pos: h.pos, q: h.q })), fingers: tight.map((k) => { const g = Math.min(1, 0.2 + 0.6 * k); return [g, g, g * 0.8]; }), touch: [false, false], mine: true }, dt); return; }
      this.claws = { h: [hands[0].pos.slice(), fist ? fist.rest : hands[1].pos.slice()], e: eye.slice(), hit: !!fist };
      const o = this.o, yaw = this.yaw, f = [-Math.sin(yaw), 0, -Math.cos(yaw)], B = this.tpl.byName, R = this.rig.rest.rp, off = M.scale(M.sub(M.lerp(R[B['Eye.L']], R[B['Eye.R']], 0.5), R[B.Root]), o.scale), jerk = shake * 0.05 * Math.sin(t * 31), d = M.sub(look, eye), ly = yaw + M.clamp(M.angWrap(Math.atan2(-d[0], -d[2]) - yaw), -0.7, 0.7), lp = M.clamp(Math.atan2(d[1], Math.hypot(d[0], d[2])), -0.7, 0.5);
      const root = [eye[0] - f[0] * off[2], eye[1] - off[1] + shake * 0.012 * Math.sin(t * 23), eye[2] - f[2] * off[2]]; M.qslerp(this.look, M.qmul(M.qyaw(ly + jerk), M.qaxis([1, 0, 0], lp + shake * 0.05 * Math.sin(t * 23))), Math.min(1, dt * 12), this.look); const F = tight.map((k) => { const g = Math.min(1, 0.2 + 0.6 * k); return [g, g, g * 0.8]; });
      this.rig.pose({ root: { pos: root, q: M.qmul(M.qmul(M.qyaw(yaw), M.qaxis([1, 0, 0], -0.10 + shake * 0.03 * Math.sin(t * 19))), M.qaxis([0, 0, 1], shake * 0.03 * Math.sin(t * 27))) }, headQ: this.look, hands, fingers: F, touch: [false, false], normals: [UP, UP], scale: o.scale, dt, poles });
    }
  }
  V.Monster = Monster;
})(globalThis.V || (globalThis.V = {}));

// ===== attack.js =====
// What a monster does when it catches an ape, you included. Each has its own way of killing:
//   Stalker   rips the head off, quickly
//   Crawler   eight punches faster than you can count, then throws you into a wall as hard as it can
//   Hollow    tears you in half
//   Echo      both arms, both ears, then the head
// About one time in three (35%) you live through it, with a piece missing.
(function (V) {
  'use strict';
  const M = V.m, P = V.PART, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0], UP = [0, 1, 0];
  const SURVIVE = (V.SURVIVE = 0.35), PUNCHES = 8, GAP = 0.085, HURL = 19; // seconds from one punch to the next, metres a second through the air
  // each way of being torn. tear: which place gives. at: what the claw closes on. go: which way it pulls, seen by the monster
  // (right, up, towards itself). Left and right versions are picked by what you still have.
  const WAYS = (V.WAYS = {
    arm: { tear: [2, 3], at: [P.UAL, P.UAR], go: [0.95, 0.12, 0.25], say: ['tore your left arm off', 'tore your right arm off'] },
    forearm: { tear: [4, 5], at: [P.FAL, P.FAR], go: [0.85, -0.25, 0.4], say: ['tore your left arm off at the elbow', 'tore your right arm off at the elbow'] },
    eye: { tear: [18, 19], at: [P.EYEL, P.EYER], go: [0.1, 0.05, 0.75], say: ['pulled your left eye out', 'pulled your right eye out'] },
    ear: { tear: [16, 17], at: [P.EARL, P.EARR], go: [0.8, 0.25, 0.25], say: ['ripped your left ear off', 'ripped your right ear off'] },
    jaw: { tear: [15], at: [P.JAWL], go: [0.1, -0.6, 0.5], say: ['ripped your jaw off'] },
    half: { tear: [1], at: [P.BELLY], go: [0.12, -0.8, 0.12], say: ['tore you in half'] },
    head: { tear: [0], at: [P.HEADL], go: [0.12, 0.85, 0.15], say: ['ripped your head off'] },
    split: { tear: [14], at: [P.HEADR], go: [-0.75, 0.05, 0.1], say: ['tore your head in half'] },
    slam: { tear: [], at: [], say: ['beat you and threw you into a wall'] },
    pieces: { tear: [], at: [], say: ['tore off your arms, your ears and your head'] },
  });
  // what the Crawler's fists take off when it lets you live
  const KNOCK = { jaw: ['knocked your jaw off'], eye: ['knocked your left eye out', 'knocked your right eye out'], ear: ['knocked your left ear off', 'knocked your right ear off'], arm: ['threw you so hard your left arm came off', 'threw you so hard your right arm came off'], forearm: ['threw you so hard your left forearm came off', 'threw you so hard your right forearm came off'] };
  const KILL = { Stalker: 'head', Crawler: 'slam', Hollow: 'half', Echo: 'pieces' }, SPARE = { Stalker: ['arm', 'forearm', 'eye', 'ear', 'jaw'], Crawler: ['jaw', 'eye', 'ear', 'forearm', 'arm'], Hollow: ['half'], Echo: ['arm', 'forearm', 'ear'] };

  // how it goes: does it live, and what does it lose
  V.fate = (body, force, name = 'Stalker') => {
    if (force && force.way) return { live: !!force.live, way: force.way, k: force.k || 0 }; const st = body.st, arm = (k) => (st[2 + k] ? 0 : st[4 + k] ? 0.45 : 1), can = [], ok = (w, k) => !st[WAYS[w].tear[k]] && (w !== 'forearm' || !st[2 + k]) && ((w !== 'eye' && w !== 'ear' && w !== 'jaw') || !st[14]) && (w !== 'eye' || !st[19 - k]);
    for (const w of ['arm', 'forearm', 'eye', 'ear', 'jaw', 'half']) for (let k = 0; k < WAYS[w].tear.length; k++) if (ok(w, k)) { if (w === 'arm' && arm(1 - k) < 1) continue; if (w === 'forearm' && arm(1 - k) < 0.45) continue; can.push([w, k]); } // never both arms: you would lie there for ever
    const live = force ? force.live : Math.random() < SURVIVE; if (live && can.length) { let L = can.filter((c) => SPARE[name].includes(c[0])); if (!L.length) L = can; const w = pick([...new Set(L.map((c) => c[0]))]); return { live: true, way: w, k: pick(L.filter((c) => c[0] === w))[1] }; }
    let way = KILL[name]; if (way === 'half' && st[1]) way = !st[14] ? 'split' : 'head'; return { live: false, way, k: 0 };
  };
  // what it does, one thing after another. T: seconds to reach, to pull, and to hold up what came off
  const plan = (name, { live, way, k }, b) => {
    if (name === 'Crawler' && way !== 'head') return [{ k: 'beat', T: [0.26] }, { k: 'hurl' }]; const two = (w) => [0, 1].filter((i) => b.st[WAYS[w].tear[i]] < 2).map((i) => [w, i]);
    if (live) return [{ k: 'rip', list: [[way, k]], T: way === 'half' ? [0.30, 0.30, 0.95] : [0.26, 0.16, 0.95] }]; if (way !== 'pieces') return [{ k: 'rip', list: [[way, k]], T: way === 'half' ? [0.30, 0.30, 1.35] : way === 'head' ? [0.24, 0.14, 1.35] : [0.30, 0.22, 1.35] }];
    const o = [], a = two('arm'), e = b.st[14] ? [] : two('ear'); if (a.length) o.push({ k: 'rip', list: a, T: [0.24, 0.17, 0.20] }); if (e.length) o.push({ k: 'rip', list: e, T: [0.13, 0.08, 0.13] }); o.push({ k: 'rip', list: [['head', 0]], T: [0.15, 0.10, 1.35] }); return o;
  };

  // ---------- blood that everybody nearby sees. kind 0: a punch landing. kind 1: a body hitting a wall. n: which way it sprays
  V.gush = (app, kind, p, n, b) => {
    const ph = app.ph, W = app.world; ph.src = b || null;
    if (kind === 0) { ph.spray(p, n, 15, 2.6, 1.0, 0.0048); if (Math.random() < 0.6) ph.burst(p, 0.10, b); if (b && b.has[P.HEADL]) b.dye([rnd(-0.12, 0.12), rnd(1.40, 1.62), 0.17], rnd(0.045, 0.085), rnd(0.4, 0.7)); app.at('punch', p, 1, rnd(0.92, 1.18), 0, 0.45); app.at('wet', p, 0.4, rnd(1.15, 1.5), 0, 0.5); return; }
    // how much flat wall there is round the spot, so that nothing hangs over an edge
    const u = M.norm(M.cross(Math.abs(n[1]) > 0.8 ? [1, 0, 0] : UP, n)), v = M.cross(n, u), flat = (c, r) => { for (; r > 0.1; r *= 0.75) { let ok = true; for (let i = 0; i < 8 && ok; i++) { const a = i * 0.7854, q = M.addScaled(M.addScaled(M.addScaled(c, u, Math.cos(a) * r), v, Math.sin(a) * r), n, 0.04); if (Math.abs(W.dist(q[0], q[1], q[2]) - 0.04) > 0.03) ok = false; } if (ok) return r; } return 0.1; };
    const mark = (c, r, s, dir, long) => { const f = flat(c, r); if (f > 0.1 || r < 0.12) ph.stain(c, n, Math.min(r, f), s, 1, dir || null, long); };
    mark(p, 0.62, 8); mark(p, 0.78, 12); mark(p, 0.55, 5); for (let i = 0; i < 9; i++) { const a = rnd(0, 6.283), q = rnd(0.15, 0.75); mark(M.addScaled(M.addScaled(p, u, Math.cos(a) * q), v, Math.sin(a) * q), rnd(0.10, 0.30), pick([4, 5, 10, 11, 9, 14]), Math.random() < 0.4 ? UP : null); }
    for (let i = 0; i < 4; i++) mark(M.addScaled(M.add(p, [0, rnd(-0.22, 0.05), 0]), u, rnd(-0.25, 0.25)), rnd(0.18, 0.34), 14, UP); if (Math.abs(n[1]) < 0.4) for (const x of [-0.07, 0.06]) mark(M.addScaled(M.add(p, [0, -0.34 + x, 0]), u, x), 0.15, 7, [0, -1, 0], 2.3);
    const o = M.addScaled(p, n, 0.10); ph.spray(o, n, 120, 4.4, 1.5, 0.0085); ph.spray(o, UP, 40, 3.4, 1.2, 0.006); ph.burst(o, 1, b); const f = M.addScaled(p, n, 0.32); f[1] = ph.floorAt(f[0], f[1], f[2]); ph.pool(f, UP, 0.40, 9);
    app.at('stomp', p, 1, 0.72); app.at('crumble', p, 0.95, rnd(0.92, 1.05)); app.at('fabric', p, 1, 0.7); app.at('rip', p, 0.9, rnd(0.95, 1.1), 0, 2); app.at('wet', p, 0.9, 0.7);
  };
  // somewhere solid to throw it: as straight ahead as there is, close enough to get there at full speed
  V.wallFrom = (W, from, ahead) => {
    let best = null, bs = -1e9; for (let i = 0; i < 32; i++) { const a = (i / 32) * 6.28319, d = [Math.sin(a), 0, Math.cos(a)], c = W.sphereCast(from, M.addScaled(from, d, 26), 0.22); if (!c.hit || c.inside || !c.n || Math.abs(c.n[1]) > 0.4) continue; const D = M.dist(from, c.pos), on = M.dot(d, ahead); if (D < 1.2) continue; const s = on * 1.5 - M.dot(d, c.n) * 2.1 + (D > 2.2 && D < 8 ? 1.3 : 0) - Math.max(0, D - 8) * 0.16; if (s > bs) { bs = s; best = { d, D, n: c.n, at: M.addScaled(c.pos, c.n, -0.22), end: c.pos }; } }
    return best || { d: ahead.slice(), D: 3, n: M.scale(ahead, -1), at: M.addScaled(from, ahead, 3.2), end: M.addScaled(from, ahead, 3), none: true };
  };

  const you0 = (who) => !who;
  class Attack {
    constructor(app, m, who, force) {
      const b = who ? who.body : app.me; Object.assign(this, { app, m, who, you: !who, b, t: 0, T: 0, done: false, grips: [], pulls: [], phase: '', n: -1, hits: 0, knock: [0, 0, 0], flash: 0, pulled: 0, side: Math.random() < 0.5 ? 1 : -1 }); this.fate = V.fate(b, force, m.name); this.acts = plan(m.name, this.fate, b); this.round = !!(app.round && app.round.live); if (m.rider || this.round) for (const a of this.acts) if (a.T && a.T.length > 2) a.T[2] = Math.min(a.T[2], you0(who) ? 1.0 : m.rider ? 0.62 : 0.85); m.busy = this; b.held = this; b.tough = 80;
      if (who) { who.state = 'caught'; const f = [who.p[0] - m.p[0], 0, who.p[2] - m.p[2]]; m.yaw = Math.atan2(-f[0], -f[2]); b.limp(0.55); const c = b.L[P.CHEST]; this.main = b.grab({ part: P.CHEST }, [c.x, c.y, c.z], 9000); this.main.max = 9; this.grips.push(this.main); app.at('kill', [m.p[0], m.eyeY, m.p[2]], 0.9, 1); who.lucky = this.fate.live; } else { app.play('kill', 1); this.y0 = app.loco.headW.slice(); }
      this.hands = [0, 1].map((k) => ({ pos: m.rig.wp[m.rig.sides[k].hd].slice(), q: M.qyaw(m.yaw) })); this.next();
    }
    // what happened, in words
    say() { const { way, k, live } = this.fate, L = (live && this.m.name === 'Crawler' && KNOCK[way]) || WAYS[way].say; return (this.m.name === 'Echo' ? '' : 'The ') + this.m.name + ' ' + (L[k] || L[0]); }
    get act() { return this.acts[Math.min(this.n, this.acts.length - 1)]; }
    get last() { return this.n >= this.acts.length - 1; }
    go(s) { this.phase = s; this.T = 0; }
    next() {
      this.n++; const a = this.acts[this.n]; if (!a) { this.go('drop'); return; }
      this.pulls = (a.list || []).map(([name, k]) => { const w = WAYS[name], left = name === 'half' || name === 'head' || name === 'jaw' ? 1 : name === 'split' ? -1 : k ? -1 : 1; return { name, k, w, t: w.tear[k], p: w.at[k], left, claw: left > 0 ? 1 : 0, g: null, start: null, d: null }; }); // your left is on its right
      this.go(a.k === 'hurl' ? 'wind' : 'reach');
    }
    // where things are, seen from the monster: r = its right, f = in front of it
    axes() { const y = this.m.yaw, f = [-Math.sin(y), 0, -Math.cos(y)]; return { f, r: [-f[2], 0, f[0]] }; }
    dir(go, side) { const { f, r } = this.axes(); return M.norm([r[0] * go[0] * side - f[0] * go[2], go[1], r[2] * go[0] * side - f[2] * go[2]]); }
    part(p) { const b = V.Body.BALL[p], q = b[b.length - 1]; return V.mat34.point(this.b.pm, p * 12, p === P.UAL || p === P.UAR ? b[1] : p === P.FAL || p === P.FAR ? b[0] : q); }
    sc() { return this.b.s / 0.69; }
    spot(p) { const q = V.Body.BALL[p]; return p === P.UAL || p === P.UAR ? q[1] : p === P.BELLY ? [0, 0.68, 0.0] : q[0]; }
    // where the pulled piece would be if it had not moved
    anchor(t, p) { return this.b.side(t, 0).at(this.spot(p)); }

    update(dt, headL, headQ) {
      const { app, m, b, you } = this; this.t += dt; this.T += dt; const L = app.loco, e = this.T, { f, r } = this.axes(), sc = m.o.scale, away = this.phase === 'fly' || this.phase === 'down'; let shake = 0, hold;
      this.flash = Math.max(0, this.flash - dt * (this.phase === 'down' ? 2.4 : 9)); M.scale(this.knock, Math.exp(-dt * 20), this.knock);
      // ---- hold the victim up in front of its face
      if (you) {
        L.toWorld(headL, L.headW); const roof = app.world.C[app.world.at(this.y0[0], this.y0[2])], face = Math.min(m.eyeY * 0.80, roof - 0.5), up = M.smooth(0, 0.22, this.t) * (this.phase === 'drop' ? 1 - M.smooth(0, 0.3, e) : 1); let want = [this.y0[0], this.y0[1] + Math.max(0, face - this.y0[1]) * up + this.pulled, this.y0[2]]; M.add(want, this.knock, want);
        if (this.phase === 'wind') { const z = M.smooth(0, 0.16, e); want = M.addScaled(M.addScaled(want, f, -0.13 * z), UP, 0.07 * z); } else if (away) want = this.path(e); if (!this.fell) { M.add(L.rigPos, M.sub(want, L.headW), L.rigPos); L.toWorld(headL, L.headW); L.vel = [0, 0, 0]; L.jumped(headL); }
        const yaw = M.yawOf(headQ); this.yaw = this.yaw === undefined ? yaw : this.yaw + M.angWrap(yaw - this.yaw) * Math.min(1, dt * 6);
        if (!away && !this.fell) { m.yaw = this.yaw + Math.PI; const g = 1.6 - (m.o.wide ? 0.55 : 0.72) * M.smooth(0, 0.16, this.t), ff = [-Math.sin(this.yaw), 0, -Math.cos(this.yaw)]; this.eye = [L.headW[0] + ff[0] * g, L.headW[1] + 0.06 - this.pulled * 0.8, L.headW[2] + ff[2] * g]; m.p[0] = this.eye[0]; m.p[2] = this.eye[2]; }
        hold = M.add(L.headW, [0, -0.24 * this.sc() - this.pulled, 0]);
      } else {
        // held up in front of it. When the head goes up the body goes down, so the whole spine slides out between them
        const roof = app.world.C[app.world.at(m.p[0], m.p[2])], top = Math.min(m.eyeY, roof - 0.35), P1 = this.pulls[0]; this.eye = m.rider ? m.rider.head.slice() : [m.p[0] + f[0] * m.eyeZ, m.eyeY * (0.94 + 0.02 * Math.sin(this.t * 3)), m.p[2] + f[2] * m.eyeZ]; const up = M.smooth(0.02, 0.26, this.t), gap = 0.60 * sc + 0.12 + (m.o.wide ? 0.14 : 0), c = b.L[P.CHEST]; let goal = m.rider ? M.add(M.addScaled(this.eye, f, 0.78 + (m.o.wide ? 0.2 : 0)), [0, -0.34, 0]) : [m.p[0] + f[0] * gap, M.clamp(top - 0.42, 0.55, 1.6), m.p[2] + f[2] * gap]; if (!this.from) this.from = [c.x, c.y, c.z];
        if (this.phase === 'wind') { const z = M.smooth(0, 0.16, e); goal = M.add(M.addScaled(M.addScaled(goal, f, -0.18 * z), r, 0.30 * z), [0, 0.12 * z, 0]); } hold = M.lerp(this.from, goal, up); hold[1] += Math.sin(this.t * 7) * 0.012; if (this.phase === 'hold' && P1 && P1.name === 'head') hold[1] = Math.max(0.5, hold[1] - 0.24 * M.smooth(0.05, 0.7, e)); if (this.main) { M.copy(hold, this.main.to); this.main.q = M.qmul(M.qyaw(Math.PI + m.yaw), M.qyaw(Math.PI)); this.main.turn = 0.05; }
      }
      // ---- one claw on the body, the other on what it wants, or one on each side
      const T = this.act.T || [0.2, 0.2, 0.2], to = [null, null], two = this.pulls.length > 1; let tight = [1, 1], look = null;
      switch (this.phase) {
        case 'reach': if (e > T[0]) this.go(this.act.k === 'beat' ? 'beat' : 'strain'); break;
        case 'strain': { // skin first, then flesh, stretching
          const s = M.smooth(0, T[1], e); shake = 1; for (const q of this.pulls) { q.d = this.dir(q.w.go, q.left); if (!q.g) { if (b.st[q.t] === 0) b.crack(q.t); const l = b.lumpOf(q.p); if (you) l.kin = false; q.g = b.grab({ part: q.p }, l.at(this.spot(q.p)), 7000); q.g.turn = 0.02; this.grips.push(q.g); q.start = q.g.to.slice(); if (you) app.buzz(1, 300); }
            b.prog[q.t] = 0.25 + s * 0.7; b.gapTo(q.t); M.addScaled(this.anchor(q.t, q.p), q.d, s * (0.05 + V.TEARS[q.t].r * 0.6) + 0.012 * Math.sin(this.t * 47), q.g.to); if (q.name === 'head' && you) this.pulled = s * 0.05; }
          if (e > T[1]) { this.pulls.forEach((q, i) => this.tear(q, i === this.pulls.length - 1)); this.go('hold'); } break; }
        case 'hold': { const z = M.smooth(Math.min(0.30, T[2] * 0.8), 0.75, e); for (const q of this.pulls) this.carry(q, M.smooth(0, Math.min(0.34, T[2]), e), z, f, r, sc); if (e < 0.25) shake = 1; if (e > T[2]) { if (!this.last) { for (const q of this.pulls) this.toss(q); this.next(); } else this.go('drop'); } break; }
        case 'beat': tight = [1, 1.2]; look = this.face(f); this.beat(e, f, r); shake = 0.7; break;
        case 'wind': if (!this.wall) this.wall = V.wallFrom(app.world, you ? L.headW : hold, f); if (e > 0.17) this.hurl(f, r); break;
        case 'fly': this.flight(e); break;
        case 'down': if (this.later && this.later.length) { this.later.shift()(); break; } if (e > (you ? (this.fate.live ? 0.8 : 0.95) : 0.7)) this.finish(); break;
        case 'drop': if (!this.let) { this.let = true; for (const q of this.pulls) this.toss(q); if (!you) this.loose(); else if (this.fate.live) this.release(); } if (e > (you && !this.fate.live ? 0.35 : 0.6)) this.finish(); break;
        default:
      }
      if (this.done) return; const ph = this.phase, H = this.hands, rest = (i) => M.addScaled(M.addScaled([m.p[0], 0.05, m.p[2]], r, (i ? 1 : -1) * m.o.spread), f, m.o.ahead), chest = (left) => (you ? M.add(M.addScaled(M.addScaled(hold, r, -left * 0.20), f, 0.02), [0, -0.12, 0]) : M.addScaled(M.addScaled(hold, r, -left * 0.13), f, -0.08));
      for (const q of this.pulls) to[q.claw] = this.reachFor(q, e, f, r);
      // ---- pose the monster: claws where the grips are, head jerking with the effort
      if (ph === 'beat' || (ph === 'reach' && this.act.k === 'beat')) { const g = you ? M.add(M.addScaled(L.headW, f, -0.05), [0, -0.21 * this.sc(), 0]) : M.addScaled(hold, f, -0.10); to[0] = M.addScaled(g, r, -0.03); to[1] = this.fist(ph === 'beat' ? e : 0, f, r); }
      if (ph === 'wind') { to[0] = chest(1); to[1] = chest(-1); } if (away) { const z = M.smooth(0, 0.05, e) * (1 - M.smooth(0.16, 0.6, e)), d = this.wall.d, s = M.addScaled(this.eye, d, 0.85); to[0] = M.lerp(rest(0), M.addScaled(s, r, -0.16), z); to[1] = M.lerp(rest(1), M.addScaled(s, r, 0.16), z); tight = [0.2, 0.2]; look = this.you ? L.headW : b.mid; }
      const first = this.n === 0 && ph === 'reach', open = ph === 'drop' ? M.smooth(0, 0.25, e) : 0, q = M.qmul(M.qyaw(m.yaw), M.qaxis([1, 0, 0], 1.45)), other = this.pulls[0] ? this.pulls[0].left : 1; for (let i = 0; i < 2; i++) { const c = to[i] || chest(other); let g = first ? M.lerp(rest(i), c, M.smooth(0.02, T[0] * 0.8, e)) : c; if (open) g = M.lerp(g, rest(i), open); const k = ph === 'beat' && i ? 1 : Math.min(1, dt * (first ? 22 : 34)); H[i].pos = M.lerp(H[i].pos, g, k); H[i].q = M.qslerp(H[i].q, ph === 'beat' && i ? M.qmul(q, M.qyaw(-1.9)) : q, Math.min(1, dt * 24)); }
      if (open) tight = [1 - open, 1 - open]; const wide = [0, 1].map((i) => { const pulling = this.pulls.some((q) => q.claw === i); return [r[0] * (i ? 1 : -1) - f[0] * 0.35, pulling || (ph === 'beat' && i) ? 0.25 : -0.45, r[2] * (i ? 1 : -1) - f[2] * 0.35]; }), P1 = this.pulls[0], see = look || (ph === 'hold' && P1 && P1.g && !two ? to[P1.claw] : you ? L.headW : b.st[0] === 2 && P1 ? to[P1.claw] || hold : [hold[0], hold[1] + 0.3, hold[2]]);
      m.grip(this.eye, H, tight, shake, this.t, dt, see, wide, ph === 'beat' ? { rest: this.guard(f, r) } : null);
      // ---- first person: your head is the camera
      if (you && b.st[0] && !b.posed) { const h = b.L[P.HEADL], hq = M.qmul(headQ, M.qyaw(Math.PI)); if (h && !this.fell) { h.kin = true; h.pose(hq, V.HEADPIVOT, M.sub(L.headW, M.qrot(hq, M.scale(app.rig.eye, b.s))), dt); } if (b.limpG) { M.copy(M.add(hold, [0, -0.10 - this.pulled * 0.35, 0]), b.limpG.to); b.limpG.q = M.qyaw(this.yaw + Math.PI); b.limpG.turn = 0.04; } }
      else if (you && b.limpG && !b.posed) { M.copy(M.add(hold, [0, -0.06, 0]), b.limpG.to); b.limpG.q = M.qyaw(this.yaw + Math.PI); b.limpG.turn = 0.05; }
    }

    // ---------- pulling pieces off
    // where the claw that has hold of something should be
    reachFor(q, e, f, r) {
      const { you } = this, { name, left } = q; let t = q.g ? (q.g.b.gone ? q.g.to : q.g.at()) : this.part(q.p); if (!you) return t;
      const hold = this.phase === 'hold', o = name === 'head' ? [0.06 * left, 0.13, -0.05] : name === 'split' ? [0.16 * left, 0.10, -0.06] : name === 'ear' ? [0.07 * left, 0.02, 0] : name === 'jaw' ? [0.04, -0.09, 0.03] : name === 'eye' && this.phase === 'reach' ? [0.12 * left, 0.02, 0.10] : [0, 0, 0]; t = M.add(M.addScaled(M.addScaled(t, r, o[0]), f, -o[2]), [0, o[1], 0]);
      if (hold && name !== 'head' && name !== 'split') { const z = M.smooth(0.15, 0.55, e), b = name === 'eye' ? 0.13 : name === 'ear' ? 0.13 : name === 'jaw' ? 0.16 : name === 'half' ? 0.10 : 0.04; t = M.add(M.addScaled(t, f, -b * z), [0, -b * 0.75 * z, 0]); } return t;
    }
    // it has come off: away with it, then held up to be looked at
    carry(q, s, z, f, r, sc) {
      const { app, m, you } = this, L = app.loco, { name, left, d } = q, far = name === 'eye' || name === 'ear' ? 0.42 : name === 'jaw' ? 0.36 : name === 'half' ? 0.55 : 0.62; if (name === 'head' && you) this.pulled = 0.05 + s * 0.36; if (!q.g) return;
      M.copy(M.addScaled(q.start, d, 0.06 + s * far * (you && name === 'head' ? 0 : 1)), q.g.to); if (this.pulls.length > 1) { if (you) { const y = this.yaw, n = name === 'ear' ? 0.36 : 0.56, w = M.add(M.addScaled(M.addScaled(L.headW, [-Math.sin(y), 0, -Math.cos(y)], n), r, left * n * 0.74), [0, name === 'ear' ? 0.02 : -0.06, 0]); M.lerp(q.g.to, w, M.smooth(0.02, 0.15, this.T), q.g.to); } return; } // one in each claw, where you can see them
      if (you && name !== 'head' && name !== 'split') { const y = this.yaw, F = [-Math.sin(y), 0, -Math.cos(y)], near = name === 'eye' ? 0.30 : name === 'ear' ? 0.34 : name === 'jaw' ? 0.40 : name === 'half' ? 0.62 : 0.52, w = M.add(M.addScaled(M.addScaled(L.headW, F, near), r, left * (name === 'half' ? 0.10 : near * 0.42)), [0, name === 'half' ? -0.20 : -0.03, 0]); M.lerp(q.g.to, w, z, q.g.to); }
      else if (!you && name === 'head') q.g.to[1] = Math.min(q.g.to[1], app.world.C[app.world.at(m.p[0], m.p[2])] - 0.24); else if (!you && name !== 'half') { const w = M.add(M.addScaled(M.addScaled(this.eye, f, 0.42 * sc), r, left * 0.2), [0, -0.02, 0]); M.lerp(q.g.to, w, z, q.g.to); }
    }
    // killing is loud
    noise(loud) { if (this.m.name !== 'Echo') this.app.noises.push({ pos: [this.m.p[0], 1, this.m.p[2]], loud }); }
    tear(q, end) {
      this.noise(4);
      const { app, b, you } = this, { t, name, d } = q, dead = !this.fate.live && this.last && end; q.start = q.g ? q.g.to.slice() : this.part(q.p);
      if (you) { app.play('rip', this.last ? 1 : 0.8); app.buzz(1, this.last ? 700 : 220); if (dead && name !== 'split') this.dying(); }
      if (name === 'head' && b.chain) { b.chain.k = 16; if (b.st[1]) b.chain.k = V.Body.KW; b.chain.max = 1e9; b.list(); b.chain.max = (b.chain.k + 0.35) * V.SPINESTEP - V.SPINEEXIT; }
      b.rip(t, null, d); if (you) { if (name === 'split') this.halves = 0.0001; } else if (dead && !this.who.dead) this.who.die();
    }
    // your body hangs from the claw while your head still sees
    dying() { const b = this.b, c = b.L[P.CHEST]; b.limp(0.35); b.alive = false; b.limpG = b.grab({ part: P.CHEST }, [c.x, c.y, c.z], 9000); this.grips.push(b.limpG); return b.limpG; }
    toss(q) { if (!q.g) return; const g = q.g; this.app.ph.grips = this.app.ph.grips.filter((x) => x !== g); q.g = null; const l = g.b; if (l && !l.kin) { const { r } = this.axes(), s = q.name === 'head' || q.name === 'half' ? this.side : q.left; l.kick(r[0] * s * rnd(1.4, 2.8) + q.d[0], rnd(0.6, 2), r[2] * s * rnd(1.4, 2.8) + q.d[2], rnd(-8, 8), rnd(-8, 8), rnd(-8, 8)); } }

    // ---------- fists
    face(f) { const { app, b, you } = this; if (you) return M.addScaled(app.loco.headW, f, -0.40); const h = b.L[b.root[P.HEADL]]; return M.addScaled(h.at([0, 1.5, 0.02]), f, -0.27); }
    guard(f, r) { return M.add(M.addScaled(M.addScaled(this.eye, r, 0.46), f, -0.06), [0, -0.12, 0]); }
    aimAt(i, f, r) { const s = i & 1 ? 1 : -1; return M.add(M.addScaled(this.face(f), r, s * (0.035 + 0.02 * ((i * 5) % 3))), [0, [-0.03, 0.04, -0.07, 0.05, 0, -0.05, 0.03, 0][i % 8], 0]); }
    fist(e, f, r) { const i = Math.min(PUNCHES - 1, Math.floor(e / GAP)), u = e / GAP - i, k = u < 0.45 ? (u / 0.45) ** 2 : Math.max(0, 1 - ((u - 0.45) / 0.55) ** 1.5); return M.lerp(this.guard(f, r), this.aimAt(i, f, r), k); }
    beat(e, f, r) { while (this.hits < PUNCHES && e > (this.hits + 0.45) * GAP) this.punch(this.hits++, f, r); if (e > PUNCHES * GAP) this.next(); }
    punch(i, f, r) {
      const { app, b, you } = this, { live, way, k } = this.fate, p = this.aimAt(i, f, r), s = i & 1 ? 1 : -1, n = M.norm([-f[0] * 0.4 + r[0] * s * 0.8, 0.5, -f[2] * 0.4 + r[2] * s * 0.8]); V.gush(app, 0, p, n, b); app.tell('gush', 0, p, n, b);
      if (you) { app.buzz(1, 70); this.flash = 0.62; M.add(this.knock, [f[0] * 0.034 + r[0] * s * 0.012, 0.008, f[2] * 0.034 + r[2] * s * 0.012], this.knock); } else { const h = b.L[b.root[P.HEADL]], c = b.L[P.CHEST]; h.kick(f[0] * 3 + r[0] * s * 1.6, 1.0, f[2] * 3 + r[2] * s * 1.6, r[0] * 9, s * -7, r[2] * 9); c.kick(f[0] * 1.2, 0.2, f[2] * 1.2); }
      // the face goes to pieces under it
      const off = (t) => { if (b.st[t] === 2) return; b.rip(t, null, n); const l = b.L[b.root[b.kid(t)[0]]]; if (l && !l.kin) l.kick(n[0] * 2.4, 1.6, n[2] * 2.4, rnd(-14, 14), rnd(-14, 14), rnd(-14, 14)); };
      if (live) { if (way === 'jaw') { if (i === 3) b.crack(15); if (i === 6) off(15); } else if ((way === 'ear' || way === 'eye') && i === 5) off(WAYS[way].tear[k]); }
      else if (b.st[0] < 2 && b.st[14] < 2) { const eye = this.side > 0 ? 18 : 19; if (i === 1) b.crack(15); if (i === 3) off(15); if (i === 5 && !b.st[37 - eye]) off(eye); if (i === 7) b.crack(14); }
    }

    // ---------- and into the wall
    path(e) { const w = this.wall, x = Math.min(w.D, HURL * e), a = Math.min(1, x / w.D), p = M.addScaled(this.off, w.d, x); p[1] += 0.10 * Math.sin(a * Math.PI) + (w.end[1] - this.off[1]) * a; if (this.phase === 'down') { const q = M.addScaled(w.end, w.n, 0.06), z = Math.min(1, e / 0.5), fl = this.app.ph.floorAt(q[0], q[1], q[2]) + 0.26; return [q[0] + w.n[0] * 0.14 * z, q[1] + (Math.min(q[1], fl) - q[1]) * z * z, q[2] + w.n[2] * 0.14 * z]; } return p; }
    hurl(f, r) {
      this.b.fast = 26; { const L = this.b.L[P.CHEST]; this.you ? this.app.play('whoosh', 1) : this.app.at('whoosh', [L.x, L.y, L.z], 1, 1, 0, 0, { follow: () => [L.x, L.y, L.z] }); } const { app, b, you } = this, { live, way, k } = this.fate, w = this.wall, d = w.d; this.off = you ? app.loco.headW.slice() : [b.L[P.CHEST].x, b.L[P.CHEST].y, b.L[P.CHEST].z]; const end = M.addScaled(this.off, d, w.D); w.end = [end[0], this.off[1], end[2]]; app.at('step', this.off, 1, 0.95);
      const arm = live && (way === 'arm' || way === 'forearm'); if (arm) { const t = WAYS[way].tear[k], l = b.lumpOf(WAYS[way].at[k]); if (you) l.kin = false; b.rip(t, null, M.scale(d, -1)); }
      if (you) { app.buzz(1, 300); if (!live) { this.dying().max = 45; for (const l of b.lumps) if (!l.kin) { l.vx = d[0] * HURL; l.vz = d[2] * HURL; } } } else { this.loose(true); b.wake(); for (const l of b.lumps) if (b.joined(l.r)) { l.vx = d[0] * HURL; l.vy = 1.0; l.vz = d[2] * HURL; l.wx += rnd(-5, 5); l.wy += rnd(-5, 5); l.wz += rnd(-5, 5); } } void f; void r; this.go('fly');
    }
    flight(e) {
      const { app, b, you } = this, w = this.wall; let hit = e > w.D / HURL; if (!you) { const c = b.L[P.CHEST], v = c.vx * w.d[0] + c.vz * w.d[2]; hit = (e > 0.03 && v < HURL * 0.35) || e > w.D / HURL + 0.25; if (hit) { const q = app.world.sphereCast([c.x, c.y, c.z], M.addScaled([c.x, c.y, c.z], w.d, 0.9), 0.05); if (q.hit && q.n && Math.abs(q.n[1]) < 0.5) { w.at = M.addScaled(q.pos, q.n, -0.05); w.n = q.n; } else w.at = [c.x, c.y, c.z]; } } else w.at = [w.at[0], app.loco.headW[1] - 0.08, w.at[2]]; if (hit) this.slam();
    }
    slam() {
      this.noise(5);
      this.b.fast = 0; const { app, b, you } = this, { live } = this.fate, w = this.wall; V.gush(app, 1, w.at, w.n, b); app.tell('gush', 1, w.at, w.n, b); this.go('down'); this.start = w.at.slice(); for (const l of b.lumps) if (!l.kin) { l.vx *= 0.07; l.vy *= 0.2; l.vz *= 0.07; l.kick(w.n[0] * rnd(0.2, 1.1), rnd(-0.6, 0.5), w.n[2] * rnd(0.2, 1.1), rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)); }
      if (!live) { // bones, belly, an arm and what the fists left of the head
        const a = this.side > 0 ? 2 : 3; this.later = [() => b.st[a] < 2 && b.rip(a, null, w.n), () => b.st[14] < 2 && b.st[0] < 2 && b.rip(14, null, w.n), () => b.st[1] < 1 && b.crack(1), () => b.st[7 - a] || b.crack(7 - a)]; } // one a frame, so nothing stutters
      if (you) { app.play('rip', 1); app.buzz(1, 600); this.flash = 1; if (live) { this.fell = true; b.held = null; app.freed(this, [w.n[0] * 1.5, 0.7, w.n[2] * 1.5]); } } else if (!live) { if (!this.who.dead) this.who.die(); } else { this.who.fall(rnd(1, 1.8)); this.who.fear = 14; this.who.scare = [this.m.p[0], 1, this.m.p[2]]; }
    }

    // ---------- letting go
    loose(thrown) { const { who, m } = this; if (this.main) { this.app.ph.grips = this.app.ph.grips.filter((g) => g !== this.main); this.main = null; } if (!thrown && this.fate.live && !who.dead) { who.fall(rnd(0.8, 1.4)); who.fear = 14; who.scare = [m.p[0], 1, m.p[2]]; } }
    // you, still breathing, on the floor in front of it
    release() { this.fell = true; this.b.held = null; this.app.freed(this); }
    finish() { this.done = true; const m = this.m, { app, you, b } = this; m.busy = null; b.held = null; b.tough = 1; app.ph.grips = app.ph.grips.filter((g) => !this.grips.includes(g)); m.p[1] = 0; const q = this.pulls[0]; if (!m.rider) m.feast(this.round ? rnd(0.7, 1.5) : rnd(3.5, 6.5), this.start || (q && q.start) || [m.p[0], 0, m.p[2]]); m.calm = 1; if (m.lent && app.net) app.net.back(m, 1); if (you && !this.fate.live) app.died(this); }
    // how much of your sight is left, for the page that draws your eyes
    dark() {
      if (!this.you) return 0; const e = this.T, ph = this.phase, k = this.flash; if (this.fate.live) return k; if (ph === 'down') return Math.max(k, M.smooth(0.35, 0.85, e)); if (ph === 'drop') return 1; if (ph !== 'hold' || !this.last) return k;
      if (this.halves) return M.smooth(0.28, 0.42, e); const w = this.act.T[2]; return M.smooth(w - (this.act.list[0][0] === 'head' ? 0.45 : 0.55), w - 0.02, e);
    }
    apart() { return this.halves && this.phase === 'hold' ? 0.085 * M.smooth(0, 0.3, this.T) : 0; } // each eye goes with its half
  }
  V.Attack = Attack;
})(globalThis.V || (globalThis.V = {}));

// ===== beast.js =====
// You are the monster. Your arms, its arms: the same way of moving, twice the size. Whoever your claws touch is caught.
(function (V) {
  'use strict';
  const M = V.m, UP = [0, 1, 0];
  // how much bigger than an ape. eye: how high you see from. reach: how far your arms go. top: the fastest a push can make you, jump: how much of a push you keep
  const SIZE = { Stalker: { eye: 2.3, reach: 2.2, jump: 1.12, top: 6.9 }, Crawler: { eye: 2.05, reach: 2.4, jump: 1.14, top: 7.2 }, Hollow: { eye: 2.35, reach: 2.25, jump: 1.12, top: 6.7 }, Echo: { eye: 2.3, reach: 2.3, jump: 1.12, top: 6.8 } };
  // where a claw touches, on the hand bone: the palm, the knuckles and the ends of the fingers. [x (towards the palm), y (along the fingers), z, how thick]
  const CLAW = [[0.03, 0.06, 0, 0.10], [0.03, 0.15, 0.04, 0.08], [0.03, 0.15, -0.05, 0.08], [0.05, 0.24, 0.03, 0.07], [0.05, 0.24, -0.04, 0.07], [0, -0.06, 0, 0.09]];
  class Beast {
    constructor(app, m) {
      this.app = app; this.m = m; m.rider = { head: app.loco.headW.slice(), headQ: [0, 0, 0, 1], mine: true }; m.far = null; m.busy = null; m.meal = null; m.state = 'roam'; m.quarry = null; this.rest = 0.6; this.count = 0; this.held = true;
      const L = app.loco; L.grow(SIZE[m.name] || SIZE.Stalker); L.crawl = false; L.stump = [0, 0]; L.bends = [false, false]; L.H = L.targetH; L.S = L.H; L.B = L.standH; app.hold.clear(); app.pull.clear(); app.things.dropAll(false); app.torch = false; m.rig.bodyYaw = null; this.hide(true);
    }
    // your own ape is nowhere while you are the monster
    hide(on) { const b = this.app.me; if (!b) return; b.away = b.shut = on; if (on) b.held = this; else if (b.held === this) b.held = null; }
    off() { const { app, m } = this, L = app.loco; m.rider = null; m.rode = null; m.reins(); L.grow(null); L.H = L.targetH; L.S = L.H; L.B = L.standH; L.vel = [0, 0, 0]; this.hide(false); app.rig.bodyYaw = null; }
    // after you have moved. hands: [{pos, q}] in the world
    pose(dt, headW, headQ, handQ, fing) {
      const { m, app } = this, L = app.loco, R = m.rider; R.head = headW.slice(); R.headQ = headQ.slice(); if (app.me && !app.me.away) this.hide(true);
      if (m.far) return; if (m.busy) return; // someone is in your claws: the kill moves them
      m.ride({ head: R.head, headQ, hands: [0, 1].map((i) => ({ pos: L.handW[i], q: handQ[i] })), fingers: fing, touch: L.touching, normals: L.normals, tilt: app.S.tilt, mine: true }, dt); m.near = 0;
      for (const t of L.taps) if (t.speed > 0.35 && !m.hush) app.steps.step(m, t.pos, Math.min(t.speed, 5));
    }
    // while the one you caught plays out your kill, you are where it says you are
    drag(dt, headL) { const { m, app } = this, L = app.loco, e = m.rode ? null : m.claws_; if (!m.far || !e) return; const h = L.headW, k = Math.min(1, dt * 9); M.add(L.rigPos, [(e[0] - h[0]) * k, (e[1] - h[1]) * k, (e[2] - h[2]) * k], L.rigPos); L.vel = [0, 0, 0]; L.toWorld(headL, L.headW); L.jumped(headL); }
    get stuck() { return !!(this.m.far || this.m.busy); }
    // a claw on somebody? list: everyone who can be caught
    hunt(dt, list) {
      const { m, app } = this, W = app.world, rig = m.rig, s = m.o.scale; this.rest = Math.max(0, this.rest - dt); let best = null, bd = 14; const h = m.rider.head, f = M.qrot(m.rider.headQ, [0, 0, -1]);
      for (const p of list) { if (!p.on || p.hidden) continue; const d = M.sub(p.head, h), l = M.len(d); if (l < bd && (l < 2.5 || M.dot(d, f) / l > 0.35) && (l < 4 || W.sees(h, p.head))) { bd = l; best = p; } } m.quarry = best; m.state = best ? 'chase' : 'roam'; if (this.rest > 0 || this.held) return null;
      for (const p of list) { if (!p.on || p.hidden || M.dist(p.head, h) > 3.2) continue; const S = p.shape; if (!S || !S.mid) continue; for (let i = 0; i < 2; i++) { const sd = rig.sides[i], w = rig.wp[sd.hd], q = rig.wq[sd.hd]; if (M.dist(w, S.mid) > S.size + 0.55) continue; for (const c of CLAW) { const x = M.add(w, M.qrot(q, [c[0] * -sd.sg * s, c[1] * s, c[2] * s])); let hit = S.inside(x[0], x[1], x[2]); for (let k = 0; !hit && k < 6; k++) { const a = k >> 1, v = x.slice(); v[a] += (k & 1 ? 1 : -1) * c[3]; hit = S.inside(v[0], v[1], v[2]); } if (hit && (W.sees(h, p.head, true) || W.sees(x, p.head, true))) { app.pulse(i, 1, 180); this.rest = 0.35; this.count++; return p; } } } } return null;
    }
  }
  V.Beast = Beast; V.BEASTSIZE = SIZE; void UP;
})(globalThis.V || (globalThis.V = {}));

// ===== prowl.js =====
// How a monster that nobody plays looks for you, and how the ones who hide choose their place. Nobody here is told where
// anybody is: they look, they listen, they remember where they have already been, and they use what their monster can do.
(function (V) {
  'use strict';
  const M = V.m, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0], DIR = Array.from({ length: 12 }, (_, i) => [Math.sin(i * 0.5236), Math.cos(i * 0.5236)]);
  class Prowl {
    constructor(app) { this.app = app; this.w = app.world; this.maps = this.w.maps.map((m) => ({ walk: m.walk, walkA: m.walkA, cover: null, at: 0 })); this.cov = new Uint8Array(V.MAP.W * V.MAP.D); this.set = 0; }
    p(c) { return [(c % V.MAP.W) + 0.5, 0, ((c / V.MAP.W) | 0) + 0.5]; }
    // which map is being played. Its hiding places are worked out a few at a time: a cell is good when there is something close by in many directions
    use(i) { this.set = i; const m = this.maps[i], w = this.w, W = V.MAP.W; if (m.cover) return; m.cover = []; const s = w.at(V.MAPS[i].start[0], V.MAPS[i].start[1]), on = new Uint8Array(W * V.MAP.D), q = [s]; on[s] = 1; for (let h = 0; h < q.length; h++) for (const o of [1, -1, W, -W]) { const j = q[h] + o; if (w.navA[j] && !on[j] && w.link(q[h], j, w.linkA) && Math.abs(w.floorY((j % W) + 0.5, ((j / W) | 0) + 0.5) - w.floorY((q[h] % W) + 0.5, ((q[h] / W) | 0) + 0.5)) < 0.42) { on[j] = 1; q.push(j); } } if (q.length > 50) m.walkA = q; }
    get map() { return this.maps[this.set]; }
    study(n = 14) {
      const m = this.map, w = this.w; if (!m || !m.cover || m.done) return; const L = m.walkA; for (; n > 0; n--) { if (m.at >= L.length) { m.done = true; m.cover.sort((a, b) => b[1] - a[1]); return; } const c = L[m.at++], q = this.p(c); if (w.navA[c] === 0) continue; if (i0(w, q) && this.set === 0) continue; let s = 0; for (const [x, z] of DIR) { const h = w.sphereCast([q[0], 0.55, q[2]], [q[0] + x * 4.2, 0.55, q[2] + z * 4.2], 0.06), d = h.hit ? Math.hypot(h.pos[0] - q[0], h.pos[2] - q[2]) : 4.2; s += d < 1.3 ? 1 : d < 2.4 ? 0.55 : d < 4 ? 0.2 : 0; } this.cov[c] = Math.round(s * 20); if (s > 4.6) m.cover.push([c, s]); }
    }
    // ---------- hiding. a: who. from: what it wants to be far from (or null). near: how far it is ready to go
    spot(a, foes, near = 40) {
      const m = this.map, L = m.cover && m.cover.length > 20 ? m.cover : null, w = this.w, all = this.app.apes.live; let best = null, bs = -1e9;
      for (let i = 0; i < 34; i++) { const c = L ? L[(Math.random() ** 1.35 * L.length) | 0][0] : pick(m.walkA); if (!w.navA[c]) continue; const p = this.p(c), d = Math.hypot(p[0] - a.p[0], p[2] - a.p[2]); if (d > near || d < 1.2) continue; let s = (this.cov[c] / 20) * 1.5 - Math.abs(d - near * (0.35 + 0.45 * a.far_)) * 0.10 + rnd(0, 4);
        for (const f of foes || []) { const e = Math.hypot(p[0] - f[0], p[2] - f[2]); s += Math.min(e, 26) * 0.42; if (e < 9) s -= 9; if ((p[0] - a.p[0]) * (f[0] - a.p[0]) + (p[2] - a.p[2]) * (f[2] - a.p[2]) > 0 && Math.hypot(f[0] - a.p[0], f[2] - a.p[2]) < d) s -= 5; } for (const b of all) if (b !== a && b.act && b.act.k === 'lurk' && b.act.to && Math.hypot(b.act.to[0] - p[0], b.act.to[2] - p[2]) < 2.6) s -= 8; if (s > bs) { bs = s; best = p; } }
      return best;
    }

    // ---------- seeking. Each monster keeps in mind when it last had a look at every part of the map
    start(m) { m.mem = new Float32Array(V.MAP.W * V.MAP.D).fill(-60); m.hints = []; m.lookT = 0; m.pow = 0; m.powT = 0; m.seek = () => this.next(m); m.steady = 0; m.bored = 0; }
    // what it has just had in view counts as searched
    watch(m, dt) {
      const t = this.app.mind.t, W = this.w; if ((m.lookT -= dt) > 0) return; m.lookT = 0.12; const f = [-Math.sin(m.yaw), -Math.cos(m.yaw)], e = m.eye, see = m.o.sight * (this.app.round.dark ? 0.45 : 1); const mark = (x, z, r) => { for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const c = W.at(x + a, z + b); if (c >= 0) m.mem[c] = t; } }; mark(m.p[0], m.p[2], 1);
      for (let i = 0; i < 5; i++) { const a = Math.atan2(f[0], f[1]) + rnd(-0.95, 0.95), d = rnd(2.5, Math.min(11, see)), x = m.p[0] + Math.sin(a) * d, z = m.p[2] + Math.cos(a) * d, c = W.at(x, z); if (c < 0 || !W.navA[c]) continue; if (W.sees(e, [x, 0.45, z])) mark(x, z, d < 6 ? 1 : 0); }
      m.hints = m.hints.filter((h) => t < h.t);
    }
    // where to look next: something it has heard or been shown, otherwise the best place it has not checked for longest
    next(m) {
      const w = this.w, L = this.map.walk, C = this.map.cover, t = this.app.mind.t; if (m.hints.length) { let b = null, bd = 1e9; for (const h of m.hints) { const d = Math.hypot(h.p[0] - m.p[0], h.p[2] - m.p[2]) + rnd(0, 3); if (d < bd) { bd = d; b = h; } } m.hints = m.hints.filter((h) => h !== b && Math.hypot(h.p[0] - b.p[0], h.p[2] - b.p[2]) > 3); const c = w.nearNav(b.p[0], b.p[2]); if (c >= 0) return this.p(c); }
      let best = null, bs = -1e9; const f = [-Math.sin(m.yaw), -Math.cos(m.yaw)]; for (let i = 0; i < 40; i++) { let c = i % 3 && C && C.length ? C[(Math.random() * C.length) | 0][0] : L[(Math.random() * L.length) | 0]; if (!w.nav[c]) { c = w.nearNav((c % V.MAP.W) + 0.5, ((c / V.MAP.W) | 0) + 0.5); if (c < 0) continue; } const p = this.p(c), x = p[0] - m.p[0], z = p[2] - m.p[2], d = Math.hypot(x, z); if (d < 2.5) continue; const age = Math.min(70, t - m.mem[c]); let s = age * 0.34 + (this.cov[c] / 20) * 1.1 - d * 0.55 + ((x * f[0] + z * f[1]) / d) * 2 + rnd(0, 5); if (s > bs) { bs = s; best = p; } } return best || this.p(pick(L));
    }
    // a monster played by nobody uses what it can do when it makes sense
    power(m, dt, quarry) {
      const P = V.POWERS[m.name], R = this.app.round, t = this.app.mind.t; if (!P) return; m.pow = Math.max(0, m.pow - dt); m.powT = Math.max(0, m.powT - dt); m.hush = P.hush && m.pow > 0; m.rushK = P.rush && m.pow > 0 ? P.rush : 1; if (m.powT > 0 || m.pow > 0 || m.busy || m.meal) return; const on = () => { m.pow = P.dur; m.powT = P.dur + P.cool; R.powered(m); };
      if (P.rush) { if (m.state === 'chase' && quarry && m.near > 2.5 && m.near < 14 && m.lost < 0.4) on(); return; }
      if (m.state !== 'roam' || m.hints.length || this.quiet(m) < 5) return; on(); const all = R.targets().filter((q) => !P.range || Math.hypot(q[0] - m.p[0], q[2] - m.p[2]) < P.range).sort((a, b) => Math.hypot(a[0] - m.p[0], a[2] - m.p[2]) - Math.hypot(b[0] - m.p[0], b[2] - m.p[2])).slice(0, 3); m.hints = all.map((p) => ({ p: [p[0] + rnd(-0.8, 0.8), 0, p[2] + rnd(-0.8, 0.8)], t: t + 14 })); m.target = null; m.wait = 0;
    }
    // how long since it last had anything to go for
    quiet(m) { return this.app.mind.t - (m.hotT || -99); }

    // ---------- one of the caught, hunting for the other side now
    prowl(a, dt) {
      const app = this.app, w = this.w, R = app.round, now = app.mind.t; a.wind = Math.min(CHASE, (a.wind === undefined ? CHASE : a.wind) + (a.game ? 0 : dt * 0.55)); if (a.puff > 0) a.puff -= dt; a.preyT = (a.preyT || 0) - dt;
      if (a.preyT <= 0) { a.preyT = 0.3; let b = null, bd = a.puff > 0 ? 1 : R.dark ? 4.5 : 6; const f = [-Math.sin(a.yaw), -Math.cos(a.yaw)]; for (const q of R.living()) { const p = q.head, x = p[0] - a.p[0], z = p[2] - a.p[2], d = Math.hypot(x, z); if (d > bd || (d > 1.6 && (x * f[0] + z * f[1]) / d < (a.game && a.game.id === q.id ? -0.2 : 0.35)) || !w.sees(a.head, p)) continue; bd = d; b = q; } if (b) { a.game = b; a.lostT = 0; a.preyP = b.head.slice(); } else if (a.game) { a.lostT = (a.lostT || 0) + 0.3; if (a.lostT > 1.2) a.game = null; } }
      if (a.game) {
        const q = a.game, p = a.lostT ? a.preyP : q.head, d = Math.hypot(p[0] - a.p[0], p[2] - a.p[2]); a.lookAt = p; a.mouth = Math.max(a.mouth, 0.5); a.wind -= dt; if (a.wind <= 0) { a.game = null; a.puff = 7 + Math.random() * 7; a.goal = a.path = null; a.waiting = false; return 0; } // out of breath: it lets you go for a while
        if (!a.lostT && d < 0.6 && Math.abs(p[1] - a.y) < 0.7 && a.biteT < now) { a.biteT = now + 14; a.puff = 12; R.bite(q, a); a.game = null; return 0; } if (d < 6 && w.walkClear(a.p[0], a.p[2], p[0], p[2], w.navA)) { a.path = null; a.goal = [p[0], 0, p[2]]; return PACE; } if (!a.waiting && (a.goT || 0) < now) { a.goT = now + 0.5; a.go(p, PACE); } return a.goal ? PACE : 0;
      }
      if (!a.goal && !a.waiting) { a.rest_ = (a.rest_ || rnd(2.0, 8.0)) - dt; if (a.rest_ <= 0) { a.rest_ = 0; const C = this.map.cover, L = C && C.length ? C : null; let b = null, bs = -1e9; for (let i = 0; i < 10; i++) { const c = L ? pick(L)[0] : pick(this.map.walkA), p = this.p(c), d = Math.hypot(p[0] - a.p[0], p[2] - a.p[2]), s = -Math.abs(d - 10) + rnd(0, 9); if (w.navA[c] && s > bs) { bs = s; b = p; } } if (b) a.go(b, 2.1); } } return a.goal ? 2.1 : 0;
    }
  }
  const CHASE = 3.0, PACE = 4.2; // how long one of them can keep running, and how fast
  // in the building nobody hides in the rooms that are shut off
  const i0 = (w, p) => w.hidden(p);
  V.Prowl = Prowl;
})(globalThis.V || (globalThis.V = {}));

// ===== rounds.js =====
// Be the Monster. Everyone meets in the lobby, votes for a map and for what to play there, and then one of them is not an ape
// any more. Whoever runs the room keeps the clock, counts the votes and draws the monster; everybody else is told, again and
// again, how things stand, so that a lost message or a late arrival does no harm.
(function (V) {
  'use strict';
  const M = V.m, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0], shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LEN = (V.ROUND = { wait: 15, map: 14, kind: 11, pick: 7, hide: 20, hunt: 180, end: 9 }), ORDER = ['wait', 'map', 'kind', 'pick', 'hide', 'hunt', 'end'], START = 5, STEP = 3, HOME = 5.2; // seconds; per cent; when in 'end' everybody goes back
  V.KINDS = [
    { id: 'hide', name: 'Hide and Seek', mons: 1, text: ['1 monster, 3 minutes.', 'Find a place. Stay quiet.'] },
    { id: 'infect', name: 'Infection', mons: 1, text: ['Whoever is caught', 'hunts for the other side.'] },
    { id: 'two', name: 'Two Monsters', mons: 2, text: ['One of them is loud.', 'It is not the one behind you.'] },
    { id: 'dark', name: 'Blackout', mons: 1, dim: 0.035, text: ['The lights are out.', 'Your flashlight gives you away.'] },
  ];
  // what each monster costs and what it can do. Seconds
  V.POWERS = {
    Stalker: null,
    Crawler: { price: 1500, key: 'A', name: 'Rush', rush: 1.2, dur: 4, cool: 20, text: ['Press A: 20% faster for 4 s', '20 s cooldown'] },
    Hollow: { price: 4000, key: 'A', name: 'Hush', hush: 1, range: 30, dur: 6, cool: 30, text: ['Press A: silent steps, shows', 'everyone within 30 m for 6 s', '30 s cooldown'] },
    Echo: { price: 10000, key: 'Y', name: 'Listen', dur: 5, cool: 38, ears: 20, text: ['Press Y: shows everyone for 5 s', '38 s cooldown. Loud ones show', 'by themselves for 1 s'] },
  };
  const BEASTS = (V.BEASTS = ['Stalker', 'Crawler', 'Hollow', 'Echo']), SAFE = 0, OUT = 1, INF = 2, MON = 3;

  const NAME = (n, big) => (n === 'Echo' ? 'Echo' : (big ? 'The ' : 'the ') + n);
  const A_nav = (w, p) => { const c = w.nearNav(p[0], p[2]); return c >= 0 && !w.nav[w.at(p[0], p[2])] ? [(c % V.MAP.W) + 0.5, ((c / V.MAP.W) | 0) + 0.5] : [p[0], p[2]]; }; // the nearest place a monster can stand
  class Rounds {
    constructor(app) { this.app = app; this.prowl = new V.Prowl(app); this.news = false; this.clear(); const me = app.me_; if (typeof me.chance !== 'number') me.chance = START; me.chance = M.clamp(Math.round(me.chance), START, 100); if (!Array.isArray(me.beasts)) me.beasts = ['Stalker']; me.beasts = BEASTS.filter((b) => b === 'Stalker' || me.beasts.includes(b)); if (!me.beasts.includes(me.beast)) me.beast = 'Stalker'; }
    clear() { this.n = 0; this.ph = 'wait'; this.left = LEN.wait; this.o = []; this.votes = new Map(); this.map = 0; this.kind = 0; this.M = []; this.L = []; this.res = 0; this.role = 'none'; this.where = 'lobby'; this.beast = null; this.mine = -1; this.sayT = 0; this.seen = []; this.lit = new Map(); this.rise = []; this.said5 = this.said1 = false; this.paid = 0; this.met = false; this.keep = this.gone = null; }
    get on() { return this.app.mode === 'btm'; }
    get live() { return this.on && (this.ph === 'hide' || this.ph === 'hunt'); }
    get dark() { return this.live && this.where !== 'lobby' && !!V.KINDS[this.kind].dim; }
    get host() { return this.app.net.host; }
    get me() { return 'p' + this.app.net.num; }
    get level() { return V.MAPS[this.map]; }
    entry(id) { return this.L.find((l) => l[0] === id); }
    state(id) { const l = this.entry(id); return l && this.live ? l[3] : -1; }
    count(s = SAFE) { let n = 0; for (const l of this.L) if (l[3] === s) n++; return n; }
    // everyone who could be the monster
    players() { const a = this.app, L = [[this.me, a.me_.name, a.me_.code.join(''), a.me_.chance, a.me_.beast]]; for (const f of a.net.list.values()) if (f.known) L.push(['p' + f.num, f.name, f.code.join(''), f.chance || START, f.beast || 'Stalker']); return L; }
    bots() { return this.app.apes.live.filter((a) => a.bot); }
    rid(a) { return a instanceof V.Ape ? 'b' + a.name : 'p' + a.num; }

    // ---------- into this way of playing, and out of it
    begin() { const A = this.app; this.clear(); for (const m of A.monsters) this.park(m); for (const g of V.GATES) A.world.shut(g, !g.den); this.fill(true); }
    stop() { const A = this.app; if (this.beast) this.beast.off(); this.clear(); A.gfx.dim = 1; for (const g of V.GATES) A.world.shut(g, false); for (const m of A.monsters) { m.out = false; m.hush = false; m.rushK = 1; } }
    // out of the way: far from everything, seen and heard by nobody
    park(m) { if (m.out) return; m.reset(); m.out = true; m.hush = false; m.rushK = 1; m.pow = m.powT = 0; m.far = null; m.snap = []; m.title = null; m.p = [-60, 0, -60]; m.near = 99; m.shut = true; m.h = [0, 1].map((k) => { const q = m.ideal(k); return { p: q, a: q, b: q, s: 1 }; }); }
    // the right number of bots about in the lobby
    fill(all) {
      const A = this.app.apes; if (!this.host) return; const want = A.want(), B = this.bots(); if (B.length > want) { const a = B.find((q) => q.state === 'calm') || B[0]; this.app.tell('left', a); A.drop(a); return; }
      for (let n = B.length; n < want; n++) { const back = this.gone && this.gone.shift(), p = A.spot(Math.random() < 0.8 ? 'lobby' : 'monster room') || A.spot('lobby'); if (!p) return; const a = A.bot(p, back); a.fresh = 1; if (!all) return; }
    }
    // put somebody somewhere. yaw: which way they look
    put(p, yaw) { const A = this.app, W = A.world, was = [W.spawn, W.spawnYaw]; W.spawn = [p[0], 0, p[1]]; W.spawnYaw = yaw; A.loco.yawL = M.yawOf(A.headQL); A.loco.spawn(A.headL); [W.spawn, W.spawnYaw] = was; A.rig.bodyYaw = null; A.wake = 1; }
    place(a, p) { a.p = [p[0], 0, p[2]]; a.act = null; a.goal = a.path = null; a.waiting = false; a.state = 'calm'; a.fear = a.wary = a.afraid = 0; a.know.forEach((k) => (k.t = k.seen = -99)); a.told = []; a.foes = []; a.near = 99; a.yaw = rnd(0, 6.28); a.v = 0; a.gy = a.w.floorY(p[0], p[2]); a.y = a.eye + a.gy; a.h = [0, 1].map((k) => { const q = a.ideal(k); return { p: q, a: q, b: q, s: 1 }; }); a.rig.bodyYaw = null; this.app.mind.drop(a); a.think = rnd(0, 0.4); }
    // a few steps from where everybody starts, on its own
    near(m, r0, r1, taken) { const W = this.app.world, L = this.prowl.map.walkA, s = m.start; for (let i = 0; i < 160; i++) { const c = pick(L), p = this.prowl.p(c), d = Math.hypot(p[0] - s[0], p[2] - s[1]); if (d < r0 || d > r1 + i * 0.05 || W.navA[c] < 2 || (this.map === 0 && W.hidden(p)) || (taken && taken.some((q) => Math.hypot(q[0] - p[0], q[2] - p[2]) < 1.1))) continue; if (taken) taken.push(p); return p; } return [s[0], 0, s[1]]; }

    // ---------- the clock, run by one of us
    update(dt) {
      if (!this.on || !this.app.vr) return; this.prowl.study(this.ph === 'wait' ? 0 : 16); if (this.host) this.run(dt); else this.left = Math.max(0, this.left - dt); const A = this.app; this.effects(dt); if (this.ph === 'end' && this.left < LEN.end - HOME) this.home();
      if (this.host && A.net.on) { this.sayT -= dt; if (this.news || this.sayT <= 0) { this.news = false; this.sayT = 2; A.net.post(['R', 's', this.pack()]); } } else this.news = false;
    }
    pack() { return { n: this.n, p: ORDER.indexOf(this.ph), t: Math.round(this.left * 10), o: this.o, m: this.map, k: this.kind, M: this.M, L: this.L, r: this.res }; }
    run(dt) {
      this.left -= dt; const P = this.ph; if (P === 'wait' || P === 'map' || P === 'kind' || P === 'pick') { if (P !== 'pick' && (this.fillT = (this.fillT || 0) - dt) <= 0) { this.fillT = 0.25; this.fill(); } this.L = this.players().map((p) => [p[0], p[1], p[2], this.votes.has(p[0]) ? this.votes.get(p[0]) : -1]).concat(this.bots().map((a) => ['b' + a.name, a.name, a.code.join(''), this.votes.has('b' + a.name) ? this.votes.get('b' + a.name) : -1])); }
      if (P === 'wait') { if (this.left <= 0) this.go('map'); } else if (P === 'map' || P === 'kind') { this.ballot(); if (this.left > 1.8 && this.L.every((l) => l[3] >= 0)) { this.left = 1.8; this.news = true; } if (this.left <= 0) this.go(P === 'map' ? 'kind' : 'pick'); } else if (P === 'pick') { if (this.left <= 0) this.go('hide'); } else if (P === 'hide') { this.tidy(dt); if (this.left <= 0) this.go('hunt'); }
      else if (P === 'hunt') { this.tidy(dt); if (!this.count(SAFE)) { this.res = 2; this.go('end'); } else if (this.left <= 0) { this.res = 1; this.go('end'); } } else if (P === 'end' && this.left <= 0) this.go('wait');
    }
    go(ph) {
      const was = this.ph; if (was === 'map') this.map = this.tally(this.o); if (was === 'kind') this.kind = this.tally(this.o); this.votes.clear();
      if (ph === 'map') { this.n++; const all = V.MAPS.map((_, i) => i), L = shuffle(all).sort((a, b) => (this.seen.indexOf(a) < 0 ? -9 : this.seen.indexOf(a) * -1) - (this.seen.indexOf(b) < 0 ? -9 : this.seen.indexOf(b) * -1)); this.o = shuffle(L.slice(0, 3)); this.seen = this.o.concat(this.seen.filter((i) => !this.o.includes(i))).slice(0, 5); }
      if (ph === 'kind') { const L = shuffle(V.KINDS.map((_, i) => i)).sort((a, b) => (a === this.kind ? 1 : 0) - (b === this.kind ? 1 : 0)); this.o = shuffle(L.slice(0, 2)); }
      if (ph === 'pick') { this.o = []; this.draw(); }
      if (ph === 'hide') { const mon = this.M.map((m) => m[0]); this.L = this.players().map((p) => [p[0], p[1], p[2], mon.includes(p[0]) ? MON : SAFE]).concat(this.bots().map((a) => ['b' + a.name, a.name, a.code.join(''), mon.includes('b' + a.name) ? MON : SAFE])); this.res = 0; this.M = this.M.filter((m) => this.entry(m[0])); if (!this.M.length) this.draw(); }
      if (ph === 'wait') this.L = this.L.map((l) => [l[0], l[1], l[2], -1]); this.left = LEN[ph]; this.enter(ph); this.news = true;
    }
    tally(o) { const n = o.map(() => 0); for (const v of this.votes.values()) if (n[v] !== undefined) n[v]++; const top = Math.max(...n); return o[pick(n.map((v, i) => [v, i]).filter((q) => q[0] === top))[1]]; }
    // who is it? A player is it with the chance on the board. The bots share what is left
    draw() {
      const want = V.KINDS[this.kind].mons, out = [], used = []; for (let k = 0; k < want; k++) { const P = this.players().filter((p) => !out.some((o) => o[0] === p[0])), B = this.bots().filter((a) => !out.some((o) => o[0] === 'b' + a.name)), sum = P.reduce((s, p) => s + p[3], 0), all = B.length ? Math.max(100, sum) : sum; let r = Math.random() * all, who = null; for (const p of P) if (!who && (r -= p[3]) < 0) who = [p[0], p[1], BEASTS.includes(p[4]) ? p[4] : 'Stalker']; if (!who && B.length) { const a = pick(B); who = ['b' + a.name, a.name, pick(['Stalker', 'Stalker', 'Crawler', 'Hollow', 'Echo'])]; } if (!who && P.length) who = [P[0][0], P[0][1], P[0][4]]; if (!who) break; let i = BEASTS.indexOf(who[2]); if (used.includes(i)) i += 4; used.push(i); out.push([...who, i]); } this.M = out;
    }
    // votes: your own, the others', and the bots who have walked up to the board
    vote(i) { if ((this.ph !== 'map' && this.ph !== 'kind') || !(i >= 0 && i < this.o.length)) return false; this.mine = i; if (this.host) { this.votes.set(this.me, i); this.news = true; } else this.app.net.post(['R', 'v', this.ph, i]); return true; }
    ballot() { for (const a of this.bots()) { const id = 'b' + a.name; if (this.votes.has(id)) continue; if (a.wish === undefined || a.wishN !== this.n + this.ph) { a.wishN = this.n + this.ph; a.wish = Math.random() < 0.35 && this.crowdWish >= 0 && this.crowdWish < this.o.length ? this.crowdWish : (Math.random() * this.o.length) | 0; a.wishT = LEN[this.ph] - rnd(0.6, 5.5); } if (a.said_ === this.n + this.ph || this.left < 1.2) { this.votes.set(id, a.wish); this.crowdWish = a.wish; this.news = true; } } }
    // people who leave, and bots that have died and get up again on the other side
    tidy(dt) {
      const P = new Set(this.players().map((p) => p[0])); for (const l of this.L) if (l[0][0] === 'p' && l[3] !== OUT && !P.has(l[0])) { l[3] = OUT; this.news = true; } for (const m of this.M) if (m[0][0] === 'p' && !P.has(m[0])) { m[0] = 'b' + m[1]; this.news = true; const k = this.app.monsters[m[3]]; if (this.ph === 'hunt') { if (k.out) this.letIn(m, 0); else { const c = A_nav(this.app.world, k.p); k.far = null; k.rider = k.rode = null; k.reins(); k.busy = null; k.meal = null; k.snap = []; k.state = 'roam'; k.p = [c[0], 0, c[1]]; k.h = [0, 1].map((e) => { const p = k.ideal(e); return { p: p.slice(), a: p.slice(), b: p.slice(), s: 1 }; }); this.prowl.start(k); } } }
      for (const r of this.rise) r.t -= dt; const up = this.rise.filter((r) => r.t <= 0); if (up.length) this.rise = this.rise.filter((r) => r.t > 0); for (const r of up) { const A = this.app, c = A.world.nearNav(r.p[0], r.p[2], A.world.navA), p = c >= 0 ? this.prowl.p(c) : r.p, a = A.apes.bot(p, r); a.inf = true; a.biteT = A.mind.t + 3; a.puff = rnd(2, 5); }
    }

    // ---------- what every player's own game does when the next part begins
    enter(ph) {
      const A = this.app, was = this.ph; this.ph = ph; this.mine = -1; if (A.board) A.board.dirty = true; const den = V.GATES.find((g) => g.den);
      if (ph === 'map' || ph === 'kind') A.play('vote', 0.5, ph === 'map' ? 1 : 1.12);
      if (ph === 'pick') { this.prowl.use(this.map); const m = this.M.find((q) => q[0] === this.me); A.play('vote', 0.7, 0.8); if (m) A.hud.say('You are the monster', 5000); }
      if (ph === 'hide') {
        this.prowl.use(this.map); this.where = 'lobby'; this.said5 = this.said1 = false; this.lit.clear(); this.rise = []; for (const m of A.monsters) this.park(m); if (A.attack) { A.attack.done = true; A.attack = null; } A.others = []; this.bury(); A.hold.clear(); A.pull.clear(); A.things.dropAll(false); A.panel.open = false; A.world.shut(den, true); const m = this.M.find((q) => q[0] === this.me), mine = this.entry(this.me);
        this.M.forEach((q, i) => { const k = A.monsters[q[3]], f = this.friend(q[0]); if (q[0][0] !== 'p') return; k.reset(); k.out = false; k.title = q[1]; k.p = [72.4, 0, 80 + i * 6]; k.far = f ? f.id : null; k.snap = []; }); // a monster somebody plays waits in the monster room
        A.newBody(true); if (m) { this.role = 'mon'; this.where = 'den'; this.put([72.5, 80.4 + this.M.indexOf(m) * 6], 0); this.beast = new V.Beast(A, A.monsters[m[3]]); A.hud.say(`You are ${m[2] === 'Echo' ? 'Echo' : 'the ' + m[2]}. They are hiding`, 6000); } else if (mine) { this.role = 'sur'; this.where = 'map'; const P = this.L.filter((l) => l[0][0] === 'p').map((l) => l[0]), i = P.indexOf(this.me), s = this.level.start, a = (i / Math.max(3, P.length)) * 6.283, r = i ? 1.7 : 0; let at = [s[0] + Math.sin(a) * r, s[1] + Math.cos(a) * r]; if (i && !(A.world.navA[A.world.at(at[0], at[1])] && A.world.dist(at[0], 0.7, at[1]) > 0.3)) { const p = this.near(this.level, 1, 3.4); at = [p[0], p[2]]; } this.put(at, this.level.look || 0); A.hud.say('Hide! It is let out in 20 seconds', 6000); } else this.role = 'none';
        A.play('rstart', 0.9); if (this.host) { const T = [], mon = this.M.map((q) => q[0]); this.gone = []; for (const a of this.bots()) { this.gone.push({ name: a.name, code: a.code, s: a.s }); if (mon.includes('b' + a.name)) { A.tell('left', a); A.apes.drop(a); continue; } a.inf = false; if (!a.body.posed) { a.body.posed = true; a.body.kins(); } this.place(a, this.near(this.level, 2, 8.5, T)); } this.keep = this.gone; }
      }
      if (ph === 'hunt') {
        const j = this.M.findIndex((q) => q[0] === this.me); this.M.forEach((q, i) => { if (q[0][0] === 'p') return; this.letIn(q, i); }); if (this.role === 'mon' && this.beast) { const s = this.level.mon[j % this.level.mon.length]; this.where = 'map'; this.put(s, this.face(s)); this.beast.held = false; A.hud.say('Find them', 3500); } else if (this.role === 'sur') { const n = this.M.map((q) => q[2]); A.hud.say(n.length > 1 ? `${NAME(n[0], 1)} and ${NAME(n[1])} are out` : `${n[0] === 'Echo' ? 'Echo' : 'The ' + n[0]} is out`, 4500); } const b = this.M[0]; if (b) A.play(V.CALL[b[2]], 0.75, 0.9);
      }
      if (ph === 'end') { const mon = this.role === 'mon' || this.role === 'inf', won = this.res === 2 ? mon : this.role === 'sur'; A.play('roundend', 1); if (won) setTimeout(() => A.vr && A.play('win', 0.9), 650); A.hud.say(this.res === 2 ? (this.M.length > 1 ? 'The monsters got everyone' : 'The monster got everyone') : this.role === 'sur' ? 'You survived' : `${this.count(SAFE)} survived`, 5000);
        if (this.paid !== this.n && this.entry(this.me) && this.role !== 'none') { this.paid = this.n; const S = A.me_; S.chance = this.M.some((q) => q[0] === this.me) ? START : Math.min(100, S.chance + STEP); A.saveMe(); if (A.net.link && A.net.link.hello) A.net.link.hello(); } }
      if (ph === 'wait') { this.home(); A.world.shut(den, false); } void was;
    }
    face(s) { const t = this.level.start; return Math.atan2(s[0] - t[0], s[1] - t[1]); }
    friend(id) { for (const f of this.app.net.list.values()) if ('p' + f.num === id) return f; return null; }
    // a monster nobody plays comes in
    letIn(q, i) { const A = this.app, m = A.monsters[q[3]], s = this.level.mon[i % this.level.mon.length]; m.reset(); m.out = false; m.title = q[1]; m.p = [s[0], 0, s[1]]; m.yaw = this.face(s); m.wait = 0.4; m.h = [0, 1].map((k) => { const p = m.ideal(k); return { p: p.slice(), a: p.slice(), b: p.slice(), s: 1 }; }); m.snap = []; if (this.host) { m.far = null; this.prowl.start(m); } else m.far = A.net.host_; }
    // bodies from before are taken away
    bury() { const A = this.app; for (const a of A.apes.dead) a.gone(); A.apes.dead = []; }
    home() {
      const A = this.app; if (this.where === 'lobby' && !this.beast && this.role === 'none') { for (const m of A.monsters) this.park(m); if (A.apes.dead.length) this.bury(); if (this.host && this.keep) this.settle(); return; } if (this.beast) { this.beast.off(); this.beast = null; } this.role = 'none'; this.where = 'lobby'; if (A.attack) { A.attack.done = true; if (A.attack.m) A.attack.m.busy = null; A.attack = null; } A.others = []; for (const m of A.monsters) this.park(m); this.bury(); this.lit.clear(); A.newBody(true); A.respawn(); A.wake = 1; A.torch = false; if (this.host) this.settle();
    }
    // the bots come back to the lobby, the ones who were caught too
    settle() { const A = this.app; if (!this.keep) return; const L = this.keep; this.keep = this.gone = null; this.rise = []; for (const m of A.monsters) this.park(m); this.bury(); for (const a of this.bots()) { if (!L.some((q) => q.name === a.name) || a.inf || !a.body.posed || a.body.open) { A.tell('left', a); A.apes.drop(a); continue; } const p = A.apes.spot(Math.random() < 0.8 ? 'lobby' : 'monster room') || A.apes.spot('lobby'); if (p) this.place(a, p); } this.gone = L.filter((q) => !this.bots().some((a) => a.name === q.name)); this.fill(true); }

    // ---------- who has been caught
    lost(id, st) { const l = this.entry(id); if (!l || l[3] === OUT || l[3] === st) return; l[3] = st; this.news = true; }
    // a bot has died: over the wire or here. The one who runs the room writes it down
    fell(a, name) { if (!this.live || !this.host) return; const n = name || a.name, inf = V.KINDS[this.kind].id === 'infect', l = this.entry('b' + n); if (!l || l[3] === OUT) return; if (inf && l[3] === SAFE) { this.lost('b' + n, INF); const q = (this.keep || []).find((k) => k.name === n), p = a.body && a.body.mid ? a.body.mid.slice() : a.p.slice(); if (q) this.rise.push({ name: q.name, code: q.code, s: q.s, p, t: 2.6 }); } else if (l[3] === SAFE) this.lost('b' + n, OUT); }
    // you
    caught(at) {
      const A = this.app; if (!this.live || (this.role !== 'sur' && this.role !== 'inf')) return; const inf = V.KINDS[this.kind].id === 'infect'; this.tellOut(inf ? INF : OUT); if (inf) { this.role = 'inf'; const c = A.world.nearNav(at[0], at[2], A.world.navA), p = c >= 0 ? this.prowl.p(c) : [this.level.start[0], 0, this.level.start[1]]; this.put([p[0], p[2]], rnd(0, 6)); A.hud.say('You are one of them now. Touch the others', 5000); } else { this.role = 'out'; this.where = 'lobby'; A.torch = false; A.hud.say('You were caught. The next round starts soon', 5000); }
    }
    tellOut(st) { if (this.host) this.lost(this.me, st); else { const l = this.entry(this.me); if (l) l[3] = st; this.app.net.post(['R', 'o', st]); } }
    // an infected hand on somebody. q: {id, who, head}
    bite(q, by) { const A = this.app, p = q.head; V.gush(A, 0, [p[0], p[1] - 0.10, p[2]], [0, 1, 0], q.who && q.who.body); A.tell('gush', 0, [p[0], p[1] - 0.10, p[2]], [0, 1, 0], (q.who && q.who.body) || A.me); A.at('slice', p, 0.9, 0.9); void by; if (!q.who) this.turn(); else if (q.who instanceof V.Friend || q.who.far) A.net.post(['R', 'i', q.id]); else this.turnBot(q.who); }
    turn() { const A = this.app; if (this.role !== 'sur' || A.attack) return; this.role = 'inf'; A.buzz(1, 500); A.wake = 0.9; A.play('rip', 0.5, 1.2); A.hud.say('You are one of them now. Touch the others', 5000); this.tellOut(INF); }
    turnBot(a) { if (a.inf || a.dead) return; a.inf = true; a.biteT = this.app.mind.t + 6; a.puff = rnd(4, 9); a.act = a.goal = a.path = null; if (a.state !== 'held' && a.state !== 'caught') a.fall(1.3); if (this.host) this.lost('b' + a.name, INF); else this.app.net.post(['R', 'b', a.name]); }
    // everyone still to be found: {id, who (null is you), head, p, body}
    living() { const A = this.app, L = []; if (this.ph !== 'hunt') return L; if (this.role === 'sur' && !A.attack && A.me.posed) L.push({ id: this.me, who: null, head: A.loco.headW, body: A.me }); for (const f of A.net.near()) if (this.state('p' + f.num) === SAFE && f.body.posed) L.push({ id: 'p' + f.num, who: f, head: f.head, body: f.body }); for (const a of A.apes.live) if (a.head && a.body.posed && !a.dead && !a.inf && this.state('b' + a.name) === SAFE) L.push({ id: 'b' + a.name, who: a, head: a.head, body: a.body }); return L; }
    targets() { return this.living().map((q) => q.head); }
    // the caught ones who hunt now, for those who have to be afraid of them: positions that know where they are
    hunters(me) { const A = this.app; if (this.ph !== 'hunt' || V.KINDS[this.kind].id !== 'infect') return []; if (this.hT === A.mind.t) return this.hL; const L = [], put = (at) => { const p = at().slice(); p.at = at; L.push(p); }; if (this.role === 'inf') put(() => A.loco.headW); for (const f of A.net.near()) if (this.state('p' + f.num) === INF && f.body.posed) put(() => f.head); for (const a of A.apes.live) if (a.inf && a.body.posed && a.head) put(() => a.head); this.hT = A.mind.t; this.hL = L; void me; return L; }
    // can this one be caught by a monster right now?
    fair(p) { if (this.ph !== 'hunt') return false; if (!p.who) return this.role === 'sur'; return this.state(this.rid(p.who)) === SAFE && !p.who.inf; }

    // ---------- what bots do with themselves. Gives an act for apes.js, or null for the usual lobby life
    act(a) {
      const t = this.app.mind.t; if (this.live && this.state('b' + a.name) === SAFE) { const foes = (a.foes || []).filter((q) => q.i >= 0 && q.old < 9).map((q) => q.m.p), to = this.prowl.spot(a, foes, this.ph === 'hide' ? 30 : 22); if (!to) return { k: 'hang', t: 1 }; return { k: 'lurk', to, t: (this.ph === 'hide' ? this.left : 0) + rnd(22, 62), pace: this.ph === 'hide' ? rnd(3.8, 5) : rnd(2.2, 3.6) }; }
      if ((this.ph === 'map' || this.ph === 'kind') && a.said_ !== this.n + this.ph && a.wish !== undefined && a.wishN === this.n + this.ph && this.left < a.wishT + 5) { const b = V.BOARD, u = this.app.board ? this.app.board.key(this.o.length, a.wish) : 0; return { k: 'vote', to: [b.at[0] - u + rnd(-0.8, 0.8), 0, b.at[2] - rnd(1.9, 3.6)], t: this.left + 0.5, pace: rnd(2.6, 4.2), n: this.n + this.ph }; } void t; return null;
    }

    // ---------- being the monster: what you can do, and who you can see through the walls
    get power() { return this.beast ? V.POWERS[this.beast.m.name] : null; }
    use() { const P = this.power, b = this.beast; if (!P || this.ph !== 'hunt' || b.m.powT > 0) return false; b.m.pow = P.dur; b.m.powT = P.dur + P.cool; this.app.play(P.rush ? V.CALL.Crawler : 'reveal', P.rush ? 0.5 : 0.8, P.rush ? 1.25 : 1); this.app.buzz(0.8, 160); this.powered(b.m); return true; }
    powered(m) { if (m.hush || V.POWERS[m.name].rush) return; }
    effects(dt) {
      const A = this.app, t = A.gfx.time, b = this.beast, K = V.KINDS[this.kind], G = A.gfx; const dim = this.live && this.where === 'map' && K.dim ? (b ? K.dim * 2.4 : K.dim) : 1; G.dim += (dim - G.dim) * Math.min(1, dt * 3); G.glow = b ? (this.dark ? 0.42 : 0.13) : this.role === 'inf' && this.dark ? 0.20 : 0.05;
      for (const f of A.net.list.values()) if (f.body) { const s = this.state('p' + f.num); f.body.away = s === MON; f.body.rage = s === INF ? 1 : 0; } for (const a of A.apes.live) a.body.rage = this.live && (a.inf || this.state('b' + a.name) === INF) ? 1 : 0; if (A.me) A.me.rage = this.role === 'inf' ? 1 : 0;
      const alive = this.count(SAFE); if (this.ph === 'hunt') { const v = V.VOICE5[this.M[0] ? this.M[0][2] : 'Stalker']; if (this.alive_ !== undefined && alive < this.alive_) this.tolled(alive); if (this.L.length > 7 && alive <= 5 && alive > 1 && !this.said5) { this.said5 = true; A.play(v + '5', 1); } if (alive === 1 && this.L.length > 2 && !this.said1) { this.said1 = this.said5 = true; A.play(v + '1', 1); } } this.alive_ = alive;
      if (b) { const m = b.m, P = this.power; m.pow = Math.max(0, (m.pow || 0) - dt); m.powT = Math.max(0, (m.powT || 0) - dt); m.hush = !!(P && P.hush && m.pow > 0); m.rushK = P && P.rush && m.pow > 0 ? P.rush : 1; A.loco.boost = m.rushK; const all = this.living(), show = P && !P.rush && m.pow > 0; for (const q of all) { const d = M.dist(q.head, A.loco.headW); if (show && (!P.range || d < P.range)) this.lit.set(q.id, t + 0.3); }
        // Echo hears whoever is loud: a scream, a shout, something hit hard
        if (P && P.ears && this.ph === 'hunt') { m.earT = Math.max(0, (m.earT || 0) - dt); if (!m.earT) { let l = null, bs = 0.55; for (const q of all) { const k = q.who instanceof V.Friend ? Math.max(q.who.loud || 0, q.who.hit || 0) : q.who ? (q.who.screamT > A.mind.t ? 0.9 : 0) : 0; if (k > bs) { bs = k; l = q; } } if (l) { this.lit.set(l.id, t + 1); m.earT = P.ears; A.play('reveal', 0.4, 1.4); } } }
        G.ghosts = all.filter((q) => (this.lit.get(q.id) || 0) > t && q.body).map((q) => { q.body.lit = t + 0.3; return { b: q.body, k: Math.min(1, ((this.lit.get(q.id) || 0) - t) / 0.3) }; }); } else { G.ghosts = null; A.loco.boost = 1; }
    }
    // somebody has just been caught: tell the others
    tolled(n) { const A = this.app; if (this.role === 'none' && this.where !== 'lobby') return; if (n === 0) return; A.hud.until > performance.now() + 1500 || A.hud.say(n === 1 ? (this.role === 'sur' ? 'You are the last one' : 'One left') : `${n} left`, 1800); }

    // running is heard, whoever runs
    steps(dt, N) { this.stepT = (this.stepT || 0) - dt; if (this.stepT > 0 || this.ph !== 'hunt') return; this.stepT = 0.45; for (const a of this.app.apes.live) if (!a.inf && !a.dead && a.v > 2.4 && a.body.posed) N.push({ pos: [a.p[0], 0.1, a.p[2]], loud: a.v * 0.5, who: a }); }
    // your own hands, once you are one of the caught
    grope(L, list) { if (this.role !== 'inf' || this.ph !== 'hunt' || this.app.attack) return; const t = this.app.gfx.time; if (t < (this.gropeT || 0)) return; for (const p of list) { if (!p.on || !p.who || !p.shape || !p.shape.mid || M.dist(p.shape.mid, L.headW) > 2) continue; for (let i = 0; i < 2; i++) { const h = L.handW[i], S = p.shape; let hit = false; for (const d of [[0, 0, 0], [0.07, 0, 0], [-0.07, 0, 0], [0, 0.07, 0], [0, -0.07, 0], [0, 0, 0.07], [0, 0, -0.07]]) if (S.inside(h[0] + d[0], h[1] + d[1], h[2] + d[2])) { hit = true; break; } if (hit) { this.gropeT = t + 0.8; this.app.pulse(i, 1, 150); this.bite({ id: this.rid(p.who), who: p.who, head: p.head }); return; } } } }

    // ---------- messages
    hear(f, [k, a, b, c]) {
      const A = this.app; if (!this.on) return; if (k === 's' && f.id === A.net.host_ && a && typeof a === 'object') { const ph = ORDER[a.p | 0] || 'wait', from = this.ph; this.n = a.n | 0; this.o = (a.o || []).map(Number); this.map = M.clamp(a.m | 0, 0, V.MAPS.length - 1); this.kind = M.clamp(a.k | 0, 0, V.KINDS.length - 1); this.M = Array.isArray(a.M) ? a.M.filter((m) => Array.isArray(m) && BEASTS.includes(m[2]) && A.monsters[m[3]]) : []; const own = this.entry(this.me); this.L = Array.isArray(a.L) ? a.L.filter((l) => Array.isArray(l)).map((l) => [String(l[0]), V.cleanName(l[1]), String(l[2]).replace(/[^0-9]/g, ''), l[3] | 0]) : []; this.res = a.r | 0; const t = (a.t | 0) / 10; if (Math.abs(this.left - t) > 0.6 || ph !== from) this.left = t; if (!this.met) this.join(ph); else if (ph !== from) this.enter(ph); this.met = true; if (own && own[3] !== SAFE && this.live && (this.role === 'out' || this.role === 'inf')) { const l = this.entry(this.me); if (l && l[3] === SAFE) l[3] = own[3]; } if (A.board) A.board.dirty = true; }
      if (k === 'v' && this.host && a === this.ph && b >= 0 && b < this.o.length) { this.votes.set('p' + f.num, b | 0); this.news = true; }
      if (k === 'o' && this.host) this.lost('p' + f.num, a === INF ? INF : OUT); if (k === 'b' && this.host) this.lost('b' + a, INF); if (k === 'i') { if (a === this.me) this.turn(); else { const q = A.apes.live.find((x) => 'b' + x.name === a && !x.far); if (q) this.turnBot(q); } } void c;
    }
    // you come into somebody else's room: whatever you were playing on your own is over
    visit() { const A = this.app; if (!this.on || !A.vr) return; if (this.beast) { this.beast.off(); this.beast = null; } const out = this.where !== 'lobby' || A.world.region(A.loco.headW[0], A.loco.headW[2]) > 0 || this.role === 'out' || this.role === 'inf'; for (const m of A.monsters) this.park(m); const n = this.n; this.clear(); this.n = n; this.lit.clear(); A.world.shut(V.GATES.find((g) => g.den), false); if (out) { A.newBody(true); A.respawn(); A.wake = 1; A.torch = false; } if (A.board) A.board.dirty = true; }
    // you have come in while something was going on: stand in the lobby and wait for the next one
    join(ph) { this.ph = ph; this.role = 'none'; this.where = 'lobby'; const A = this.app; if (this.live) { this.prowl.use(this.map); for (const q of this.M) { const m = A.monsters[q[3]], f = this.friend(q[0]); if (q[0][0] !== 'p' && ph === 'hide') continue; m.reset(); m.out = false; m.title = q[1]; m.far = f ? f.id : A.net.host_; m.snap = []; } } A.world.shut(V.GATES.find((g) => g.den), ph === 'hide'); }
    // whose is this monster? null: whoever runs the room
    owner(m) { if (!this.on) return null; const i = this.app.monsters.indexOf(m), q = this.M.find((o) => o[3] === i); if (!q || q[0][0] !== 'p') return null; if (q[0] === this.me) return this.app.net.id; const f = this.friend(q[0]); return f ? f.id : null; }
  }
  V.CALL = { Stalker: 'growl1', Crawler: 'growl3', Hollow: 'growl2', Echo: 'screech' }; V.VOICE5 = { Stalker: 'cv', Crawler: 'sv', Hollow: 'uv', Echo: 'lv' }; V.LASTSONG = { Stalker: 'last1', Hollow: 'last1', Crawler: 'last2', Echo: 'last3' };
  V.Rounds = Rounds;
})(globalThis.V || (globalThis.V = {}));

// ===== board.js =====
// What Be the Monster has to show: the big board in the lobby with the buttons under it, the desks in front of the stands in
// the monster room, and the little clock over your left hand while a round is on.
(function (V) {
  'use strict';
  const M = V.m, K = 200, C = { bg: '#0d1514', card: '#16211f', cream: '#e4efe6', dim: '#8fa39d', gold: '#f0b32e', red: '#d8402c', green: '#56c77e', dark: '#070c0b' }, F = (s, w = 700) => `${w} ${s}px Overpass, "Trebuchet MS", sans-serif`, T = (s) => `400 ${s}px "Saira Stencil One", Impact, sans-serif`, hue = (code) => { const c = V.furOf([...String(code).padEnd(3, '5')].slice(0, 3).map(Number)); return `rgb(${c.map((v) => Math.round(60 + v * 195)).join()})`; }, clock = (s) => { s = Math.max(0, Math.ceil(s)); return `${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}`; }, cash = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  class Board {
    constructor(app, pic) {
      this.app = app; this.pic = pic; const G = app.gfx, mk = (w, h) => { const c = V.canvas(w, h); return { c, x: c.getContext('2d'), tex: G.texture(c, { clamp: true }) }; }; this.big = mk(V.BOARD.w * K, V.BOARD.h * K); this.time = mk(256, 96); this.strip = mk(1200, 40); this.wrist = mk(256, 128); this.desk = V.STANDS.map(() => mk(640, 304)); this.dirty = true; this.shown = ''; this.held = [0, 0]; this.press = V.BOARD.keys.map(() => 0); this.msg = [0, 0, 0, 0]; this.msgT = [0, 0, 0, 0]; this.dolls = app.monsters.slice(0, 4).map((m, i) => { const s = V.STANDS[i], t = m.twin(); t.p = [s.at[0], 0, s.at[2]]; t.yaw = Math.PI / 2; t.look = M.qyaw(Math.PI / 2); t.lift = s.at[1]; t.h = [0, 1].map((k) => { const q = t.ideal(k); return { p: q, a: q, b: q, s: 1 }; }); return t; });
    }
    // where the button of choice i of n is, measured from the middle of the board to the reader's right
    key(n, i) { const k = V.BOARD.keys; return n === 3 ? k[1 + i] : n === 2 ? k[1 + i * 2] : k[2]; }
    spot(u) { const b = V.BOARD, f = M.qrot(b.q, [0, 0, 1]); return M.addScaled(M.addScaled(M.add(b.o, [-u, 0, 0]), f, 0.075), b.n, 0.026); }
    // steel shutters over the ways out: built once, shown while they are down
    gates(P, at) { if (at[0] > 116 || at[2] > 96) return; for (const g of V.GATES) { if (!g.down || Math.hypot(g.c[0] - at[0], g.c[2] - at[2]) > 40) continue; const h = g.tall, key = 'g' + h; if (!this[key]) { const k = new V.Kit(3), T = V.T, w = 1.0, n = Math.round(h / 0.16), st = [0.62, 0.64, 0.64], B = (c, s, o) => k.w.box(c, s, Object.assign({ solid: false }, o)); for (let i = 0; i < n; i++) { const y = -h / 2 + (i + 0.5) * (h / n); B([0, y, 0.004 * (i % 2)], [w, h / n / 2 - 0.004, 0.022], { lay: T.plate, tint: M.scale(st, 0.9 + 0.14 * ((i * 7) % 3) / 2), scale: 1, uo: i * 0.37 }); } B([0, -h / 2 + 0.05, 0.02], [w, 0.05, 0.034], { lay: T.hazard, tint: [1, 1, 1], scale: 1 }); for (const s of [-1, 1]) B([s * (w + 0.03), 0, 0], [0.045, h / 2, 0.045], { lay: T.plate, tint: [0.28, 0.29, 0.30], scale: 1 }); B([0, h / 2 + 0.07, 0.02], [w + 0.10, 0.09, 0.09], { lay: T.plate, tint: [0.28, 0.29, 0.30], scale: 1 }); B([0, -h / 2 + 0.16, 0.05], [0.16, 0.02, 0.02], { lay: T.plate, tint: [0.75, 0.75, 0.72], scale: 1 }); this[key] = this.app.gfx.mesh(k.done()); } P.push({ mesh: this[key], m: g.m || (g.m = M.m4compose(g.c, M.qyaw(g.yaw), 1, new Float32Array(16))), r: 1.6 }); } }
    // ---------- fingers on buttons. ends: the tips of each hand that has any
    update(dt, ends) {
      const A = this.app, R = A.round, h = A.loco.headW; for (let i = 0; i < 4; i++) this.msgT[i] = Math.max(0, this.msgT[i] - dt); if (A.world.region(h[0], h[2])) return; const near = h[2] > 84 && h[2] < 93 && h[0] > 56 && h[0] < 68, den = h[0] > 70.8 && h[0] < 77 && h[2] > 76 && h[2] < 91; for (let i = 0; i < 2; i++) this.held[i] = Math.max(0, this.held[i] - dt);
      this.wake(dt, h); if ((!near && !den) || A.panel.open) return; const hit = (p, r) => { for (let i = 0; i < 2; i++) if (ends[i] && !this.held[i]) for (const e of ends[i]) if (M.dist(e, p) < r) { this.held[i] = 0.5; A.pulse(i, 0.8, 40); return true; } return false; };
      if (near) { if (R.on) { if (hit(this.spot(V.BOARD.keys[0]), 0.085)) { A.play('key', 0.8); A.setMode('free'); return; } const n = R.o.length; for (let i = 0; i < n; i++) if (hit(this.spot(this.key(n, i)), 0.085) && R.vote(i)) { A.play('vote', 1); this.dirty = true; } } else if (hit(this.spot(V.BOARD.keys[2]), 0.085)) { A.play('key', 0.8); A.setMode('btm'); } }
      if (den && !R.live) V.STANDS.forEach((s, i) => { if (!hit(s.key, 0.055)) return; this.choose(i); });
    }
    choose(i) {
      const A = this.app, S = A.me_, n = V.BEASTS[i], P = V.POWERS[n], say = (t) => { this.msg[i] = t; this.msgT[i] = 2.4; }; if (S.beasts.includes(n)) { S.beast = n; A.play('vote', 0.9); } else if ((S.ambers || 0) >= P.price) { S.ambers -= P.price; S.beasts = V.BEASTS.filter((b) => b === n || S.beasts.includes(b)); S.beast = n; A.play('buy', 1); A.hud.say(`${n} is yours`, 3000); } else { A.play('key', 0.6, 0.7); say(`${cash(P.price - (S.ambers || 0))} Ambers short`); } A.saveMe(); this.dirty = true; if (A.net.link && A.net.link.hello) A.net.link.hello();
    }
    // the four on their stands breathe, and turn to look at you when you come close
    wake(dt, h) { const n = h[0] > 62 && h[2] > 74 && h[2] < 93; this.show = n; if (!n) return; this.turn = ((this.turn || 0) + 1) % 4; const t = this.dolls[this.turn], d = Math.hypot(h[0] - t.p[0], h[2] - t.p[2]); t.last = d < 6 ? h.slice() : [t.p[0] - 4, 1.0, t.p[2]]; t.state = 'lurk'; t.v = 0; t.near = d; t.animate(Math.min(0.06, dt * 4), null, true); if (t.lift) for (const m of [t.rig.full, t.rig.bones]) for (let j = 13; j < m.length; j += 16) m[j] += 0; }
    // ---------- drawing
    card(x, n, i, label, tile, count, mine) {
      const b = this.big, X = b.x, two = n === 2, w = two ? 288 : 206, cx = b.c.width / 2 + this.key(n, i) * K, y0 = 66, ph = two ? 146 : 129, L = cx - w / 2, ty = y0 + ph + 35, cy = two ? 332 : 292; X.fillStyle = mine ? '#3a2c0c' : C.card; X.fillRect(L - 5, y0 - 5, w + 10, 398); X.lineWidth = mine ? 5 : 2; X.strokeStyle = mine ? C.gold : '#35504a'; X.strokeRect(L - 5, y0 - 5, w + 10, 398);
      if (this.pic) { const sh = 512 * (ph / w), sy = ((tile / 4) | 0) * 320 + (320 - sh) / 2; X.drawImage(this.pic, (tile % 4) * 512, sy, 512, sh, L, y0, w, ph); } X.textAlign = 'center'; X.fillStyle = C.cream; X.font = T(30); X.fillText(label[0], cx, ty, w - 8); X.font = F(17); X.fillStyle = C.dim; label.slice(1).forEach((t, k) => X.fillText(t, cx, ty + 25 + k * 21, w - 6)); X.fillStyle = count.length ? C.gold : '#5b6d68'; X.font = T(38); const num = String(count.length), nw = X.measureText(num).width; X.textAlign = 'left'; const word = count.length === 1 ? 'vote' : 'votes'; X.font = F(16, 700); const ww = X.measureText(word).width, x0 = cx - (nw + 8 + ww) / 2; X.fillStyle = C.dim; X.fillText(word, x0 + nw + 8, cy); X.fillStyle = count.length ? C.gold : '#5b6d68'; X.font = T(38); X.fillText(num, x0, cy);
      const c = two ? 4 : 3, rows = two ? 5 : 7; count.slice(0, c * rows).forEach((v, k) => { const px = L + (w / c) * (k % c), py = cy + 26 + ((k / c) | 0) * 20; X.fillStyle = hue(v[2]); X.beginPath(); X.arc(px + 8, py - 5, 5, 0, 7); X.fill(); X.fillStyle = C.cream; X.font = F(13, 700); X.fillText(v[1], px + 16, py, w / c - 18); }); X.textAlign = 'center';
    }
    draw() {
      const A = this.app, R = A.round, b = this.big, X = b.x, W = b.c.width, H = b.c.height; this.dirty = false; X.fillStyle = C.bg; X.fillRect(0, 0, W, H); X.textBaseline = 'alphabetic'; X.fillStyle = 'rgba(255,255,255,.018)'; for (let y = 0; y < H; y += 6) X.fillRect(0, y, W, 2); X.textAlign = 'left';
      if (!R.on) { const n = [0, 1, 2, 5]; n.forEach((t, i) => { if (this.pic) X.drawImage(this.pic, (t % 4) * 512, ((t / 4) | 0) * 320, 512, 320, i * W / 4, 0, W / 4, H * 0.62); }); const g = X.createLinearGradient(0, 0, 0, H * 0.63); g.addColorStop(0, 'rgba(13,21,20,.35)'); g.addColorStop(1, C.bg); X.fillStyle = g; X.fillRect(0, 0, W, H * 0.64); X.textAlign = 'center'; X.fillStyle = C.red; X.font = T(118); X.fillText('BE THE MONSTER', W / 2, 236); X.fillStyle = C.cream; X.font = F(30); X.fillText('Vote for a map and a gamemode. One of you hunts, the others hide for three minutes.', W / 2, 326, W - 80); X.fillStyle = C.gold; X.font = T(40); X.fillText('Press the button to play', W / 2, 402); X.fillStyle = C.dim; X.font = F(22); X.fillText('Works alone with bots, or with everyone in your room', W / 2, 442); this.g(b); return; }
      const ph = R.ph, vote = ph === 'map' || ph === 'kind', S = A.me_, side = 196; X.fillStyle = C.red; X.font = T(33); X.fillText('BE THE', 18, 44); X.fillText('MONSTER', 18, 78); X.fillStyle = C.dim; X.font = F(18); X.fillText({ wait: 'Next round in', map: 'Vote for a map', kind: 'Vote for a gamemode', pick: 'Get ready', hide: 'They are hiding', hunt: 'Time left', end: 'Round over' }[ph], 18, 116, side); X.fillText('Your monster chance', 18, 246, side); X.fillStyle = C.gold; X.font = T(56); X.fillText(S.chance + '%', 18, 300); X.fillStyle = C.dim; X.font = F(16); X.fillText('+3% every round', 18, 326); X.fillText('you are not it', 18, 346); X.fillStyle = C.red; X.fillText('Leave', 18, H - 18);
      if (vote) { const names = R.o.map((o) => (ph === 'map' ? [V.MAPS[o].name] : [V.KINDS[o].name, ...V.KINDS[o].text])); R.o.forEach((o, i) => this.card(X, R.o.length, i, names[i], ph === 'map' ? o : 6 + o, R.L.filter((l) => l[3] === i), R.mine === i)); X.textAlign = 'center'; X.fillStyle = C.cream; X.font = T(34); X.fillText(ph === 'map' ? 'WHERE?' : `WHAT DO WE PLAY IN ${V.MAPS[R.map].name.toUpperCase()}?`, W / 2, 46, 760); X.textAlign = 'left'; X.fillStyle = C.dim; X.font = F(17); const L = 1036; X.fillText('Ambers', L, 116); X.fillStyle = C.gold; X.font = T(34); X.fillText(cash(S.ambers || 0), L, 150); X.fillStyle = C.dim; X.font = F(17); X.fillText('Your monster', L, 196); X.fillStyle = C.cream; X.font = T(34); X.fillText(S.beast, L, 230); X.fillStyle = C.dim; X.font = F(17); X.fillText('Choose another one in', L, 266); X.fillText('the monster room', L, 288); X.fillStyle = C.gold; X.font = T(26); X.fillText('\u2190', L, 324); }
      else if (ph === 'wait' || ph === 'pick') { X.textAlign = 'center'; if (ph === 'pick') { const w = 330, y = 70; [[V.MAPS[R.map].name, R.map], [V.KINDS[R.kind].name, 6 + R.kind]].forEach(([t, k], i) => { const x = 250 + i * (w + 20); if (this.pic) X.drawImage(this.pic, (k % 4) * 512, ((k / 4) | 0) * 320, 512, 320, x, y, w, w * 0.625); X.fillStyle = C.cream; X.font = T(34); X.fillText(t, x + w / 2, y + 246, w); }); X.fillStyle = C.dim; X.font = F(24); X.fillText(R.M.length > 1 ? 'The monsters are' : 'The monster is', 590, 366); X.fillStyle = C.red; X.font = T(56); X.fillText(R.M.map((m) => m[1]).join(' + ') || '...', 590, 428, 700); X.fillStyle = C.cream; X.font = F(22); X.fillText(R.M.map((m) => m[2]).join(' + '), 590, 460); } else { X.fillStyle = C.cream; X.font = T(64); X.fillText('GET CLOSER', W / 2, 190); X.font = F(28); X.fillStyle = C.dim; X.fillText('You vote here. First the map, then the gamemode.', W / 2, 240); X.fillText('One of you becomes the monster. The others hide.', W / 2, 280); X.fillStyle = C.gold; X.fillText(`${R.L.length} here`, W / 2, 350); } this.list(X, 980, 40, R); }
      else { X.textAlign = 'center'; const w = 330; if (this.pic) X.drawImage(this.pic, (R.map % 4) * 512, ((R.map / 4) | 0) * 320, 512, 320, 250, 44, w, w * 0.625); X.fillStyle = C.cream; X.font = T(34); X.fillText(V.MAPS[R.map].name, 250 + w / 2, 286); X.fillStyle = C.dim; X.font = F(22); X.fillText(V.KINDS[R.kind].name, 250 + w / 2, 318); X.fillStyle = C.red; X.font = T(30); X.fillText(R.M.map((m) => `${m[1]}: ${m[2]}`).join('  '), 250 + w / 2, 366, w + 30); if (ph === 'end') { X.fillStyle = R.res === 2 ? C.red : C.green; X.font = T(44); X.fillText(R.res === 2 ? 'MONSTER WINS' : 'SURVIVORS WIN', 250 + w / 2, 424, w + 40); } else { X.fillStyle = C.gold; X.font = T(44); X.fillText(`${R.count(0)} left`, 250 + w / 2, 424); } this.list(X, 640, 40, R, 1); }
      this.g(b);
    }
    // who is here, and in a round how they are doing
    list(X, x, y, R, live) { X.textAlign = 'left'; const cols = live ? 3 : 2, w = live ? 205 : 144; R.L.slice(0, 20).forEach((l, i) => { const px = x + (i % cols) * w, py = y + 20 + ((i / cols) | 0) * (live ? 58 : 41), s = live ? l[3] : -1; X.fillStyle = hue(l[2]); X.beginPath(); X.arc(px + 10, py - 7, 8, 0, 7); X.fill(); X.fillStyle = s === 1 ? '#5d6b66' : s === 3 ? C.red : s === 2 ? '#e0742c' : C.cream; X.font = F(live ? 22 : 18); X.fillText(l[1], px + 26, py, w - 30); if (live) { X.font = F(15); X.fillStyle = s === 1 ? '#5d6b66' : s === 0 ? C.green : C.red; X.fillText(s === 1 ? 'caught' : s === 0 ? 'hiding' : s === 2 ? 'hunting' : 'monster', px + 26, py + 19); if (s === 1) { X.strokeStyle = '#5d6b66'; X.lineWidth = 2; X.beginPath(); X.moveTo(px + 24, py - 7); X.lineTo(px + w - 30, py - 7); X.stroke(); } } }); }
    g(s) { this.app.gfx.update(s.tex, s.c); }
    // the label strip on the desk
    label() { const R = this.app.round, s = this.strip, X = s.x, W = 1200, at = (u) => W / 2 + (u / 6) * W; X.fillStyle = '#0a100f'; X.fillRect(0, 0, W, 40); X.textAlign = 'center'; X.textBaseline = 'middle'; const put = (u, t, c) => { X.fillStyle = c; X.font = F(24, 900); X.fillText(t, at(u), 22, 200); }; if (!R.on) put(0, 'PLAY', C.gold); else { put(V.BOARD.keys[0], 'LEAVE', C.red); if (R.ph === 'map' || R.ph === 'kind') R.o.forEach((o, i) => put(this.key(R.o.length, i), (R.ph === 'map' ? V.MAPS[o].name : V.KINDS[o].name).toUpperCase(), C.gold)); } this.g(s); }
    stand(i) {
      const s = this.desk[i], X = s.x, S = this.app.me_, n = V.BEASTS[i], P = V.POWERS[n], own = S.beasts.includes(n), on = S.beast === n; X.fillStyle = on ? '#10251a' : '#0b1110'; X.fillRect(0, 0, 640, 304); X.strokeStyle = on ? C.green : '#35504a'; X.lineWidth = 6; X.strokeRect(5, 5, 630, 294); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; X.fillStyle = C.cream; X.font = T(62); X.fillText(n.toUpperCase(), 26, 72, 350); X.textAlign = 'right'; X.font = T(40); X.fillStyle = on ? C.green : own ? C.cream : C.gold; X.fillText(on ? 'SELECTED' : own ? 'OWNED' : cash(P.price), 612, 54); if (!own) { X.font = F(20); X.fillStyle = C.dim; X.fillText('Ambers', 612, 78); } X.textAlign = 'left'; X.font = F(27); X.fillStyle = '#c3d2cb'; (P ? P.text : ['No ability.', 'The first one is free.']).forEach((t, k) => X.fillText(t, 26, 122 + k * 35, 590)); X.textAlign = 'center'; X.font = F(30, 900); X.fillStyle = this.msgT[i] > 0 ? C.red : on ? '#4d6b5c' : C.gold; X.fillText(this.msgT[i] > 0 ? this.msg[i] : on ? 'This is you when you are the monster' : own ? 'Press to choose' : `Press to buy. You have ${cash(S.ambers || 0)}`, 320, 278, 600); this.g(s);
    }
    quads(at, hand) {
      const A = this.app, R = A.round, o = [], here = !A.world.region(at[0], at[2]); if (here && at[0] < 78 && at[2] > 66 && at[0] > 44) {
        const b = V.BOARD, now = A.gfx.time, S = A.me_, D = this.done || (this.done = {}), job = (k, sig, f) => { if (did || D[k] === sig) return; D[k] = sig; did = true; f(); }; let did = false; // never more than one drawing in one frame
        if (this.dirty) { this.dirty = false; D.b = null; } if (!(now < this.nextT)) { job('b', [R.on, R.ph, R.o.join(), R.mine, R.L.map((l) => l[0] + l[3]).join(), S.beast, S.ambers, S.chance, R.M.length, R.res].join('|'), () => { this.nextT = now + 0.6; this.draw(); }); }
        job('l', [R.on, R.ph === 'map' || R.ph === 'kind' ? R.ph + R.o.join() : ''].join('|'), () => this.label()); V.STANDS.forEach((_, i) => { const n = V.BEASTS[i], own = S.beasts.includes(n); job('s' + i, [own, S.beast === n, own ? 0 : S.ambers, this.msgT[i] > 0 ? this.msg[i] : ''].join('|'), () => this.stand(i)); });
        o.push({ tex: this.big.tex, pos: b.at, right: [-1, 0, 0], up: [0, 1, 0], w: b.w, h: b.h, wall: 1 }); if (R.on) { const s = clock(R.left); if (s !== this.sec) { this.sec = s; const t = this.time, X = t.x; X.fillStyle = C.bg; X.fillRect(0, 0, 256, 96); X.fillStyle = R.left < 10.5 && R.ph === 'hunt' ? C.red : C.cream; X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = T(84); X.fillText(s, 4, 52, 248); this.g(t); } o.push({ tex: this.time.tex, pos: [b.at[0] + b.w / 2 - 0.09 - 0.44, b.at[1] + b.h / 2 - 0.80, b.at[2] - 0.004], right: [-1, 0, 0], up: [0, 1, 0], w: 0.88, h: 0.33, wall: 1 }); }
        const f = M.qrot(b.q, [0, 0, 1]); o.push({ tex: this.strip.tex, pos: M.addScaled(M.addScaled(b.o, f, -0.085), b.n, 0.003), right: [-1, 0, 0], up: M.scale(f, -1), w: 6, h: 0.2, wall: 1 }); if (at[0] > 64) V.STANDS.forEach((s, i) => { const f2 = M.qrot(s.q, [0, 0, 1]); o.push({ tex: this.desk[i].tex, pos: s.screen, right: M.qrot(s.q, [1, 0, 0]), up: M.scale(f2, -1), w: 0.42, h: 0.2, wall: 1 }); });
      }
      if (R.live && R.role !== 'none' && hand) { const b = R.beast, k = b ? 1.9 : 1, P = R.power, m = b && b.m, line = P ? (R.ph !== 'hunt' ? `${P.key}: ${P.name}` : m.pow > 0 ? `${P.name} ${m.pow.toFixed(0)}` : m.powT > 0 ? `${P.key} in ${Math.ceil(m.powT)} s` : `${P.key}: ${P.name}`) : '', ready = P && R.ph === 'hunt' && !(m.powT > 0), sig = [clock(R.left), R.count(0), line, R.role, R.ph].join(); if (sig !== this.wsig) { this.wsig = sig; const s = this.wrist, X = s.x; X.clearRect(0, 0, 256, 128); X.fillStyle = 'rgba(8,13,12,.88)'; X.beginPath(); X.roundRect ? X.roundRect(2, 2, 252, 124, 18) : X.rect(2, 2, 252, 124); X.fill(); X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = R.left < 10.5 ? C.red : C.cream; X.font = T(56); X.fillText(clock(R.left), 128, P ? 34 : 44); X.font = F(27); X.fillStyle = C.gold; X.fillText(R.ph === 'hide' ? (R.role === 'mon' ? 'wait' : 'hide') : `${R.count(0)} left`, 128, P ? 74 : 94); if (P) { X.font = F(24, 900); X.fillStyle = ready ? C.green : m.pow > 0 ? C.gold : C.dim; X.fillText(line, 128, 105, 236); } this.g(s); } const p = M.add(hand, [0, 0.10 * k, 0]), z = M.norm(M.sub(at, p)), r = M.norm(M.cross([0, 1, 0], z)); o.push({ tex: this.wrist.tex, pos: p, right: r, up: M.cross(z, r), w: 0.13 * k, h: 0.065 * k, top: 1 }); }
      return o;
    }
  }
  V.Board = Board; V.cash = cash;
})(globalThis.V || (globalThis.V = {}));

// ===== net.js =====
// Getting messages to the other players, whatever the network allows.
//  On GitHub Pages: everyone with the same room code meets on two free public relay servers (either one is enough). Through
//  them every pair of players opens a direct link, which is faster. Anyone a direct link cannot reach stays on the relay.
//  Inside Claude, where outside servers are blocked: the page's own live room.
// Each player sends: state (many times a second, newest wins), events (each arrives once), sound (as it happens).
(function (V) {
  'use strict';
  const BROKERS = V.RELAY_URLS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const ICE = V.ICE || [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }];
  const now = () => performance.now(), enc = new TextEncoder(), dec = new TextDecoder();
  const rid = (n) => { const a = 'abcdefghijkmnopqrstuvwxyz23456789'; let s = ''; for (let i = 0; i < n; i++) s += a[(Math.random() * a.length) | 0]; return s; };
  const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 8190) s += String.fromCharCode.apply(null, u.subarray(i, i + 8190)); return btoa(s); }, un64 = (s) => { const t = atob(s), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; };

  // ---------- a small MQTT 3.1.1 client over a secure WebSocket: publish and subscribe, nothing else
  const mstr = (s) => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }, mlen = (n) => { const o = []; do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; o.push(d); } while (n > 0); return o; };
  class MQTT {
    constructor(url, onMsg) { this.url = url; this.onMsg = onMsg; this.open = false; this.pid = 1; this.buf = new Uint8Array(0); }
    connect(will) {
      return new Promise((resolve) => {
        let done = false; const fin = (v) => { if (!done) { done = true; resolve(v); } }; let ws; try { ws = this.ws = new WebSocket(this.url, ['mqtt']); ws.binaryType = 'arraybuffer'; } catch (e) { fin('error'); return; }
        const to = setTimeout(() => { fin('timeout'); try { ws.close(); } catch (e) {} }, 9000); ws.onopen = () => this.raw(0x10, [...mstr('MQTT'), 4, 0x02 | (will ? 0x04 : 0), 0, 30, ...mstr('gora' + rid(14)), ...(will ? [...mstr(will.topic), will.msg.length >> 8, will.msg.length & 255, ...will.msg] : [])]);
        ws.onmessage = (ev) => {
          const d = new Uint8Array(ev.data), b = new Uint8Array(this.buf.length + d.length); b.set(this.buf); b.set(d, this.buf.length); this.buf = b;
          for (;;) {
            if (this.buf.length < 2) break; let len = 0, mul = 1, i = 1, byte; do { if (i >= this.buf.length) return; byte = this.buf[i++]; len += (byte & 127) * mul; mul *= 128; } while (byte & 128 && i < 5); if (this.buf.length < i + len) break;
            const type = this.buf[0] >> 4, flags = this.buf[0] & 15, p = this.buf.subarray(i, i + len); this.buf = this.buf.slice(i + len);
            if (type === 2) { clearTimeout(to); if (p[1] === 0) { this.open = true; this.ping = setInterval(() => this.raw(0xc0, []), 20000); fin('open'); } else fin('refused'); }
            else if (type === 3) { const tl = (p[0] << 8) | p[1], topic = dec.decode(p.subarray(2, 2 + tl)); let off = 2 + tl; if ((flags >> 1) & 3) off += 2; try { this.onMsg(topic, p.slice(off)); } catch (e) { console.warn(e); } }
          }
        };
        ws.onerror = () => { clearTimeout(to); fin('error'); }; ws.onclose = () => { const was = this.open; this.open = false; clearInterval(this.ping); clearTimeout(to); fin('closed'); if (was && this.onClose) this.onClose(); };
      });
    }
    raw(h, body) { if (!this.ws || this.ws.readyState !== 1) return; const a = new Uint8Array([h, ...mlen(body.length), ...body]); try { this.ws.send(a); } catch (e) {} }
    sub(topic) { const id = (this.pid++ & 0xffff) || 1; this.raw(0x82, [id >> 8, id & 255, ...mstr(topic), 0]); }
    pub(topic, b) { if (!this.open || this.ws.bufferedAmount > 96000) return; const t = mstr(topic), n = t.length + b.length, head = [0x30, ...mlen(n)], a = new Uint8Array(head.length + n); a.set(head); a.set(t, head.length); a.set(b, head.length + t.length); try { this.ws.send(a); } catch (e) {} }
    close() { clearInterval(this.ping); this.raw(0xe0, []); try { this.ws && this.ws.close(); } catch (e) {} }
  }

  // every message: 1 letter of kind, 10 letters of who it is from, then the rest
  const KIND = { S: 83, E: 69, V: 86, H: 72, B: 66, X: 88 }; const pack = (k, id, body) => { const u = new Uint8Array(11 + body.length); u[0] = KIND[k]; u.set(enc.encode(id), 1); u.set(body, 11); return u; }, text = (o) => enc.encode(JSON.stringify(o));

  // ---------- relay servers, and direct links opened through them
  class Relay {
    constructor(hub, room, id) { this.hub = hub; this.id = id; this.base = 'gora/v1/' + room; this.brokers = []; this.peers = new Map(); this.links = new Map(); this.mids = new Map(); this.lastS = 0; this.again = []; this.kind = 'relay'; }
    async start() {
      if (!self.WebSocket) return false; const will = { topic: this.base + '/a', msg: pack('B', this.id, []) }; const tries = BROKERS.map((url) => this.dialBroker(url, will)); await Promise.race([Promise.all(tries), new Promise((r) => { this.firstUp = r; })]); if (!this.brokers.length || this.stopped) return false;
      this.timer = setInterval(() => this.tick(), 400); this.bye = () => { this.pub('/a', pack('B', this.id, [])); for (const l of this.links.values()) this.sendR(l, pack('B', this.id, [])); }; addEventListener('pagehide', this.bye); return true;
    }
    async dialBroker(url, will) { const m = new MQTT(url, (t, b) => this.heard(t, b)), r = await m.connect(will); if (r !== 'open' || this.stopped) { m.close(); return r; } for (const t of ['/a', '/s', '/to/' + this.id]) m.sub(this.base + t); this.brokers.push(m); m.onClose = () => { this.brokers = this.brokers.filter((b) => b !== m); if (!this.stopped) setTimeout(() => this.stopped || this.dialBroker(url, will), 3000 + Math.random() * 2000); }; this.hello(); if (this.firstUp) this.firstUp(); return r; }
    pub(t, b) { for (const m of this.brokers) m.pub(this.base + t, b); }
    hello() { this.lastHi = now(); this.pub('/a', pack('H', this.id, text(this.hub.card()))); }
    // from the relay
    heard(topic, b) { if (this.stopped || b.length < 11) return; const id = dec.decode(b.subarray(1, 11)); if (id === this.id) return; if (b[0] === KIND.X) { const m = JSON.parse(dec.decode(b.subarray(11))); if (this.mids.has(m.mid)) return; this.mids.set(m.mid, now()); if (this.touch(id)) this.signal(id, m); return; } this.take(id, b, null); }
    take(id, b, link) {
      const k = b[0], body = b.subarray(11); if (k === KIND.B) { this.gone(id); return; } if (!this.touch(id)) return; const p = this.peers.get(id); if (link) link.at = now();
      if (k === KIND.S) this.hub.state(id, body); else if (k === KIND.V) this.hub.voice(id, body); else if (k === KIND.E || k === KIND.H) { let o; try { o = JSON.parse(dec.decode(body)); } catch (e) { return; } if (k === KIND.H) { const news = !p.card; p.card = o; this.hub.card(id, o); if (news) this.hello(); } else if (Array.isArray(o)) this.hub.events(id, o); }
    }
    touch(id) { let p = this.peers.get(id); if (!p) { if (this.peers.size >= 32) return false; p = { id, seen: now(), tries: 0, next: now() + 200 + Math.random() * 600, link: null }; this.peers.set(id, p); this.hub.up(id); this.hello(); } p.seen = now(); return true; }
    gone(id) { const p = this.peers.get(id); if (!p) return; this.peers.delete(id); if (p.link) this.drop(p.link); this.hub.down(id); }
    tick() {
      const t = now(); if (t - this.lastHi > 2500) this.hello(); for (const p of [...this.peers.values()]) { if (t - p.seen > 9000) { this.gone(p.id); continue; } if (self.RTCPeerConnection && !p.link && this.id < p.id && t > p.next && p.tries < 4) this.dial(p); }
      for (const l of [...this.links.values()]) { if (l.open && t - l.at > 7000) this.drop(l); else if (!l.open && t - l.made > 15000) this.drop(l); } for (const [k, v] of this.mids) if (t - v > 30000) this.mids.delete(k);
      if (t - (this.ka || 0) > 2000) { this.ka = t; const c = pack('H', this.id, text(this.hub.card())); for (const l of this.links.values()) if (l.open) this.sendR(l, c); }
      this.again = this.again.filter((a) => { if (t < a.t) return true; if (this.weak()) this.pub('/s', a.b); return false; });
    }
    direct() { let n = 0; for (const p of this.peers.values()) if (p.link && p.link.open) n++; return n; }
    weak() { for (const p of this.peers.values()) if (!p.link || !p.link.open) return true; return false; } // is there anyone without a direct link?
    sig(to, o) { o.mid = rid(10); this.pub('/to/' + to, pack('X', this.id, text(o))); }
    link(cid, id) {
      const pc = new RTCPeerConnection({ iceServers: ICE }), l = { cid, pc, peer: id, open: false, made: now(), at: now(), wait: [] }; l.r = pc.createDataChannel('r', { negotiated: true, id: 0, ordered: true }); l.u = pc.createDataChannel('u', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 }); l.r.binaryType = l.u.binaryType = 'arraybuffer';
      pc.onicecandidate = (e) => { if (e.candidate) this.sig(id, { k: 'cand', cid, c: e.candidate.toJSON ? e.candidate.toJSON() : e.candidate }); }; pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') this.drop(l); };
      l.r.onopen = () => { l.open = true; l.at = now(); const p = this.peers.get(id); if (p) { p.link = l; p.tries = 0; } this.sendR(l, pack('H', this.id, text(this.hub.card()))); }; l.r.onmessage = l.u.onmessage = (e) => { const b = new Uint8Array(e.data); if (b.length >= 11) this.take(id, b, l); }; l.r.onclose = () => this.drop(l); this.links.set(cid, l); return l;
    }
    async dial(p) { p.tries++; p.next = now() + 11000 * p.tries; const cid = rid(12), l = (p.link = this.link(cid, p.id)); try { await l.pc.setLocalDescription(await l.pc.createOffer()); this.sig(p.id, { k: 'offer', cid, sdp: l.pc.localDescription.sdp }); } catch (e) { this.drop(l); } }
    async signal(from, m) {
      let l = this.links.get(m.cid); try {
        if (m.k === 'offer') { if (l || !self.RTCPeerConnection) return; const p = this.peers.get(from); if (!p || (p.link && p.link.open)) return; if (p.link) this.drop(p.link); l = p.link = this.link(m.cid, from); await l.pc.setRemoteDescription({ type: 'offer', sdp: m.sdp }); for (const c of l.wait.splice(0)) await l.pc.addIceCandidate(c).catch(() => {}); await l.pc.setLocalDescription(await l.pc.createAnswer()); this.sig(from, { k: 'answer', cid: m.cid, sdp: l.pc.localDescription.sdp }); }
        else if (m.k === 'answer' && l && !l.pc.remoteDescription) { await l.pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }); for (const c of l.wait.splice(0)) await l.pc.addIceCandidate(c).catch(() => {}); }
        else if (m.k === 'cand' && l) { if (l.pc.remoteDescription) await l.pc.addIceCandidate(m.c).catch(() => {}); else l.wait.push(m.c); }
      } catch (e) { if (l) this.drop(l); }
    }
    sendR(l, b) { try { if (l.r.readyState === 'open') l.r.send(b); } catch (e) {} }
    drop(l) { if (!this.links.has(l.cid)) return; this.links.delete(l.cid); try { l.pc.close(); } catch (e) {} const p = this.peers.get(l.peer); if (p && p.link === l) p.link = null; }
    quick(b) { let weak = false; for (const p of this.peers.values()) { const l = p.link; if (l && l.open && l.u.readyState === 'open') { try { if (l.u.bufferedAmount < 24000) l.u.send(b); } catch (e) {} } else weak = true; } return weak; }
    // state goes out as often as asked on direct links, and about 11 times a second over the relay
    sendState(u) { const b = pack('S', this.id, u), t = now(); if (this.quick(b) && t - this.lastS > 85) { this.lastS = t; this.pub('/s', b); } }
    sendVoice(u) { const b = pack('V', this.id, u); if (this.quick(b)) this.pub('/s', b); }
    sendEvents(list) { const b = pack('E', this.id, text(list)); let weak = false; for (const p of this.peers.values()) if (p.link && p.link.open) this.sendR(p.link, b); else weak = true; if (weak || !this.peers.size) { this.pub('/s', b); const t = now(); this.again.push({ t: t + 350, b }, { t: t + 1300, b }); } }
    info() { return { up: this.brokers.length > 0, direct: this.direct(), peers: this.peers.size }; }
    stop() { this.stopped = true; if (this.bye) { this.bye(); removeEventListener('pagehide', this.bye); } clearInterval(this.timer); for (const l of [...this.links.values()]) this.drop(l); const B = this.brokers; this.brokers = []; setTimeout(() => B.forEach((b) => b.close()), 150); }
  }

  // ---------- Claude's own live room: one small sheet per player that everyone sees. Events stay on the sheet a moment, voices too
  const SHEET = 3960, KEEP = 1100;
  class Room {
    constructor(hub, room, id) { this.hub = hub; this.name = 'gora-' + room; this.id = id; this.kind = 'room'; this.ring = []; this.queue = []; this.ids = new Map(); this.lastS = 0; this.vr = []; this.vn = 0; }
    async start() {
      let c = null; try { c = globalThis.claude && (await Promise.race([globalThis.claude.use('room'), new Promise((r) => setTimeout(() => r(null), 9000))])); } catch (e) {} if (!c || this.stopped) return false; this.lobby = c; if (!(await this.enter())) return false; this.timer = setInterval(() => { this.poll(); this.sweep(); if (now() - this.lastS > 400) this.put(); }, 300); return true;
    }
    async enter() {
      const c = this.lobby; try { this.r = c.join ? await c.join(this.name) : c; } catch (e) { if (e && e.code !== 'not_permitted') { this.r = null; return false; } this.r = c; } if (this.stopped) { this.stop(); return false; }
      this.last = null; const r = this.r; this.off = r.onPeers(() => this.poll(), (e) => this.lost(r, e)); this.put(); return true;
    }
    // the room closed under us: go back in, unless we are not allowed to
    lost(r, e) { if (this.stopped || r !== this.r) return; this.r = null; const again = (n) => { if (this.stopped) return; if (n > 6 || !e || !['upstream_error', 'limit_reached'].includes(e.code)) { this.hub.lost && this.hub.lost(); return; } setTimeout(() => { if (!this.stopped) this.enter().then((ok) => ok || again(n + 1)); }, 1500 * n); }; again(1); }
    // looked at every frame: in a headset the page itself may be asleep and send no word of changes
    poll() { if (!this.r) return; let l = null; try { l = this.r.peers(); } catch (e) {} if (l && l !== this.last) { this.last = l; this.seen(l); } }
    seen(list) {
      const t = now(); for (const q of list || []) { const s = q && !q.sameTab && q.presence; if (!s || typeof s !== 'object' || typeof s.i !== 'string' || s.i.length !== 10 || s.i === this.id || s.r !== this.name) continue; let p = this.ids.get(s.i); if (!p) { if (s.x) continue; if (this.ids.size >= 32) continue; p = { vn: 0 }; this.ids.set(s.i, p); this.hub.up(s.i); } if (s.x) { this.lose(s.i); continue; } p.t = t;
        if (s.c && s.c !== p.c) { p.c = s.c; try { this.hub.card(s.i, JSON.parse(s.c)); } catch (e) {} } if (s.e && s.e !== p.e) { p.e = s.e; try { this.hub.events(s.i, JSON.parse(s.e)); } catch (e) {} } if (s.s && s.s !== p.s) { p.s = s.s; try { this.hub.state(s.i, un64(s.s)); } catch (e) {} }
        if (typeof s.v === 'string' && s.v && s.v !== p.v) { p.v = s.v; try { for (const w of s.v.split(',').slice(0, 8)) { const k = w.indexOf(':'), n = +w.slice(0, k); if (n > p.vn || n < p.vn - 500) { p.vn = n; this.hub.voice(s.i, un64(w.slice(k + 1))); } } } catch (e) {} } }
    }
    sweep() { const t = now(); for (const [id, p] of this.ids) if (t - p.t > 6000) this.lose(id); }
    lose(id) { if (this.ids.delete(id)) this.hub.down(id); }
    // everything has to fit on one sheet: where you are first, then what has happened, then as much of your voice as there is room for
    put(u) {
      if (u) this.st = b64(u); if (!this.r || this.stopped) return; const t = now(); this.lastS = t; this.ring = this.ring.filter((e) => t - e.t < KEEP); this.vr = this.vr.filter((e) => t - e.t < 280); const o = { i: this.id, r: this.name, c: JSON.stringify(this.hub.card()), e: '', s: this.st || '', v: '', x: 0 }; let left = SHEET - JSON.stringify(o).length; const keep = this.vr.length ? Math.min(560, left * 0.4) : 0, E = [];
      for (const e of this.ring) if (left - keep > e.n) { E.push(e.s); left -= e.n; } while (this.queue.length && left - keep > this.queue[0].n) { const e = this.queue.shift(); e.t = t; this.ring.push(e); E.push(e.s); left -= e.n; } if (this.queue.length && this.queue[0].n > 3000) this.queue.shift(); if (E.length) o.e = '[' + E.join() + ']';
      const V2 = []; for (let i = this.vr.length - 1; i >= 0 && left > this.vr[i].s.length + 1; i--) { V2.unshift(this.vr[i].s); left -= this.vr[i].s.length + 1; } o.v = V2.join(); try { const r = this.r.presence(o); if (r && r.catch) r.catch(() => {}); } catch (e) {}
    }
    sendState(u) { if (now() - this.lastS > 55) this.put(u); else this.st = b64(u); }
    sendEvents(list) { for (const e of list) { const s = JSON.stringify(e); this.queue.push({ s, n: JSON.stringify(s).length + 1, t: 0 }); } }
    sendVoice(u) { this.vr.push({ s: ++this.vn + ':' + b64(u), t: now() }); if (this.vr.length > 5) this.vr.shift(); }
    info() { return { up: !!this.r, direct: 0, peers: this.ids.size }; }
    stop() { this.stopped = true; clearInterval(this.timer); const r = this.r; this.r = null; if (r) { try { const q = r.presence({ i: this.id, r: this.name, x: 1, s: '', e: '', c: '', v: '' }); if (q && q.catch) q.catch(() => {}); } catch (e) {} try { typeof this.off === 'function' && this.off(); } catch (e) {} setTimeout(() => { try { const q = r.leave && r.leave(); if (q && q.catch) q.catch(() => {}); } catch (e) {} }, 250); } }
  }
  V.Links = { Relay, Room, rid, now, b64, un64, inClaude: () => !!(globalThis.claude && globalThis.claude.use) };
})(globalThis.V || (globalThis.V = {}));

// ===== crowd.js =====
// Everyone else in the room: real players, and the bots, monsters and bodies they all share.
// The player who has been here longest runs the bots and the monsters. Whoever takes hold of a body runs that body, so it
// moves in their hands without delay; a second pair of hands on it pulls through the one who runs it. A monster that has
// caught someone is run by its victim until it lets go. When a player leaves, the longest-present one takes over the rest.
(function (V) {
  'use strict';
  const M = V.m, P = V.PART, UP = [0, 1, 0], { now, rid } = V.Links, U = 200, DELAY = 110;
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) | 0x80000000) >>> 0; };
  // ---------- small packed numbers
  class Out {
    constructor() { this.b = new Uint8Array(3400); this.v = new DataView(this.b.buffer); this.i = 0; }
    u8(x) { this.b[this.i++] = x; } u16(x) { this.v.setUint16(this.i, x); this.i += 2; } i16(x) { this.v.setInt16(this.i, M.clamp(Math.round(x), -32768, 32767)); this.i += 2; } u32(x) { this.v.setUint32(this.i, x >>> 0); this.i += 4; }
    pos(p) { this.i16(p[0] * U); this.i16(p[1] * U); this.i16(p[2] * U); } quat(q) { for (let i = 0; i < 4; i++) this.i16(q[i] * 32767); } q8(q) { for (let i = 0; i < 4; i++) { this.v.setInt8(this.i++, Math.round(q[i] * 127)); } }
    get room() { return (this.max || this.b.length) - this.i; } done() { return this.b.slice(0, this.i); }
  }
  class In {
    constructor(b) { this.v = new DataView(b.buffer, b.byteOffset, b.length); this.i = 0; this.n = b.length; } u8() { return this.v.getUint8(this.i++); } u16() { this.i += 2; return this.v.getUint16(this.i - 2); } i16() { this.i += 2; return this.v.getInt16(this.i - 2); } u32() { this.i += 4; return this.v.getUint32(this.i - 4); }
    pos() { return [this.i16() / U, this.i16() / U, this.i16() / U]; } quat() { return M.qnorm([this.i16(), this.i16(), this.i16(), this.i16()]); } q8() { const q = [0, 0, 0, 0]; for (let i = 0; i < 4; i++) q[i] = this.v.getInt8(this.i++); return M.qnorm(q); }
  }
  M.qnorm = M.qnorm || ((q) => { const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; });
  // two snapshots either side of a moment, and how far between them it is
  const pair = (s, t) => { const n = s.length; if (!n) return null; if (t <= s[0].t) return [s[0], s[0], 0]; if (t >= s[n - 1].t) return [s[n - 1], s[n - 1], 0]; for (let i = n - 2; i >= 0; i--) if (s[i].t <= t) return [s[i], s[i + 1], (t - s[i].t) / Math.max(1, s[i + 1].t - s[i].t)]; return [s[0], s[0], 0]; };
  const keep = (s, o, n = 14) => { if (s.length && o.t <= s[s.length - 1].t) return; s.push(o); if (s.length > n) s.shift(); };

  // ---------- one other player
  class Friend {
    constructor(crowd, id) { this.c = crowd; this.app = crowd.app; this.id = id; this.num = hash(id); this.name = ''; this.code = [5, 4, 3]; this.snaps = []; this.offs = []; this.offset = null; this.age = 0; this.born = now(); this.seen = now(); this.loud = 0; this.p = [0, -50, 0]; this.head = [0, -50, 0]; this.hand = [[0, -50, 0], [0, -50, 0]]; this.handQ = [[0, 0, 0, 1], [0, 0, 0, 1]]; this.grips = [null, null]; this.up = false; this.on = false; this.taps = [0, 0]; this.done = new Set(); this.muted = false; this.fing = [[0, 0, 0], [0, 0, 0]]; this.rig = new V.RigPose(this.app.apeTpl); this.rig.setTilt(0); this.make(V.SIZE); }
    make(s) { if (this.body) { this.body.drop(); this.app.gore.free(this.body); } const b = (this.body = new V.Body({ phys: this.app.ph, rig: this.rig, scale: s, fur: V.furOf(this.code) })); b.id = this.num; b.friend = this; b.far = this.id; b.alive = true; b.snap = []; this.hook(b); this.shape = Object.assign(Object.create(V.Shape.prototype), { rig: this.rig, parts: this.app.shape.parts.map((p) => Object.assign({}, p)) }); }
    hook(b) { const A = this.app; b.onCrack = (t, p, big) => A.goreSound('open', p, big); b.onRip = (t, p) => { A.goreSound(t < 4 || t === 14 ? 'big' : 'limb', p, t); A.apes.witness(p, null); if (M.dist(p, A.loco.headW) < 1.2) A.buzz(0.4, 120); }; b.onPop = (p, k) => { A.lastPop = b; A.goreSound('pop', p, k); }; b.onOrgan = (i, p, k) => A.goreSound(k ? 'organ' : 'open', p, i); }
    // their clock against ours, from the packets that took the least time
    clock(t) { const r = now(); this.seen = r; this.offs.push(r - t); if (this.offs.length > 50) this.offs.shift(); let m = 1e18; for (const o of this.offs) if (o < m) m = o; this.offset = this.offset === null ? m : this.offset + (m - this.offset) * 0.2; }
    time(d = DELAY) { return now() - this.offset - d; }
    update(dt) {
      const k = this.offset === null ? null : pair(this.snaps, this.time()), b = this.body; if (!k) { b.shut = true; this.on = false; return; } const [a, c, w] = k, R = this.rig; const L = (x, y) => M.lerp(x, y, w); this.on = true; this.flags = c.f; this.head = L(a.h, c.h); const hq = M.qslerp(a.hq, c.hq, w); this.headQ = hq; for (let i = 0; i < 2; i++) { this.hand[i] = L(a.p[i], c.p[i]); this.handQ[i] = M.qslerp(a.q[i], c.q[i], w); for (let j = 0; j < 3; j++) this.fing[i][j] = a.g[i][j] + (c.g[i][j] - a.g[i][j]) * w; } this.p = [this.head[0], 0, this.head[2]]; this.up = !!(c.f & 16); this.loud += (c.l - this.loud) * Math.min(1, dt * 18); this.hit = Math.max(0, (this.hit || 0) - dt * 2); if (this.body.away) { b.shut = true; for (let i = 0; i < 2; i++) this.taps[i] = i ? c.tap & 15 : c.tap >> 4; return; }
      this.flat = (this.flat || 0) + ((c.f & 2 ? 1 : 0) - (this.flat || 0)) * Math.min(1, dt * 4); if (!(c.f & 1) && b.posed) b.limp(0); else if ((c.f & 1) && !b.posed) { const st = [...b.st]; this.make(V.SIZE); st.forEach((v, t) => { if (v) this.c.tear(this.body, t, v, 0, true); }); } // on their feet again, still missing what they are missing
      if (this.body.posed) { const st = this.body.st, arm = [0, 1].map((i) => !(st[2 + i] || st[4 + i] || st[6 + i])); R.pose({ head: this.head, headQ: hq, hands: [0, 1].map((i) => ({ pos: this.hand[i], q: this.handQ[i] })), fingers: this.fing, touch: [!!(c.f & 4) && arm[0], !!(c.f & 8) && arm[1]], normals: [UP, UP], scale: b.s, dt, flat: this.flat, eyes: st[1] === 2 ? 0 : this.head[1] - this.app.ph.floorAt(this.head[0], this.head[1], this.head[2]), hideHead: false }); }
      this.face(this.body, this.loud, dt); for (let i = 0; i < 2; i++) { const n = i ? c.tap & 15 : c.tap >> 4; if (n !== this.taps[i]) { if (this.heardTap) this.slap(i, c.tl); this.taps[i] = n; } } this.heardTap = true;
    }
    // talking: the mouth opens and the eyes grow with how loud it is
    face(b, l, dt) { V.talk(b, l, dt); }
    slap(i, l) { const p = this.hand[i], A = this.app; if (this.body.away) return; if (l > 3.4) this.hit = 0.85; if (this.c.host) A.noises.push({ pos: p.slice(), loud: l, who: this }); if (M.dist(p, A.loco.headW) > 16) return; const k = A.world.kindAt ? A.world.kindAt(p) : A.world.groundKind(p[0], p[2]); A.at(A.snd.kind(k, l, p), p, M.clamp(0.10 + l * 0.09, 0.08, 0.6), 0.94 + Math.random() * 0.12); }
    prey() { return { head: this.head, floor: 0, hidden: !this.app.round.on && this.app.world.hidden(this.head), on: this.on && this.body.posed && !(this.flags & 192) && now() - (this.graceT || 0) > 0, shape: this.shape.place(), who: this, lamp: !!this.torch }; }
    gone() { this.dead = true; this.on = false; if (this.body) { this.body.drop(); this.app.gore.free(this.body); } if (this.voice) this.voice.stop(); }
  }

  class Crowd {
    constructor(app) { this.app = app; this.list = new Map(); this.link = null; this.code = ''; this.id = rid(10); this.mode = 'solo'; this.seq = 0; this.out = []; this.born = now(); this.sendT = 0; this.rag = 0; this.tapN = [0, 0]; this.tapL = 0; this.busy = 0; this.quiet = 0; }
    get num() { return hash(this.id); }
    get count() { return this.list.size; }
    get on() { return !!this.link; }
    get guest() { return this.on && !!this.host_ && this.host_ !== this.id; }
    get host() { return !this.guest; }
    near() { return [...this.list.values()].filter((f) => f.on && !f.dead); }
    // ---------- coming and going
    async join(code) {
      this.leave(true); code = String(code || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12); if (!code) return; this.code = code; this.id = rid(10); this.mode = 'joining'; this.host_ = null; this.born = now(); this.stamp = Date.now(); this.settle = now() + 9000; this.seq = 0; this.out = []; const T = V.Links.inClaude() ? V.Links.Room : V.Links.Relay, l = (this.link = new T(this, code + (this.app.mode === 'btm' ? '~btm' : ''), this.id)); this.changed(); const ok = await l.start().catch(() => false); if (this.link !== l) return; if (!ok) { l.stop(); this.link = null; this.mode = 'failed'; this.changed(); return; }
      this.born = now(); this.stamp = Date.now(); this.settle = now() + 2600; this.mode = 'open'; this.changed();
    }
    leave(quiet) { const l = this.link, was = this.guest; this.link = null; this.host_ = null; if (l) l.stop(); for (const f of this.list.values()) f.gone(); this.list.clear(); this.code = ''; this.mode = 'solo'; if (l) { this.take(null); if (was) { this.app.apes.begin(); if (this.app.round) this.app.round.visit(); } } if (!quiet) this.changed(); }
    lost() { this.leave(); this.mode = 'failed'; this.changed(); }
    changed() { this.app.computer && (this.app.computer.dirty = true); }
    card(id, c) { if (id !== undefined) return this.card_(id, c); const S = this.app.me_; return { n: S.name, c: S.code.join(''), a: Math.round((now() - this.born) / 100) / 10, s: this.stamp, h: this.host_ || '', v: 4, m: S.chance || 5, b: S.beast || 'Stalker' }; }
    // ---------- called by the link
    up(id) { if (this.list.has(id)) return; const f = new Friend(this, id); this.list.set(id, f); f.fresh = true; this.changed(); }
    down(id) { const f = this.list.get(id); if (!f) return; this.list.delete(id); f.gone(); if (f.known) this.app.hud.say((f.name || 'Someone') + ' left', 2200); this.elect(); this.take(id); this.changed(); }
    card_(id, c) { const f = this.list.get(id); if (!f || !c) return; f.age = +c.a || 0; f.since = now() - f.age * 1000; f.stamp = +c.s || Date.now() - f.age * 1000; f.hostSays = String(c.h || ''); f.chance = M.clamp(c.m | 0, 5, 100); f.beast = V.BEASTS.includes(c.b) ? c.b : 'Stalker'; const n = V.cleanName(c.n), code = String(c.c || '').replace(/[^0-9]/g, '').padEnd(3, '5').slice(0, 3).split('').map(Number); if (n !== f.name || code.join() !== f.code.join()) { f.name = n; f.code = code; f.tag = null; if (f.body) f.body.fur = V.furOf(code); this.changed(); } if (!f.known) { f.known = true; if (this.app.hud) this.app.hud.say((n || 'Someone') + ' joined', 2200); this.hello(f); } this.elect(); }
    // tell a newcomer what has already happened to you
    hello(f) { if (this.app.things) this.app.things.hello(); const b = this.app.me; if (b && b.open) this.post(['s', [...b.st].join(''), b.org.map((o) => o.st).join('')]); }
    // whoever has been here longest runs the shared things. Everyone compares the same numbers, so everyone comes to the same
    // answer. Someone who runs a room keeps it, and only gives way to another who runs one too and was here first. When others
    // speak of a host you have not heard yet, wait for that one a little longer
    elect() {
      if (!this.link) return; const was = this.host_, L = [{ id: this.id, t: this.stamp, run: was === this.id }]; for (const f of this.list.values()) if (f.known) L.push({ id: f.id, t: f.stamp, run: f.hostSays === f.id });
      const run = L.filter((q) => q.run), wait = this.settle + (!was && [...this.list.values()].some((f) => f.known && f.hostSays && f.hostSays !== f.id && !this.list.has(f.hostSays)) ? 5000 : 0); if (!run.length && now() < wait) return; const best = (run.length ? run : L).reduce((a, b) => (b.t < a.t || (b.t === a.t && b.id < a.id) ? b : a)).id; if (best === was) return;
      this.host_ = best; if (best === this.id) { if (was) this.take(was); } else if (!was || was === this.id || this.list.has(was)) this.follow(); if (this.link.hello) this.link.hello(); this.changed();
    }
    // somebody else runs the room: put your own bots and bodies away and ask what is there
    follow() { const A = this.app; if (A.attack && A.attack.m) { const m = A.attack.m; A.attack.done = true; A.attack = null; m.busy = null; A.me.held = null; A.me.tough = 1; } if (A.round) A.round.visit(); A.others.length = 0; for (const a of A.apes.all) a.gone(); A.apes.live = []; A.apes.dead = []; A.apes.wait = []; for (const m of A.monsters) { if (m.rider || m.out) continue; const own = this.home(m); m.reset(); m.far = own; m.snap = []; } this.needT = 0; this.got = false; if (A.things) A.things.follow(); }
    // take over what a player who left was running (all of it when id is null)
    take(id) { const A = this.app; if (A.things) A.things.orphans(id); for (const m of A.monsters) if (m.far && !m.out && (id === null || m.far === id || !this.list.has(m.far))) { const own = this.home(m); if (own === this.id && m.rider) { m.far = null; m.busy = null; m.snap = []; } else if (own !== this.id && this.list.has(own)) { m.far = own; m.snap = []; } else if (this.host) { m.far = null; m.snap = []; if (m.busy && m.busy.net) m.busy = null; m.state = 'roam'; m.path = null; m.target = null; m.meal = null; } else m.far = this.host_; } for (const a of A.apes.all) if (a.far && (id === null || a.far === id || !this.list.has(a.far))) { if (this.host) this.own(a, false); else { a.far = a.body.far = this.host_; a.snap = []; a.body.snap = []; } } }
    own(a, tell = true) { const b = a.body || a, p = b.ape; if (b.far === null || b.far === undefined) return; b.far = null; b.snap = []; if (tell) b.ver = (b.ver || 0) + 1; b.wake(); if (p) { p.far = null; p.snap = []; if (!p.dead) { if (b.posed) { p.state = 'calm'; p.act = null; p.goal = p.path = null; } else { p.state = 'down'; p.t = 0.8; } } } if (tell) this.post(['w', b.id, b.ver, this.id]); for (const f of this.list.values()) for (let i = 0; i < 2; i++) if (f.grips[i] && f.grips[i].id === b.id) this.gripOn(f, i); }
    body(id) { if (id === this.num) return this.app.me; for (const f of this.list.values()) if (f.num === id) return f.body; for (const a of this.app.apes.live) if (a.id === id) return a.body; for (const a of this.app.apes.dead) if (a.id === id) return a.body; return null; }

    // ---------- things that happen once
    post(e) { if (!this.link) return; this.out.push([++this.seq, ...e]); }
    tell(kind, x, a, b, c) {
      if (!this.link || this.quiet) return; const id = (q) => (q === this.app.me ? this.num : q.id); if (kind === 'tear') { if (x.far) return; const c = x.chain; this.post(['t', id(x), a, b, a === 0 && c ? c.k : 0]); } else if (kind === 'organ') { if (!x.far) this.post(['o', id(x), a, b]); } else if (kind === 'bot') this.post(['b', x.id, x.name, x.code.join(''), Math.round(x.s * 1000), Math.round(x.p[0] * 100), Math.round(x.p[2] * 100), Math.round(x.yaw * 100)]);
      else if (kind === 'say') this.post(['v', x.id, a]); else if (kind === 'gush') this.post(['k', x, ...a.map((v) => Math.round(v * 100)), ...b.map((v) => Math.round(v * 100)), id(c)]);
      else if (kind === 'died') this.post(['d', a, x.id]); else if (kind === 'left') this.post(['x', x.id]); else if (kind === 'fade') this.post(['f', x.id]); else if (kind === 'fell') this.post(['d', this.num, x.id]); else if (kind === 'new') this.post(['n', Math.round(x.s * 1000)]);
      else if (kind === 'grab') { this.claim(x.b.owner); this.post(['g', a, id(x.b.owner), x.part === undefined ? -1 : x.part, x.org === undefined ? -1 : x.org, ...this.spot(x)]); } else if (kind === 'let') this.post(['u', a]);
    }
    spot(g) { const l = g.b.back ? g.b.back(g.at()) : [0, 0, 0]; return l.map((v) => Math.round(v * 1000)).concat((g.q0 || [0, 0, 0, 1]).map((v) => Math.round(v * 100))); }
    // take a body over, unless someone else already has hold of it
    claim(b) { if (!b || !b.far || b.friend) return; for (const f of this.list.values()) if (f.grips.some((g) => g && g.id === b.id)) return; this.own(b); if (b.ape && !b.ape.dead) b.ape.held(true); }
    events(id, list) { const f = this.list.get(id); if (!f) return; for (const e of list) { if (!Array.isArray(e) || typeof e[0] !== 'number' || f.done.has(e[0])) continue; f.done.add(e[0]); if (f.done.size > 900) f.done = new Set([...f.done].slice(-450)); this.quiet++; try { this.apply(f, e.slice(1)); } catch (x) { console.warn('event', e, x); } this.quiet--; } }
    apply(f, [k, a, b, c, d, ...r]) {
      const A = this.app; switch (k) {
        case 't': { const B = this.body(a); if (!B || B === A.me || (B.friend && B.friend !== f)) return; this.tear(B, b, c, d); if (this.host && c === 2 && V.TEARS[b]) A.noises.push({ pos: B.mid.slice(), loud: 3 + 3 * V.TEARS[b].blood, who: f }); break; } // what is torn stays torn, whoever saw it first
        case 'o': { const B = this.body(a), o = B && B.org[b]; if (!o || B === A.me || (B.friend && B.friend !== f)) return; if (o.st === 0) B.free(o); if (c === 2 && o.st < 2) B.pluck(o); break; }
        case 's': { const B = f.body; if (B) [...String(a)].slice(0, 20).forEach((s, t) => { if (+s > B.st[t]) this.tear(B, t, +s, 0, true); }); break; }
        case 'h': { const B = this.body(a); if (B && B !== A.me && !B.friend) [...String(b)].slice(0, 20).forEach((s, t) => { if (+s > B.st[t]) this.tear(B, t, +s, 0, true); }); break; }
        case 'b': { if (!this.guest || f.id !== this.host_ || this.body(a)) return; this.addBot(f.id, [a, b, c, d, ...r]); break; }
        case 'd': { const F = a === f.num ? f : null, q = !F && A.apes.live.find((x) => x.id === a); if (F) { const B = F.body; B.friend = null; if (B.posed) B.limp(0); const n = A.apes.adopt(B); n.id = B.id = b; n.far = B.far = f.id; F.body = null; F.make(B.s); } else if (q && q.far === f.id) { q.dead = true; q.state = 'dead'; q.id = q.body.id = b; q.age = 0; if (q.body.posed) q.body.limp(0); q.body.alive = false; A.apes.live = A.apes.live.filter((x) => x !== q); A.apes.dead.push(q); if (A.round) A.round.fell(q); } break; }
        case 'n': if (f.body && f.body.open) f.make(M.clamp(a / 1000, 0.3, 1.2)); f.graceT = now() + 1500; break;
        case 'x': { const q = A.apes.live.find((x) => x.id === a); if (q && q.far === f.id) A.apes.drop(q); break; }
        case 'f': if (f.id === this.host_) A.apes.fade(a); break;
        case 'w': { const B = this.body(a); if (!B || B.friend || B === A.me) return; const mine = !B.far, v = B.ver || 0; if (b < v || (b === v && mine && this.id > f.id)) { if (mine && b < v) this.post(['w', B.id, v, this.id]); return; } B.ver = b; if (c === this.id) { if (B.far) this.own(B, false); return; } B.far = c; B.snap = []; B.still = false; if (B.ape) { B.ape.far = c; B.ape.snap = []; if (A.mind) A.mind.drop(B.ape); } A.ph.grips = A.ph.grips.filter((g) => !(g.peer && g.b.owner === B)); break; }
        case 'g': { f.grips[a ? 1 : 0] = { id: b, part: c, org: d, l: r.slice(0, 3).map((v) => v / 1000), q: r.slice(3, 7).map((v) => v / 100) }; this.gripOn(f, a ? 1 : 0); break; }
        case 'u': this.gripOff(f, a ? 1 : 0); break;
        case 'y': if (a === this.id) A.heard(); break;
        case 'v': { const q = A.apes.live.find((x) => x.id === a); if (q && q.far === f.id && b >= 0) A.snd.speak(q, b | 0); break; } // a stand-in says something
        case 'k': { const B = this.body(r[3]), p = [b, c, d].map((v) => v / 100), n = M.norm([r[0], r[1], r[2]].map((v) => v / 100)); if (M.dist(p, A.loco.headW) < 45) V.gush(A, a ? 1 : 0, p, n, B === A.me ? null : B); break; } // fists and walls, where everybody can see them
        case 'c': if (b === this.id) this.caught(f, a, c, d, r[0]); else if (A.monsters[a]) { A.monsters[a].far = b; A.monsters[a].snap = []; } break;
        case 'R': if (A.round) A.round.hear(f, [a, b, c, d]); break;
        case 'm': { const m = A.monsters[a]; if (!m || m.far !== f.id) return; const own = this.home(m); if (own === this.id && m.rider) { m.far = null; m.snap = []; m.busy = null; } else if (own === this.id) { m.far = null; m.snap = []; m.busy = null; m.p = [b / 100, 0, c / 100]; m.yaw = d / 100; if (r[0]) m.feast(A.round.live ? 1 : 3 + Math.random() * 3, m.p); else m.go('roam'); m.calm = 2; m.h = [0, 1].map((i) => { const q = m.ideal(i); return { p: q.slice(), a: q.slice(), b: q.slice(), s: 1 }; }); } else { m.far = own; m.snap = []; } break; }
        case 'q': if (this.host) this.world(f); break;
        case 'T': if (A.things) A.things.heard(f, [a, b, c, d, ...r]); break; // things, ore, machines, flashlights
        case 'E': if (f.id === this.host_) this.entity(f, a, [b, c, d, ...r]); break;
        default:
      }
    }
    tear(B, t, stage, k, calm) { if (!(t >= 0 && t < 20)) return; const h = calm ? [B.onCrack, B.onRip] : null; if (h) B.onCrack = B.onRip = null; try { if (!B.st[t] && B.has[0]) { B.crack(t); if (t === 0 && B.chain && k > 0) { B.chain.k = k; B.chain.max = (k + 0.35) * V.SPINESTEP - V.SPINEEXIT; B.list(); } } if (stage === 2 && B.st[t] < 2) B.rip(t); } finally { if (h) [B.onCrack, B.onRip] = h; } if (B.lumps) for (const l of B.lumps) l.vx = l.vy = l.vz = 0; }
    gripOn(f, i) { const A = this.app, G = f.grips[i], B = G && this.body(G.id); if (!B || B.far) return; if (f.real && f.real[i]) this.letGo(f, i); const o = G.org >= 0 ? B.org[G.org] : null; if (G.part < 0 && !o) return; if (B.ape && !B.ape.dead) B.ape.held(true); if (B === A.me && B.whole(G.part)) return; const h = o ? { org: G.org } : { part: G.part }, L = o ? o.L || B.L[B.root[o.d[1]]] : B.L[B.root[G.part]]; if (!L) return; const g = B.grab(h, L.at(G.l), 3600); g.peer = f; g.hand = -1; g.q0 = G.q; g.turn = 0.04; (f.real = f.real || [null, null])[i] = g; }
    letGo(f, i) { const g = f.real && f.real[i]; if (!g) return; f.real[i] = null; this.app.ph.grips = this.app.ph.grips.filter((q) => q !== g); const a = g.b.owner && g.b.owner.ape; if (a && !a.dead && !a.far && !this.app.ph.grips.some((q) => q.b.owner === a.body)) a.held(false); }
    gripOff(f, i) { this.letGo(f, i); f.grips[i] = null; }

    // ---------- the shared world, for someone who has just come in
    world(f) { const A = this.app, st = (b) => [...b.st].join(''), or = (b) => b.org.map((o) => o.st).join(''); for (const a of A.apes.live) this.post(['E', 0, a.far || this.id, a.id, a.name, a.code.join(''), Math.round(a.s * 1000), Math.round(a.p[0] * 100), Math.round(a.p[2] * 100), Math.round(a.yaw * 100), st(a.body), or(a.body), a.body.ver || 0]); for (const a of A.apes.dead) { const o = new Out(); this.lumps(o, a.body); this.post(['E', 1, a.far || this.id, a.id, a.body.fur.map((v) => Math.round(v * 255)), Math.round(a.s * 1000), Math.round(a.age), st(a.body), or(a.body), a.body.chain ? a.body.chain.k : 0, a.body.ver || 0, V.Links.b64(o.done())]); } A.monsters.forEach((m, i) => m.far && this.post(['E', 2, i, m.far])); this.post(['E', 9]); if (A.things) A.things.world(); }
    addBot(far, [id, name, code, s, x, z, yaw]) { const a = this.app.apes.add([x / 100, 0, z / 100], { id, name: V.cleanName(name), code: String(code).split('').map((v) => +v || 0), s: M.clamp(s / 1000, 0.4, 1), yaw: yaw / 100 }); a.bot = true; this.farOff(a, far); return a; }
    farOff(a, far) { const mine = far === this.id; a.far = a.body.far = mine ? null : far; a.snap = []; a.body.snap = []; }
    entity(f, kind, r) {
      if (this.host) return; if (kind === 9) { this.got = true; return; } if (kind === 2) { const m = this.app.monsters[r[0]]; if (m) m.far = r[1] === this.id ? null : r[1]; return; } const [far, id] = r; if (this.body(id)) return; const wear = (b, st, or, k) => { [...String(st)].forEach((s, t) => { if (+s) this.tear(b, t, +s, k, true); }); [...String(or)].forEach((s, i) => { const o = b.org[i]; if (o && +s) { const h = b.onOrgan; b.onOrgan = null; if (o.st === 0) b.free(o); if (+s === 2) b.pluck(o); b.onOrgan = h; } }); };
      if (kind === 0) { const a = this.addBot(far, r.slice(1, 8)); wear(a.body, r[8], r[9], 0); a.body.ver = r[10] || 0; } else if (kind === 1) { const [, , furC, s, age, st, or, k, ver, l] = r, a = this.app.apes.corpse([0, 0, 0], [], { id, s: s / 1000, fur: furC.map((v) => v / 255) }); a.age = age; a.body.ver = ver || 0; wear(a.body, st, or, k); if (a.body.chain) { a.body.chain.s = a.body.chain.max; a.body.chain.done = true; } this.farOff(a, far); const i = new In(V.Links.un64(l)), q = this.readLumps(i); q.t = 0; this.place(a.body, q, q, 0, 0); a.body.sync(0.1); a.body.asleep = true; for (const q of a.body.lumps) q.asleep = true; a.body.still = true; } }

    // ---------- monsters and other players
    // a monster has you, says the one who runs it
    caught(f, i, way, k, live) { const A = this.app, m = A.monsters[i]; if (!m) return; if (A.attack || !A.me.posed || (A.round.on ? A.round.role !== 'sur' : A.world.hidden(A.loco.headW)) || !V.WAYS[way]) { this.post(['m', i, Math.round(m.p[0] * 100), Math.round(m.p[2] * 100), Math.round(m.yaw * 100), 0]); m.far = this.home(m); if (m.far === this.id) m.far = null; m.snap = []; return; } m.far = null; m.snap = []; A.hold.clear(); A.pull.clear(); A.attack = new V.Attack(A, m, null, { way, k, live: !!live }); A.hud.until = 0; A.panel.open = false; A.buzz(1, 400); m.lent = true; }
    // something this player did was heard from far away
    heard(f) { this.post(['y', f.id]); }
    // this player's monster has caught that player: they run it from here
    // the one who runs this monster when nobody has borrowed it: whoever plays it, or the host
    home(m) { const o = this.app.round && this.app.round.owner(m); return o && (o === this.id || this.list.has(o)) ? o : this.host ? this.id : this.host_; }
    snatch(m, f) { const i = this.app.monsters.indexOf(m), F = V.fate(f.body, this.app.round.live ? { live: false } : null, m.name); this.post(['c', i, f.id, F.way, F.k || 0, F.live ? 1 : 0]); m.busy = { net: true, t: now() }; m.far = f.id; m.snap = []; }
    back(m, how) { if (!m.lent) return; m.lent = false; const own = this.home(m); if (own !== this.id) { this.post(['m', this.app.monsters.indexOf(m), Math.round(m.p[0] * 100), Math.round(m.p[2] * 100), Math.round(m.yaw * 100), how]); m.far = own; m.snap = []; } }

    // ---------- every frame
    update(dt) {
      if (!this.link) return; if (this.link.poll) this.link.poll(); if (!this.link) return; const t = now(), A = this.app; if (!this.host_ && t > this.settle) this.elect();  if (this.guest && !this.got) { this.needT -= dt; if (this.needT <= 0) { this.needT = 5; this.post(['q']); } } for (const m of A.monsters) if (m.busy && m.busy.net && (!m.snap || !m.snap.length) && t - m.busy.t > 6000 && this.home(m) === this.id) { m.busy = null; m.far = null; m.go('roam'); }
      if (this.count + 1 > V.FULL && this.guest && this.born > Math.max(...[...this.list.values()].filter((f) => f.known).map((f) => f.since || 0))) { this.leave(); this.mode = 'full'; this.changed(); return; }
      for (const f of this.list.values()) { f.update(dt); if (f.real) for (let i = 0; i < 2; i++) { const g = f.real[i]; if (!g) continue; if (!A.ph.grips.includes(g) || g.b.owner.gone) { f.real[i] = null; continue; } const s = f.snaps[f.snaps.length - 1]; if (!s) continue; M.lerp(g.to, s.p[i], Math.min(1, dt * 22), g.to); g.q = M.qmul(s.q[i], g.q0); if (M.dist(g.at(), g.to) > 0.9) this.gripOff(f, i); } }
      // now and then say again what is missing from the bodies you run, in case somebody never heard
      this.sayT = (this.sayT || 0) - dt; if (this.sayT <= 0 && this.count) { const L = A.apes.all.filter((a) => !a.far && a.body.open), news = L.find((a) => a.body.said !== a.body.st.join('')); this.sayT = news ? 0.5 : 1.6; this.sayN = ((this.sayN || 0) + 1) % (L.length + 1); const a = news || L[this.sayN - 1]; if (a) { a.body.said = a.body.st.join(''); this.post(['h', a.id, a.body.said]); } else if (A.me && A.me.open) this.post(['s', [...A.me.st].join(''), '']); }
      // a bot you have finished with goes back to the one who runs them
      if (this.guest) for (const a of A.apes.live) if (!a.far && a.bot && a.body.posed && a.state !== 'held') { a.mineT = (a.mineT || 0) + dt; if (a.mineT > 2 && !A.ph.grips.some((g) => g.b.owner === a.body)) { a.mineT = 0; const b = a.body; b.ver = (b.ver || 0) + 1; this.post(['w', b.id, b.ver, this.host_]); a.far = b.far = this.host_; a.snap = []; b.snap = []; A.mind.drop(a); } } else a.mineT = 0;
      this.sendT -= dt; if (this.sendT <= 0) { this.sendT = this.link.kind === 'room' ? 0.066 : 0.055; this.link.sendState(this.write()); } if (this.out.length) { let n = 0; const o = []; while (this.out.length && n < 1500 && o.length < 14) { const e = this.out.shift(); o.push(e); n += JSON.stringify(e).length; } this.link.sendEvents(o); }
    }
    tap(t) { const i = t.hand; this.tapN[i] = (this.tapN[i] + 1) & 15; this.tapL = Math.min(6, t.speed); }
    write() {
      const A = this.app, L = A.loco, me = A.me, o = new Out(), vr = !!A.vr, Q = A.attack; if (this.link.kind === 'room') o.max = 1600; o.u32(Math.round(now()) >>> 0); const hq = A.headWQ || [0, 0, 0, 1]; o.u8((me.posed ? 1 : 0) | (L.crawl ? 2 : 0) | (L.touching[0] ? 4 : 0) | (L.touching[1] ? 8 : 0) | (L.handW.some((h) => h && h[1] > L.headW[1] + 0.13) ? 16 : 0) | (vr ? 32 : 0) | (Q && !Q.fell ? 64 : 0) | (me.posed ? 0 : 128)); o.u8(Math.round(me.s * 200)); o.pos(L.headW); o.quat(hq);
      for (let i = 0; i < 2; i++) { o.pos(L.handW[i] || L.headW); o.quat((A.handWQ && A.handWQ[i]) || [0, 0, 0, 1]); } for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++) o.u8(Math.round(M.clamp(A.fing ? A.fing[i][k] : 0, 0, 1) * 255)); o.u8(Math.round((A.loud || 0) * 255)); o.u8((this.tapN[0] << 4) | this.tapN[1]); o.u8(Math.round(this.tapL * 40));
      const bots = A.apes.live.filter((a) => !a.far && a.bot); o.u8(bots.length); const S = { calm: 0, flee: 1, held: 2, caught: 3, down: 4 }; for (const a of bots) { const f = [-Math.sin(a.yaw), -Math.cos(a.yaw)], d = M.qrot(a.look, [0, 0, -1]), ly = M.angWrap(Math.atan2(-d[0], -d[2]) - a.yaw); void f; o.u32(a.id); o.i16(a.p[0] * U); o.i16(a.p[2] * U); o.i16(M.angWrap(a.yaw) * 10000); o.u8(Math.min(255, a.v * 30)); o.u8((S[a.state] || 0) | (a.gest << 4)); o.i16(ly * 10000); o.i16(Math.asin(M.clamp(d[1], -1, 1)) * 10000); o.u8(Math.round(M.clamp(a.mouth, 0, 1) * 15) | (a.hop > 0.01 ? 16 : 0) | (a.fear > 0 ? 32 : 0)); }
      const mon = A.monsters.map((m, i) => [m, i]).filter(([m]) => !m.far && !m.out); o.u8(mon.length); for (const [m, i] of mon) { const k = m.claws, w = !k && m.rider ? m.rode : null, q = m.quarry && m.quarry.who; o.u8(i); o.i16(m.p[0] * U); o.i16(m.p[2] * U); o.i16(M.angWrap(m.yaw) * 10000); o.u8(['roam', 'search', 'stare', 'chase', 'lurk'].indexOf(m.state) + 1 + (k ? 16 : 0) + (k && k.hit ? 32 : 0) + (w ? 64 : 0) + (m.hush ? 128 : 0)); o.u8(Math.min(255, m.v * 30)); o.q8(m.look); o.pos(k ? k.h[0] : m.h[0].p); o.pos(k ? k.h[1] : m.h[1].p); o.pos(k ? k.e : w ? w.head : [0, m.air || 0, 0]); if (w) { o.u8((w.touch[0] ? 1 : 0) | (w.touch[1] ? 2 : 0)); o.q8(w.hands[0].q); o.q8(w.hands[1].q); } o.u32(m.state === 'chase' || m.state === 'stare' ? (q ? (q.num || q.id) : m.quarry ? this.num : 0) : 0); }
      // bodies that are moving, a few at a time
      const all = [me, ...A.apes.live.map((a) => a.body), ...A.apes.dead.map((a) => a.body)].filter((b) => b && !b.far && !b.gone && b.lumps.some((l) => !l.kin) && (!b.asleep || (b.sent || 0) < 4)); const at = o.i++; let n = 0; for (let k = 0; k < all.length && n < 5; k++) { const b = all[(this.rag + k) % all.length]; if (o.room < 40 + b.lumps.length * 11) break; o.u32(b === me ? this.num : b.id); this.lumps(o, b); b.sent = b.asleep ? (b.sent || 0) + 1 : 0; n++; } if (all.length) this.rag = (this.rag + n) % all.length; o.b[at] = n; return o.done();
    }
    lumps(o, b) { const L = b.lumps.filter((l) => !l.kin || !b.posed); o.u8((b.asleep ? 1 : 0) | (b.beat < 1 ? 2 : 0)); o.u8(Math.round(M.clamp(b.jaw, 0, 0.5) * 500)); o.u8(L.length); for (const l of L) { o.u8(l.r !== undefined ? l.r : 100 + b.org.findIndex((q) => q.L === l)); o.i16(l.x * U); o.i16(l.y * U); o.i16(l.z * U); o.q8([l.qx, l.qy, l.qz, l.qw]); } }
    readLumps(i) { const f = i.u8(), j = i.u8() / 500, n = i.u8(), m = new Map(); for (let k = 0; k < n; k++) { const r = i.u8(), p = i.pos(), q = i.q8(); m.set(r, [p, q]); } return { rest: f & 1, jaw: j, m }; }
    state(id, b) {
      const f = this.list.get(id); if (!f || b.length < 60) return; const i = new In(b), A = this.app, t = i.u32(); f.clock(t); const s = { t, f: i.u8(), s: i.u8() / 200, h: i.pos(), hq: i.quat(), p: [], q: [], g: [[], []] }; for (let k = 0; k < 2; k++) { s.p.push(i.pos()); s.q.push(i.quat()); } for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) s.g[k].push(i.u8() / 255); s.l = i.u8() / 255; s.tap = i.u8(); s.tl = i.u8() / 40; s.s = M.clamp(s.s, 0.3, 1.2); keep(f.snaps, s, 24);
      let n = i.u8(); while (n--) { const id2 = i.u32(), q = { t, x: i.i16() / U, z: i.i16() / U, yaw: i.i16() / 10000, v: i.u8() / 30 }, k = i.u8(); q.st = k & 15; q.g = k >> 4; q.ly = i.i16() / 10000; q.lp = i.i16() / 10000; q.fl = i.u8(); const a = A.apes.live.find((x) => x.id === id2); if (a && a.far === id) keep(a.snap || (a.snap = []), q); }
      n = i.u8(); while (n--) { const m = A.monsters[i.u8()], q = { t, x: i.i16() / U, z: i.i16() / U, yaw: i.i16() / 10000 }, k = i.u8(); q.st = ['roam', 'search', 'stare', 'chase', 'lurk'][(k & 15) - 1] || 'roam'; q.claw = k & 16; q.hit = k & 32; q.ride = k & 64; q.hush = k & 128; q.v = i.u8() / 30; q.look = i.q8(); q.h = [i.pos(), i.pos()]; q.e = i.pos(); if (q.ride) { q.tch = i.u8(); q.hq = [i.q8(), i.q8()]; } q.who = i.u32(); if (m && m.far === id) keep(m.snap || (m.snap = []), q); }
      n = i.u8(); while (n--) { const id2 = i.u32(), q = this.readLumps(i), B = this.body(id2); q.t = t; if (B && B.far === id) { keep(B.snap || (B.snap = []), q); B.still = false; } }
    }
    voice(id, b) { const f = this.list.get(id); if (f && !f.muted && this.app.talk) this.app.talk.hear(f, b); }
    // ---------- things someone else runs, shown a moment late so that they move smoothly
    when(far) { const f = this.list.get(far); return f && f.offset !== null ? f.time() : null; }
    // put the loose parts of a body where they are said to be
    puppet(B, dt) { const t = this.when(B.far); if (t === null || !B.snap || !B.snap.length) { B.still = !B.posed; return; } const k = pair(B.snap, t); this.place(B, k[0], k[1], k[2], dt); const l = B.snap[B.snap.length - 1]; if (l.rest && t > l.t + 200) B.still = true; }
    place(B, a, c, w, dt) { for (const l of B.lumps) { if (l.kin) continue; const r = l.r !== undefined ? l.r : 100 + B.org.findIndex((q) => q.L === l), x = a.m.get(r) || c.m.get(r), y = c.m.get(r) || x; if (!x) continue; const p = M.lerp(x[0], y[0], w), q = M.qslerp(x[1], y[1], w); if (dt > 0) { const k = Math.min(1 / dt, 60); l.vx = M.clamp((p[0] - l.x) * k, -9, 9); l.vy = M.clamp((p[1] - l.y) * k, -9, 9); l.vz = M.clamp((p[2] - l.z) * k, -9, 9); } l.x = p[0]; l.y = p[1]; l.z = p[2]; l.qx = q[0]; l.qy = q[1]; l.qz = q[2]; l.qw = q[3]; l.place(); } if (!B.posed || B.st[15]) B.jaw = a.jaw + (c.jaw - a.jaw) * w; }
  }
  V.Crowd = Crowd; V.Friend = Friend; V.pair = pair;
  V.cleanName = (n) => String(n || '').toUpperCase().replace(/[^A-Z0-9 _.-]/g, '').trim().slice(0, 12);
  // eyes and mouth of whoever is speaking, by how loud they are
  V.talk = (b, l, dt) => { const e = 1 + 0.75 * l; b.eyes += (e - b.eyes) * Math.min(1, dt * 20); if (b.posed && b.st[15] === 0) { b.mouthT = (b.mouthT || 0) + dt; const w = l > 0.04 ? l * (0.20 + 0.13 * Math.sin(b.mouthT * 23) + 0.05 * Math.sin(b.mouthT * 41)) : 0; b.jaw += (w - b.jaw) * Math.min(1, dt * 24); } };
})(globalThis.V || (globalThis.V = {}));

// ===== talk.js =====
// Voice chat. Your microphone is cut into short pieces, squeezed (Opus), and sent to whoever is near. Voices come from
// where the speaker's head is, dull through walls, and muffled when the speaker has no jaw. Nothing is sent while you are
// silent, while the microphone is off, or while nobody is close enough to hear.
(function (V) {
  'use strict';
  const M = V.m, RATE = 48000, now = () => performance.now(), CFG = { codec: 'opus', sampleRate: RATE, numberOfChannels: 1, bitrate: 24000 };
  const mu = (x) => { const s = x < 0 ? 0x80 : 0, a = Math.min(1, Math.abs(x)), y = Math.log(1 + 255 * a) / Math.log(256); return s | Math.min(127, Math.round(y * 127)); }, unmu = (b) => { const y = (b & 127) / 127, a = (Math.pow(256, y) - 1) / 255; return b & 0x80 ? -a : a; };
  class Talk {
    constructor(app) { this.app = app; this.on = false; this.level = 0; this.loud = 0; this.raw = 0; this.open = 0; this.frames = []; this.last = null; this.seq = 0; this.acc = new Float32Array(960); this.n = 0; this.phase = 0; this.prev = 0; }
    async granted() { try { const p = await navigator.permissions.query({ name: 'microphone' }); return p.state; } catch (e) { return 'unknown'; } }
    async set(on) {
      if (!on) { this.on = false; this.want(false); if (this.stream) this.stream.getTracks().forEach((t) => t.stop()); this.stream = null; if (this.mic) this.mic.close().catch(() => {}); this.mic = null; this.level = this.loud = this.raw = 0; this.app.micChanged && this.app.micChanged(); return 'off'; }
      if (this.on) return 'on'; const D = navigator.mediaDevices; if (!D || !D.getUserMedia) return 'none'; if (this.app.vr && (await this.granted()) !== 'granted') return 'denied'; let st; try { st = await D.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); } catch (e) { return e && (e.name === 'NotFoundError' || e.name === 'OverconstrainedError') ? 'none' : 'denied'; }
      try { await this.tap(st); } catch (e) { console.warn(e); st.getTracks().forEach((t) => t.stop()); return 'none'; } this.stream = st; this.on = true; this.want(true); this.app.micChanged && this.app.micChanged(); return 'on';
    }
    want(v) { try { localStorage.setItem('gora.mic', v ? 'on' : 'off'); } catch (e) {} }
    wanted() { try { return localStorage.getItem('gora.mic') === 'on'; } catch (e) { return false; } }
    // the microphone's own little audio world, so its rate never matters to the game's
    async tap(st) {
      const C = window.AudioContext || window.webkitAudioContext; let c, src; try { c = new C({ sampleRate: RATE }); src = c.createMediaStreamSource(st); } catch (e) { if (c) c.close(); c = new C(); src = c.createMediaStreamSource(st); } this.mic = c; if (c.state === 'suspended') await c.resume().catch(() => {}); const mute = c.createGain(); mute.gain.value = 0; mute.connect(c.destination); let ok = false;
      if (c.audioWorklet) try { const url = URL.createObjectURL(new Blob(["registerProcessor('ears',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(960);this.n=0}process(i){const x=i[0][0];if(x)for(let k=0;k<x.length;k++){this.b[this.n++]=x[k];if(this.n===960){this.port.postMessage(this.b.slice());this.n=0}}return true}})"], { type: 'text/javascript' })); await c.audioWorklet.addModule(url); const w = new AudioWorkletNode(c, 'ears', { numberOfOutputs: 1 }); w.port.onmessage = (e) => this.feed(e.data, c.sampleRate); src.connect(w); w.connect(mute); ok = true; } catch (e) {}
      if (!ok) { const p = c.createScriptProcessor(1024, 1, 1); p.onaudioprocess = (e) => this.feed(e.inputBuffer.getChannelData(0), c.sampleRate); src.connect(p); p.connect(mute); }
      this.enc = null; if (self.AudioEncoder) try { const s = await AudioEncoder.isConfigSupported(CFG); if (s.supported) { this.enc = new AudioEncoder({ output: (k) => { const b = new Uint8Array(k.byteLength); k.copyTo(b); this.piece(b); }, error: () => { this.enc = null; } }); this.enc.configure(CFG); } } catch (e) { this.enc = null; }
    }
    // sound in, at any rate, out as 20 ms frames at 48 kHz
    feed(x, rate) { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * x[i]; s = Math.sqrt(s / x.length); this.raw = Math.max(s, this.raw * 0.6); this.rt = now(); if (rate === RATE) { for (let i = 0; i < x.length; i++) { this.acc[this.n++] = x[i]; if (this.n === 960) this.frame(); } } else { const k = rate / RATE; while (this.phase < x.length) { const i = this.phase | 0, f = this.phase - i, a = i ? x[i - 1] : this.prev; this.acc[this.n++] = a + (x[i] - a) * f; if (this.n === 960) this.frame(); this.phase += k; } this.phase -= x.length; this.prev = x[x.length - 1]; } }
    frame() {
      this.n = 0; if (!this.on) return; const f = this.acc; let s = 0; for (let i = 0; i < 960; i++) s += f[i] * f[i]; s = Math.sqrt(s / 960); if (s > 0.011) this.open = 22; else if (this.open > 0) this.open--; if (!this.open || !this.near()) { this.frames.length = 0; return; }
      if (this.enc) { if (this.enc.encodeQueueSize > 8) return; const d = new AudioData({ format: 'f32-planar', sampleRate: RATE, numberOfFrames: 960, numberOfChannels: 1, timestamp: (this.ts = (this.ts || 0) + 20000), data: f.slice() }); try { this.enc.encode(d); } catch (e) { this.enc = null; } d.close(); }
      else { const b = new Uint8Array(320); for (let i = 0; i < 320; i++) b[i] = mu((f[i * 3] + f[i * 3 + 1] + f[i * 3 + 2]) / 3); this.piece(b); }
    }
    // three pieces to a packet: about sixteen packets a second
    piece(b) { this.frames.push(b); if (this.frames.length < 3) return; let n = 3; for (const f of this.frames) n += 2 + f.length; const u = new Uint8Array(n); u[0] = this.enc ? 1 : 2; u[1] = this.seq++ & 255; u[2] = this.frames.length; let i = 3; for (const f of this.frames) { u[i++] = f.length >> 8; u[i++] = f.length & 255; u.set(f, i); i += f.length; } this.frames.length = 0; const l = this.app.net && this.app.net.link; if (l) l.sendVoice(u); }
    near() { const N = this.app.net; if (!N || !N.link) return false; for (const f of N.list.values()) if (f.on && M.dist(f.head, this.app.loco.headW) < 32) return true; return false; }
    // ---------- other people's voices
    line(f) {
      if (f.voice) return f.voice; const c = this.app.ctx; if (!c) return null; const g = c.createGain(), jaw = c.createBiquadFilter(), wob = c.createGain(), lfo = c.createOscillator(), dep = c.createGain(), wall = c.createBiquadFilter(), p = c.createPanner(); jaw.type = wall.type = 'lowpass'; jaw.frequency.value = wall.frequency.value = 18000; lfo.frequency.value = 11; dep.gain.value = 0; lfo.connect(dep); dep.connect(wob.gain); lfo.start(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 1.7; p.rolloffFactor = 1.2; p.maxDistance = 45; g.connect(jaw).connect(wob).connect(wall).connect(p).connect(this.app.master);
      const v = (f.voice = { g, jaw, wob, dep, wall, p, next: 0, seq: -1, stop: () => { try { lfo.stop(); p.disconnect(); if (v.dec) v.dec.close(); } catch (e) {} } }); return v;
    }
    hear(f, b) {
      const v = this.line(f), c = this.app.ctx; if (!v || b.length < 4) return; if (((b[1] - v.seq) & 255) > 200 && v.seq >= 0) return; v.seq = b[1]; let i = 3; for (let n = b[2]; n > 0 && i + 2 <= b.length; n--) { const l = (b[i] << 8) | b[i + 1]; i += 2; const d = b.subarray(i, i + l); i += l;
        if (b[0] === 2) { const x = new Float32Array(d.length); for (let k = 0; k < d.length; k++) x[k] = unmu(d[k]); this.play(v, x, 16000); }
        else if (self.AudioDecoder) { if (!v.dec || v.dec.state === 'closed') try { v.dec = new AudioDecoder({ output: (a) => { const x = new Float32Array(a.numberOfFrames); try { a.copyTo(x, { planeIndex: 0, format: 'f32-planar' }); } catch (e) {} this.play(v, x, a.sampleRate); a.close(); }, error: () => { v.dec = null; } }); v.dec.configure({ codec: 'opus', sampleRate: RATE, numberOfChannels: 1 }); } catch (e) { v.dec = null; return; } if (v.dec.decodeQueueSize < 20) try { v.dec.decode(new EncodedAudioChunk({ type: 'key', timestamp: (v.ts = (v.ts || 0) + 20000), data: d })); } catch (e) { v.dec = null; } } } void c;
    }
    play(v, x, rate) { const c = this.app.ctx, t = c.currentTime; if (v.next - t > 0.42) return; if (v.next < t + 0.01) v.next = t + (this.app.net && this.app.net.link && this.app.net.link.kind === 'room' ? 0.15 : 0.085); const b = c.createBuffer(1, x.length, rate); b.copyToChannel(x, 0); const s = c.createBufferSource(); s.buffer = b; s.connect(v.g); s.start(v.next); v.next += x.length / rate; this.heard = (this.heard || 0) + 1; }
    // every frame: how loud you are, and where everyone's voice is
    update(dt) {
      if (this.rt && now() - this.rt > 200) this.raw = 0; const l = this.on && this.raw > 0.004 ? M.clamp((20 * Math.log10(this.raw) + 46) / 36, 0, 1) : 0; this.level += (l - this.level) * Math.min(1, dt * 22); this.loud = this.level; this.app.loud = this.loud; const c = this.app.ctx, N = this.app.net; if (!c || !N) return;
      this.wt = (this.wt || 0) - dt; const look = this.wt <= 0; if (look) this.wt = 0.2; for (const f of N.list.values()) { const v = f.voice; if (!v || !f.on) continue; const p = v.p, h = f.head, t = c.currentTime; if (p.positionX) { p.positionX.setTargetAtTime(h[0], t, 0.03); p.positionY.setTargetAtTime(h[1], t, 0.03); p.positionZ.setTargetAtTime(h[2], t, 0.03); } else p.setPosition(...h); if (!look) continue; const gone = f.body && f.body.st[15] === 2; v.jaw.frequency.setTargetAtTime(gone ? 430 : 18000, t, 0.05); v.jaw.Q.value = gone ? 1.6 : 0.5; v.dep.gain.setTargetAtTime(gone ? 0.22 : 0, t, 0.05); v.g.gain.setTargetAtTime(gone ? 1.7 : 1.15, t, 0.05); const sees = this.app.world.sees(h, this.app.loco.headW); v.wall.frequency.setTargetAtTime(sees ? 18000 : 900, t, 0.08); }
    }
  }
  V.Talk = Talk;
})(globalThis.V || (globalThis.V = {}));

// ===== computer.js =====
// The computer in the lobby. Press its keys with your fingers: NAME, ROOM, MIC and COLOR along the top, then type.
(function (V) {
  'use strict';
  const M = V.m, W = 768, H = 576, GRN = '#7dff9a', DIM = '#3f9a5a', HOT = '#e9ffe9', AMB = '#ffcf6b', RED = '#ff7a63';
  const PAGES = ['NAME', 'ROOM', 'MIC', 'COLOR'];
  class Computer {
    constructor(app) {
      this.app = app; const C = (this.C = V.COMPUTER), q = (this.q = M.qyaw(C.yaw)), P = (p) => M.add(C.at, M.qrot(q, p)), tip = (this.tip = M.qmul(q, M.qaxis([1, 0, 0], C.tilt))); this.o = P(C.board); this.iq = M.qconj(tip); this.at = P([0, 0.7, 0.2]);
      this.scr = V.canvas(W, H); this.kb = V.canvas(1200, 500); this.page = 'NAME'; this.buf = ''; this.msg = ''; this.msgT = 0; this.down = [null, null]; this.lit = null; this.dirty = true; this.t = 0; this.next = 0; this.code = null; this.keys(); this.draw(); const G = app.gfx; this.tS = G.texture(this.scr, { clamp: true }); this.tK = G.texture(this.kb, { clamp: true });
      const n = M.qrot(tip, [0, 1, 0]); this.qS = { tex: this.tS, pos: P(C.screen), right: M.qrot(q, [1, 0, 0]), up: [0, 1, 0], w: C.sw, h: C.sh, wall: 1 }; this.qK = { tex: this.tK, pos: M.addScaled(this.o, n, 0.0142), right: M.qrot(tip, [1, 0, 0]), up: M.qrot(tip, [0, 0, -1]), w: C.w, h: C.d, wall: 1 };
    }
    get me() { return this.app.me_; }
    say(t, c = AMB) { this.msg = t; this.msgC = c; this.msgT = this.t + 4; this.dirty = true; }
    // finger tips: a key goes down when one passes through its top, and has to come up before it counts again
    update(dt, tips, now) {
      this.t += dt; const L = this.app.loco.headW, near = M.dist(L, this.at) < 2.2; if (near) for (let i = 0; i < 2; i++) { let hit = null; for (const p of tips[i] || []) { const d = M.qrot(this.iq, M.sub(p, this.o)), x = d[0] + this.C.w / 2, z = d[2] + this.C.d / 2, y = d[1] - 0.014; if (x < -0.01 || x > this.C.w + 0.01 || z < -0.01 || z > this.C.d + 0.01 || y < -0.09) continue; const k = this.C.keys.find((k) => x >= k.x && x < k.x + k.w && z >= k.z && z < k.z + k.d); if (k && y < (this.down[i] ? 0.022 : 0.006)) { hit = k; if (k === this.down[i]) break; } } if (hit && !this.down[i] && this.t - (this.upT || 0) > 0.05) { this.press(hit.t, i, hit); this.down[i] = hit; } else if (!hit && this.down[i]) { this.down[i] = null; this.upT = this.t; } }
      const want = this.down[0] || this.down[1]; if (want !== this.lit) { this.lit = want; this.keys(); this.app.gfx.update(this.tK, this.kb); } if (this.msg && this.t > this.msgT) { this.msg = ''; this.dirty = true; }
      // redrawn only when something on it has changed; the cursor blinks while somebody stands at it
      this.next -= dt; if (this.next <= 0 || this.dirty) { this.next = near && this.page === 'MIC' ? 0.12 : 0.45; const far = M.dist(L, this.at) > 9, N = this.app.net, sig = far ? this.sig : [this.page, this.me.ambers || 0, N && N.mode, N && N.code, N && N.list.size, near ? Math.floor(this.t * 2.2) % 2 : 0, near && this.page === 'MIC' ? this.t : 0, N && N.on ? this.friends().map((f) => f.name + (f.muted ? 1 : 0)).join() : ''].join('|'); if (this.dirty || sig !== this.sig) { this.sig = sig; this.dirty = false; this.draw(); this.app.gfx.update(this.tS, this.scr); } }
    }
    press(k, hand, key) {
      const A = this.app, me = this.me, N = A.net; A.pulse(hand, 0.5, 25); A.at('key', M.add(this.o, M.qrot(this.tip, [key.x + key.w / 2 - this.C.w / 2, 0.02, key.z + key.d / 2 - this.C.d / 2])), 0.9, 0.94 + Math.random() * 0.12); this.dirty = true;
      if (PAGES.includes(k)) { this.page = k; this.buf = ''; this.code = null; this.msg = ''; return; } const ch = k === 'SPACE' ? ' ' : k;
      if (this.page === 'NAME') { if (k === 'DEL') this.buf = this.buf.slice(0, -1); else if (k === 'ENTER') { const n = V.cleanName(this.buf); if (!n) return this.say('TYPE A NAME FIRST', RED); me.name = n; A.saveMe(); this.buf = ''; this.say('HELLO, ' + n, HOT); } else if (this.buf.length < 12) this.buf += ch; }
      else if (this.page === 'ROOM') { if (k === 'DEL') this.buf = this.buf.slice(0, -1); else if (k === 'ENTER') { const r = this.buf.replace(/[^A-Z0-9]/g, ''); if (r) { this.buf = ''; me.room = r; A.saveMe(); if (N.on && N.code.toUpperCase() === r) return this.say('YOU ARE ALREADY IN IT'); this.say('JOINING ' + r + '...', HOT); N.join(r); } else if (N.on) { me.room = ''; A.saveMe(); N.leave(); this.say('YOU LEFT THE ROOM'); } else this.say('TYPE A CODE FIRST', RED); } else if (this.buf.length < 12 && ch !== ' ' && ch !== '-') this.buf += ch; }
      else if (this.page === 'MIC') { if (k === 'ENTER' || k === 'SPACE') { const on = !A.talk.on; A.talk.set(on).then((ok) => { this.say(ok === 'on' ? 'MICROPHONE ON' : ok === 'off' ? 'MICROPHONE OFF' : ok === 'none' ? 'NO MICROPHONE FOUND' : 'ALLOW THE MIC ON THE PAGE FIRST', ok === 'on' || ok === 'off' ? HOT : RED); }); } else if (/^[0-9]$/.test(k)) { const f = this.friends()[(+k + 9) % 10]; if (f) { f.muted = !f.muted; this.say((f.muted ? 'MUTED ' : 'UNMUTED ') + (f.name || 'APE')); } } }
      else if (this.page === 'COLOR') { if (/^[0-9]$/.test(k)) { this.code = (this.code && this.code.length < 3 ? this.code : []).concat(+k); if (this.code.length === 3) { me.code = this.code; this.code = null; A.saveMe(); A.paint(); this.say('COLOUR SAVED', HOT); } } else if (k === 'DEL') this.code = this.code && this.code.length > 1 ? this.code.slice(0, -1) : null; else if (k !== 'ENTER') this.say('NUMBERS ONLY: 0 TO 9', RED); }
    }
    friends() { return [...this.app.net.list.values()].filter((f) => f.known).sort((a, b) => a.since - b.since); }
    draw() {
      const x = this.scr.getContext('2d'), A = this.app, me = this.me, N = A.net, F = N ? this.friends() : []; x.fillStyle = '#04120a'; x.fillRect(0, 0, W, H); const T = (t, px, py, s, c = GRN, al = 'left', w) => { x.font = `700 ${s}px "Courier New", ui-monospace, monospace`; x.textAlign = al; x.textBaseline = 'alphabetic'; x.fillStyle = c; x.fillText(t, px, py, w); }, caret = Math.floor(this.t * 2.2) % 2 ? '_' : ' ';
      // tabs
      PAGES.forEach((p, i) => { const on = p === this.page, a = 34 + i * 176; x.fillStyle = on ? GRN : '#0b2a18'; x.fillRect(a, 30, 164, 50); T(p, a + 82, 65, 30, on ? '#03150a' : DIM, 'center'); });
      const status = !N || N.mode === 'solo' ? 'NOT IN A ROOM' : N.mode === 'joining' ? 'CONNECTING...' : N.mode === 'failed' ? 'NO CONNECTION' : N.mode === 'full' ? 'THAT ROOM IS FULL' : 'ROOM ' + N.code.toUpperCase(), n = 1 + F.length;
      if (this.page === 'NAME') { T('YOUR NAME', 40, 150, 30, DIM); T(me.name || 'NO NAME YET', 40, 205, 50, HOT); T('TYPE A NEW ONE', 40, 290, 30, DIM); x.strokeStyle = DIM; x.lineWidth = 3; x.strokeRect(40, 312, 688, 78); T(this.buf + caret, 60, 368, 50); T('ENTER SAVES IT', 40, 440, 28, DIM); T((me.ambers || 0) + ' AMBERS', 728, 150, 30, AMB, 'right'); }
      else if (this.page === 'ROOM') { T(status, 40, 140, 36, N && (N.mode === 'failed' || N.mode === 'full') ? RED : HOT); T(`${n} ${n === 1 ? 'PLAYER' : 'PLAYERS'}  +  ${Math.max(0, V.FULL - n)} BOTS`, 40, 182, 28, GRN); T('ROOM CODE', 40, 238, 28, DIM); x.strokeStyle = DIM; x.lineWidth = 3; x.strokeRect(40, 254, 688, 70); T(this.buf + caret, 60, 306, 46); T(N && N.on ? 'ENTER ON ITS OWN LEAVES THE ROOM' : 'SAME CODE = SAME ROOM. UP TO 20 PLAYERS', 40, 362, 25, DIM, 'left', 690); const L = [me.name || 'YOU', ...F.map((f) => f.name || 'APE')]; for (let i = 0; i < Math.min(12, L.length); i++) T(L[i], 40 + (i % 3) * 236, 408 + ((i / 3) | 0) * 30, 24, i ? GRN : HOT, 'left', 224); if (L.length > 12) T('+' + (L.length - 12) + ' MORE', 512, 528, 22, DIM); }
      else if (this.page === 'MIC') { const K = A.talk, on = K && K.on; T('MICROPHONE', 40, 146, 30, DIM); T(on ? 'ON' : 'OFF', 280, 148, 44, on ? HOT : RED); T(on ? 'ENTER TURNS IT OFF' : 'ENTER TURNS IT ON', 420, 146, 26, DIM); x.strokeStyle = DIM; x.lineWidth = 3; x.strokeRect(40, 172, 688, 44); const l = K ? K.level : 0; for (let i = 0; i < 32; i++) { x.fillStyle = i / 32 < l ? (i > 26 ? RED : i > 20 ? AMB : GRN) : '#0b2a18'; x.fillRect(48 + i * 21.1, 180, 17, 28); } T(F.length ? 'PRESS A NUMBER TO MUTE SOMEONE' : 'OTHERS HEAR YOU WHEN YOU ARE CLOSE', 40, 264, 26, DIM, 'left', 690); F.slice(0, 10).forEach((f, i) => { const a = 40 + (i & 1) * 350, b = 308 + (i >> 1) * 40; T(`${(i + 1) % 10} ${f.name || 'APE'}`, a, b, 28, f.muted ? DIM : GRN, 'left', 260); if (f.muted) T('MUTED', a + 330, b, 22, RED, 'right'); }); }
      else { const c = this.code || me.code, show = [0, 1, 2].map((i) => (this.code ? (c[i] === undefined ? '_' : c[i]) : me.code[i])); T('COLOUR CODE', 40, 146, 30, DIM); T('RED   GREEN   BLUE', 40, 196, 28, DIM); show.forEach((v, i) => { x.strokeStyle = i === (this.code ? this.code.length : -1) ? HOT : DIM; x.lineWidth = 4; x.strokeRect(40 + i * 138, 214, 118, 128); T(String(v), 99 + i * 138, 310, 92, [RED, GRN, '#7db4ff'][i], 'center'); }); const f = V.furOf(show.map((v) => (v === '_' ? 0 : +v))).map((v) => Math.round((0.75 * v + 0.10) * 255)); x.fillStyle = `rgb(${f})`; x.fillRect(480, 122, 248, 220); x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 420; i++) { const a = 480 + ((i * 97) % 246), b = 122 + ((i * 61) % 196); x.fillRect(a, b, 1.6, 9 + (i % 13)); } T('TYPE THREE NUMBERS, 0 TO 9', 40, 398, 28, DIM); T('900 RED   090 GREEN   999 WHITE', 40, 440, 26, DIM); }
      if (this.msg) { x.fillStyle = '#04120a'; x.fillRect(30, 466, 708, 50); T(this.msg, 40, 502, 32, this.msgC, 'left', 690); } T(status === 'NOT IN A ROOM' ? 'GORA' : status, 40, 552, 22, DIM); T(`${(N && N.link && N.link.info ? N.link.info().direct : 0) || 0} DIRECT`, 728, 552, 22, N && N.on && N.link.kind === 'relay' ? DIM : '#04120a', 'right');
      // glass: lines, a soft corner shadow and a sheen
      if (!this.glass) { const c = (this.glass = V.canvas(W, H)), x = c.getContext('2d'); x.fillStyle = 'rgba(0,0,0,.20)'; for (let y = 0; y < H; y += 4) x.fillRect(0, y, W, 1.6); const g = x.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.80); g.addColorStop(0, 'rgba(10,60,30,.10)'); g.addColorStop(1, 'rgba(0,0,0,.62)'); x.fillStyle = g; x.fillRect(0, 0, W, H); const s = x.createLinearGradient(0, 0, W * 0.8, H); s.addColorStop(0, 'rgba(255,255,255,.07)'); s.addColorStop(0.35, 'rgba(255,255,255,0)'); x.fillStyle = s; x.fillRect(0, 0, W, H); }
      x.drawImage(this.glass, 0, 0);
    }
    keys() { const x = this.kb.getContext('2d'), S = 1200 / this.C.w; x.clearRect(0, 0, 1200, 500); for (const k of this.C.keys) { const a = k.x * S, b = k.z * S, w = k.w * S, h = k.d * S, on = k === this.lit; if (on) { x.fillStyle = 'rgba(255,214,120,.55)'; x.fillRect(a + 7, b + 7, w - 14, h - 14); } x.fillStyle = k.big ? '#f4f1e2' : k.t === 'ENTER' ? '#eafbea' : '#26251f'; x.textAlign = 'center'; x.textBaseline = 'middle'; const big = k.t.length === 1; x.font = `700 ${big ? 50 : 34}px Overpass, Arial, sans-serif`; x.fillText(k.t, a + w / 2, b + h / 2 + 3); } }
    quads(at) { return M.dist(at, this.at) < 14 ? [this.qS, this.qK] : []; }
  }
  V.Computer = Computer;
})(globalThis.V || (globalThis.V = {}));

// ===== sound.js =====
// Every sound in the game. Only files the player supplied: here is which one plays where, and how loud.
// Sound comes from where it happens, is dulled by walls, and starts the instant something touches.
(function (V) {
  'use strict';
  const M = V.m, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0];
  const FILES = {
    // what a hand, or anything else, hits
    grass: 'Grass.mp3', grass2: 'Grass_Hit_Sound.mp3', wood: 'Wood_Hit.mp3', wood2: 'wood_hit_sound_2.mp3', stone: 'ConcreteStone_Hit.mp3', stone2: 'poolrooms_hit_sound.mp3', metal: 'Metal_Hit.mp3', duct: 'Level_2_hit_sound.mp3', glass: 'glass_hit_sound_2.mp3', glass2: 'glass_hit_sound.mp3', plastic: 'plastic_hit_sound.mp3', fabric: 'Fabric_Hit_Sound.mp3',
    // monsters
    step: 'Monster_Step.mp3', stomp: 'Angler_Step.mp3', slap: 'Mimic_Footstep.mp3', growl1: 'MutAmb1.mp3', growl2: 'MutAmb2.mp3', growl3: 'MutAmb3.mp3', screech: 'Mimic_Untransform.mp3', kill: 'Monster_Kill.mp3', punch: 'Punch.mp3', whoosh: 'Throw.mp3', crumble: 'Wall_Break.mp3',
    // flesh and blood
    rip: 'Monster_Rip-off_Limb.mp3', wet: 'BloodWound.mp3', limb: 'Limb_comes_off.mp3', slice: 'Slice.mp3', drip: 'liquid_hit_ground.mp3',
    key: 'keyboard_key_tap.mp3', grab: 'Grab.mp3', crack: 'Bone_Crack.mp3',
    // Be the Monster: from GORA Hunt, GORA Gore Playground and Vorm. cv, sv, uv, lv: what each monster says when five are left, and when it is the last one
    vote: 'vote.mp3', rstart: 'roundstart.mp3', roundend: 'Round_End.mp3', win: 'Win_Round.mp3', reveal: 'Angler_use_ability.mp3', splash: 'splash.mp3', cv5: 'cv5_left.mp3', cv1: 'cv1_left.mp3', sv5: 'sv5_left.mp3', sv1: 'sv1_left.mp3', uv5: 'uv5_left.mp3', uv1: 'uv1_left.mp3', lv5: 'lv5_left.mp3', lv1: 'lv1_left.mp3',
    // mining and trading
    mine: 'hitmine_ore.mp3', buy: 'buy_item.mp3', sell: 'sell.mp3', recycle: 'recycle.mp3', pickup: 'grab_item.mp3', stash: 'Puttake_out_item_in_back.mp3', egg: 'egg_crack.mp3', hiss: 'Dynamite_hiss.mp3', boom: 'boom.mp3',
  };
  const HITS = ['grass', 'grass2', 'wood', 'wood2', 'stone', 'stone2', 'metal', 'duct', 'glass', 'glass2', 'plastic', 'fabric', 'drip', 'key', 'slap', 'punch', 'mine', 'buy', 'sell', 'recycle', 'pickup', 'stash', 'egg', 'hiss', 'crack', 'vote', 'rstart', 'roundend', 'win', 'reveal', 'splash', 'cv5', 'cv1', 'sv5', 'sv1', 'uv5', 'uv1', 'lv5', 'lv1']; // brought to one loudness, whatever the recording
  const CHEAP = ['drip', 'fabric', 'stone2', 'grass', 'grass2', 'slice']; // small and many: placed simply
  // what the stand-ins say, and when
  const SAY = {
    spot: ['What_is_that', 'No', 'oh', 'wait_what'], heard: ['did_you_hear_that', 'what_was_that'], hi: ['Hello', 'Hey'], come: ['follow_me', 'lets_go', 'over_here'], wait: ['Wait_for_me_guys', 'Where_are_you', 'Im_coming'],
    eerie: ['i_dont_like_it_here', 'I_dont_want_to'], body: ['What', 'Thats_crazy', 'dont_touch_that_thing'], fine: ['Im_fine', 'Yeah'],
  };
  const LINES = [...new Set(Object.values(SAY).flat())]; for (const l of LINES) FILES['say:' + l] = l + '.mp3';
  const MUSIC = { lobby: ['Lobby_Music.mp3', 32000, 0.20], halls: ['Facility_Music.mp3', 16000, 0.24], chase: ['Chase_Music.mp3', 24000, 0.17], last1: ['Last_Survivor_1.mp3', 22050, 0.24], last2: ['Last_Survivor_2.mp3', 22050, 0.24], last3: ['Last_Survivor_3.mp3', 22050, 0.24] }; // file, how finely to unpack it, loudness
  const VOICE = { Stalker: ['growl1', 1], Crawler: ['growl3', 0.86], Hollow: ['growl2', 0.92], Echo: ['screech', 1] };

  class Sound {
    constructor(app) {
      this.app = app; this.S = app.S; this.bytes = {}; this.buf = {}; this.n = 0; this.moving = []; this.talkers = []; this.tracks = {}; this.quietT = 0; this.dripT = 0; this.leakT = 4; this.thudT = 0; this.zoneT = 0; this.beasts = [];
      app.sounds = this.buf; app.voices = 0; app.audio = () => this.wake(); app.at = (...a) => this.at(...a); app.play = (...a) => this.play(...a); app.tap = (t) => this.tap(t); app.goreSound = (...a) => this.gore(...a);
      app.steps = { step: (m, p, v) => { if (app.vr && m.near < 34) this.at(m.o.foot || 'step', p, M.clamp(0.35 + v * 0.13, 0.35, 1) * (m.o.scale > 1.1 ? 1.15 : 1) * (m.o.foot ? 0.8 : 1), m.o.step * rnd(0.94, 1.06), 0, m.o.foot === 'stomp' ? 0.7 : 0); } };
      app.apeStep = (a, p, v) => { if (!app.vr || M.dist(p, app.loco.headW) > 13 || app.voices > 12) return; this.at(this.kind(app.world.groundKind(p[0], p[2]), v * 0.4, p), p, M.clamp(0.07 + v * 0.05, 0.05, 0.3), rnd(0.95, 1.15)); };
      app.splat = (x, y, z, size, sp) => this.splat(x, y, z, size, sp); app.thud = (p, v, m) => this.thud(p, v, m);
    }
    // V.PACK: all the short ones in one file, and where in it each of them is (the version for GitHub)
    load() { const P = V.PACK, get = (f) => fetch(f).then((r) => (r.ok ? r.arrayBuffer() : null)), all = P && get('sounds.bin').catch(() => null); return Promise.all(Object.keys(FILES).map((k) => { const at = P && P[FILES[k]]; return (at ? all.then((b) => b && b.slice(at[0], at[0] + at[1])) : get(FILES[k])).then((b) => { this.bytes[k] = b; }).catch(() => {}); })).then(() => { this.loadMusic(); }); }
    // the long ones come afterwards, so nobody waits for them
    loadMusic() { for (const k in MUSIC) fetch(MUSIC[k][0]).then((r) => (r.ok ? r.arrayBuffer() : null)).then((b) => { if (!b) return; this.tracks[k] = { bytes: b, want: 0 }; if (this.ctx && !k.startsWith('last')) this.unpack(k); }).catch(() => {}); }
    unpack(k) { const t = this.tracks[k], O = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!t || !t.bytes) return; const b = t.bytes; t.bytes = null; let c = this.ctx; try { c = new O(1, 1, MUSIC[k][1]); } catch (e) {} c.decodeAudioData(b).then((d) => { t.buf = d; }).catch(() => {}); }

    // the first press of anything wakes the sound up
    wake() {
      const app = this.app; if (!this.ctx) {
        const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const x = (this.ctx = app.ctx = new C()), m = (app.master = x.createGain()); m.gain.value = this.S.vol; const sp = x.createChannelSplitter(2), mg = x.createChannelMerger(2); m.channelCount = 2; m.channelCountMode = 'explicit'; m.connect(sp);
        app.ears = [0, 1].map((i) => { const f = x.createBiquadFilter(), g = x.createGain(); f.type = 'lowpass'; f.frequency.value = 22000; sp.connect(f, i); f.connect(g); g.connect(mg, 0, i); return { f, g }; }); const lim = (this.limit = x.createDynamicsCompressor()); lim.threshold.value = -9; lim.knee.value = 6; lim.ratio.value = 14; lim.attack.value = 0.002; lim.release.value = 0.18; mg.connect(lim).connect(x.destination); // everything at once must not crackle
        this.deaf(); this.music = x.createGain(); this.music.gain.value = this.S.music; this.music.connect(m);
        for (const k in FILES) if (this.bytes[k]) x.decodeAudioData(this.bytes[k].slice(0)).then((b) => this.measure(k, b)).catch(() => {}); for (const k in this.tracks) if (!k.startsWith('last')) this.unpack(k);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); if (app.talk && app.talk.mic && app.talk.mic.state === 'suspended') app.talk.mic.resume().catch(() => {});
    }
    settings() { if (this.ctx) { this.app.master.gain.value = this.S.vol; this.music.gain.value = this.S.music; } }
    // where the silence at the front ends, how loud the recording is, and for speech how loud it is from moment to moment
    measure(k, b) {
      const d = b.getChannelData(0), n = d.length, R = b.sampleRate; let pk = 0; for (let i = 0; i < n; i++) { const v = Math.abs(d[i]); if (v > pk) pk = v; } let s = 0; while (s < n && Math.abs(d[s]) < pk * 0.05) s++; b.skip = Math.max(0, s / R - 0.003); if (k === 'punch') b.skip += 0.085; // the blow itself, not the swing
      const w = Math.round(R * 0.04); let top = 0; const env = []; for (let i = 0; i + w <= n; i += w >> 1) { let e = 0; for (let j = 0; j < w; j += 2) e += d[i + j] * d[i + j]; e = Math.sqrt((2 * e) / w); env.push(e); if (e > top) top = e; } b.lift = 1; const say = k.startsWith('say:'); if (say || HITS.includes(k) || k.startsWith('growl') || k === 'screech') b.lift = M.clamp((say ? 0.30 : k.startsWith('growl') ? 0.62 : 0.36) / (top || 1), 0.3, 7); if (say) b.env = env.map((e) => e / (top || 1)); this.buf[k] = b;
    }
    // an ear that is gone hears next to nothing
    deaf() { const { ears, me } = this.app; if (!ears || !me) return; for (let i = 0; i < 2; i++) { const off = me.st[16 + i] === 2; ears[i].f.frequency.value = off ? 380 : 22000; ears[i].g.gain.value = off ? 0.32 : 1; } }
    listen(p, q) { const l = this.ctx && this.ctx.listener; if (!l) return; const f = M.qrot(q, [0, 0, -1]), u = M.qrot(q, [0, 1, 0]); if (l.positionX) { l.positionX.value = p[0]; l.positionY.value = p[1]; l.positionZ.value = p[2]; l.forwardX.value = f[0]; l.forwardY.value = f[1]; l.forwardZ.value = f[2]; l.upX.value = u[0]; l.upY.value = u[1]; l.upZ.value = u[2]; } else { l.setPosition(...p); l.setOrientation(...f, ...u); } }

    source(name, gain, rate = 1, from = 0, len) { const b = this.buf[name], x = this.ctx, app = this.app; if (!b || !x) return null; const s = x.createBufferSource(), g = x.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = gain * b.lift; s.connect(g); app.voices++; g.src = s; s.onended = () => { app.voices--; g.over = true; if (g.done) g.done(); }; const at = from || b.skip; if (len) { s.start(0, at, len); const e = x.currentTime + len / rate; g.gain.setValueAtTime(g.gain.value, Math.max(x.currentTime, e - 0.06)); g.gain.linearRampToValueAtTime(0, e); } else s.start(0, at); return g; }
    play(name, gain, rate) { const g = this.source(name, gain, rate); if (g) g.connect(this.app.master); return g; }
    // o: {ref: how near counts as right beside you, follow: () => where it is now, cut: dulled to this}
    at(name, p, gain, rate, from, len, o) {
      if (!this.ctx) return null; const g = this.source(name, gain, rate, from, len); if (!g) return null; const x = this.ctx, n = x.createPanner(), f = x.createBiquadFilter(), W = this.app.world; n.panningModel = CHEAP.includes(name) ? 'equalpower' : 'HRTF'; n.distanceModel = 'inverse'; n.refDistance = (o && o.ref) || 2.2; n.rolloffFactor = 1.25; n.maxDistance = 90; this.put(n, p);
      const L = this.app.loco.headW, wall = () => { const q = g.where || p; f.frequency.value = Math.min((o && o.cut) || 22000, M.dist(q, L) < 40 && W.sees([q[0], Math.max(0.5, Math.min(1.2, q[1] + 0.3)), q[2]], this.app.loco.headW) ? 16000 : 850); }; f.type = 'lowpass'; wall(); g.connect(f).connect(n).connect(this.app.master); if (o && o.follow) this.moving.push({ g, n, wall, follow: o.follow, t: 0 }); return g; // muffled through walls
    }
    put(n, p) { if (n.positionX) { n.positionX.value = p[0]; n.positionY.value = p[1]; n.positionZ.value = p[2]; } else n.setPosition(...p); }

    // ---------- things being hit
    kind(k, speed, p) { if (k === 'wood') return Math.random() < 0.5 ? 'wood' : 'wood2'; if (k === 'grass') return Math.random() < 0.5 ? 'grass' : 'grass2'; if (k === 'stone') return speed < 1.1 ? 'stone2' : 'stone'; if (k === 'water') return 'splash'; if (k === 'glass') return speed < 1.6 ? 'glass2' : 'glass'; if (k === 'metal' && p && this.app.world.zone(p) === 'vent') return 'duct'; return k; }
    tap(t) {
      const app = this.app, k = Math.min(1, 0.22 + t.speed / 4.5), S = this.S; app.lastTap = t; app.taps = (app.taps || 0) + 1; const p = app.pads && app.pads[t.hand], h = p && ((p.hapticActuators && p.hapticActuators[0]) || p.vibrationActuator);
      if (h && S.buzz > 0) try { h.pulse ? h.pulse(k * S.buzz, 25) : h.playEffect('dual-rumble', { duration: 25, strongMagnitude: k * S.buzz, weakMagnitude: k * S.buzz }); } catch (e) {}
      const g = this.source(this.kind(t.kind, t.speed, t.pos), k * 0.8, rnd(0.94, 1.06)); if (!g) return; if (this.ctx.createStereoPanner) { const n = this.ctx.createStereoPanner(); n.pan.value = t.hand ? 0.4 : -0.4; g.connect(n).connect(app.master); } else g.connect(app.master);
    }
    // a drop of blood lands. Many land at once: a few are heard, the big and the near ones first
    splat(x, y, z, size, sp) { if (this.dripT > 0 || !this.ctx || this.app.voices > 14) return; const L = this.app.loco.headW, d = Math.hypot(x - L[0], y - L[1], z - L[2]); if (d > 7 || Math.random() > size * 26) return; this.dripT = rnd(0.05, 0.16); this.at('drip', [x, y, z], M.clamp(size * 7, 0.07, 0.4) * M.clamp(0.5 + sp * 0.12, 0.5, 1), rnd(0.8, 1.35) * M.clamp(1.2 - size * 4, 0.7, 1.2)); }
    // part of a limp body meets the floor
    thud(p, v, m) { if (this.thudT > 0 || !this.ctx || M.dist(p, this.app.loco.headW) > 15) return; this.thudT = 0.07; const k = M.clamp((v - 0.8) / 5, 0.06, 1) * M.clamp(0.35 + m * 0.09, 0.4, 1.1); this.at('fabric', p, k, rnd(0.78, 0.95) * (m > 4 ? 0.8 : 1)); if (v > 3.5 && m > 4) this.at('stone', p, k * 0.35, 0.7, 0, 0.3); }
    // flesh: opening, tearing off, spine bones popping out one by one, organs coming loose
    gore(kind, p, x) {
      const app = this.app; if (app.voices > 18) return; if (kind === 'open') app.at('wet', p, x ? 0.75 : 0.45, rnd(x ? 0.85 : 1.1, x ? 1 : 1.35)); else if (kind === 'big') { app.at('rip', p, 1, rnd(0.92, 1.05), 0, 2.7); app.at('wet', p, 0.7, 0.75); app.at('crack', p, 0.95, rnd(0.78, 0.92)); }
      else if (kind === 'limb') { const small = x >= 8 && x !== 15; app.at('limb', p, small ? 0.5 : 0.95, small ? rnd(1.3, 1.6) : rnd(0.92, 1.1)); if (small) { app.at('slice', p, 0.35, rnd(1.15, 1.4), 0, 0.4); if (x < 14) app.at('crack', p, 0.35, rnd(1.35, 1.6)); } else { app.at('wet', p, 0.5, rnd(0.9, 1.1)); app.at('crack', p, 0.8, rnd(0.95, 1.12)); } } else if (kind === 'pop') { const i = rnd(0.01, 0.7); app.at('limb', p, 0.55, 0.8 + (x || 0) * 0.7, i, 0.16); for (const h of app.hold.on_(app.lastPop || null)) app.pulse(h, 0.7, 25); } else if (kind === 'organ') app.at('wet', p, 0.7, rnd(0.7, 0.9));
    }

    // ---------- every frame
    update(dt) {
      if (!this.ctx || !this.app.vr) return; const app = this.app, L = app.loco.headW; this.dripT -= dt; this.thudT -= dt;
      this.moving = this.moving.filter((q) => { if (q.g.over) return false; const p = q.follow(); if (!p) { try { q.g.src.stop(); } catch (e) {} return false; } q.g.where = p; this.put(q.n, p); if ((q.t -= dt) <= 0) { q.t = 0.25; q.wall(); } return true; });
      app.monsters.forEach((m, i) => this.beast(m, i, dt)); this.speech(dt);
      // water finds its way in: now and then a drip somewhere in the dark
      this.leakT -= dt; if (this.leakT <= 0) { const z = app.world.zone(L); this.leakT = z === 'pipe works' ? rnd(0.8, 3) : rnd(3, 11); if (z !== 'lobby') { const a = rnd(0, 6.283), r = rnd(4, 12), x = L[0] + Math.sin(a) * r, q = L[2] + Math.cos(a) * r; if (x > 1 && q > 1 && x < V.MAP.W - 1 && q < V.MAP.D - 1 && app.world.navA[app.world.at(x, q)] && app.world.groundKind(x, q) === 'stone' && app.world.zone([x, 0.5, q]) !== 'lobby') this.at('drip', [x, 0.05, q], rnd(0.25, 0.6), rnd(0.65, 1.05)); } }
      this.zoneT -= dt; if (this.zoneT <= 0) { this.zoneT = 0.2; this.mood(); }
    }
    // each of them has a voice: far off while it wanders, right behind you when it is not
    beast(m, i, dt) {
      if (m.out || m.rider || (m.rode && !m.seek)) return;
      const app = this.app, B = this.beasts[i] || (this.beasts[i] = { s: m.state, t: rnd(5, 20), cool: 0 }), was = B.s, s = m.state; B.t -= dt; B.cool -= dt; B.s = s; if (m.busy) { B.t = Math.max(B.t, 4); return; } const [name, rate] = VOICE[m.name], d = m.near === undefined ? 99 : m.near, mouth = () => [m.p[0], m.eyeY || 1.4, m.p[2]];
      const call = (gain, ref, r = rate, len) => { B.cool = 2.5; return this.at(name, mouth(), gain, r * rnd(0.95, 1.05), 0, len, { ref, follow: () => (m.busy ? null : mouth()) }); };
      if (s !== was && (s === 'stare' || (s === 'chase' && was !== 'stare')) && B.cool <= 0) { if (d < 36) call(1, 4); B.t = rnd(5, 9); return; }
      B.far = (B.far || 0) - dt; if (m.name === 'Echo' && this.echoed) { this.echoed = false; B.far = rnd(45, 80); call(0.85, 9); return; } if (m.name === 'Echo' && s === 'search' && was === 'roam' && B.far <= 0) { B.far = rnd(45, 80); call(0.55, 6); return; } // it has heard something: so does the whole building
      if (B.t > 0) return; if (s === 'chase') { B.t = rnd(5, 10); if (d < 32) call(0.8, 3.4); } else { B.t = s === 'roam' ? rnd(18, 40) : rnd(9, 16); if (d < 26) m.name === 'Echo' ? this.at('growl2', mouth(), 0.4, 1.35 * rnd(0.95, 1.05), 0, 0, { ref: 2.4, follow: mouth }) : call(0.42, 2.4, rate * 0.95); }
    }
    // what plays behind it all: the lobby, the halls, or something coming for you
    mood() {
      const app = this.app, R = app.round, z = app.world.zone(app.loco.headW), hot = !!(app.attack && app.attack.m) || app.monsters.some((m) => (m.state === 'chase' || m.state === 'stare') && m.quarry && !m.quarry.who && m.near < 26 && !m.busy); this.hot = hot; const last = R.on && R.ph === 'hunt' && R.count(0) === 1 && R.L.length > 2 ? V.LASTSONG[R.M[0] ? R.M[0][2] : 'Stalker'] : null;
      const want = { lobby: z === 'lobby' && !hot ? 1 : 0, halls: z === 'lobby' ? 0 : hot ? 0.25 : z === 'safe room' ? 0.45 : 1, chase: hot ? 1 : 0 };
      want.last1 = want.last2 = want.last3 = 0; if (R.on && R.ph === 'hunt' && R.count(0) < 6) { const k = V.LASTSONG[R.M[0] ? R.M[0][2] : 'Stalker']; if (this.tracks[k] && this.tracks[k].bytes) this.unpack(k); } if (R.on) { const away = R.where !== 'lobby' && R.role !== 'none'; want.lobby = away || last ? 0 : 1; want.halls = away && !last ? (hot ? 0.25 : R.ph === 'hide' ? 0.7 : 1) : 0; want.chase = last ? 0 : want.chase; if (last) want[last] = away ? 1 : 0.6; }
      for (const k in want) { const t = this.tracks[k]; if (t && t.bytes && want[k]) this.unpack(k); if (!t || !t.buf) continue; const w = want[k] * MUSIC[k][2]; if (!t.g) { if (!w) continue; t.g = this.ctx.createGain(); t.g.gain.value = 0; t.g.connect(this.music); } if (w && !t.src) { t.src = this.ctx.createBufferSource(); t.src.buffer = t.buf; t.src.loop = true; t.src.connect(t.g); t.src.start(0, k === 'chase' ? rnd(0, t.buf.duration * 0.8) : 0); } if (t.want === w) { if (!w && t.src && this.ctx.currentTime - t.since > 9) { try { t.src.stop(); } catch (e) {} t.src = null; } continue; } t.want = w; t.since = this.ctx.currentTime; t.g.gain.setTargetAtTime(w, this.ctx.currentTime, k === 'chase' ? (w ? 0.25 : 1.2) : 0.8); }
    }
    stopMusic() { for (const k in this.tracks) { const t = this.tracks[k]; if (t.src) { try { t.src.stop(); } catch (e) {} t.src = null; } if (t.g) { t.g.gain.cancelScheduledValues(0); t.g.gain.value = 0; } t.want = 0; } }

    // ---------- the stand-ins talk
    // a: which one, why: one of the lists above. Not too often, and only when somebody is there to hear it
    chat(a, why, chance = 1) {
      const app = this.app, now = app.mind.t, urgent = why === 'spot'; if (a.dead || a.far || a.body.st[0] || a.body.st[14] || a.state === 'caught' || Math.random() > chance || now < (a.sayT || 0) - (urgent ? 7 : 0) || now < this.quietT - (urgent ? 1.6 : 0)) return; if (!app.apes.humans().some((h) => M.dist(h.p, a.p) < 17)) return;
      let l = pick(SAY[why]); if (l === a.said) l = pick(SAY[why]); a.said = l; a.sayT = now + rnd(9, 22); this.quietT = now + rnd(1.8, 4.5); const i = LINES.indexOf(l); this.speak(a, i); app.tell('say', a, i);
    }
    speak(a, i) {
      const l = LINES[i], b = l && this.buf['say:' + l]; if (!b || !this.app.vr || M.dist(a.p, this.app.loco.headW) > 24) return; this.hush(a); const rate = 0.88 + ((a.name || 'x').split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 100) / 350, g = this.at('say:' + l, a.head || a.p, 1, rate, 0, 0, { ref: 2.6, cut: a.body.st[15] === 2 ? 430 : 0, follow: () => a.head || a.p }); if (!g) return; a.talk = { g, t: this.ctx.currentTime, rate, b }; this.talkers.push(a);
    }
    hush(a) { if (a.talk) { try { a.talk.g.src.stop(); } catch (e) {} a.talk = null; a.loud = 0; } }
    speech() { this.talkers = this.talkers.filter((a) => { const k = a.talk; if (!k) return false; if (k.g.over || a.dead || a.state === 'caught' || a.body.gone || a.body.st[0]) { this.hush(a); a.loud = 0; return false; } a.loud = k.b.env[Math.floor(((this.ctx.currentTime - k.t) * k.rate + k.b.skip) / 0.02)] || 0; return true; }); }
  }
  V.Sound = Sound; V.SOUNDFILES = [...Object.values(FILES), ...Object.values(MUSIC).map((m) => m[0])];
})(globalThis.V || (globalThis.V = {}));

// ===== main.js =====
// GORA: loading, getting into VR, controllers, sounds, the hunt, what is left of you, and the frame loop.
(function (V) {
  'use strict';
  const M = V.m, $ = (i) => document.getElementById(i), KEY = 'redwood.settings'; // settings key from before the game had its name, kept so nobody loses theirs
  const S = { height: 0, arm: 1, tilt: 0, turn: 'snap', vol: 0.8, music: 0.7, buzz: 0.75 };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); delete S.mon; } catch (e) {}
  const app = (V.app = { S, others: [], vr: null, finder: new V.HeightFinder(), bytes: {}, sounds: {}, headL: [0, 1.5, 0], headQL: [0, 0, 0, 1] });

  // ---------- who you are: name, colour code and room, kept for next time
  app.me_ = { name: '', code: null, room: '' }; try { Object.assign(app.me_, JSON.parse(localStorage.getItem('gora.me') || '{}')); } catch (e) {}
  app.me_.name = V.cleanName(app.me_.name) || 'APE ' + (100 + ((Math.random() * 900) | 0)); if (!Array.isArray(app.me_.code) || app.me_.code.length !== 3) app.me_.code = [[4, 2, 1], [2, 4, 1], [1, 3, 6], [6, 3, 1], [5, 1, 1], [3, 1, 4], [6, 5, 3], [2, 2, 2]][(Math.random() * 8) | 0]; app.me_.code = app.me_.code.map((v) => M.clamp(Math.round(+v || 0), 0, 9));
  app.mode = app.me_.mode === 'btm' ? 'btm' : 'free'; // free roam, or Be the Monster (rounds.js)
  app.saveMe = () => { try { localStorage.setItem('gora.me', JSON.stringify(app.me_)); } catch (e) {} if (app.computer) app.computer.dirty = true; }; app.paint = () => { if (app.me) app.me.fur = V.furOf(app.me_.code); };
  const applySettings = () => { app.loco.offset = S.height; app.loco.armScale = S.arm; app.rig.setTilt(S.tilt); app.snd.settings(); app.panel.dirty = true; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  app.set = (k, v, lo, hi) => { S[k] = typeof v === 'number' ? M.clamp(Math.round(v * 100) / 100, lo, hi) : v; applySettings(); };
  app.measure = () => { app.finder.reset(); app.panel.dirty = true; app.hud.say('Stand up straight for a second'); };
  app.respawn = () => { app.hold.clear(); app.newBody(app.me && app.me.open); // whole again
    app.loco.yawL = M.yawOf(app.headQL); app.loco.spawn(app.headL); app.rig.bodyYaw = null; app.safeT = 0; };

  const snd = (app.snd = new V.Sound(app)), deaf = () => snd.deaf(); // sound.js
  app.pulse = (i, k, ms) => { const p = app.pads && app.pads[i], h = p && p.hapticActuators && p.hapticActuators[0]; if (h && S.buzz > 0) try { h.pulse(Math.min(1, k * S.buzz), ms); } catch (e) {} };

  // ---------- loading
  const bar = (f) => { $('bar').style.transform = `scaleX(${f})`; };
  const note = (t) => { $('note').textContent = t; };
  const picture = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' is missing'); return createImageBitmap(await r.blob()); };
  async function creature(key, bare) { // a rig and its textures, ready to draw
    const tpl = V.buildRig(V.b64ToBuffer(V['RIG_' + key])); V['RIG_' + key] = null; const pics = await Promise.all(tpl.images.map((im) => createImageBitmap(new Blob([im.bytes], { type: im.mime })))); if (bare) return { tpl, pics }; const tex = pics.map((p) => app.gfx.texture(p));
    return { tpl, meshes: tpl.meshes.map((m) => { const mt = tpl.materials[m.mat], e = mt.emit, glow = e[0] + e[1] + e[2] > 0; return { mesh: app.gfx.mesh({ aPos: m.pos, aNrm: m.nrm, aUV: m.uv, aJ: m.jnt, aWt: m.wgt, idx: m.idx }), tex: mt.image >= 0 ? tex[mt.image] : app.gfx.white, tint: mt.image >= 0 ? [1, 1, 1] : mt.color.slice(0, 3), emit: glow ? M.scale(e, key === 'STALKER' ? 2.6 : 1.6) : [0, 0, 0] }; }) };
  }
  async function load() {
    V.LOWTEX = (navigator.deviceMemory || 8) < 4; const sounds = snd.load(); const sheets = {}, sheet = (n) => (sheets[n] = sheets[n] || picture(n + '.webp')); sheet('shine'); sheet('things'); sheet('surface_1'); sheet('surface_2');
    const pics = Promise.all(['light', 'lightdir', 'space', 'gore', 'gorebump', 'gorefar', 'gorefarbump', 'goretile', 'blood'].map((n) => picture(n + '.jpg').then((i) => [n, i])));
    app.gfx = new V.GFX($('view')); bar(0.1);
    const ape = await creature('APE', true); app.apeTpl = ape.tpl; app.rig = new V.RigPose(ape.tpl); app.shape = new V.Shape(app.rig); V.HEADPIVOT = app.rig.rest.rp[app.rig.head]; bar(0.2); await new Promise((r) => setTimeout(r));
    app.world = new V.World(); app.loco = new V.Loco(app.world); app.loco.yawL = 0; bar(0.35);
    { const all = Object.fromEntries(await pics); await app.gfx.surfaces((n) => { const p = sheet(n), k = n.split('_'); if (+k[1] < (k[0] === 'relief' ? 7 : 4)) sheet(k[0] + '_' + (+k[1] + 1)).catch(() => {}); sheets[n] = null; return p; }, (f) => bar(0.2 + f * 0.25)); app.gfx.wraps(await sheet('things')); app.gfx.setWorld(app.world, all); bar(0.45); await new Promise((r) => setTimeout(r)); app.gore = app.gfx.gore = new V.Gore(app.gfx, all, ape.pics); app.ph = new V.Phys(app.world, app); app.hold = new V.Hands(app); app.pull = new V.Pull(app); app.noises = []; app.net = app.friends = new V.Crowd(app); app.talk = new V.Talk(app); app.tell = (...a) => app.net.tell(...a); app.mind = new V.Mind(app); app.apes = new V.Apes(app); app.attack = null; app.things = new V.Things(app); app.harm = new V.Harm(app); app.mine = new V.Mine(app); app.shop = new V.Shop(app); app.newBody(); } bar(0.55); await new Promise((r) => setTimeout(r));
    app.monsters = []; for (const n of ['Stalker', 'Crawler', 'Hollow', 'Echo']) { const c = await creature(V.SPECS[n].rig); app.monsters.push(new V.Monster(n, c.tpl, c.meshes, app.world, app.steps)); bar(0.52 + app.monsters.length * 0.08); await new Promise((r) => setTimeout(r)); }
    try { await Promise.race([Promise.all([document.fonts.load('400 40px "Saira Stencil One"'), document.fonts.load('700 30px Overpass')]), new Promise((r) => setTimeout(r, 1800))]); } catch (e) {}
    for (let i = 0; i < 4; i++) { const t = app.monsters[i].twin(); t.sound = app.steps; app.monsters.push(t); } app.round = new V.Rounds(app); for (const m of app.monsters.slice(4)) app.round.park(m); app.board = new V.Board(app, await picture('maps.jpg').catch(() => null)); app.panel = new V.Panel(app.gfx, app); app.hud = new V.Hud(app.gfx); app.computer = new V.Computer(app); writing();
    await sounds;
    applySettings(); bar(1); app.ready = true; app.talk.granted().then((g) => { if (g === 'granted' && app.talk.wanted()) app.talk.set(true); }); document.body.classList.add('ready');
    requestAnimationFrame(preview);
    let ok = false; try { ok = !!navigator.xr && (await navigator.xr.isSessionSupported('immersive-vr')); } catch (e) {}
    if (ok) {
      $('go').hidden = $('mic').hidden = false; note(''); app.micChanged();
      if (app.granted || !(await enter(true))) if (navigator.xr.offerSession) navigator.xr.offerSession('immersive-vr', OPTS).then(start).catch(() => {});
    } else note(navigator.xr ? 'No headset found. Open this page in your headset\u2019s browser.' : 'Open this page in your headset\u2019s browser to play.');
  }
  // signs over the doors, and the lobby wall: the map and one case file per monster
  function writing() {
    const G = app.gfx, W = app.world; app.signs = W.signs.map((s) => ({ tex: V.signTexture(G, s), pos: s.pos, right: s.right, up: s.up, w: s.w, h: s.h, wall: 1 }));
    G.sky = V.MAPS.map((m) => { if (m.id !== 'forest') return null; const b = m.box, w = b[2] - b[0] + 30, h = b[3] - b[1] + 30; return [{ tex: V.skyTexture(G), pos: [(b[0] + b[2]) / 2, 11.8, (b[1] + b[3]) / 2], right: [1, 0, 0], up: [0, 0, 1], w, h }]; }); const Z = 76.05, wall = (tex, x, y, w, h) => app.signs.push({ tex, pos: [x, y, Z], right: [1, 0, 0], up: [0, 1, 0], w, h, wall: 1 }); const map = V.mapTexture(G, W); wall(map.tex, 57.15, 1.95, 3.5, 2.9); wall(V.logoTexture(G), 59.15, 4.24, 5.4, 1.12); 
    app.monsters.slice(0, 4).forEach((m, i) => {
      m.p = [59, 0, 84]; m.yaw = 0; m.look = M.qmul(M.qyaw(0.25), M.qaxis([1, 0, 0], -0.05)); m.h = [0, 1].map((k) => { const q = m.ideal(k); return { p: q, a: q, b: q, s: 1 }; }); for (let k = 0; k < 40; k++) { m.look = M.qyaw(0.25); m.animate(0.02, null, false); }
      const c = [59.75, m.eyeY * 0.86, 84 - (m.o.wide ? 3.3 : 2.9)], t = [59, m.eyeY * (m.o.wide ? 0.86 : 0.76), 84]; const pic = G.portrait([{ bones: m.rig.full, meshes: m.meshes }], cameraVP(c, t, 0.78, 412 / 510), c, 412, 510); m.reset();
      wall(V.fileTexture(G, m.name, m.o.tips, pic), 59.58 + i * 0.955, 1.95, 0.90, 1.567);
    });
  }
  function cameraVP(c, t, fov, asp) { const z = M.norm(M.sub(c, t)), x = M.norm(M.cross([0, 1, 0], z)), y = M.cross(z, x); return M.m4mul(M.m4persp(fov, asp, 0.04, 120), new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -M.dot(x, c), -M.dot(y, c), -M.dot(z, c), 1])); }
  app.cameraVP = cameraVP;
  // flickering tubes are drawn as little glowing bars, bright or dead from moment to moment
  const tubes = (at) => app.gfx.flicker(at, app.gfx.time, app.vr ? app.monsters.filter((m) => !m.out) : []).map((l) => { const k = 0.12 + l.on * 0.95; return { tex: app.gfx.white, pos: [l.p[0], l.p[1] + 0.04, l.p[2]], right: l.ax === 'x' ? [1, 0, 0] : [0, 0, 1], up: l.ax === 'x' ? [0, 0, 1] : [1, 0, 0], w: l.L * 2, h: 0.13, wall: 1, col: [k * 0.92, k, k * 0.97, 1] }; });
  const near = (list, at, r) => list.filter((q) => M.dist(q.pos, at) < r);

  // everything as it is at the start, for the way of playing that is chosen
  app.restart = () => { app.attack = null; app.others = []; for (const m of app.monsters) { m.reset(); m.far = null; m.busy = null; m.out = false; m.title = null; } app.hold.clear(); app.newBody(true); app.torch = false; app.rig.bodyYaw = null; if (app.mode === 'btm') { app.apes.begin(); app.things.clear(); app.mine.clear(); app.round.begin(); } else { for (const m of app.monsters.slice(4)) app.round.park(m); app.apes.begin(); app.things.begin(); } };
  app.setMode = (mode) => { if (app.mode === mode || !app.vr) return; if (app.mode === 'btm') app.round.stop(); app.net.leave(true); app.mode = app.me_.mode = mode; app.saveMe(); app.restart(); app.wake = 1; if (app.me_.room) app.net.join(app.me_.room); app.board.dirty = true; app.hud.say(mode === 'btm' ? 'Be the Monster: vote at the board' : 'Free roam', 3500); };

  // ---------- into the headset
  const OPTS = { requiredFeatures: ['local-floor'] };
  if (navigator.xr && navigator.xr.addEventListener) navigator.xr.addEventListener('sessiongranted', () => { app.granted = true; if (app.ready) enter(true); });
  async function enter(quiet) {
    if (app.vr || app.busy) return true; app.busy = true; if (!quiet) app.audio();
    let s = null, err; try { s = await navigator.xr.requestSession('immersive-vr', OPTS); } catch (e) { err = e; if (!quiet) try { s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] }); } catch (e2) { err = e2; } }
    app.busy = false; if (!s) { if (!quiet) note('VR did not start: ' + (err && err.message || 'try again')); return false; }
    await start(s); return true;
  }
  // the microphone is asked for here, on the page, where the browser can show its question
  app.micChanged = () => { const b = $('mic'), on = app.talk && app.talk.on; b.textContent = on ? 'Voice chat is on' : 'Turn on voice chat'; b.classList.toggle('on', !!on); if (app.computer) app.computer.dirty = true; };
  $('mic').addEventListener('click', async () => { const r = await app.talk.set(!app.talk.on); note(r === 'denied' ? 'Allow the microphone for this page, then press the button again.' : r === 'none' ? 'No microphone found.' : ''); });
  async function start(session) {
    if (app.vr) { session.end(); return; }
    const gl = app.gfx.gl; try { await gl.makeXRCompatible(); } catch (e) {}
    const layer = new XRWebGLLayer(session, gl, { antialias: true, stencil: true, framebufferScaleFactor: 1 });
    session.updateRenderState({ baseLayer: layer, depthNear: 0.03, depthFar: 130 });
    try { if ('fixedFoveation' in layer) layer.fixedFoveation = 0.75; } catch (e) {}
    try { if (session.supportedFrameRates && [...session.supportedFrameRates].includes(72)) session.updateTargetFrameRate(72).catch(() => {}); } catch (e) {}
    let ref, floor = true; try { ref = await session.requestReferenceSpace('local-floor'); } catch (e) { ref = await session.requestReferenceSpace('local'); floor = false; }
    app.others = []; app.wake = 0; app.vr = { session, ref, shift: floor ? 0 : null, last: 0, prev: {}, snap: true, fing: [[0, 0, 0], [0, 0, 0]], keep: [null, null], errs: 0 };
    app.finder.reset(); app.loco.ready = false; app.loco.lastHeadY = null; app.restart(); app.panel.open = false;
    session.addEventListener('end', () => { app.vr = null; app.round.stop(); snd.stopMusic(); document.body.classList.remove('vr'); app.monsters[0].posed = 0; app.monsters[0].busy = null; app.attack = null; app.others = []; app.hold.clear(); app.net.leave(true); for (const m of app.monsters) m.far = null; for (const a of app.apes.all) a.gone(); app.apes.live = []; app.apes.dead = []; app.things.clear(); app.mine.clear(); app.harm.clear(); app.torch = false; lights(); app.gfx.props = app.gfx.fx = null; app.newBody(true); app.scene0 = 0; requestAnimationFrame(preview); });
    // playing space re-centred with the headset button: treat it as a teleport, never a fling
    if (ref.addEventListener) ref.addEventListener('reset', () => { if (app.vr) app.vr.recentre = true; });
    session.addEventListener('select', app.audio); session.addEventListener('squeeze', app.audio); app.audio();
    document.body.classList.add('vr'); if (app.me_.room) app.net.join(app.me_.room); session.requestAnimationFrame(frame);
  }

  // ---------- a VR frame
  const view = new Float32Array(16), vp = new Float32Array(16), rigM = new Float32Array(16), tmp = new Float32Array(16);
  function frame(t, fr) {
    const vr = app.vr; if (!vr) return; fr.session.requestAnimationFrame(frame);
    try { body(t, fr, vr); vr.errs = 0; } catch (e) { console.error(e); if (++vr.errs > 60) { note('Something broke: ' + e.message); fr.session.end(); } }
  }
  function body(t, fr, vr) {
    const L = app.loco, G = app.gfx, gl = G.gl, dt = vr.last ? M.clamp((t - vr.last) / 1000, 0.001, 0.05) : 1 / 72; vr.last = t; G.time = t / 1000;
    const pose = fr.getViewerPose(vr.ref); if (!pose) return;
    const hp = pose.transform.position, ho = pose.transform.orientation;
    if (vr.shift === null) vr.shift = 1.55 - hp.y; // no floor from the headset: assume an average standing height
    const headL = (app.headL = [hp.x, hp.y + vr.shift, hp.z]), headQL = (app.headQL = [ho.x, ho.y, ho.z, ho.w]);

    const hands = [null, null], rays = [null, null], pads = (app.pads = [null, null]);
    for (const src of fr.session.inputSources) {
      const i = src.handedness === 'left' ? 0 : src.handedness === 'right' ? 1 : -1; if (i < 0) continue; pads[i] = src.gamepad || pads[i];
      const g = src.gripSpace && fr.getPose(src.gripSpace, vr.ref), r = src.targetRaySpace && fr.getPose(src.targetRaySpace, vr.ref);
      if (g) { const p = g.transform.position, q = g.transform.orientation; hands[i] = { pos: [p.x, p.y + vr.shift, p.z], q: [q.x, q.y, q.z, q.w], ok: true }; }
      if (r) { const p = r.transform.position, q = r.transform.orientation; rays[i] = { pos: [p.x, p.y + vr.shift, p.z], q: [q.x, q.y, q.z, q.w] }; }
    }
    for (let i = 0; i < 2; i++) { // a hand that loses tracking rests by your side instead of snapping about
      if (hands[i]) { if (vr.keep[i] && !vr.keep[i].ok) vr.back = true; vr.keep[i] = hands[i]; }
      else { const y = M.yawOf(headQL), o = M.qrot(M.qyaw(y), [i ? 0.24 : -0.24, -0.42, -0.2]); hands[i] = vr.keep[i] = { pos: M.add(headL, o), q: M.qmul(M.qyaw(y), M.qaxis([1, 0, 0], 0.5)), ok: false }; }
    }

    // ---- fingers: trigger = index, grip = middle, thumb on any button or the stick = thumb
    const B = (i, b) => (pads[i] && pads[i].buttons[b]) || { value: 0, pressed: false, touched: false };
    for (let i = 0; i < 2; i++) {
      const th = [3, 4, 5, 6].reduce((a, b) => (B(i, b).pressed ? 1 : B(i, b).touched ? Math.max(a, 0.75) : a), 0), want = [Math.max(B(i, 0).value, B(i, 0).touched ? 0.18 : 0), B(i, 1).value, th];
      for (let k = 0; k < 3; k++) vr.fing[i][k] += (want[k] - vr.fing[i][k]) * Math.min(1, dt * 26);
    }
    const edge = (i, b) => { const k = i * 16 + b, n = B(i, b).pressed, was = vr.prev[k]; vr.prev[k] = n; return n && !was; };
    if (edge(0, 3)) { app.panel.toggle(headL, headQL); app.hud.until = 0; } // left stick click
    const click = [edge(0, 0), edge(1, 0)], bee = edge(1, 5), why = edge(0, 5), aye = edge(1, 4), beast = app.round.beast; if (beast) { const P = app.round.power; if (P && (P.key === 'A' ? aye : why)) app.round.use(); } else if ((bee || why) && app.me.posed && !app.attack) { if (!app.harm.lightUp() && !app.things.flap() && bee) flash(); } // B: dynamite or a backpack in your hand first, otherwise the flashlight

    // ---- your real height
    if (app.finder.feed(headL[1], dt)) { const first = !vr.told; L.realEye = app.finder.eye; app.panel.dirty = true; if (first) { vr.told = true; app.hud.say('Click the left stick for settings', 5000); } }
    if (!L.ready) { L.realEye = M.clamp(headL[1], 0.95, 1.95); L.yawL = M.yawOf(headQL); L.spawn(headL); }
    if (vr.recentre || vr.back) { if (vr.recentre) { const h = L.headW.slice(), n = L.toWorld(headL); M.add(L.rigPos, M.sub(h, n), L.rigPos); } L.jumped(headL); vr.recentre = vr.back = false; }

    // ---- turning, right stick
    const ax = pads[1] && pads[1].axes ? pads[1].axes[pads[1].axes.length >= 4 ? 2 : 0] || 0 : 0;
    if (S.turn === 'snap') { if (Math.abs(ax) > 0.7 && vr.snap) { L.turn(ax > 0 ? -Math.PI / 4 : Math.PI / 4, headL); app.rig.bodyYaw -= Math.sign(ax) * Math.PI / 4; vr.snap = false; } else if (Math.abs(ax) < 0.4) vr.snap = true; }
    else if (S.turn === 'smooth' && Math.abs(ax) > 0.2) { L.turn(-ax * 2.6 * dt, headL); app.rig.bodyYaw -= ax * 2.6 * dt; }

    if (app.attack && app.attack.done) app.attack = null; const headQ = L.toWorldQ(headQL), rig = app.rig, A = app.attack, caught = A && !A.fell; let me = app.me; const scale = me.s; // everyone is the same size: your height only sets how high your eyes ride, your arm length only how far you reach
    // what your arms can still do: a stump pushes too, only shorter
    const st = me.st, arm = [0, 1].map((k) => (st[2 + k] ? 0 : st[4 + k] ? 1 : st[6 + k] ? 2 : 3)); L.crawl = st[1] === 2 && !caught; for (let k = 0; k < 2; k++) { const sd = rig.sides[k]; L.bends[k] = arm[k] === 2; L.stump[k] = arm[k] === 1 ? sd.L1 * scale + 0.015 : arm[k] === 2 ? (sd.L1 + sd.L2) * scale : 0; if (rig.wp[sd.ua][1]) L.sh[k] = M.sub(rig.wp[sd.ua], rig.headAt || rig.wp[sd.ua]); }
    if (A) A.update(dt, headL, headQ); if (beast && beast.stuck) { L.toWorld(headL, L.headW); L.jumped(headL); L.vel = [0, 0, 0]; L.taps.length = 0; beast.drag(dt, headL); for (let i = 0; i < 2; i++) { L.hand(L.headW, hands[i].pos, L.handW[i], i); L.touching[i] = false; } } else if (!caught) { L.update(dt, headL, [0, 1].map((i) => ({ pos: hands[i].pos, ok: hands[i].ok && arm[i] > 0 }))); if (beast && beast.held && app.round.ph === 'hunt') beast.held = false; for (const tp of L.taps) { app.tap(tp); app.net.tap(tp); if (!beast) print(tp); } }
    const headW = L.headW; app.headWQ = headQ; app.handWQ = [0, 1].map((i) => L.toWorldQ(hands[i].q)); app.fing = vr.fing; app.talk.update(dt); V.talk(me, app.loud || 0, dt); snd.listen(headW, headQ); snd.update(dt); if (caught) for (let i = 0; i < 2; i++) { L.hand(headW, hands[i].pos, L.handW[i], i); L.touching[i] = false; } rig.headAt = headW.slice();
    if (beast) beast.pose(dt, headW, headQ, app.handWQ, vr.fing); else if (me.posed) rig.pose({ head: headW, headQ, hands: [0, 1].map((i) => { let q = L.handW[i]; if (arm[i] === 1) { const S = M.add(headW, L.sh[i]), d = M.sub(q, S), l = M.len(d) || 1; q = M.addScaled(S, d, ((rig.sides[i].L1 + rig.sides[i].L2) * scale * 0.97) / l); } return { pos: q, q: L.toWorldQ(hands[i].q) }; }), fingers: vr.fing, touch: L.touching.map((t, i) => t && arm[i] === 3), normals: L.normals, scale, dt, flat: (app.flat = (app.flat || 0) + ((L.crawl ? 1 : 0) - (app.flat || 0)) * Math.min(1, dt * 4)), eyes: L.crawl ? 0 : headW[1] - app.ph.floorAt(headW[0], headW[1], headW[2]), hideHead: true });
    world(dt, headW, headQ, [0, 1].map((i) => L.toWorldQ(hands[i].q)), [0, 1].map((i) => Math.max(B(i, 0).value, B(i, 1).value)), !caught && !beast && !app.panel.open); me = app.me;

    const ends = [0, 1].map((k) => (arm[k] === 3 && !caught && !beast && !app.hold.full(k) ? tips(me, k) : null)); app.computer.update(dt, ends); app.shop.update(dt, app.round.on ? [null, null] : ends); app.board.update(dt, ends);
    // ---- panels
    const quads = near(app.signs, headW, 34).concat(tubes(headW), app.computer.quads(headW), app.shop.quads(headW), app.board.quads(headW, app.round.live ? L.handW[0] : null), tags(headW, headQ)); app.harm.glare(G); lights(dt); stock(headW, headQ);
    if (app.panel.open) {
      let hot = null; const beams = [];
      for (let i = 0; i < 2; i++) {
        if (!rays[i]) continue; const o = L.toWorld(rays[i].pos), d = M.qrot(L.toWorldQ(rays[i].q), [0, 0, -1]), r = app.panel.ray(o, d); if (!r) continue;
        if (r.zone && (!hot || click[i])) hot = r.zone;
        const mid = M.lerp(o, r.hit, 0.5), side = M.norm(M.cross(d, M.sub(headW, mid)));
        beams.push({ tex: G.white, pos: mid, right: side, up: d, w: 0.003, h: M.dist(o, r.hit), top: 1, col: [1, 0.79, 0.29, 0.7] }, { tex: app.panel.dot, pos: M.addScaled(r.hit, d, -0.002), right: app.panel.frame().r, up: app.panel.frame().u, w: 0.018, h: 0.018, top: 1 });
        if (click[i] && r.zone) { app.play('key', 0.7); r.zone.act(); app.panel.dirty = true; if (!app.panel.open) break; }
      }
      if (app.panel.open) { const id = hot ? hot.id : null; if (id !== app.panel.hover) { app.panel.hover = id; app.panel.dirty = true; } quads.push(app.panel.quad(), ...beams); }
    }
    const black = A && !A.done ? A.dark() : app.wake > 0 ? (app.wake = Math.max(0, app.wake - dt * 0.9)) : 0; if (black > 0) quads.push({ tex: G.white, pos: M.add(headW, M.qrot(headQ, [0, 0, -0.3])), right: M.qrot(headQ, [1, 0, 0]), up: M.qrot(headQ, [0, 1, 0]), w: 3, h: 3, top: 1, col: [0, 0, 0, Math.min(1, black)] });
    const hq = app.hud.quad(headW, headQ, dt); if (hq) quads.push(hq);

    // ---- both eyes
    G.vh = fr.session.renderState.baseLayer.framebufferHeight || 1600;
    const layer = fr.session.renderState.baseLayer; gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    M.m4compose([L.rigPos[0], L.rigPos[1] + vr.shift, L.rigPos[2]], M.qyaw(L.rigYaw), 1, rigM);
    const cast = [], fwd = M.qrot(headQ, [0, 0, -1]); if (app.board.show) for (const m of app.board.dolls) { const d = M.sub([m.p[0], 1.4, m.p[2]], headW), l = M.len(d); if (l < 14 && (l < 2.5 || M.dot(d, fwd) / l > 0.25) && (l < 6 || headW[0] > 70)) cast.push({ bones: m.rig.full, meshes: m.meshes }); } for (const m of app.monsters) { if (m.out) continue; if (m.rider) { cast.push({ bones: m.rig.bones, full: m.rig.full, meshes: m.meshes }); continue; } const d = M.sub([m.p[0], 1, m.p[2]], headW), l = M.len(d); if ((A && A.m === m) || (!m.shut && l < 46 && (l < 4 || M.dot(d, fwd) / l > 0.2))) cast.push({ bones: m.rig.full, meshes: m.meshes }); }
    // if the headset cannot keep up, draw a little softer instead of stuttering
    pace(vr, fr.session, dt);
    const blind = me.st[18] === 2 && me.st[19] === 2; if (blind) quads.unshift({ tex: G.white, pos: M.add(headW, M.qrot(headQ, [0, 0, -0.35])), right: M.qrot(headQ, [1, 0, 0]), up: M.qrot(headQ, [0, 1, 0]), w: 3.5, h: 3.5, top: 1, col: [0.035, 0, 0, 0.86] }); // both eyes out: only shapes and lamps are left, through the red
    const parted = A && !A.done ? A.apart() : 0; for (const v of pose.views) {
      if (v.requestViewportScale && vr.res) v.requestViewportScale(vr.res); const side = v.eye === 'right' ? 1 : v.eye === 'left' ? 0 : -1;
      const p = layer.getViewport(v); gl.viewport(p.x, p.y, p.width, p.height); if (side >= 0 && me.st[18 + side] === 2 && !blind) { gl.enable(gl.SCISSOR_TEST); gl.scissor(p.x, p.y, p.width, p.height); gl.clearColor(0.012, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.clearColor(0.03, 0.045, 0.05, 1); gl.disable(gl.SCISSOR_TEST); continue; } // that eye is gone
      M.m4mul(rigM, v.transform.matrix, tmp); if (parted) { const k = side ? parted : -parted; for (let c = 0; c < 3; c++) tmp[12 + c] += tmp[c] * k; } M.m4invert(tmp, view); M.m4mul(v.projectionMatrix, view, vp);
      G.scene(vp, [tmp[12], tmp[13], tmp[14]], cast, quads);
    }
  }

  // Can the headset keep up? A frame that takes longer than the screen's own beat was missed. Falling behind, the picture gets
  // softer, then loses halos and dust, then sees less far; with time to spare it all comes back. The mirror always stays
  function pace(vr, session, dt) {
    const p = vr.pace || (vr.pace = { l: 0, slow: 0, at: 0, up: 0, wait: 6, t: 0, d: [], beat: 0 }), G = app.gfx; p.t += dt; if (p.d.length < 90) p.d.push(dt); else if (!p.beat || p.t - p.seen > 2) { p.seen = p.t; const hz = session.frameRate; p.beat = hz > 30 ? 1 / hz : M.clamp(p.d.slice().sort((a, b) => a - b)[9], 1 / 120, 1 / 60); p.d.length = 0; } if (!p.beat) return;
    p.slow = p.slow * 0.98 + (dt > p.beat * 1.35 ? 0.02 : 0); if (p.slow > 0.02) p.up = p.t;
    if (p.slow > 0.3 && p.l < 6 && p.t - p.at > 1) { if (p.rose && p.t - p.rose < 8) p.wait = Math.min(120, p.wait * 2.5); p.l++; p.at = p.t; p.slow = 0.12; } else if (p.l > 0 && p.t - p.up > p.wait) { p.l--; p.at = p.up = p.rose = p.t; }
    vr.res = [1, 0.9, 0.8, 0.7, 0.7, 0.62, 0.62][p.l]; if (p.fov !== !!p.l) { p.fov = !!p.l; try { const l = session.renderState.baseLayer; if ('fixedFoveation' in l) l.fixedFoveation = p.l ? 1 : 0.75; } catch (e) {} } G.lite = p.l >= 4; G.short = p.l >= 6;
  }

  // the very ends of your fingers, for pressing keys
  const TIP = [[0, 14], [1, 16], [2, 18]].map(([i, b]) => { const J = [[0.85, 0.398, 0.045], [0.866, 0.402, -0.021], [0.814, 0.45, 0.05]][i], K = [[0.873, 0.325, 0.052], [0.888, 0.339, -0.026], [0.792, 0.403, 0.095]][i]; return [b, M.addScaled(K, M.norm(M.sub(K, J)), 0.05)]; });
  const tips = (b, k) => TIP.slice(0, 2).map(([j, p]) => V.mat34.point(b.bm, (j + (k ? 10 : 0)) * 12, k ? [-p[0], p[1], p[2]] : p));
  // bloody hands leave prints where they push off
  const print = (tp) => { const me = app.me, i = tp.hand, k = me.bloodH[i], L = app.loco; if (k < 0.03 || tp.speed < 0.2 || me.st[2 + i] || me.st[4 + i] || me.st[6 + i]) return; const d = Math.max(0, app.world.dist(...tp.pos)), n = app.world.normal(app.world.near, ...tp.pos); app.ph.stain(M.addScaled(tp.pos, n, -d), n, 0.086 * me.s / 0.69, 15, M.clamp(k * 6, 0.45, 1), M.qrot(app.handWQ ? app.handWQ[i] : [0, 0, 0, 1], [0, -0.35, -1]), 1, i ? 1 : -1); me.bloodH[i] = Math.max(0, k - 0.005); void L; };
  // ---------- flashlights: yours, and those of the two nearest others who have theirs on
  const flash = () => { app.torch = !app.torch; app.play('key', 0.55, app.torch ? 1.25 : 0.95); app.pulse(1, 0.35, 20); app.things.tell('f', app.torch ? 1 : 0); };
  function lights(dt) {
    const G = app.gfx, T = G.torch, D = G.torchD, put = (i, p, q, far, k) => { const d = M.qrot(q, [0, 0, -1]); T.set([p[0], p[1], p[2], far], i * 4); D.set([d[0], d[1], d[2], k], i * 4); }; T.fill(0); app.beams = []; if (!app.vr) return; const h = app.loco.headW, q = app.headWQ, cave = app.world.zone(h), dark = cave === 'caves' ? 9 : cave === 'cave mouth' ? 7 : 4.8; app.beamK = (app.beamK || dark) + (dark - (app.beamK || dark)) * Math.min(1, dt * 3); if (cave === 'caves' && !app.torch && app.me.posed && !app.attack) app.things.say('torch', 'Press B for your flashlight', 5000); app.beam_ = (app.beam_ || 0) + ((app.torch && app.me.posed ? 1 : 0) - (app.beam_ || 0)) * Math.min(1, dt * 30); if (app.beam_ > 0.02) put(0, M.add(h, M.qrot(q, [0.11, -0.07, 0.02])), M.qmul(q, M.qmul(M.qyaw(0.03), M.qaxis([1, 0, 0], -0.05))), 20, app.beamK * app.beam_);
    const o = app.net.near().filter((f) => f.torch && f.body && f.body.posed && f.headQ && M.dist(f.head, h) < 28).sort((a, b) => M.dist(a.head, h) - M.dist(b.head, h)).slice(0, 2); o.forEach((f, i) => { const d = M.qrot(f.headQ, [0, 0, -1]), p = M.add(f.head, M.qrot(f.headQ, [0.05, 0.03, -0.12])), hit = app.world.sphereCast(p, M.addScaled(p, d, 15), 0.02); put(i + 1, p, f.headQ, Math.min(17, M.dist(p, hit.pos) + 2.2), app.beamK * 0.86); app.beams.push([f, p, d]); });
    const w = cave === 'caves' || cave === 'cave mouth' ? [0.0042, 0.0038, 0.0034] : V.MAPS[app.world.region(h[0], h[2])].fog.map((v) => v * (0.12 + 0.88 * G.dim)); for (let c = 0; c < 3; c++) G.fog[c] += (w[c] - G.fog[c]) * Math.min(1, dt * 2.5);
  }
  // everything that is picked up, mined, sold, burning or in splinters, handed to the picture
  function stock(at, q) { const P = [], X = []; app.things.props(P); app.mine.props(P); app.shop.props(P); app.board.gates(P, at); app.harm.draw(P, X, at, q); for (const [f, p, d] of app.beams) { const e = M.dist(p, at), k = M.clamp(M.dot(M.norm(M.sub(at, p)), d), 0, 1); X.push({ tex: app.harm.spark, add: 1, pos: M.addScaled(p, M.norm(M.sub(at, p)), 0.04), right: M.qrot(q, [1, 0, 0]), up: M.qrot(q, [0, 1, 0]), w: 0.16 + 0.55 * k ** 6, h: 0.16 + 0.55 * k ** 6, col: [1, 0.95, 0.85, M.smooth(0.2, 0.9, e) * (0.45 + 0.5 * k ** 3)] }); void f; } app.gfx.props = P; app.gfx.fx = X; }
  // names over heads
  const tags = (at, q) => { const o = [], r = M.qrot(q, [1, 0, 0]), add = (x, name, p, d, c = [1, 1, 1]) => { if (!name) return; if (!x.tag || x.tagN !== name) { x.tag = V.nameTexture(app.gfx, name, x.tag); x.tagN = name; } const a = M.clamp((11 - d) / 2.5, 0, 1); if (a > 0) o.push({ tex: x.tag, pos: [p[0], p[1] + 0.27, p[2]], right: M.norm([r[0], 0, r[2]]), up: [0, 1, 0], w: 0.44, h: 0.088, wall: 1, col: [...c, a] }); }; for (const f of app.net.list.values()) if (f.on && f.body && !f.body.shut && !f.body.away && f.body.st[0] < 2) add(f, f.name, f.head, M.dist(f.head, at)); for (const m of app.monsters) if (m.title && !m.out && !m.rider && !m.shut) { const p = [m.p[0], (m.rode ? m.rode.head[1] : m.eyeY + m.air) + 0.34, m.p[2]]; add(m, m.title, p, M.dist(p, at) * 0.7, [1, 0.30, 0.22]); } for (const a of app.apes.live) if (a.name && a.head && !a.body.shut && a.body.posed) { const d = M.dist(a.head, at); if (d < 11) add(a, a.name, a.head, d); } return o; };
  // ---------- what walls hide is not drawn: a few are looked at each frame, and whatever was in sight stays a moment longer
  let turn = 0; const peek = (q, p, r, lo, hi, at, now) => { if (q.away || q.out) { q.shut = true; return; } if (q.lit > now) { q.shut = false; q.seenT = now; return; } const x = p[0] - at[0], z = p[2] - at[2], d = Math.hypot(x, z); let seen = d < 5.5; if (!seen) for (const y of [hi, lo]) for (const s of [0, 1, -1]) if (!seen && app.world.sees(at, [p[0] - (z / d) * r * s, y, p[2] + (x / d) * r * s])) seen = true; if (seen) q.seenT = now; q.shut = !seen && now - (q.seenT || 0) > 0.4; };
  function hide(at) { const B = app.ph.bodies, n = B.length + app.monsters.length, now = app.gfx.time; for (let k = 0; k < Math.min(4, n); k++) { turn = (turn + 1) % n; if (turn < B.length) { const b = B[turn]; if (!b.own) peek(b, b.mid, b.size * 0.6, Math.max(0.12, b.mid[1]), b.mid[1] + 0.5, at, now); } else { const m = app.monsters[turn - B.length]; peek(m, m.p, 1.2, 0.5, m.eyeY || 1.5, at, now); } } }

  // ---------- everyone else: apes, monsters, bodies, blood
  function world(dt, headW, headQ, handQ, press, free) {
    const L = app.loco, ph = app.ph; let me = app.me; app.net.update(dt); app.round.update(dt); app.mind.step(dt); app.apes.update(dt); if (app.vr) hunt(dt); for (const a of app.others) a.update(dt); app.others = app.others.filter((a) => !a.done);
    app.hold.update(dt, L.handW, handQ, press, free && me.posed); app.pull.update(dt, L.handW, handQ, press, free && me.posed && !app.attack); me = app.me; if (me.posed && !me.away) { me.kins(); me.follow(dt); } for (const a of app.apes.live) if (a.body.posed && !a.body.skip) { a.body.kins(); a.body.follow(dt); }
    for (const f of app.net.list.values()) if (f.on && f.body.posed && !f.body.skip && !f.body.away) { f.body.kins(); f.body.follow(dt); } ph.step(dt); for (const b of ph.bodies) if ((!b.asleep || b.posed || b.fade > 0) && !b.skip && !b.away) b.sync(dt); app.things.update(dt); app.harm.update(dt); app.mine.update(dt); for (const o of ph.bodies) { const h = o.org[0]; if (h.st === 2 && o.beat > 0) { o.beat -= dt / 9; for (const q of o.inner) if (q.heart) q.s = 0.13 * Math.max(0, o.beat) * Math.pow(0.5 + 0.5 * Math.sin(app.gfx.time * 11), 4); } }
    if (app.vr) hide(headW); ph.draw(app.gore, headW); app.gore.begin(ph.bodies); shadows([headW[0], headW[1] - 0.45, headW[2], 0.5, ...L.handW[0], 0.17, ...L.handW[1], 0.17], headW);
  }

  // ---------- contact shadows: you, your hands, then whatever is closest
  function shadows(mine, at) {
    const b = app.gfx.blobs; b.fill(0); for (let i = 1; i < 32; i += 4) b[i] = -99; for (let i = 3; i < 32; i += 4) b[i] = 0.1; b.set(mine); let k = mine.length; const list = app.monsters.filter((m) => !m.out).map((m) => [M.dist(m.p, at), [m.p[0], 0.45, m.p[2], 1.25], ...m.h.map((h) => [...h.p, 0.36])]); for (const a of app.apes ? app.apes.all : []) { const l = a.body.mid; if (l[1] < 1.6) list.push([M.dist(l, at) + 0.5, [l[0], Math.max(0.12, l[1] - 0.12), l[2], 0.42]]); } list.sort((x, y) => x[0] - y[0]);
    for (const q of list) for (let i = 1; i < q.length; i++) { if (k + 4 > 32) return; b.set(q[i], k); k += 4; }
  }

  // ---------- the hunt: monsters go for the nearest ape they can see, and that may be you
  function hunt(dt) {
    const L = app.loco, W = app.world, R = app.round, hidden = !R.on && W.hidden(L.headW), pl = { head: L.headW, floor: 0, hidden, on: true, shape: app.shape.place(), who: null, lamp: app.torch };
    app.safeT = hidden ? Math.min(app.safeT || 0, 0) : (app.safeT || 0) + dt; // a moment's grace after you leave somewhere safe, longer after you got away
    pl.on = (R.on ? R.role === 'sur' : app.safeT > 1.2) && !app.attack; heart(dt); let list = [pl]; for (const f of app.net.near()) if (f.body.posed) list.push(f.prey()); for (const a of app.apes.live) if (a.body.posed && a.head) list.push(a.prey()); if (R.on) { list = list.filter((p) => R.fair(p)); if (!list.length) list.push(Object.assign(pl, { on: false })); } const N = app.noises.splice(0); if (!R.on || R.role === 'sur') for (const t of L.taps) if (t.speed > 0.8) N.push({ pos: t.pos, loud: Math.min(t.speed, 6), you: 1 }); shout(dt, N); if (R.on) R.steps(dt, N); for (const n of N) n.hid = !R.on && W.hidden(n.pos);
    const seize = (m, q) => { if (q.who instanceof V.Friend) app.net.snatch(m, q.who); else if (q.who) { if (q.who.far) app.net.own(q.who.body); if (q.who.state !== 'caught') app.others.push(new V.Attack(app, m, q.who, R.live ? { live: false } : undefined)); } else if (!app.attack) { app.hold.clear(); app.attack = new V.Attack(app, m, null, R.live ? { live: false } : app.force); app.hud.until = 0; app.panel.open = false; app.buzz(1, 400); } };
    for (const m of app.monsters) { if (m.out) continue; m.clock = app.mind.t; if (m.seek) { m.dim = R.dark ? 0.5 : 1; R.prowl.watch(m, dt); R.prowl.power(m, dt, m.quarry); } if (m.far) { m.mirror(dt, app.net.when(m.far), app); continue; } if (m.busy) continue; if (m.rider) { const q = R.beast && R.ph === 'hunt' ? R.beast.hunt(dt, list) : null; if (q) seize(m, q); continue; } for (const n of N) if (m.hearing(n, { hidden: n.hid })) { if (n.you) app.heard(); else if (n.who instanceof V.Friend) app.net.heard(n.who); } const q = m.choose(dt, list); if (m.update(dt, q, app.monsters)) seize(m, q); }
    if (R.on) R.grope(L, list);
  }
  // talking is a noise too, and shouting is a loud one
  let hoarse = 0; const shout = (dt, N) => { hoarse -= dt; if (hoarse > 0) return; hoarse = 0.4; const add = (l, pos, o) => { if (l > 0.3) N.push(Object.assign({ pos: pos.slice(), loud: l > 0.78 ? 3.4 + (l - 0.78) * 9 : l * 2.6 }, o)); }; add(app.loud || 0, app.loco.headW, { you: 1 }); for (const f of app.net.near()) add(f.loud || 0, f.head, { who: f }); };
  let heardT = -99; app.heard = () => { const t = performance.now() / 1000; if (t - heardT < 25 || app.attack) return; heardT = t; snd.echoed = true; app.hud.say('Echo heard that', 2000); };
  // ---------- your own body: whole again after every death, and what happens as you lose pieces
  app.newBody = (force) => { const o = app.me, L = app.loco, s = V.SIZE; if (o && !force) return; if (app.pull) app.pull.clear(); if (o && !(o.ape && app.apes.dead.includes(o.ape))) { o.drop(); app.gore.free(o); } const b = (app.me = new V.Body({ phys: app.ph, rig: app.rig, scale: s, fur: V.furOf(app.me_.code), own: true })); b.alive = true; if (o) app.tell('new', b); b.onCrack = (t, p, big) => { app.goreSound('open', p, big); app.tell('tear', b, t, 1); }; b.onRip = (t, p) => { app.tell('tear', b, t, 2); app.goreSound(t < 4 || t === 14 ? 'big' : 'limb', p, t); app.hooks.lost(t); }; b.onPop = (p, k) => { app.goreSound('pop', p, k); app.buzz(0.6, 40); }; b.onOrgan = (i, p, k) => { app.goreSound('organ', p, i); app.tell('organ', b, i, k ? 2 : 1); }; L.crawl = false; app.flat = 0; b.kins(); b.follow(0); b.sync(0); deaf(); };
  app.tell = app.tell || (() => {}); // told to the other players, when there are any
  app.hooks = {
    ripped(a, t, p) { const h = app.hold.on_(a.body); if (!h.length) return; for (const i of h) { app.me.bloody(i, 0.05 + 0.05 * V.TEARS[t].blood); app.pulse(i, 1, 160); } app.apes.witness(p); app.noises.push({ pos: p.slice(), loud: 3 + 3 * V.TEARS[t].blood, you: 1 }); },
    lost() { deaf(); },
  };
  app.freed = (A, v) => { app.safeT = -5; const L = app.loco; L.jumped(app.headL); L.vel = v || [Math.sin(A.yaw) * 1.7, 0.3, Math.cos(A.yaw) * 1.7]; app.hud.say('You lived. ' + A.say(), 5500); if (A.fate.way === 'half') setTimeout(() => app.vr && app.me.st[1] === 2 && app.hud.say('Drag yourself along with your arms', 4500), 6200); };
  app.died = (A) => { const at = app.loco.headW.slice(); app.attack = null; app.things.dropAll(true); const b = app.me; b.held = null; app.hold.clear(); if (b.posed) b.limp(0); b.kins(); b.wake(); app.tell('fell', app.apes.adopt(b)); app.me = null; app.newBody(true); if (A.m && !app.round.on) A.m.pick({ head: app.world.spawn, hidden: true }, true); app.respawn(); app.wake = 1; app.hud.say(A.m ? A.say() : A.text, 4500); if (app.round.on) app.round.caught(at); };
  const buzz = app.buzz = (k, ms) => { for (const p of app.pads || []) { const h = p && p.hapticActuators && p.hapticActuators[0]; if (h && S.buzz > 0) try { h.pulse(k * S.buzz, ms); } catch (e) {} } };
  // your heart in your hands: two soft beats, faster the closer something hunting you is
  let beat = 0;
  function heart(dt) {
    let d = 99; for (const m of app.monsters) if ((m.state === 'chase' || m.state === 'stare') && m.quarry && !m.quarry.who) d = Math.min(d, m.near); if (d > 18) { beat = 0; return; }
    const gap = 0.42 + d * 0.028, was = beat; beat += dt / gap; const k = 0.5 - d * 0.02; if (Math.floor(beat) !== Math.floor(was) || was === 0) { app.pulse(0, k, 45); app.pulse(1, k, 45); } else if (Math.floor(beat - 0.28) !== Math.floor(was - 0.28)) { app.pulse(0, k * 0.6, 35); app.pulse(1, k * 0.6, 35); }
  }
  // ---------- the page behind the button: something is standing behind you, over what is left of somebody else
  function preview(t) {
    if (app.vr) return; if (!V.TEST) requestAnimationFrame(preview);
    const cv = $('view'), G = app.gfx, gl = G.gl, d = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d); if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, k = still ? 0 : t / 1000; G.time = still ? 3 : k; const asp = W / H, tall = asp < 1;
    const X = 29.2, Z = 48.3, s = V.SIZE, eye = [X, s * 0.98 + Math.sin(k * 1.6) * 0.006, Z], yaw = Math.PI / 2 + 0.12, q = M.qyaw(yaw), P = (v) => M.add([X, 0, Z], M.qrot(q, v)); app.rig.bodyYaw = yaw;
    const hs = [P([-0.36, 0.05, -0.28]), P([0.38, 0.05, -0.2])];
    app.rig.pose({ head: eye, headQ: M.qmul(M.qyaw(yaw + Math.sin(k * 0.5) * 0.3 - 0.1), M.qaxis([1, 0, 0], 0.03)), hands: hs.map((p) => ({ pos: p, q })), fingers: [[0, 0, 0], [0, 0, 0]], touch: [true, true], normals: [[0, 1, 0], [0, 1, 0]], scale: s, dt: 1 / 60, hideHead: false, yaw });
    if (!app.scene0) { app.scene0 = 1; app.apes.live = []; const a = app.apes.corpse([X - 0.62, 0, Z - 0.95], [3, 1], { yaw: 0.6, fur: [0.16, 0.42, 0.86] }); for (let i = 0; i < 200; i++) { app.ph.step(1 / 60); a.body.sync(1 / 60); } }
    { const b = app.me; b.own = false; b.kins(); b.follow(1 / 60); if (!still) app.ph.step(1 / 60); for (const q of app.ph.bodies) if (!q.asleep || q.posed) q.sync(1 / 60); app.ph.draw(app.gore, eye); app.gore.begin(app.ph.bodies); }
    const m = app.monsters[0]; if (!m.posed) { m.posed = 1; m.p = [X + 3.1, 0, Z - 0.75]; m.yaw = Math.PI / 2 - 0.1; m.state = 'lurk'; m.h = [0, 1].map((i) => { const a = m.ideal(i); return { p: a, a, b: a, s: 1 }; }); } m.last = eye; m.v = 0; m.animate(1 / 60, null, true);
    const c = [X - (tall ? 2.35 : 2.2), 0.62, Z + 0.35 + (still ? 0 : Math.sin(k * 0.16) * 0.22)], T = [X, tall ? 0.72 : 0.95, Z + (tall ? -0.15 : -0.72)]; shadows([X, 0.26, Z, 0.6, ...hs[0], 0.2, ...hs[1], 0.2], eye);
    G.glow = 0.16; G.vh = H; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const q2 = near(app.signs, c, 34).concat(tubes(c));
    G.scene(cameraVP(c, T, tall ? 1.05 : 0.88, asp), c, [{ bones: m.rig.full, meshes: m.meshes }], q2); G.glow = 0.05;
  }
  app.preview = preview; app.enter = enter;

  const other = (e) => e.target && e.target.closest && e.target.closest('#mic, claude-share'); addEventListener('pointerup', (e) => { if (other(e)) return; if (app.ready && !$('go').hidden) enter(false); }); addEventListener('keydown', (e) => { if (other(e)) return; if (app.ready && !$('go').hidden && (e.key === 'Enter' || e.key === ' ')) enter(false); });
  load().catch((e) => { console.error(e); note('Could not load: ' + e.message); });
})(globalThis.V || (globalThis.V = {}));
