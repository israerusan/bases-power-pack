/* Bases Power Pack */
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// (disabled):crypto
var require_crypto = __commonJS({
  "(disabled):crypto"() {
  }
});

// node_modules/tweetnacl/nacl-fast.js
var require_nacl_fast = __commonJS({
  "node_modules/tweetnacl/nacl-fast.js"(exports, module2) {
    (function(nacl2) {
      "use strict";
      var gf = function(init) {
        var i, r = new Float64Array(16);
        if (init) for (i = 0; i < init.length; i++) r[i] = init[i];
        return r;
      };
      var randombytes = function() {
        throw new Error("no PRNG");
      };
      var _0 = new Uint8Array(16);
      var _9 = new Uint8Array(32);
      _9[0] = 9;
      var gf0 = gf(), gf1 = gf([1]), _121665 = gf([56129, 1]), D = gf([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]), D2 = gf([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]), X = gf([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]), Y = gf([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]), I = gf([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);
      function ts64(x, i, h, l) {
        x[i] = h >> 24 & 255;
        x[i + 1] = h >> 16 & 255;
        x[i + 2] = h >> 8 & 255;
        x[i + 3] = h & 255;
        x[i + 4] = l >> 24 & 255;
        x[i + 5] = l >> 16 & 255;
        x[i + 6] = l >> 8 & 255;
        x[i + 7] = l & 255;
      }
      function vn(x, xi, y, yi, n) {
        var i, d = 0;
        for (i = 0; i < n; i++) d |= x[xi + i] ^ y[yi + i];
        return (1 & d - 1 >>> 8) - 1;
      }
      function crypto_verify_16(x, xi, y, yi) {
        return vn(x, xi, y, yi, 16);
      }
      function crypto_verify_32(x, xi, y, yi) {
        return vn(x, xi, y, yi, 32);
      }
      function core_salsa20(o, p, k, c) {
        var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
        var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
        for (var i = 0; i < 20; i += 2) {
          u = x0 + x12 | 0;
          x4 ^= u << 7 | u >>> 32 - 7;
          u = x4 + x0 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x4 | 0;
          x12 ^= u << 13 | u >>> 32 - 13;
          u = x12 + x8 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x1 | 0;
          x9 ^= u << 7 | u >>> 32 - 7;
          u = x9 + x5 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x9 | 0;
          x1 ^= u << 13 | u >>> 32 - 13;
          u = x1 + x13 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x6 | 0;
          x14 ^= u << 7 | u >>> 32 - 7;
          u = x14 + x10 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x14 | 0;
          x6 ^= u << 13 | u >>> 32 - 13;
          u = x6 + x2 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x11 | 0;
          x3 ^= u << 7 | u >>> 32 - 7;
          u = x3 + x15 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x3 | 0;
          x11 ^= u << 13 | u >>> 32 - 13;
          u = x11 + x7 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
          u = x0 + x3 | 0;
          x1 ^= u << 7 | u >>> 32 - 7;
          u = x1 + x0 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x1 | 0;
          x3 ^= u << 13 | u >>> 32 - 13;
          u = x3 + x2 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x4 | 0;
          x6 ^= u << 7 | u >>> 32 - 7;
          u = x6 + x5 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x6 | 0;
          x4 ^= u << 13 | u >>> 32 - 13;
          u = x4 + x7 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x9 | 0;
          x11 ^= u << 7 | u >>> 32 - 7;
          u = x11 + x10 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x11 | 0;
          x9 ^= u << 13 | u >>> 32 - 13;
          u = x9 + x8 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x14 | 0;
          x12 ^= u << 7 | u >>> 32 - 7;
          u = x12 + x15 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x12 | 0;
          x14 ^= u << 13 | u >>> 32 - 13;
          u = x14 + x13 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
        }
        x0 = x0 + j0 | 0;
        x1 = x1 + j1 | 0;
        x2 = x2 + j2 | 0;
        x3 = x3 + j3 | 0;
        x4 = x4 + j4 | 0;
        x5 = x5 + j5 | 0;
        x6 = x6 + j6 | 0;
        x7 = x7 + j7 | 0;
        x8 = x8 + j8 | 0;
        x9 = x9 + j9 | 0;
        x10 = x10 + j10 | 0;
        x11 = x11 + j11 | 0;
        x12 = x12 + j12 | 0;
        x13 = x13 + j13 | 0;
        x14 = x14 + j14 | 0;
        x15 = x15 + j15 | 0;
        o[0] = x0 >>> 0 & 255;
        o[1] = x0 >>> 8 & 255;
        o[2] = x0 >>> 16 & 255;
        o[3] = x0 >>> 24 & 255;
        o[4] = x1 >>> 0 & 255;
        o[5] = x1 >>> 8 & 255;
        o[6] = x1 >>> 16 & 255;
        o[7] = x1 >>> 24 & 255;
        o[8] = x2 >>> 0 & 255;
        o[9] = x2 >>> 8 & 255;
        o[10] = x2 >>> 16 & 255;
        o[11] = x2 >>> 24 & 255;
        o[12] = x3 >>> 0 & 255;
        o[13] = x3 >>> 8 & 255;
        o[14] = x3 >>> 16 & 255;
        o[15] = x3 >>> 24 & 255;
        o[16] = x4 >>> 0 & 255;
        o[17] = x4 >>> 8 & 255;
        o[18] = x4 >>> 16 & 255;
        o[19] = x4 >>> 24 & 255;
        o[20] = x5 >>> 0 & 255;
        o[21] = x5 >>> 8 & 255;
        o[22] = x5 >>> 16 & 255;
        o[23] = x5 >>> 24 & 255;
        o[24] = x6 >>> 0 & 255;
        o[25] = x6 >>> 8 & 255;
        o[26] = x6 >>> 16 & 255;
        o[27] = x6 >>> 24 & 255;
        o[28] = x7 >>> 0 & 255;
        o[29] = x7 >>> 8 & 255;
        o[30] = x7 >>> 16 & 255;
        o[31] = x7 >>> 24 & 255;
        o[32] = x8 >>> 0 & 255;
        o[33] = x8 >>> 8 & 255;
        o[34] = x8 >>> 16 & 255;
        o[35] = x8 >>> 24 & 255;
        o[36] = x9 >>> 0 & 255;
        o[37] = x9 >>> 8 & 255;
        o[38] = x9 >>> 16 & 255;
        o[39] = x9 >>> 24 & 255;
        o[40] = x10 >>> 0 & 255;
        o[41] = x10 >>> 8 & 255;
        o[42] = x10 >>> 16 & 255;
        o[43] = x10 >>> 24 & 255;
        o[44] = x11 >>> 0 & 255;
        o[45] = x11 >>> 8 & 255;
        o[46] = x11 >>> 16 & 255;
        o[47] = x11 >>> 24 & 255;
        o[48] = x12 >>> 0 & 255;
        o[49] = x12 >>> 8 & 255;
        o[50] = x12 >>> 16 & 255;
        o[51] = x12 >>> 24 & 255;
        o[52] = x13 >>> 0 & 255;
        o[53] = x13 >>> 8 & 255;
        o[54] = x13 >>> 16 & 255;
        o[55] = x13 >>> 24 & 255;
        o[56] = x14 >>> 0 & 255;
        o[57] = x14 >>> 8 & 255;
        o[58] = x14 >>> 16 & 255;
        o[59] = x14 >>> 24 & 255;
        o[60] = x15 >>> 0 & 255;
        o[61] = x15 >>> 8 & 255;
        o[62] = x15 >>> 16 & 255;
        o[63] = x15 >>> 24 & 255;
      }
      function core_hsalsa20(o, p, k, c) {
        var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
        var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
        for (var i = 0; i < 20; i += 2) {
          u = x0 + x12 | 0;
          x4 ^= u << 7 | u >>> 32 - 7;
          u = x4 + x0 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x4 | 0;
          x12 ^= u << 13 | u >>> 32 - 13;
          u = x12 + x8 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x1 | 0;
          x9 ^= u << 7 | u >>> 32 - 7;
          u = x9 + x5 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x9 | 0;
          x1 ^= u << 13 | u >>> 32 - 13;
          u = x1 + x13 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x6 | 0;
          x14 ^= u << 7 | u >>> 32 - 7;
          u = x14 + x10 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x14 | 0;
          x6 ^= u << 13 | u >>> 32 - 13;
          u = x6 + x2 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x11 | 0;
          x3 ^= u << 7 | u >>> 32 - 7;
          u = x3 + x15 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x3 | 0;
          x11 ^= u << 13 | u >>> 32 - 13;
          u = x11 + x7 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
          u = x0 + x3 | 0;
          x1 ^= u << 7 | u >>> 32 - 7;
          u = x1 + x0 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x1 | 0;
          x3 ^= u << 13 | u >>> 32 - 13;
          u = x3 + x2 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x4 | 0;
          x6 ^= u << 7 | u >>> 32 - 7;
          u = x6 + x5 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x6 | 0;
          x4 ^= u << 13 | u >>> 32 - 13;
          u = x4 + x7 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x9 | 0;
          x11 ^= u << 7 | u >>> 32 - 7;
          u = x11 + x10 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x11 | 0;
          x9 ^= u << 13 | u >>> 32 - 13;
          u = x9 + x8 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x14 | 0;
          x12 ^= u << 7 | u >>> 32 - 7;
          u = x12 + x15 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x12 | 0;
          x14 ^= u << 13 | u >>> 32 - 13;
          u = x14 + x13 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
        }
        o[0] = x0 >>> 0 & 255;
        o[1] = x0 >>> 8 & 255;
        o[2] = x0 >>> 16 & 255;
        o[3] = x0 >>> 24 & 255;
        o[4] = x5 >>> 0 & 255;
        o[5] = x5 >>> 8 & 255;
        o[6] = x5 >>> 16 & 255;
        o[7] = x5 >>> 24 & 255;
        o[8] = x10 >>> 0 & 255;
        o[9] = x10 >>> 8 & 255;
        o[10] = x10 >>> 16 & 255;
        o[11] = x10 >>> 24 & 255;
        o[12] = x15 >>> 0 & 255;
        o[13] = x15 >>> 8 & 255;
        o[14] = x15 >>> 16 & 255;
        o[15] = x15 >>> 24 & 255;
        o[16] = x6 >>> 0 & 255;
        o[17] = x6 >>> 8 & 255;
        o[18] = x6 >>> 16 & 255;
        o[19] = x6 >>> 24 & 255;
        o[20] = x7 >>> 0 & 255;
        o[21] = x7 >>> 8 & 255;
        o[22] = x7 >>> 16 & 255;
        o[23] = x7 >>> 24 & 255;
        o[24] = x8 >>> 0 & 255;
        o[25] = x8 >>> 8 & 255;
        o[26] = x8 >>> 16 & 255;
        o[27] = x8 >>> 24 & 255;
        o[28] = x9 >>> 0 & 255;
        o[29] = x9 >>> 8 & 255;
        o[30] = x9 >>> 16 & 255;
        o[31] = x9 >>> 24 & 255;
      }
      function crypto_core_salsa20(out, inp, k, c) {
        core_salsa20(out, inp, k, c);
      }
      function crypto_core_hsalsa20(out, inp, k, c) {
        core_hsalsa20(out, inp, k, c);
      }
      var sigma = new Uint8Array([101, 120, 112, 97, 110, 100, 32, 51, 50, 45, 98, 121, 116, 101, 32, 107]);
      function crypto_stream_salsa20_xor(c, cpos, m, mpos, b, n, k) {
        var z = new Uint8Array(16), x = new Uint8Array(64);
        var u, i;
        for (i = 0; i < 16; i++) z[i] = 0;
        for (i = 0; i < 8; i++) z[i] = n[i];
        while (b >= 64) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < 64; i++) c[cpos + i] = m[mpos + i] ^ x[i];
          u = 1;
          for (i = 8; i < 16; i++) {
            u = u + (z[i] & 255) | 0;
            z[i] = u & 255;
            u >>>= 8;
          }
          b -= 64;
          cpos += 64;
          mpos += 64;
        }
        if (b > 0) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < b; i++) c[cpos + i] = m[mpos + i] ^ x[i];
        }
        return 0;
      }
      function crypto_stream_salsa20(c, cpos, b, n, k) {
        var z = new Uint8Array(16), x = new Uint8Array(64);
        var u, i;
        for (i = 0; i < 16; i++) z[i] = 0;
        for (i = 0; i < 8; i++) z[i] = n[i];
        while (b >= 64) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < 64; i++) c[cpos + i] = x[i];
          u = 1;
          for (i = 8; i < 16; i++) {
            u = u + (z[i] & 255) | 0;
            z[i] = u & 255;
            u >>>= 8;
          }
          b -= 64;
          cpos += 64;
        }
        if (b > 0) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < b; i++) c[cpos + i] = x[i];
        }
        return 0;
      }
      function crypto_stream(c, cpos, d, n, k) {
        var s = new Uint8Array(32);
        crypto_core_hsalsa20(s, n, k, sigma);
        var sn = new Uint8Array(8);
        for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
        return crypto_stream_salsa20(c, cpos, d, sn, s);
      }
      function crypto_stream_xor(c, cpos, m, mpos, d, n, k) {
        var s = new Uint8Array(32);
        crypto_core_hsalsa20(s, n, k, sigma);
        var sn = new Uint8Array(8);
        for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
        return crypto_stream_salsa20_xor(c, cpos, m, mpos, d, sn, s);
      }
      var poly1305 = function(key) {
        this.buffer = new Uint8Array(16);
        this.r = new Uint16Array(10);
        this.h = new Uint16Array(10);
        this.pad = new Uint16Array(8);
        this.leftover = 0;
        this.fin = 0;
        var t0, t1, t2, t3, t4, t5, t6, t7;
        t0 = key[0] & 255 | (key[1] & 255) << 8;
        this.r[0] = t0 & 8191;
        t1 = key[2] & 255 | (key[3] & 255) << 8;
        this.r[1] = (t0 >>> 13 | t1 << 3) & 8191;
        t2 = key[4] & 255 | (key[5] & 255) << 8;
        this.r[2] = (t1 >>> 10 | t2 << 6) & 7939;
        t3 = key[6] & 255 | (key[7] & 255) << 8;
        this.r[3] = (t2 >>> 7 | t3 << 9) & 8191;
        t4 = key[8] & 255 | (key[9] & 255) << 8;
        this.r[4] = (t3 >>> 4 | t4 << 12) & 255;
        this.r[5] = t4 >>> 1 & 8190;
        t5 = key[10] & 255 | (key[11] & 255) << 8;
        this.r[6] = (t4 >>> 14 | t5 << 2) & 8191;
        t6 = key[12] & 255 | (key[13] & 255) << 8;
        this.r[7] = (t5 >>> 11 | t6 << 5) & 8065;
        t7 = key[14] & 255 | (key[15] & 255) << 8;
        this.r[8] = (t6 >>> 8 | t7 << 8) & 8191;
        this.r[9] = t7 >>> 5 & 127;
        this.pad[0] = key[16] & 255 | (key[17] & 255) << 8;
        this.pad[1] = key[18] & 255 | (key[19] & 255) << 8;
        this.pad[2] = key[20] & 255 | (key[21] & 255) << 8;
        this.pad[3] = key[22] & 255 | (key[23] & 255) << 8;
        this.pad[4] = key[24] & 255 | (key[25] & 255) << 8;
        this.pad[5] = key[26] & 255 | (key[27] & 255) << 8;
        this.pad[6] = key[28] & 255 | (key[29] & 255) << 8;
        this.pad[7] = key[30] & 255 | (key[31] & 255) << 8;
      };
      poly1305.prototype.blocks = function(m, mpos, bytes) {
        var hibit = this.fin ? 0 : 1 << 11;
        var t0, t1, t2, t3, t4, t5, t6, t7, c;
        var d0, d1, d2, d3, d4, d5, d6, d7, d8, d9;
        var h0 = this.h[0], h1 = this.h[1], h2 = this.h[2], h3 = this.h[3], h4 = this.h[4], h5 = this.h[5], h6 = this.h[6], h7 = this.h[7], h8 = this.h[8], h9 = this.h[9];
        var r0 = this.r[0], r1 = this.r[1], r2 = this.r[2], r3 = this.r[3], r4 = this.r[4], r5 = this.r[5], r6 = this.r[6], r7 = this.r[7], r8 = this.r[8], r9 = this.r[9];
        while (bytes >= 16) {
          t0 = m[mpos + 0] & 255 | (m[mpos + 1] & 255) << 8;
          h0 += t0 & 8191;
          t1 = m[mpos + 2] & 255 | (m[mpos + 3] & 255) << 8;
          h1 += (t0 >>> 13 | t1 << 3) & 8191;
          t2 = m[mpos + 4] & 255 | (m[mpos + 5] & 255) << 8;
          h2 += (t1 >>> 10 | t2 << 6) & 8191;
          t3 = m[mpos + 6] & 255 | (m[mpos + 7] & 255) << 8;
          h3 += (t2 >>> 7 | t3 << 9) & 8191;
          t4 = m[mpos + 8] & 255 | (m[mpos + 9] & 255) << 8;
          h4 += (t3 >>> 4 | t4 << 12) & 8191;
          h5 += t4 >>> 1 & 8191;
          t5 = m[mpos + 10] & 255 | (m[mpos + 11] & 255) << 8;
          h6 += (t4 >>> 14 | t5 << 2) & 8191;
          t6 = m[mpos + 12] & 255 | (m[mpos + 13] & 255) << 8;
          h7 += (t5 >>> 11 | t6 << 5) & 8191;
          t7 = m[mpos + 14] & 255 | (m[mpos + 15] & 255) << 8;
          h8 += (t6 >>> 8 | t7 << 8) & 8191;
          h9 += t7 >>> 5 | hibit;
          c = 0;
          d0 = c;
          d0 += h0 * r0;
          d0 += h1 * (5 * r9);
          d0 += h2 * (5 * r8);
          d0 += h3 * (5 * r7);
          d0 += h4 * (5 * r6);
          c = d0 >>> 13;
          d0 &= 8191;
          d0 += h5 * (5 * r5);
          d0 += h6 * (5 * r4);
          d0 += h7 * (5 * r3);
          d0 += h8 * (5 * r2);
          d0 += h9 * (5 * r1);
          c += d0 >>> 13;
          d0 &= 8191;
          d1 = c;
          d1 += h0 * r1;
          d1 += h1 * r0;
          d1 += h2 * (5 * r9);
          d1 += h3 * (5 * r8);
          d1 += h4 * (5 * r7);
          c = d1 >>> 13;
          d1 &= 8191;
          d1 += h5 * (5 * r6);
          d1 += h6 * (5 * r5);
          d1 += h7 * (5 * r4);
          d1 += h8 * (5 * r3);
          d1 += h9 * (5 * r2);
          c += d1 >>> 13;
          d1 &= 8191;
          d2 = c;
          d2 += h0 * r2;
          d2 += h1 * r1;
          d2 += h2 * r0;
          d2 += h3 * (5 * r9);
          d2 += h4 * (5 * r8);
          c = d2 >>> 13;
          d2 &= 8191;
          d2 += h5 * (5 * r7);
          d2 += h6 * (5 * r6);
          d2 += h7 * (5 * r5);
          d2 += h8 * (5 * r4);
          d2 += h9 * (5 * r3);
          c += d2 >>> 13;
          d2 &= 8191;
          d3 = c;
          d3 += h0 * r3;
          d3 += h1 * r2;
          d3 += h2 * r1;
          d3 += h3 * r0;
          d3 += h4 * (5 * r9);
          c = d3 >>> 13;
          d3 &= 8191;
          d3 += h5 * (5 * r8);
          d3 += h6 * (5 * r7);
          d3 += h7 * (5 * r6);
          d3 += h8 * (5 * r5);
          d3 += h9 * (5 * r4);
          c += d3 >>> 13;
          d3 &= 8191;
          d4 = c;
          d4 += h0 * r4;
          d4 += h1 * r3;
          d4 += h2 * r2;
          d4 += h3 * r1;
          d4 += h4 * r0;
          c = d4 >>> 13;
          d4 &= 8191;
          d4 += h5 * (5 * r9);
          d4 += h6 * (5 * r8);
          d4 += h7 * (5 * r7);
          d4 += h8 * (5 * r6);
          d4 += h9 * (5 * r5);
          c += d4 >>> 13;
          d4 &= 8191;
          d5 = c;
          d5 += h0 * r5;
          d5 += h1 * r4;
          d5 += h2 * r3;
          d5 += h3 * r2;
          d5 += h4 * r1;
          c = d5 >>> 13;
          d5 &= 8191;
          d5 += h5 * r0;
          d5 += h6 * (5 * r9);
          d5 += h7 * (5 * r8);
          d5 += h8 * (5 * r7);
          d5 += h9 * (5 * r6);
          c += d5 >>> 13;
          d5 &= 8191;
          d6 = c;
          d6 += h0 * r6;
          d6 += h1 * r5;
          d6 += h2 * r4;
          d6 += h3 * r3;
          d6 += h4 * r2;
          c = d6 >>> 13;
          d6 &= 8191;
          d6 += h5 * r1;
          d6 += h6 * r0;
          d6 += h7 * (5 * r9);
          d6 += h8 * (5 * r8);
          d6 += h9 * (5 * r7);
          c += d6 >>> 13;
          d6 &= 8191;
          d7 = c;
          d7 += h0 * r7;
          d7 += h1 * r6;
          d7 += h2 * r5;
          d7 += h3 * r4;
          d7 += h4 * r3;
          c = d7 >>> 13;
          d7 &= 8191;
          d7 += h5 * r2;
          d7 += h6 * r1;
          d7 += h7 * r0;
          d7 += h8 * (5 * r9);
          d7 += h9 * (5 * r8);
          c += d7 >>> 13;
          d7 &= 8191;
          d8 = c;
          d8 += h0 * r8;
          d8 += h1 * r7;
          d8 += h2 * r6;
          d8 += h3 * r5;
          d8 += h4 * r4;
          c = d8 >>> 13;
          d8 &= 8191;
          d8 += h5 * r3;
          d8 += h6 * r2;
          d8 += h7 * r1;
          d8 += h8 * r0;
          d8 += h9 * (5 * r9);
          c += d8 >>> 13;
          d8 &= 8191;
          d9 = c;
          d9 += h0 * r9;
          d9 += h1 * r8;
          d9 += h2 * r7;
          d9 += h3 * r6;
          d9 += h4 * r5;
          c = d9 >>> 13;
          d9 &= 8191;
          d9 += h5 * r4;
          d9 += h6 * r3;
          d9 += h7 * r2;
          d9 += h8 * r1;
          d9 += h9 * r0;
          c += d9 >>> 13;
          d9 &= 8191;
          c = (c << 2) + c | 0;
          c = c + d0 | 0;
          d0 = c & 8191;
          c = c >>> 13;
          d1 += c;
          h0 = d0;
          h1 = d1;
          h2 = d2;
          h3 = d3;
          h4 = d4;
          h5 = d5;
          h6 = d6;
          h7 = d7;
          h8 = d8;
          h9 = d9;
          mpos += 16;
          bytes -= 16;
        }
        this.h[0] = h0;
        this.h[1] = h1;
        this.h[2] = h2;
        this.h[3] = h3;
        this.h[4] = h4;
        this.h[5] = h5;
        this.h[6] = h6;
        this.h[7] = h7;
        this.h[8] = h8;
        this.h[9] = h9;
      };
      poly1305.prototype.finish = function(mac, macpos) {
        var g = new Uint16Array(10);
        var c, mask, f, i;
        if (this.leftover) {
          i = this.leftover;
          this.buffer[i++] = 1;
          for (; i < 16; i++) this.buffer[i] = 0;
          this.fin = 1;
          this.blocks(this.buffer, 0, 16);
        }
        c = this.h[1] >>> 13;
        this.h[1] &= 8191;
        for (i = 2; i < 10; i++) {
          this.h[i] += c;
          c = this.h[i] >>> 13;
          this.h[i] &= 8191;
        }
        this.h[0] += c * 5;
        c = this.h[0] >>> 13;
        this.h[0] &= 8191;
        this.h[1] += c;
        c = this.h[1] >>> 13;
        this.h[1] &= 8191;
        this.h[2] += c;
        g[0] = this.h[0] + 5;
        c = g[0] >>> 13;
        g[0] &= 8191;
        for (i = 1; i < 10; i++) {
          g[i] = this.h[i] + c;
          c = g[i] >>> 13;
          g[i] &= 8191;
        }
        g[9] -= 1 << 13;
        mask = (c ^ 1) - 1;
        for (i = 0; i < 10; i++) g[i] &= mask;
        mask = ~mask;
        for (i = 0; i < 10; i++) this.h[i] = this.h[i] & mask | g[i];
        this.h[0] = (this.h[0] | this.h[1] << 13) & 65535;
        this.h[1] = (this.h[1] >>> 3 | this.h[2] << 10) & 65535;
        this.h[2] = (this.h[2] >>> 6 | this.h[3] << 7) & 65535;
        this.h[3] = (this.h[3] >>> 9 | this.h[4] << 4) & 65535;
        this.h[4] = (this.h[4] >>> 12 | this.h[5] << 1 | this.h[6] << 14) & 65535;
        this.h[5] = (this.h[6] >>> 2 | this.h[7] << 11) & 65535;
        this.h[6] = (this.h[7] >>> 5 | this.h[8] << 8) & 65535;
        this.h[7] = (this.h[8] >>> 8 | this.h[9] << 5) & 65535;
        f = this.h[0] + this.pad[0];
        this.h[0] = f & 65535;
        for (i = 1; i < 8; i++) {
          f = (this.h[i] + this.pad[i] | 0) + (f >>> 16) | 0;
          this.h[i] = f & 65535;
        }
        mac[macpos + 0] = this.h[0] >>> 0 & 255;
        mac[macpos + 1] = this.h[0] >>> 8 & 255;
        mac[macpos + 2] = this.h[1] >>> 0 & 255;
        mac[macpos + 3] = this.h[1] >>> 8 & 255;
        mac[macpos + 4] = this.h[2] >>> 0 & 255;
        mac[macpos + 5] = this.h[2] >>> 8 & 255;
        mac[macpos + 6] = this.h[3] >>> 0 & 255;
        mac[macpos + 7] = this.h[3] >>> 8 & 255;
        mac[macpos + 8] = this.h[4] >>> 0 & 255;
        mac[macpos + 9] = this.h[4] >>> 8 & 255;
        mac[macpos + 10] = this.h[5] >>> 0 & 255;
        mac[macpos + 11] = this.h[5] >>> 8 & 255;
        mac[macpos + 12] = this.h[6] >>> 0 & 255;
        mac[macpos + 13] = this.h[6] >>> 8 & 255;
        mac[macpos + 14] = this.h[7] >>> 0 & 255;
        mac[macpos + 15] = this.h[7] >>> 8 & 255;
      };
      poly1305.prototype.update = function(m, mpos, bytes) {
        var i, want;
        if (this.leftover) {
          want = 16 - this.leftover;
          if (want > bytes)
            want = bytes;
          for (i = 0; i < want; i++)
            this.buffer[this.leftover + i] = m[mpos + i];
          bytes -= want;
          mpos += want;
          this.leftover += want;
          if (this.leftover < 16)
            return;
          this.blocks(this.buffer, 0, 16);
          this.leftover = 0;
        }
        if (bytes >= 16) {
          want = bytes - bytes % 16;
          this.blocks(m, mpos, want);
          mpos += want;
          bytes -= want;
        }
        if (bytes) {
          for (i = 0; i < bytes; i++)
            this.buffer[this.leftover + i] = m[mpos + i];
          this.leftover += bytes;
        }
      };
      function crypto_onetimeauth(out, outpos, m, mpos, n, k) {
        var s = new poly1305(k);
        s.update(m, mpos, n);
        s.finish(out, outpos);
        return 0;
      }
      function crypto_onetimeauth_verify(h, hpos, m, mpos, n, k) {
        var x = new Uint8Array(16);
        crypto_onetimeauth(x, 0, m, mpos, n, k);
        return crypto_verify_16(h, hpos, x, 0);
      }
      function crypto_secretbox(c, m, d, n, k) {
        var i;
        if (d < 32) return -1;
        crypto_stream_xor(c, 0, m, 0, d, n, k);
        crypto_onetimeauth(c, 16, c, 32, d - 32, c);
        for (i = 0; i < 16; i++) c[i] = 0;
        return 0;
      }
      function crypto_secretbox_open(m, c, d, n, k) {
        var i;
        var x = new Uint8Array(32);
        if (d < 32) return -1;
        crypto_stream(x, 0, 32, n, k);
        if (crypto_onetimeauth_verify(c, 16, c, 32, d - 32, x) !== 0) return -1;
        crypto_stream_xor(m, 0, c, 0, d, n, k);
        for (i = 0; i < 32; i++) m[i] = 0;
        return 0;
      }
      function set25519(r, a) {
        var i;
        for (i = 0; i < 16; i++) r[i] = a[i] | 0;
      }
      function car25519(o) {
        var i, v, c = 1;
        for (i = 0; i < 16; i++) {
          v = o[i] + c + 65535;
          c = Math.floor(v / 65536);
          o[i] = v - c * 65536;
        }
        o[0] += c - 1 + 37 * (c - 1);
      }
      function sel25519(p, q, b) {
        var t, c = ~(b - 1);
        for (var i = 0; i < 16; i++) {
          t = c & (p[i] ^ q[i]);
          p[i] ^= t;
          q[i] ^= t;
        }
      }
      function pack25519(o, n) {
        var i, j, b;
        var m = gf(), t = gf();
        for (i = 0; i < 16; i++) t[i] = n[i];
        car25519(t);
        car25519(t);
        car25519(t);
        for (j = 0; j < 2; j++) {
          m[0] = t[0] - 65517;
          for (i = 1; i < 15; i++) {
            m[i] = t[i] - 65535 - (m[i - 1] >> 16 & 1);
            m[i - 1] &= 65535;
          }
          m[15] = t[15] - 32767 - (m[14] >> 16 & 1);
          b = m[15] >> 16 & 1;
          m[14] &= 65535;
          sel25519(t, m, 1 - b);
        }
        for (i = 0; i < 16; i++) {
          o[2 * i] = t[i] & 255;
          o[2 * i + 1] = t[i] >> 8;
        }
      }
      function neq25519(a, b) {
        var c = new Uint8Array(32), d = new Uint8Array(32);
        pack25519(c, a);
        pack25519(d, b);
        return crypto_verify_32(c, 0, d, 0);
      }
      function par25519(a) {
        var d = new Uint8Array(32);
        pack25519(d, a);
        return d[0] & 1;
      }
      function unpack25519(o, n) {
        var i;
        for (i = 0; i < 16; i++) o[i] = n[2 * i] + (n[2 * i + 1] << 8);
        o[15] &= 32767;
      }
      function A(o, a, b) {
        for (var i = 0; i < 16; i++) o[i] = a[i] + b[i];
      }
      function Z(o, a, b) {
        for (var i = 0; i < 16; i++) o[i] = a[i] - b[i];
      }
      function M(o, a, b) {
        var v, c, t0 = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, t6 = 0, t7 = 0, t8 = 0, t9 = 0, t10 = 0, t11 = 0, t12 = 0, t13 = 0, t14 = 0, t15 = 0, t16 = 0, t17 = 0, t18 = 0, t19 = 0, t20 = 0, t21 = 0, t22 = 0, t23 = 0, t24 = 0, t25 = 0, t26 = 0, t27 = 0, t28 = 0, t29 = 0, t30 = 0, b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7], b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11], b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
        v = a[0];
        t0 += v * b0;
        t1 += v * b1;
        t2 += v * b2;
        t3 += v * b3;
        t4 += v * b4;
        t5 += v * b5;
        t6 += v * b6;
        t7 += v * b7;
        t8 += v * b8;
        t9 += v * b9;
        t10 += v * b10;
        t11 += v * b11;
        t12 += v * b12;
        t13 += v * b13;
        t14 += v * b14;
        t15 += v * b15;
        v = a[1];
        t1 += v * b0;
        t2 += v * b1;
        t3 += v * b2;
        t4 += v * b3;
        t5 += v * b4;
        t6 += v * b5;
        t7 += v * b6;
        t8 += v * b7;
        t9 += v * b8;
        t10 += v * b9;
        t11 += v * b10;
        t12 += v * b11;
        t13 += v * b12;
        t14 += v * b13;
        t15 += v * b14;
        t16 += v * b15;
        v = a[2];
        t2 += v * b0;
        t3 += v * b1;
        t4 += v * b2;
        t5 += v * b3;
        t6 += v * b4;
        t7 += v * b5;
        t8 += v * b6;
        t9 += v * b7;
        t10 += v * b8;
        t11 += v * b9;
        t12 += v * b10;
        t13 += v * b11;
        t14 += v * b12;
        t15 += v * b13;
        t16 += v * b14;
        t17 += v * b15;
        v = a[3];
        t3 += v * b0;
        t4 += v * b1;
        t5 += v * b2;
        t6 += v * b3;
        t7 += v * b4;
        t8 += v * b5;
        t9 += v * b6;
        t10 += v * b7;
        t11 += v * b8;
        t12 += v * b9;
        t13 += v * b10;
        t14 += v * b11;
        t15 += v * b12;
        t16 += v * b13;
        t17 += v * b14;
        t18 += v * b15;
        v = a[4];
        t4 += v * b0;
        t5 += v * b1;
        t6 += v * b2;
        t7 += v * b3;
        t8 += v * b4;
        t9 += v * b5;
        t10 += v * b6;
        t11 += v * b7;
        t12 += v * b8;
        t13 += v * b9;
        t14 += v * b10;
        t15 += v * b11;
        t16 += v * b12;
        t17 += v * b13;
        t18 += v * b14;
        t19 += v * b15;
        v = a[5];
        t5 += v * b0;
        t6 += v * b1;
        t7 += v * b2;
        t8 += v * b3;
        t9 += v * b4;
        t10 += v * b5;
        t11 += v * b6;
        t12 += v * b7;
        t13 += v * b8;
        t14 += v * b9;
        t15 += v * b10;
        t16 += v * b11;
        t17 += v * b12;
        t18 += v * b13;
        t19 += v * b14;
        t20 += v * b15;
        v = a[6];
        t6 += v * b0;
        t7 += v * b1;
        t8 += v * b2;
        t9 += v * b3;
        t10 += v * b4;
        t11 += v * b5;
        t12 += v * b6;
        t13 += v * b7;
        t14 += v * b8;
        t15 += v * b9;
        t16 += v * b10;
        t17 += v * b11;
        t18 += v * b12;
        t19 += v * b13;
        t20 += v * b14;
        t21 += v * b15;
        v = a[7];
        t7 += v * b0;
        t8 += v * b1;
        t9 += v * b2;
        t10 += v * b3;
        t11 += v * b4;
        t12 += v * b5;
        t13 += v * b6;
        t14 += v * b7;
        t15 += v * b8;
        t16 += v * b9;
        t17 += v * b10;
        t18 += v * b11;
        t19 += v * b12;
        t20 += v * b13;
        t21 += v * b14;
        t22 += v * b15;
        v = a[8];
        t8 += v * b0;
        t9 += v * b1;
        t10 += v * b2;
        t11 += v * b3;
        t12 += v * b4;
        t13 += v * b5;
        t14 += v * b6;
        t15 += v * b7;
        t16 += v * b8;
        t17 += v * b9;
        t18 += v * b10;
        t19 += v * b11;
        t20 += v * b12;
        t21 += v * b13;
        t22 += v * b14;
        t23 += v * b15;
        v = a[9];
        t9 += v * b0;
        t10 += v * b1;
        t11 += v * b2;
        t12 += v * b3;
        t13 += v * b4;
        t14 += v * b5;
        t15 += v * b6;
        t16 += v * b7;
        t17 += v * b8;
        t18 += v * b9;
        t19 += v * b10;
        t20 += v * b11;
        t21 += v * b12;
        t22 += v * b13;
        t23 += v * b14;
        t24 += v * b15;
        v = a[10];
        t10 += v * b0;
        t11 += v * b1;
        t12 += v * b2;
        t13 += v * b3;
        t14 += v * b4;
        t15 += v * b5;
        t16 += v * b6;
        t17 += v * b7;
        t18 += v * b8;
        t19 += v * b9;
        t20 += v * b10;
        t21 += v * b11;
        t22 += v * b12;
        t23 += v * b13;
        t24 += v * b14;
        t25 += v * b15;
        v = a[11];
        t11 += v * b0;
        t12 += v * b1;
        t13 += v * b2;
        t14 += v * b3;
        t15 += v * b4;
        t16 += v * b5;
        t17 += v * b6;
        t18 += v * b7;
        t19 += v * b8;
        t20 += v * b9;
        t21 += v * b10;
        t22 += v * b11;
        t23 += v * b12;
        t24 += v * b13;
        t25 += v * b14;
        t26 += v * b15;
        v = a[12];
        t12 += v * b0;
        t13 += v * b1;
        t14 += v * b2;
        t15 += v * b3;
        t16 += v * b4;
        t17 += v * b5;
        t18 += v * b6;
        t19 += v * b7;
        t20 += v * b8;
        t21 += v * b9;
        t22 += v * b10;
        t23 += v * b11;
        t24 += v * b12;
        t25 += v * b13;
        t26 += v * b14;
        t27 += v * b15;
        v = a[13];
        t13 += v * b0;
        t14 += v * b1;
        t15 += v * b2;
        t16 += v * b3;
        t17 += v * b4;
        t18 += v * b5;
        t19 += v * b6;
        t20 += v * b7;
        t21 += v * b8;
        t22 += v * b9;
        t23 += v * b10;
        t24 += v * b11;
        t25 += v * b12;
        t26 += v * b13;
        t27 += v * b14;
        t28 += v * b15;
        v = a[14];
        t14 += v * b0;
        t15 += v * b1;
        t16 += v * b2;
        t17 += v * b3;
        t18 += v * b4;
        t19 += v * b5;
        t20 += v * b6;
        t21 += v * b7;
        t22 += v * b8;
        t23 += v * b9;
        t24 += v * b10;
        t25 += v * b11;
        t26 += v * b12;
        t27 += v * b13;
        t28 += v * b14;
        t29 += v * b15;
        v = a[15];
        t15 += v * b0;
        t16 += v * b1;
        t17 += v * b2;
        t18 += v * b3;
        t19 += v * b4;
        t20 += v * b5;
        t21 += v * b6;
        t22 += v * b7;
        t23 += v * b8;
        t24 += v * b9;
        t25 += v * b10;
        t26 += v * b11;
        t27 += v * b12;
        t28 += v * b13;
        t29 += v * b14;
        t30 += v * b15;
        t0 += 38 * t16;
        t1 += 38 * t17;
        t2 += 38 * t18;
        t3 += 38 * t19;
        t4 += 38 * t20;
        t5 += 38 * t21;
        t6 += 38 * t22;
        t7 += 38 * t23;
        t8 += 38 * t24;
        t9 += 38 * t25;
        t10 += 38 * t26;
        t11 += 38 * t27;
        t12 += 38 * t28;
        t13 += 38 * t29;
        t14 += 38 * t30;
        c = 1;
        v = t0 + c + 65535;
        c = Math.floor(v / 65536);
        t0 = v - c * 65536;
        v = t1 + c + 65535;
        c = Math.floor(v / 65536);
        t1 = v - c * 65536;
        v = t2 + c + 65535;
        c = Math.floor(v / 65536);
        t2 = v - c * 65536;
        v = t3 + c + 65535;
        c = Math.floor(v / 65536);
        t3 = v - c * 65536;
        v = t4 + c + 65535;
        c = Math.floor(v / 65536);
        t4 = v - c * 65536;
        v = t5 + c + 65535;
        c = Math.floor(v / 65536);
        t5 = v - c * 65536;
        v = t6 + c + 65535;
        c = Math.floor(v / 65536);
        t6 = v - c * 65536;
        v = t7 + c + 65535;
        c = Math.floor(v / 65536);
        t7 = v - c * 65536;
        v = t8 + c + 65535;
        c = Math.floor(v / 65536);
        t8 = v - c * 65536;
        v = t9 + c + 65535;
        c = Math.floor(v / 65536);
        t9 = v - c * 65536;
        v = t10 + c + 65535;
        c = Math.floor(v / 65536);
        t10 = v - c * 65536;
        v = t11 + c + 65535;
        c = Math.floor(v / 65536);
        t11 = v - c * 65536;
        v = t12 + c + 65535;
        c = Math.floor(v / 65536);
        t12 = v - c * 65536;
        v = t13 + c + 65535;
        c = Math.floor(v / 65536);
        t13 = v - c * 65536;
        v = t14 + c + 65535;
        c = Math.floor(v / 65536);
        t14 = v - c * 65536;
        v = t15 + c + 65535;
        c = Math.floor(v / 65536);
        t15 = v - c * 65536;
        t0 += c - 1 + 37 * (c - 1);
        c = 1;
        v = t0 + c + 65535;
        c = Math.floor(v / 65536);
        t0 = v - c * 65536;
        v = t1 + c + 65535;
        c = Math.floor(v / 65536);
        t1 = v - c * 65536;
        v = t2 + c + 65535;
        c = Math.floor(v / 65536);
        t2 = v - c * 65536;
        v = t3 + c + 65535;
        c = Math.floor(v / 65536);
        t3 = v - c * 65536;
        v = t4 + c + 65535;
        c = Math.floor(v / 65536);
        t4 = v - c * 65536;
        v = t5 + c + 65535;
        c = Math.floor(v / 65536);
        t5 = v - c * 65536;
        v = t6 + c + 65535;
        c = Math.floor(v / 65536);
        t6 = v - c * 65536;
        v = t7 + c + 65535;
        c = Math.floor(v / 65536);
        t7 = v - c * 65536;
        v = t8 + c + 65535;
        c = Math.floor(v / 65536);
        t8 = v - c * 65536;
        v = t9 + c + 65535;
        c = Math.floor(v / 65536);
        t9 = v - c * 65536;
        v = t10 + c + 65535;
        c = Math.floor(v / 65536);
        t10 = v - c * 65536;
        v = t11 + c + 65535;
        c = Math.floor(v / 65536);
        t11 = v - c * 65536;
        v = t12 + c + 65535;
        c = Math.floor(v / 65536);
        t12 = v - c * 65536;
        v = t13 + c + 65535;
        c = Math.floor(v / 65536);
        t13 = v - c * 65536;
        v = t14 + c + 65535;
        c = Math.floor(v / 65536);
        t14 = v - c * 65536;
        v = t15 + c + 65535;
        c = Math.floor(v / 65536);
        t15 = v - c * 65536;
        t0 += c - 1 + 37 * (c - 1);
        o[0] = t0;
        o[1] = t1;
        o[2] = t2;
        o[3] = t3;
        o[4] = t4;
        o[5] = t5;
        o[6] = t6;
        o[7] = t7;
        o[8] = t8;
        o[9] = t9;
        o[10] = t10;
        o[11] = t11;
        o[12] = t12;
        o[13] = t13;
        o[14] = t14;
        o[15] = t15;
      }
      function S(o, a) {
        M(o, a, a);
      }
      function inv25519(o, i) {
        var c = gf();
        var a;
        for (a = 0; a < 16; a++) c[a] = i[a];
        for (a = 253; a >= 0; a--) {
          S(c, c);
          if (a !== 2 && a !== 4) M(c, c, i);
        }
        for (a = 0; a < 16; a++) o[a] = c[a];
      }
      function pow2523(o, i) {
        var c = gf();
        var a;
        for (a = 0; a < 16; a++) c[a] = i[a];
        for (a = 250; a >= 0; a--) {
          S(c, c);
          if (a !== 1) M(c, c, i);
        }
        for (a = 0; a < 16; a++) o[a] = c[a];
      }
      function crypto_scalarmult(q, n, p) {
        var z = new Uint8Array(32);
        var x = new Float64Array(80), r, i;
        var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf();
        for (i = 0; i < 31; i++) z[i] = n[i];
        z[31] = n[31] & 127 | 64;
        z[0] &= 248;
        unpack25519(x, p);
        for (i = 0; i < 16; i++) {
          b[i] = x[i];
          d[i] = a[i] = c[i] = 0;
        }
        a[0] = d[0] = 1;
        for (i = 254; i >= 0; --i) {
          r = z[i >>> 3] >>> (i & 7) & 1;
          sel25519(a, b, r);
          sel25519(c, d, r);
          A(e, a, c);
          Z(a, a, c);
          A(c, b, d);
          Z(b, b, d);
          S(d, e);
          S(f, a);
          M(a, c, a);
          M(c, b, e);
          A(e, a, c);
          Z(a, a, c);
          S(b, a);
          Z(c, d, f);
          M(a, c, _121665);
          A(a, a, d);
          M(c, c, a);
          M(a, d, f);
          M(d, b, x);
          S(b, e);
          sel25519(a, b, r);
          sel25519(c, d, r);
        }
        for (i = 0; i < 16; i++) {
          x[i + 16] = a[i];
          x[i + 32] = c[i];
          x[i + 48] = b[i];
          x[i + 64] = d[i];
        }
        var x32 = x.subarray(32);
        var x16 = x.subarray(16);
        inv25519(x32, x32);
        M(x16, x16, x32);
        pack25519(q, x16);
        return 0;
      }
      function crypto_scalarmult_base(q, n) {
        return crypto_scalarmult(q, n, _9);
      }
      function crypto_box_keypair(y, x) {
        randombytes(x, 32);
        return crypto_scalarmult_base(y, x);
      }
      function crypto_box_beforenm(k, y, x) {
        var s = new Uint8Array(32);
        crypto_scalarmult(s, x, y);
        return crypto_core_hsalsa20(k, _0, s, sigma);
      }
      var crypto_box_afternm = crypto_secretbox;
      var crypto_box_open_afternm = crypto_secretbox_open;
      function crypto_box(c, m, d, n, y, x) {
        var k = new Uint8Array(32);
        crypto_box_beforenm(k, y, x);
        return crypto_box_afternm(c, m, d, n, k);
      }
      function crypto_box_open(m, c, d, n, y, x) {
        var k = new Uint8Array(32);
        crypto_box_beforenm(k, y, x);
        return crypto_box_open_afternm(m, c, d, n, k);
      }
      var K = [
        1116352408,
        3609767458,
        1899447441,
        602891725,
        3049323471,
        3964484399,
        3921009573,
        2173295548,
        961987163,
        4081628472,
        1508970993,
        3053834265,
        2453635748,
        2937671579,
        2870763221,
        3664609560,
        3624381080,
        2734883394,
        310598401,
        1164996542,
        607225278,
        1323610764,
        1426881987,
        3590304994,
        1925078388,
        4068182383,
        2162078206,
        991336113,
        2614888103,
        633803317,
        3248222580,
        3479774868,
        3835390401,
        2666613458,
        4022224774,
        944711139,
        264347078,
        2341262773,
        604807628,
        2007800933,
        770255983,
        1495990901,
        1249150122,
        1856431235,
        1555081692,
        3175218132,
        1996064986,
        2198950837,
        2554220882,
        3999719339,
        2821834349,
        766784016,
        2952996808,
        2566594879,
        3210313671,
        3203337956,
        3336571891,
        1034457026,
        3584528711,
        2466948901,
        113926993,
        3758326383,
        338241895,
        168717936,
        666307205,
        1188179964,
        773529912,
        1546045734,
        1294757372,
        1522805485,
        1396182291,
        2643833823,
        1695183700,
        2343527390,
        1986661051,
        1014477480,
        2177026350,
        1206759142,
        2456956037,
        344077627,
        2730485921,
        1290863460,
        2820302411,
        3158454273,
        3259730800,
        3505952657,
        3345764771,
        106217008,
        3516065817,
        3606008344,
        3600352804,
        1432725776,
        4094571909,
        1467031594,
        275423344,
        851169720,
        430227734,
        3100823752,
        506948616,
        1363258195,
        659060556,
        3750685593,
        883997877,
        3785050280,
        958139571,
        3318307427,
        1322822218,
        3812723403,
        1537002063,
        2003034995,
        1747873779,
        3602036899,
        1955562222,
        1575990012,
        2024104815,
        1125592928,
        2227730452,
        2716904306,
        2361852424,
        442776044,
        2428436474,
        593698344,
        2756734187,
        3733110249,
        3204031479,
        2999351573,
        3329325298,
        3815920427,
        3391569614,
        3928383900,
        3515267271,
        566280711,
        3940187606,
        3454069534,
        4118630271,
        4000239992,
        116418474,
        1914138554,
        174292421,
        2731055270,
        289380356,
        3203993006,
        460393269,
        320620315,
        685471733,
        587496836,
        852142971,
        1086792851,
        1017036298,
        365543100,
        1126000580,
        2618297676,
        1288033470,
        3409855158,
        1501505948,
        4234509866,
        1607167915,
        987167468,
        1816402316,
        1246189591
      ];
      function crypto_hashblocks_hl(hh, hl, m, n) {
        var wh = new Int32Array(16), wl = new Int32Array(16), bh0, bh1, bh2, bh3, bh4, bh5, bh6, bh7, bl0, bl1, bl2, bl3, bl4, bl5, bl6, bl7, th, tl, i, j, h, l, a, b, c, d;
        var ah0 = hh[0], ah1 = hh[1], ah2 = hh[2], ah3 = hh[3], ah4 = hh[4], ah5 = hh[5], ah6 = hh[6], ah7 = hh[7], al0 = hl[0], al1 = hl[1], al2 = hl[2], al3 = hl[3], al4 = hl[4], al5 = hl[5], al6 = hl[6], al7 = hl[7];
        var pos = 0;
        while (n >= 128) {
          for (i = 0; i < 16; i++) {
            j = 8 * i + pos;
            wh[i] = m[j + 0] << 24 | m[j + 1] << 16 | m[j + 2] << 8 | m[j + 3];
            wl[i] = m[j + 4] << 24 | m[j + 5] << 16 | m[j + 6] << 8 | m[j + 7];
          }
          for (i = 0; i < 80; i++) {
            bh0 = ah0;
            bh1 = ah1;
            bh2 = ah2;
            bh3 = ah3;
            bh4 = ah4;
            bh5 = ah5;
            bh6 = ah6;
            bh7 = ah7;
            bl0 = al0;
            bl1 = al1;
            bl2 = al2;
            bl3 = al3;
            bl4 = al4;
            bl5 = al5;
            bl6 = al6;
            bl7 = al7;
            h = ah7;
            l = al7;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = (ah4 >>> 14 | al4 << 32 - 14) ^ (ah4 >>> 18 | al4 << 32 - 18) ^ (al4 >>> 41 - 32 | ah4 << 32 - (41 - 32));
            l = (al4 >>> 14 | ah4 << 32 - 14) ^ (al4 >>> 18 | ah4 << 32 - 18) ^ (ah4 >>> 41 - 32 | al4 << 32 - (41 - 32));
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = ah4 & ah5 ^ ~ah4 & ah6;
            l = al4 & al5 ^ ~al4 & al6;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = K[i * 2];
            l = K[i * 2 + 1];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = wh[i % 16];
            l = wl[i % 16];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            th = c & 65535 | d << 16;
            tl = a & 65535 | b << 16;
            h = th;
            l = tl;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = (ah0 >>> 28 | al0 << 32 - 28) ^ (al0 >>> 34 - 32 | ah0 << 32 - (34 - 32)) ^ (al0 >>> 39 - 32 | ah0 << 32 - (39 - 32));
            l = (al0 >>> 28 | ah0 << 32 - 28) ^ (ah0 >>> 34 - 32 | al0 << 32 - (34 - 32)) ^ (ah0 >>> 39 - 32 | al0 << 32 - (39 - 32));
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = ah0 & ah1 ^ ah0 & ah2 ^ ah1 & ah2;
            l = al0 & al1 ^ al0 & al2 ^ al1 & al2;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            bh7 = c & 65535 | d << 16;
            bl7 = a & 65535 | b << 16;
            h = bh3;
            l = bl3;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = th;
            l = tl;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            bh3 = c & 65535 | d << 16;
            bl3 = a & 65535 | b << 16;
            ah1 = bh0;
            ah2 = bh1;
            ah3 = bh2;
            ah4 = bh3;
            ah5 = bh4;
            ah6 = bh5;
            ah7 = bh6;
            ah0 = bh7;
            al1 = bl0;
            al2 = bl1;
            al3 = bl2;
            al4 = bl3;
            al5 = bl4;
            al6 = bl5;
            al7 = bl6;
            al0 = bl7;
            if (i % 16 === 15) {
              for (j = 0; j < 16; j++) {
                h = wh[j];
                l = wl[j];
                a = l & 65535;
                b = l >>> 16;
                c = h & 65535;
                d = h >>> 16;
                h = wh[(j + 9) % 16];
                l = wl[(j + 9) % 16];
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                th = wh[(j + 1) % 16];
                tl = wl[(j + 1) % 16];
                h = (th >>> 1 | tl << 32 - 1) ^ (th >>> 8 | tl << 32 - 8) ^ th >>> 7;
                l = (tl >>> 1 | th << 32 - 1) ^ (tl >>> 8 | th << 32 - 8) ^ (tl >>> 7 | th << 32 - 7);
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                th = wh[(j + 14) % 16];
                tl = wl[(j + 14) % 16];
                h = (th >>> 19 | tl << 32 - 19) ^ (tl >>> 61 - 32 | th << 32 - (61 - 32)) ^ th >>> 6;
                l = (tl >>> 19 | th << 32 - 19) ^ (th >>> 61 - 32 | tl << 32 - (61 - 32)) ^ (tl >>> 6 | th << 32 - 6);
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                b += a >>> 16;
                c += b >>> 16;
                d += c >>> 16;
                wh[j] = c & 65535 | d << 16;
                wl[j] = a & 65535 | b << 16;
              }
            }
          }
          h = ah0;
          l = al0;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[0];
          l = hl[0];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[0] = ah0 = c & 65535 | d << 16;
          hl[0] = al0 = a & 65535 | b << 16;
          h = ah1;
          l = al1;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[1];
          l = hl[1];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[1] = ah1 = c & 65535 | d << 16;
          hl[1] = al1 = a & 65535 | b << 16;
          h = ah2;
          l = al2;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[2];
          l = hl[2];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[2] = ah2 = c & 65535 | d << 16;
          hl[2] = al2 = a & 65535 | b << 16;
          h = ah3;
          l = al3;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[3];
          l = hl[3];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[3] = ah3 = c & 65535 | d << 16;
          hl[3] = al3 = a & 65535 | b << 16;
          h = ah4;
          l = al4;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[4];
          l = hl[4];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[4] = ah4 = c & 65535 | d << 16;
          hl[4] = al4 = a & 65535 | b << 16;
          h = ah5;
          l = al5;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[5];
          l = hl[5];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[5] = ah5 = c & 65535 | d << 16;
          hl[5] = al5 = a & 65535 | b << 16;
          h = ah6;
          l = al6;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[6];
          l = hl[6];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[6] = ah6 = c & 65535 | d << 16;
          hl[6] = al6 = a & 65535 | b << 16;
          h = ah7;
          l = al7;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[7];
          l = hl[7];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[7] = ah7 = c & 65535 | d << 16;
          hl[7] = al7 = a & 65535 | b << 16;
          pos += 128;
          n -= 128;
        }
        return n;
      }
      function crypto_hash(out, m, n) {
        var hh = new Int32Array(8), hl = new Int32Array(8), x = new Uint8Array(256), i, b = n;
        hh[0] = 1779033703;
        hh[1] = 3144134277;
        hh[2] = 1013904242;
        hh[3] = 2773480762;
        hh[4] = 1359893119;
        hh[5] = 2600822924;
        hh[6] = 528734635;
        hh[7] = 1541459225;
        hl[0] = 4089235720;
        hl[1] = 2227873595;
        hl[2] = 4271175723;
        hl[3] = 1595750129;
        hl[4] = 2917565137;
        hl[5] = 725511199;
        hl[6] = 4215389547;
        hl[7] = 327033209;
        crypto_hashblocks_hl(hh, hl, m, n);
        n %= 128;
        for (i = 0; i < n; i++) x[i] = m[b - n + i];
        x[n] = 128;
        n = 256 - 128 * (n < 112 ? 1 : 0);
        x[n - 9] = 0;
        ts64(x, n - 8, b / 536870912 | 0, b << 3);
        crypto_hashblocks_hl(hh, hl, x, n);
        for (i = 0; i < 8; i++) ts64(out, 8 * i, hh[i], hl[i]);
        return 0;
      }
      function add(p, q) {
        var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf(), g = gf(), h = gf(), t = gf();
        Z(a, p[1], p[0]);
        Z(t, q[1], q[0]);
        M(a, a, t);
        A(b, p[0], p[1]);
        A(t, q[0], q[1]);
        M(b, b, t);
        M(c, p[3], q[3]);
        M(c, c, D2);
        M(d, p[2], q[2]);
        A(d, d, d);
        Z(e, b, a);
        Z(f, d, c);
        A(g, d, c);
        A(h, b, a);
        M(p[0], e, f);
        M(p[1], h, g);
        M(p[2], g, f);
        M(p[3], e, h);
      }
      function cswap(p, q, b) {
        var i;
        for (i = 0; i < 4; i++) {
          sel25519(p[i], q[i], b);
        }
      }
      function pack(r, p) {
        var tx = gf(), ty = gf(), zi = gf();
        inv25519(zi, p[2]);
        M(tx, p[0], zi);
        M(ty, p[1], zi);
        pack25519(r, ty);
        r[31] ^= par25519(tx) << 7;
      }
      function scalarmult(p, q, s) {
        var b, i;
        set25519(p[0], gf0);
        set25519(p[1], gf1);
        set25519(p[2], gf1);
        set25519(p[3], gf0);
        for (i = 255; i >= 0; --i) {
          b = s[i / 8 | 0] >> (i & 7) & 1;
          cswap(p, q, b);
          add(q, p);
          add(p, p);
          cswap(p, q, b);
        }
      }
      function scalarbase(p, s) {
        var q = [gf(), gf(), gf(), gf()];
        set25519(q[0], X);
        set25519(q[1], Y);
        set25519(q[2], gf1);
        M(q[3], X, Y);
        scalarmult(p, q, s);
      }
      function crypto_sign_keypair(pk, sk, seeded) {
        var d = new Uint8Array(64);
        var p = [gf(), gf(), gf(), gf()];
        var i;
        if (!seeded) randombytes(sk, 32);
        crypto_hash(d, sk, 32);
        d[0] &= 248;
        d[31] &= 127;
        d[31] |= 64;
        scalarbase(p, d);
        pack(pk, p);
        for (i = 0; i < 32; i++) sk[i + 32] = pk[i];
        return 0;
      }
      var L = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
      function modL(r, x) {
        var carry, i, j, k;
        for (i = 63; i >= 32; --i) {
          carry = 0;
          for (j = i - 32, k = i - 12; j < k; ++j) {
            x[j] += carry - 16 * x[i] * L[j - (i - 32)];
            carry = Math.floor((x[j] + 128) / 256);
            x[j] -= carry * 256;
          }
          x[j] += carry;
          x[i] = 0;
        }
        carry = 0;
        for (j = 0; j < 32; j++) {
          x[j] += carry - (x[31] >> 4) * L[j];
          carry = x[j] >> 8;
          x[j] &= 255;
        }
        for (j = 0; j < 32; j++) x[j] -= carry * L[j];
        for (i = 0; i < 32; i++) {
          x[i + 1] += x[i] >> 8;
          r[i] = x[i] & 255;
        }
      }
      function reduce(r) {
        var x = new Float64Array(64), i;
        for (i = 0; i < 64; i++) x[i] = r[i];
        for (i = 0; i < 64; i++) r[i] = 0;
        modL(r, x);
      }
      function crypto_sign(sm, m, n, sk) {
        var d = new Uint8Array(64), h = new Uint8Array(64), r = new Uint8Array(64);
        var i, j, x = new Float64Array(64);
        var p = [gf(), gf(), gf(), gf()];
        crypto_hash(d, sk, 32);
        d[0] &= 248;
        d[31] &= 127;
        d[31] |= 64;
        var smlen = n + 64;
        for (i = 0; i < n; i++) sm[64 + i] = m[i];
        for (i = 0; i < 32; i++) sm[32 + i] = d[32 + i];
        crypto_hash(r, sm.subarray(32), n + 32);
        reduce(r);
        scalarbase(p, r);
        pack(sm, p);
        for (i = 32; i < 64; i++) sm[i] = sk[i];
        crypto_hash(h, sm, n + 64);
        reduce(h);
        for (i = 0; i < 64; i++) x[i] = 0;
        for (i = 0; i < 32; i++) x[i] = r[i];
        for (i = 0; i < 32; i++) {
          for (j = 0; j < 32; j++) {
            x[i + j] += h[i] * d[j];
          }
        }
        modL(sm.subarray(32), x);
        return smlen;
      }
      function unpackneg(r, p) {
        var t = gf(), chk = gf(), num = gf(), den = gf(), den2 = gf(), den4 = gf(), den6 = gf();
        set25519(r[2], gf1);
        unpack25519(r[1], p);
        S(num, r[1]);
        M(den, num, D);
        Z(num, num, r[2]);
        A(den, r[2], den);
        S(den2, den);
        S(den4, den2);
        M(den6, den4, den2);
        M(t, den6, num);
        M(t, t, den);
        pow2523(t, t);
        M(t, t, num);
        M(t, t, den);
        M(t, t, den);
        M(r[0], t, den);
        S(chk, r[0]);
        M(chk, chk, den);
        if (neq25519(chk, num)) M(r[0], r[0], I);
        S(chk, r[0]);
        M(chk, chk, den);
        if (neq25519(chk, num)) return -1;
        if (par25519(r[0]) === p[31] >> 7) Z(r[0], gf0, r[0]);
        M(r[3], r[0], r[1]);
        return 0;
      }
      function crypto_sign_open(m, sm, n, pk) {
        var i;
        var t = new Uint8Array(32), h = new Uint8Array(64);
        var p = [gf(), gf(), gf(), gf()], q = [gf(), gf(), gf(), gf()];
        if (n < 64) return -1;
        if (unpackneg(q, pk)) return -1;
        for (i = 0; i < n; i++) m[i] = sm[i];
        for (i = 0; i < 32; i++) m[i + 32] = pk[i];
        crypto_hash(h, m, n);
        reduce(h);
        scalarmult(p, q, h);
        scalarbase(q, sm.subarray(32));
        add(p, q);
        pack(t, p);
        n -= 64;
        if (crypto_verify_32(sm, 0, t, 0)) {
          for (i = 0; i < n; i++) m[i] = 0;
          return -1;
        }
        for (i = 0; i < n; i++) m[i] = sm[i + 64];
        return n;
      }
      var crypto_secretbox_KEYBYTES = 32, crypto_secretbox_NONCEBYTES = 24, crypto_secretbox_ZEROBYTES = 32, crypto_secretbox_BOXZEROBYTES = 16, crypto_scalarmult_BYTES = 32, crypto_scalarmult_SCALARBYTES = 32, crypto_box_PUBLICKEYBYTES = 32, crypto_box_SECRETKEYBYTES = 32, crypto_box_BEFORENMBYTES = 32, crypto_box_NONCEBYTES = crypto_secretbox_NONCEBYTES, crypto_box_ZEROBYTES = crypto_secretbox_ZEROBYTES, crypto_box_BOXZEROBYTES = crypto_secretbox_BOXZEROBYTES, crypto_sign_BYTES = 64, crypto_sign_PUBLICKEYBYTES = 32, crypto_sign_SECRETKEYBYTES = 64, crypto_sign_SEEDBYTES = 32, crypto_hash_BYTES = 64;
      nacl2.lowlevel = {
        crypto_core_hsalsa20,
        crypto_stream_xor,
        crypto_stream,
        crypto_stream_salsa20_xor,
        crypto_stream_salsa20,
        crypto_onetimeauth,
        crypto_onetimeauth_verify,
        crypto_verify_16,
        crypto_verify_32,
        crypto_secretbox,
        crypto_secretbox_open,
        crypto_scalarmult,
        crypto_scalarmult_base,
        crypto_box_beforenm,
        crypto_box_afternm,
        crypto_box,
        crypto_box_open,
        crypto_box_keypair,
        crypto_hash,
        crypto_sign,
        crypto_sign_keypair,
        crypto_sign_open,
        crypto_secretbox_KEYBYTES,
        crypto_secretbox_NONCEBYTES,
        crypto_secretbox_ZEROBYTES,
        crypto_secretbox_BOXZEROBYTES,
        crypto_scalarmult_BYTES,
        crypto_scalarmult_SCALARBYTES,
        crypto_box_PUBLICKEYBYTES,
        crypto_box_SECRETKEYBYTES,
        crypto_box_BEFORENMBYTES,
        crypto_box_NONCEBYTES,
        crypto_box_ZEROBYTES,
        crypto_box_BOXZEROBYTES,
        crypto_sign_BYTES,
        crypto_sign_PUBLICKEYBYTES,
        crypto_sign_SECRETKEYBYTES,
        crypto_sign_SEEDBYTES,
        crypto_hash_BYTES,
        gf,
        D,
        L,
        pack25519,
        unpack25519,
        M,
        A,
        S,
        Z,
        pow2523,
        add,
        set25519,
        modL,
        scalarmult,
        scalarbase
      };
      function checkLengths(k, n) {
        if (k.length !== crypto_secretbox_KEYBYTES) throw new Error("bad key size");
        if (n.length !== crypto_secretbox_NONCEBYTES) throw new Error("bad nonce size");
      }
      function checkBoxLengths(pk, sk) {
        if (pk.length !== crypto_box_PUBLICKEYBYTES) throw new Error("bad public key size");
        if (sk.length !== crypto_box_SECRETKEYBYTES) throw new Error("bad secret key size");
      }
      function checkArrayTypes() {
        for (var i = 0; i < arguments.length; i++) {
          if (!(arguments[i] instanceof Uint8Array))
            throw new TypeError("unexpected type, use Uint8Array");
        }
      }
      function cleanup(arr) {
        for (var i = 0; i < arr.length; i++) arr[i] = 0;
      }
      nacl2.randomBytes = function(n) {
        var b = new Uint8Array(n);
        randombytes(b, n);
        return b;
      };
      nacl2.secretbox = function(msg, nonce, key) {
        checkArrayTypes(msg, nonce, key);
        checkLengths(key, nonce);
        var m = new Uint8Array(crypto_secretbox_ZEROBYTES + msg.length);
        var c = new Uint8Array(m.length);
        for (var i = 0; i < msg.length; i++) m[i + crypto_secretbox_ZEROBYTES] = msg[i];
        crypto_secretbox(c, m, m.length, nonce, key);
        return c.subarray(crypto_secretbox_BOXZEROBYTES);
      };
      nacl2.secretbox.open = function(box, nonce, key) {
        checkArrayTypes(box, nonce, key);
        checkLengths(key, nonce);
        var c = new Uint8Array(crypto_secretbox_BOXZEROBYTES + box.length);
        var m = new Uint8Array(c.length);
        for (var i = 0; i < box.length; i++) c[i + crypto_secretbox_BOXZEROBYTES] = box[i];
        if (c.length < 32) return null;
        if (crypto_secretbox_open(m, c, c.length, nonce, key) !== 0) return null;
        return m.subarray(crypto_secretbox_ZEROBYTES);
      };
      nacl2.secretbox.keyLength = crypto_secretbox_KEYBYTES;
      nacl2.secretbox.nonceLength = crypto_secretbox_NONCEBYTES;
      nacl2.secretbox.overheadLength = crypto_secretbox_BOXZEROBYTES;
      nacl2.scalarMult = function(n, p) {
        checkArrayTypes(n, p);
        if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
        if (p.length !== crypto_scalarmult_BYTES) throw new Error("bad p size");
        var q = new Uint8Array(crypto_scalarmult_BYTES);
        crypto_scalarmult(q, n, p);
        return q;
      };
      nacl2.scalarMult.base = function(n) {
        checkArrayTypes(n);
        if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
        var q = new Uint8Array(crypto_scalarmult_BYTES);
        crypto_scalarmult_base(q, n);
        return q;
      };
      nacl2.scalarMult.scalarLength = crypto_scalarmult_SCALARBYTES;
      nacl2.scalarMult.groupElementLength = crypto_scalarmult_BYTES;
      nacl2.box = function(msg, nonce, publicKey, secretKey) {
        var k = nacl2.box.before(publicKey, secretKey);
        return nacl2.secretbox(msg, nonce, k);
      };
      nacl2.box.before = function(publicKey, secretKey) {
        checkArrayTypes(publicKey, secretKey);
        checkBoxLengths(publicKey, secretKey);
        var k = new Uint8Array(crypto_box_BEFORENMBYTES);
        crypto_box_beforenm(k, publicKey, secretKey);
        return k;
      };
      nacl2.box.after = nacl2.secretbox;
      nacl2.box.open = function(msg, nonce, publicKey, secretKey) {
        var k = nacl2.box.before(publicKey, secretKey);
        return nacl2.secretbox.open(msg, nonce, k);
      };
      nacl2.box.open.after = nacl2.secretbox.open;
      nacl2.box.keyPair = function() {
        var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_box_SECRETKEYBYTES);
        crypto_box_keypair(pk, sk);
        return { publicKey: pk, secretKey: sk };
      };
      nacl2.box.keyPair.fromSecretKey = function(secretKey) {
        checkArrayTypes(secretKey);
        if (secretKey.length !== crypto_box_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
        crypto_scalarmult_base(pk, secretKey);
        return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
      };
      nacl2.box.publicKeyLength = crypto_box_PUBLICKEYBYTES;
      nacl2.box.secretKeyLength = crypto_box_SECRETKEYBYTES;
      nacl2.box.sharedKeyLength = crypto_box_BEFORENMBYTES;
      nacl2.box.nonceLength = crypto_box_NONCEBYTES;
      nacl2.box.overheadLength = nacl2.secretbox.overheadLength;
      nacl2.sign = function(msg, secretKey) {
        checkArrayTypes(msg, secretKey);
        if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var signedMsg = new Uint8Array(crypto_sign_BYTES + msg.length);
        crypto_sign(signedMsg, msg, msg.length, secretKey);
        return signedMsg;
      };
      nacl2.sign.open = function(signedMsg, publicKey) {
        checkArrayTypes(signedMsg, publicKey);
        if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
          throw new Error("bad public key size");
        var tmp = new Uint8Array(signedMsg.length);
        var mlen = crypto_sign_open(tmp, signedMsg, signedMsg.length, publicKey);
        if (mlen < 0) return null;
        var m = new Uint8Array(mlen);
        for (var i = 0; i < m.length; i++) m[i] = tmp[i];
        return m;
      };
      nacl2.sign.detached = function(msg, secretKey) {
        var signedMsg = nacl2.sign(msg, secretKey);
        var sig = new Uint8Array(crypto_sign_BYTES);
        for (var i = 0; i < sig.length; i++) sig[i] = signedMsg[i];
        return sig;
      };
      nacl2.sign.detached.verify = function(msg, sig, publicKey) {
        checkArrayTypes(msg, sig, publicKey);
        if (sig.length !== crypto_sign_BYTES)
          throw new Error("bad signature size");
        if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
          throw new Error("bad public key size");
        var sm = new Uint8Array(crypto_sign_BYTES + msg.length);
        var m = new Uint8Array(crypto_sign_BYTES + msg.length);
        var i;
        for (i = 0; i < crypto_sign_BYTES; i++) sm[i] = sig[i];
        for (i = 0; i < msg.length; i++) sm[i + crypto_sign_BYTES] = msg[i];
        return crypto_sign_open(m, sm, sm.length, publicKey) >= 0;
      };
      nacl2.sign.keyPair = function() {
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
        crypto_sign_keypair(pk, sk);
        return { publicKey: pk, secretKey: sk };
      };
      nacl2.sign.keyPair.fromSecretKey = function(secretKey) {
        checkArrayTypes(secretKey);
        if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        for (var i = 0; i < pk.length; i++) pk[i] = secretKey[32 + i];
        return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
      };
      nacl2.sign.keyPair.fromSeed = function(seed) {
        checkArrayTypes(seed);
        if (seed.length !== crypto_sign_SEEDBYTES)
          throw new Error("bad seed size");
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
        for (var i = 0; i < 32; i++) sk[i] = seed[i];
        crypto_sign_keypair(pk, sk, true);
        return { publicKey: pk, secretKey: sk };
      };
      nacl2.sign.publicKeyLength = crypto_sign_PUBLICKEYBYTES;
      nacl2.sign.secretKeyLength = crypto_sign_SECRETKEYBYTES;
      nacl2.sign.seedLength = crypto_sign_SEEDBYTES;
      nacl2.sign.signatureLength = crypto_sign_BYTES;
      nacl2.hash = function(msg) {
        checkArrayTypes(msg);
        var h = new Uint8Array(crypto_hash_BYTES);
        crypto_hash(h, msg, msg.length);
        return h;
      };
      nacl2.hash.hashLength = crypto_hash_BYTES;
      nacl2.verify = function(x, y) {
        checkArrayTypes(x, y);
        if (x.length === 0 || y.length === 0) return false;
        if (x.length !== y.length) return false;
        return vn(x, 0, y, 0, x.length) === 0 ? true : false;
      };
      nacl2.setPRNG = function(fn) {
        randombytes = fn;
      };
      (function() {
        var crypto = typeof self !== "undefined" ? self.crypto || self.msCrypto : null;
        if (crypto && crypto.getRandomValues) {
          var QUOTA = 65536;
          nacl2.setPRNG(function(x, n) {
            var i, v = new Uint8Array(n);
            for (i = 0; i < n; i += QUOTA) {
              crypto.getRandomValues(v.subarray(i, i + Math.min(n - i, QUOTA)));
            }
            for (i = 0; i < n; i++) x[i] = v[i];
            cleanup(v);
          });
        } else if (typeof require !== "undefined") {
          crypto = require_crypto();
          if (crypto && crypto.randomBytes) {
            nacl2.setPRNG(function(x, n) {
              var i, v = crypto.randomBytes(n);
              for (i = 0; i < n; i++) x[i] = v[i];
              cleanup(v);
            });
          }
        }
      })();
    })(typeof module2 !== "undefined" && module2.exports ? module2.exports : self.nacl = self.nacl || {});
  }
});

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => BasesPowerPackPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian16 = require("obsidian");

// src/settings.ts
var import_obsidian11 = require("obsidian");

// src/views/inputSuggest.ts
var import_obsidian = require("obsidian");
var StringSuggest = class extends import_obsidian.AbstractInputSuggest {
  constructor(app, input, items) {
    super(app, input);
    this.input = input;
    this.items = items;
  }
  getSuggestions(query) {
    const q = query.toLowerCase();
    const all = this.items();
    const matches = q ? all.filter((k) => k.toLowerCase().includes(q)) : all;
    return matches.slice(0, 100);
  }
  renderSuggestion(value, el) {
    el.setText(value);
  }
  selectSuggestion(value) {
    this.input.value = value;
    this.input.trigger("input");
    this.close();
  }
};
var FolderSuggest = class extends import_obsidian.AbstractInputSuggest {
  constructor(app, input) {
    super(app, input);
    this.input = input;
  }
  folderPaths() {
    const out = [];
    for (const f of this.app.vault.getAllLoadedFiles()) {
      if (f instanceof import_obsidian.TFolder && f.path !== "/") out.push(f.path);
    }
    return out.sort((a, b) => a.localeCompare(b));
  }
  getSuggestions(query) {
    const q = query.toLowerCase();
    const all = this.folderPaths();
    const matches = q ? all.filter((p) => p.toLowerCase().includes(q)) : all;
    return matches.slice(0, 100);
  }
  renderSuggestion(value, el) {
    el.setText(value);
  }
  selectSuggestion(value) {
    this.input.value = value;
    this.input.trigger("input");
    this.close();
  }
};

// src/engine/expression.ts
var OPERATORS = [
  "===",
  "!==",
  "==",
  "!=",
  "<=",
  ">=",
  "&&",
  "||",
  "<",
  ">",
  "+",
  "-",
  "*",
  "/",
  "%",
  "!",
  "(",
  ")",
  ",",
  "?",
  ":"
];
function tokenize(src) {
  var _a;
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote2 = ch;
      let j = i + 1;
      let str = "";
      while (j < src.length && src[j] !== quote2) {
        if (src[j] === "\\" && j + 1 < src.length) {
          const next = src[j + 1];
          str += next === "n" ? "\n" : next === "t" ? "	" : next;
          j += 2;
          continue;
        }
        str += src[j];
        j++;
      }
      if (j >= src.length) throw new ExprError(`Unterminated string at ${i}`);
      tokens.push({ type: "str", value: str, pos: i });
      i = j + 1;
      continue;
    }
    if (isDigit(ch) || ch === "." && isDigit((_a = src[i + 1]) != null ? _a : "")) {
      let j = i;
      while (j < src.length && (isDigit(src[j]) || src[j] === ".")) j++;
      const raw = src.slice(i, j);
      if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)) {
        throw new ExprError(`Malformed number '${raw}' at ${i}`);
      }
      tokens.push({ type: "num", value: raw, pos: i });
      i = j;
      continue;
    }
    if (isIdentStart(ch)) {
      let j = i;
      while (j < src.length && isIdentPart(src[j])) j++;
      tokens.push({ type: "ident", value: src.slice(i, j), pos: i });
      i = j;
      continue;
    }
    const op = OPERATORS.find((o) => src.startsWith(o, i));
    if (op) {
      tokens.push({ type: "op", value: op, pos: i });
      i += op.length;
      continue;
    }
    throw new ExprError(`Unexpected character '${ch}' at ${i}`);
  }
  return tokens;
}
function isDigit(c) {
  return c >= "0" && c <= "9";
}
function isIdentStart(c) {
  return c >= "a" && c <= "z" || c >= "A" && c <= "Z" || c === "_" || c === "$";
}
function isIdentPart(c) {
  return isIdentStart(c) || isDigit(c) || c === ".";
}
var ExprError = class extends Error {
};
var Parser = class {
  constructor(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }
  parse() {
    if (this.tokens.length === 0) throw new ExprError("Empty expression");
    const node = this.ternary();
    if (this.pos < this.tokens.length) {
      throw new ExprError(`Unexpected token '${this.tokens[this.pos].value}'`);
    }
    return node;
  }
  peek() {
    return this.tokens[this.pos];
  }
  eat(value) {
    const tok = this.tokens[this.pos];
    if (!tok) throw new ExprError("Unexpected end of expression");
    if (value !== void 0 && tok.value !== value) {
      throw new ExprError(`Expected '${value}' but got '${tok.value}'`);
    }
    this.pos++;
    return tok;
  }
  isOp(value) {
    const tok = this.peek();
    return !!tok && tok.type === "op" && tok.value === value;
  }
  ternary() {
    const cond = this.or();
    if (this.isOp("?")) {
      this.eat("?");
      const a = this.ternary();
      this.eat(":");
      const b = this.ternary();
      return { t: "ternary", c: cond, a, b };
    }
    return cond;
  }
  binary(next, ops) {
    let left = next();
    while (this.peek() && this.peek().type === "op" && ops.includes(this.peek().value)) {
      const op = this.eat().value;
      const right = next();
      left = { t: "bin", op, a: left, b: right };
    }
    return left;
  }
  or() {
    return this.binary(() => this.and(), ["||"]);
  }
  and() {
    return this.binary(() => this.equality(), ["&&"]);
  }
  equality() {
    return this.binary(() => this.compare(), ["==", "!=", "===", "!=="]);
  }
  compare() {
    return this.binary(() => this.additive(), ["<", "<=", ">", ">="]);
  }
  additive() {
    return this.binary(() => this.multiplicative(), ["+", "-"]);
  }
  multiplicative() {
    return this.binary(() => this.unary(), ["*", "/", "%"]);
  }
  unary() {
    if (this.isOp("!") || this.isOp("-")) {
      const op = this.eat().value;
      return { t: "unary", op, x: this.unary() };
    }
    return this.primary();
  }
  primary() {
    const tok = this.peek();
    if (!tok) throw new ExprError("Unexpected end of expression");
    if (tok.type === "num") {
      this.eat();
      return { t: "num", v: Number(tok.value) };
    }
    if (tok.type === "str") {
      this.eat();
      return { t: "str", v: tok.value };
    }
    if (this.isOp("(")) {
      this.eat("(");
      const node = this.ternary();
      this.eat(")");
      return node;
    }
    if (tok.type === "ident") {
      this.eat();
      if (tok.value === "true") return { t: "bool", v: true };
      if (tok.value === "false") return { t: "bool", v: false };
      if (tok.value === "null") return { t: "null" };
      if (this.isOp("(")) {
        this.eat("(");
        const args = [];
        if (!this.isOp(")")) {
          args.push(this.ternary());
          while (this.isOp(",")) {
            this.eat(",");
            args.push(this.ternary());
          }
        }
        this.eat(")");
        return { t: "call", name: tok.value, args };
      }
      return { t: "ident", name: tok.value };
    }
    throw new ExprError(`Unexpected token '${tok.value}'`);
  }
};
function toNumber(v) {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v instanceof Date) return v.getTime();
  if (typeof v === "string") {
    const n = parseFloat(v);
    return Number.isNaN(n) ? NaN : n;
  }
  return NaN;
}
var STRICT_NUMERIC_RE = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/;
function strictNumber(v) {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v instanceof Date) return v.getTime();
  if (typeof v === "string") {
    const t = v.trim();
    return STRICT_NUMERIC_RE.test(t) ? Number(t) : NaN;
  }
  return NaN;
}
function toBool(v) {
  if (v === null || v === void 0) return false;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return v !== 0 && !Number.isNaN(v);
  if (typeof v === "string") {
    const t = v.trim().toLowerCase();
    return t.length > 0 && t !== "false" && t !== "no" && t !== "off" && t !== "0";
  }
  if (Array.isArray(v)) return v.length > 0;
  return true;
}
function toStr(v) {
  if (v === null || v === void 0) return "";
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (v instanceof Date) return v.toISOString();
  if (Array.isArray(v)) return v.map(toStr).join(", ");
  return JSON.stringify(v);
}
function isEmpty(v) {
  if (v === null || v === void 0) return true;
  if (typeof v === "string") return v.trim().length === 0;
  if (Array.isArray(v)) return v.length === 0;
  return false;
}
function flatten(args) {
  const out = [];
  for (const a of args) {
    if (Array.isArray(a)) out.push(...flatten(a));
    else out.push(a);
  }
  return out;
}
function numeric(args) {
  return flatten(args).map(arithNumber).filter((n) => !Number.isNaN(n));
}
function looksDateLike(v) {
  return typeof v === "string" && /^\s*\d{4}-\d{2}-\d{2}/.test(v);
}
function floatingDate(v) {
  if (v instanceof Date) return toFloating(v);
  if (typeof v === "number") return Number.isFinite(v) ? floatingFromInstant(new Date(v)) : null;
  if (typeof v !== "string") return null;
  const s = v.trim();
  if (s.length === 0) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:[.,](\d{1,3})\d*)?)?)?$/.exec(s);
  if (m) {
    const parts = m.slice(1).map((p) => p === void 0 ? 0 : Number(p));
    const ms = m[7] === void 0 ? 0 : Number(m[7].padEnd(3, "0"));
    return utcDate(parts[0], parts[1] - 1, parts[2], parts[3], parts[4], parts[5], ms);
  }
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : floatingFromInstant(d);
}
function utcDate(y, mo, d, h, mi, s, ms) {
  const out = /* @__PURE__ */ new Date(0);
  out.setUTCFullYear(y, mo, d);
  out.setUTCHours(h, mi, s, ms);
  if (Number.isNaN(out.getTime())) return null;
  const ok = out.getUTCFullYear() === y && out.getUTCMonth() === mo && out.getUTCDate() === d && out.getUTCHours() === h && out.getUTCMinutes() === mi && out.getUTCSeconds() === s;
  return ok ? markFloating(out) : null;
}
var FLOATING = /* @__PURE__ */ new WeakSet();
function markFloating(d) {
  FLOATING.add(d);
  return d;
}
function toFloating(d) {
  if (Number.isNaN(d.getTime())) return null;
  return FLOATING.has(d) ? d : floatingFromInstant(d);
}
function floatingFromInstant(d) {
  if (Number.isNaN(d.getTime())) return null;
  return utcDate(
    d.getFullYear(),
    d.getMonth(),
    d.getDate(),
    d.getHours(),
    d.getMinutes(),
    d.getSeconds(),
    d.getMilliseconds()
  );
}
function epochAsDate(v, other) {
  var _a;
  if (typeof v !== "number" || !(other instanceof Date || looksDateLike(other))) return v;
  return (_a = floatingDate(v)) != null ? _a : v;
}
function isoDayNumber(v) {
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? null : Math.floor(v.getTime() / 864e5);
  if (typeof v !== "string") return null;
  const m = /^\s*(\d{4})-(\d{2})-(\d{2})/.exec(v);
  if (!m) return null;
  return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 864e5);
}
function isoFromDayNumber(day) {
  if (!Number.isFinite(day)) return null;
  const d = new Date(day * 864e5);
  if (Number.isNaN(d.getTime())) return null;
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  return `${d.getUTCFullYear()}-${mm}-${dd}`;
}
function arithNumber(v) {
  if (v instanceof Date) return NaN;
  const n = strictNumber(v);
  if (!Number.isNaN(n)) return n;
  if (typeof v === "string") {
    const m = /^\s*(-?(?:\d+(?:\.\d+)?|\.\d+))\s*[\p{L}%°\p{Sc}]+\.?\s*$/u.exec(v);
    if (m) return Number(m[1]);
  }
  return NaN;
}
function compare(a0, b0) {
  const a = epochAsDate(a0, b0);
  const b = epochAsDate(b0, a0);
  if (a instanceof Date && b instanceof Date) {
    const ta = a.getTime();
    const tb = b.getTime();
    if (!Number.isNaN(ta) && !Number.isNaN(tb)) return ta === tb ? 0 : ta < tb ? -1 : 1;
  }
  if (a instanceof Date || b instanceof Date) {
    const da = isoDayNumber(a);
    const db = isoDayNumber(b);
    if (da !== null && db !== null) return da === db ? 0 : da < db ? -1 : 1;
  }
  if (!looksDateLike(a) && !looksDateLike(b)) {
    const na = arithNumber(a);
    const nb = arithNumber(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na === nb ? 0 : na < nb ? -1 : 1;
    const pa = toNumber(a);
    const pb = toNumber(b);
    if (!Number.isNaN(pa) && !Number.isNaN(pb) && pa !== pb) return pa < pb ? -1 : 1;
  }
  const sa = toStr(a);
  const sb = toStr(b);
  return sa === sb ? 0 : sa < sb ? -1 : 1;
}
function looseEquals(a0, b0) {
  if (a0 === null || b0 === null) return a0 === b0 || isEmpty(a0) && isEmpty(b0);
  const a = epochAsDate(a0, b0);
  const b = epochAsDate(b0, a0);
  if (a instanceof Date && b instanceof Date) {
    const ta = a.getTime();
    const tb = b.getTime();
    if (!Number.isNaN(ta) && !Number.isNaN(tb)) return ta === tb;
  }
  if (a instanceof Date || b instanceof Date) {
    const da = isoDayNumber(a);
    const db = isoDayNumber(b);
    if (da !== null && db !== null) return da === db;
  }
  const na = strictNumber(a);
  const nb = strictNumber(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na === nb;
  return toStr(a) === toStr(b);
}
var BUILTINS = {
  sum: (a) => numeric(a).reduce((s, n) => s + n, 0),
  avg: (a) => {
    const nums = numeric(a);
    return nums.length ? nums.reduce((s, n) => s + n, 0) / nums.length : 0;
  },
  min: (a) => {
    const nums = numeric(a);
    return nums.length ? nums.reduce((m, n) => n < m ? n : m) : null;
  },
  max: (a) => {
    const nums = numeric(a);
    return nums.length ? nums.reduce((m, n) => n > m ? n : m) : null;
  },
  count: (a) => flatten(a).filter((v) => !isEmpty(v)).length,
  round: (a) => {
    const n = toNumber(a[0]);
    const rawDigits = a[1] !== void 0 ? Math.floor(toNumber(a[1])) : 0;
    const digits = Number.isNaN(rawDigits) ? 0 : Math.min(100, Math.max(0, rawDigits));
    const f = Math.pow(10, digits);
    if (Number.isNaN(n)) return null;
    const r = Math.round(n * f) / f;
    return Number.isFinite(r) ? r : null;
  },
  floor: (a) => Number.isNaN(toNumber(a[0])) ? null : Math.floor(toNumber(a[0])),
  ceil: (a) => Number.isNaN(toNumber(a[0])) ? null : Math.ceil(toNumber(a[0])),
  abs: (a) => Number.isNaN(toNumber(a[0])) ? null : Math.abs(toNumber(a[0])),
  sqrt: (a) => {
    const n = toNumber(a[0]);
    return Number.isNaN(n) || n < 0 ? null : Math.sqrt(n);
  },
  length: (a) => {
    const v = a[0];
    if (Array.isArray(v)) return v.length;
    return toStr(v).length;
  },
  lower: (a) => toStr(a[0]).toLowerCase(),
  upper: (a) => toStr(a[0]).toUpperCase(),
  trim: (a) => toStr(a[0]).trim(),
  contains: (a) => {
    const hay = a[0];
    if (Array.isArray(hay)) return hay.some((x) => looseEquals(x, a[1]));
    return toStr(hay).toLowerCase().includes(toStr(a[1]).toLowerCase());
  },
  startswith: (a) => toStr(a[0]).toLowerCase().startsWith(toStr(a[1]).toLowerCase()),
  // `hastag(file.tags, "project")` — true for `#project` AND for any nested
  // `#project/alpha`, which is what Dataview's `FROM #project` means. Plain
  // `contains()` can't express that: it matches tags exactly.
  hastag: (a) => {
    const needle = toStr(a[1]).replace(/^#/, "").toLowerCase();
    if (needle.length === 0) return false;
    const tags = Array.isArray(a[0]) ? a[0] : [a[0]];
    return tags.some((t) => {
      const tag = toStr(t).replace(/^#/, "").toLowerCase();
      return tag === needle || tag.startsWith(`${needle}/`);
    });
  },
  endswith: (a) => toStr(a[0]).toLowerCase().endsWith(toStr(a[1]).toLowerCase()),
  empty: (a) => isEmpty(a[0]),
  notempty: (a) => !isEmpty(a[0]),
  number: (a) => {
    const n = toNumber(a[0]);
    return Number.isNaN(n) ? null : n;
  },
  string: (a) => toStr(a[0]),
  concat: (a) => a.map(toStr).join(""),
  join: (a) => flatten([a[0]]).map(toStr).join(a[1] !== void 0 ? toStr(a[1]) : ", "),
  default: (a) => {
    var _a;
    return isEmpty(a[0]) ? (_a = a[1]) != null ? _a : null : a[0];
  },
  list: (a) => a,
  // A finite number is epoch ms (`date(file.mtime)`); see floatingDate for why
  // the result is zone-independent.
  date: (a) => {
    var _a;
    return floatingDate((_a = a[0]) != null ? _a : null);
  },
  datediff: (a) => {
    var _a, _b;
    const d1 = floatingDate((_a = a[0]) != null ? _a : null);
    const d2 = floatingDate((_b = a[1]) != null ? _b : null);
    if (!d1 || !d2) return null;
    return Math.round((d1.getTime() - d2.getTime()) / 864e5);
  },
  // today() → the LOCAL calendar date as an ISO `YYYY-MM-DD` string, so relative
  // filters/formulas/color-rules like `due < today()` work. Evaluated at eval time
  // (the compiled-expression cache holds the AST, not the value), so it stays current.
  today: () => {
    const d = /* @__PURE__ */ new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mm}-${dd}`;
  },
  // now() → the current LOCAL date and time as a floating date (Obsidian's
  // `.base` clock: `file.mtime > now() - "1 week"`).
  now: () => floatingFromInstant(/* @__PURE__ */ new Date())
};
function evalNode(node, scope) {
  switch (node.t) {
    case "num":
      return node.v;
    case "str":
      return node.v;
    case "bool":
      return node.v;
    case "null":
      return null;
    case "ident": {
      const v = scope.get(node.name);
      return normalizeValue(v);
    }
    case "unary": {
      if (node.op === "!") return !toBool(evalNode(node.x, scope));
      const n = arithNumber(evalNode(node.x, scope));
      return Number.isNaN(n) ? null : -n;
    }
    case "ternary":
      return toBool(evalNode(node.c, scope)) ? evalNode(node.a, scope) : evalNode(node.b, scope);
    case "bin":
      return evalBinary(node, scope);
    case "call":
      return evalCall(node, scope);
  }
}
function evalBinary(node, scope) {
  if (node.op === "&&") {
    return toBool(evalNode(node.a, scope)) ? toBool(evalNode(node.b, scope)) : false;
  }
  if (node.op === "||") {
    const a2 = evalNode(node.a, scope);
    return toBool(a2) ? true : toBool(evalNode(node.b, scope));
  }
  const a = evalNode(node.a, scope);
  const b = evalNode(node.b, scope);
  if ((node.op === "<" || node.op === "<=" || node.op === ">" || node.op === ">=") && (isEmpty(a) || isEmpty(b))) {
    return false;
  }
  switch (node.op) {
    case "==":
    case "===":
      return looseEquals(a, b);
    case "!=":
    case "!==":
      return !looseEquals(a, b);
    case "<":
      return compare(a, b) < 0;
    case "<=":
      return compare(a, b) <= 0;
    case ">":
      return compare(a, b) > 0;
    case ">=":
      return compare(a, b) >= 0;
    case "+": {
      let later = shiftByDuration(a, b, 1);
      if (later === void 0) later = shiftByDuration(b, a, 1);
      if (later !== void 0) return later;
      const da = isoDayNumber(a);
      const db = isoDayNumber(b);
      if (da !== null || db !== null) {
        if (da !== null && typeof b === "number") return Number.isInteger(b) ? isoFromDayNumber(da + b) : null;
        if (db !== null && typeof a === "number") return Number.isInteger(a) ? isoFromDayNumber(db + a) : null;
        return toStr(a) + toStr(b);
      }
      const na = strictNumber(a);
      const nb = strictNumber(b);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return na + nb;
      return toStr(a) + toStr(b);
    }
    case "-": {
      const earlier = shiftByDuration(a, b, -1);
      if (earlier !== void 0) return earlier;
      const da = isoDayNumber(a);
      if (da !== null) {
        const db = isoDayNumber(b);
        if (db !== null) return da - db;
        if (typeof b === "number") return Number.isInteger(b) ? isoFromDayNumber(da - b) : null;
        return null;
      }
      return strictArith(a, b, (x, y) => x - y);
    }
    case "*":
      return strictArith(a, b, (x, y) => x * y);
    case "/":
      return strictArith(a, b, (x, y) => x / y);
    case "%":
      return strictArith(a, b, (x, y) => x % y);
  }
  return null;
}
var DURATION_RE = /^\s*(-?\d+(?:\.\d+)?)\s*(minute|hour|day|week|month|year)s?\s*$/i;
var DURATION_MS = { minute: 6e4, hour: 36e5, day: 864e5, week: 6048e5 };
function shiftByDuration(date, duration, sign) {
  if (typeof duration !== "string") return void 0;
  const m = DURATION_RE.exec(duration);
  if (!m) return void 0;
  if (!(date instanceof Date) && !looksDateLike(date)) return void 0;
  const base = floatingDate(date);
  if (!base) return null;
  const n = sign * Number(m[1]);
  const unit = m[2].toLowerCase();
  if (hasOwnKey(DURATION_MS, unit)) {
    const t = base.getTime() + n * DURATION_MS[unit];
    return Number.isFinite(t) && !Number.isNaN(new Date(t).getTime()) ? markFloating(new Date(t)) : null;
  }
  if (!Number.isInteger(n)) return null;
  const months = unit === "year" ? n * 12 : n;
  const total = base.getUTCFullYear() * 12 + base.getUTCMonth() + months;
  const y = Math.floor(total / 12);
  const mo = total - y * 12;
  const lastDay = new Date(Date.UTC(2e3, mo + 1, 0)).getUTCDate();
  const day = Math.min(base.getUTCDate(), mo === 1 ? daysInFebruary(y) : lastDay);
  return utcDate(y, mo, day, base.getUTCHours(), base.getUTCMinutes(), base.getUTCSeconds(), base.getUTCMilliseconds());
}
function daysInFebruary(y) {
  return y % 4 === 0 && y % 100 !== 0 || y % 400 === 0 ? 29 : 28;
}
var VALUE_METHODS = {
  contains: (r, a) => {
    var _a;
    if (Array.isArray(r)) return r.some((x) => {
      var _a2;
      return looseEquals(x, (_a2 = a[0]) != null ? _a2 : null);
    });
    if (r === null) return false;
    return toStr(r).includes(toStr((_a = a[0]) != null ? _a : null));
  },
  isempty: (r) => isEmpty(r),
  startswith: (r, a) => {
    var _a;
    return r !== null && toStr(r).startsWith(toStr((_a = a[0]) != null ? _a : null));
  },
  endswith: (r, a) => {
    var _a;
    return r !== null && toStr(r).endsWith(toStr((_a = a[0]) != null ? _a : null));
  },
  lower: (r) => toStr(r).toLowerCase(),
  upper: (r) => toStr(r).toUpperCase()
};
function callKind(name) {
  const lower = name.toLowerCase();
  if (lower === "if" || lower === "prop") return "special";
  if (lower.startsWith("file.") && hasOwnKey(FILE_METHODS, lower.slice(5))) return "file";
  const dot = name.lastIndexOf(".");
  if (dot > 0) return hasOwnKey(VALUE_METHODS, lower.slice(dot + 1)) ? "method" : null;
  return hasOwnKey(BUILTINS, lower) ? "builtin" : null;
}
function evalCall(node, scope) {
  const name = node.name.toLowerCase();
  if (name === "if") {
    return toBool(evalNode(node.args[0], scope)) ? evalNode(node.args[1], scope) : node.args[2] !== void 0 ? evalNode(node.args[2], scope) : null;
  }
  if (name === "prop") {
    const key = toStr(evalNode(node.args[0], scope));
    return normalizeValue(scope.get(key));
  }
  const kind = callKind(node.name);
  if (kind === "file") {
    return FILE_METHODS[name.slice(5)](
      node.args.map((a) => evalNode(a, scope)),
      scope
    );
  }
  if (kind === "method") {
    const dot = node.name.lastIndexOf(".");
    const receiver = normalizeValue(scope.get(node.name.slice(0, dot)));
    return VALUE_METHODS[name.slice(dot + 1)](
      receiver,
      node.args.map((a) => evalNode(a, scope))
    );
  }
  if (kind !== "builtin") throw new ExprError(`Unknown function '${node.name}'`);
  const fn = BUILTINS[name];
  const args = node.args.map((a) => evalNode(a, scope));
  return fn(args);
}
function linkKey(v) {
  let s = toStr(v).trim();
  const wiki = /^!?\[\[([^\]]*)\]\]$/.exec(s);
  if (wiki) s = wiki[1];
  s = s.split("|")[0].split("#")[0].trim();
  return s.replace(/\.md$/i, "").toLowerCase();
}
var FILE_METHODS = {
  // In the folder or any folder below it. `""` / `"/"` is the vault root.
  infolder: (a, scope) => {
    var _a;
    const target = toStr((_a = a[0]) != null ? _a : null).trim().replace(/^\/+|\/+$/g, "");
    const folder = toStr(normalizeValue(scope.get("file.folder"))).replace(/^\/+|\/+$/g, "");
    if (target.length === 0) return true;
    return folder === target || folder.startsWith(`${target}/`);
  },
  // Any of the given tags, nested tags included (`#project` matches `#project/a`).
  hastag: (a, scope) => {
    const tags = normalizeValue(scope.get("file.tags"));
    return a.some((t) => BUILTINS.hastag([tags, t]) === true);
  },
  // Links TO the target (by path or basename). Needs the link graph; with it
  // off there are no outlinks and this is false.
  haslink: (a, scope) => {
    var _a;
    const target = linkKey((_a = a[0]) != null ? _a : null);
    if (target.length === 0) return false;
    const raw = normalizeValue(scope.get("file.outlinks"));
    const links = Array.isArray(raw) ? raw : raw === null ? [] : [raw];
    return links.some((l) => {
      const key = linkKey(l);
      return key === target || key.split("/").pop() === target;
    });
  },
  // The note sets this property (to any value, empty included).
  hasproperty: (a, scope) => {
    var _a;
    const key = toStr((_a = a[0]) != null ? _a : null).trim();
    return key.length > 0 && scope.get(`note.${key}`) !== void 0;
  }
};
function hasOwnKey(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}
function safeArith(n) {
  return Number.isFinite(n) ? n : null;
}
function strictArith(a, b, op) {
  const na = arithNumber(a);
  const nb = arithNumber(b);
  if (Number.isNaN(na) || Number.isNaN(nb)) return null;
  return safeArith(op(na, nb));
}
function normalizeValue(v) {
  if (v === void 0) return null;
  if (v === null || typeof v === "number" || typeof v === "string" || typeof v === "boolean") {
    return v;
  }
  if (v instanceof Date) return toFloating(v);
  if (Array.isArray(v)) return v.map(normalizeValue);
  return toStr(v);
}
var CACHE = /* @__PURE__ */ new Map();
var ASTS = /* @__PURE__ */ new WeakMap();
var FAILED = /* @__PURE__ */ new Map();
function compileExpression(source) {
  const cached = CACHE.get(source);
  if (cached) return cached;
  const failed = FAILED.get(source);
  if (failed) throw failed;
  let ast;
  try {
    ast = new Parser(tokenize(source)).parse();
  } catch (err) {
    const error = err instanceof ExprError ? err : new ExprError(String(err));
    if (FAILED.size > 500) FAILED.clear();
    FAILED.set(source, error);
    throw error;
  }
  const compiled = {
    source,
    eval(scope) {
      return evalNode(ast, scope);
    }
  };
  ASTS.set(compiled, ast);
  if (CACHE.size > 500) CACHE.clear();
  CACHE.set(source, compiled);
  return compiled;
}
function unknownCall(node) {
  var _a, _b, _c;
  switch (node.t) {
    case "call": {
      if (callKind(node.name) === null) return node.name;
      for (const arg of node.args) {
        const bad = unknownCall(arg);
        if (bad !== null) return bad;
      }
      return null;
    }
    case "unary":
      return unknownCall(node.x);
    case "bin":
      return (_a = unknownCall(node.a)) != null ? _a : unknownCall(node.b);
    case "ternary":
      return (_c = (_b = unknownCall(node.c)) != null ? _b : unknownCall(node.a)) != null ? _c : unknownCall(node.b);
    default:
      return null;
  }
}
function expressionError(source) {
  if (!source.trim()) return null;
  let compiled;
  try {
    compiled = compileExpression(source);
  } catch (err) {
    return err instanceof Error ? err.message : String(err);
  }
  const ast = ASTS.get(compiled);
  const bad = ast ? unknownCall(ast) : null;
  return bad === null ? null : `Unknown function '${bad}'`;
}
function evaluateSafe(source, scope) {
  try {
    return compileExpression(source).eval(scope);
  } catch (e) {
    return null;
  }
}

// src/query/search.ts
function normalize(value) {
  return toStr(value).trim().toLocaleLowerCase();
}
var PROP_TOKEN_RE = /^([A-Za-z_$][\w.$-]*):(.+)$/;
function compileQuery(query) {
  return query.trim().split(/\s+/).filter(Boolean).map((token) => {
    const m = PROP_TOKEN_RE.exec(token);
    return {
      prop: m ? m[1] : null,
      propLower: m ? m[1].toLocaleLowerCase() : "",
      value: m ? normalize(m[2]) : "",
      raw: normalize(token)
    };
  });
}
function tokenMatches(row, token, extra) {
  if (token.prop !== null) {
    if (token.propLower === "tag" || token.propLower === "tags") {
      const tagValue = token.value.replace(/^#/, "");
      if (tagValue && row.note.tags.some((t) => normalize(t).includes(tagValue))) return true;
    } else {
      const got = row.scope.get(token.prop);
      if (got !== void 0 && got !== null && normalize(got).includes(token.value)) return true;
    }
  }
  const haystacks = [row.name, row.note.path, row.note.folder, ...row.note.tags, ...extra];
  return haystacks.some((v) => normalize(v).includes(token.raw));
}
function rowMatchesCompiled(row, tokens, extra) {
  return tokens.every((token) => tokenMatches(row, token, extra));
}
function rowMatchesText(row, query, extra = []) {
  const tokens = compileQuery(query);
  if (tokens.length === 0) return true;
  return rowMatchesCompiled(row, tokens, extra);
}
function filterRowsByText(rows, query) {
  const tokens = compileQuery(query);
  if (tokens.length === 0) return rows;
  return rows.filter((row) => rowMatchesCompiled(row, tokens, []));
}

// src/views/kanbanView.ts
var import_obsidian7 = require("obsidian");

// src/views/abstractView.ts
var import_obsidian5 = require("obsidian");

// src/views/rowActions.ts
var import_obsidian4 = require("obsidian");

// src/query/linkSplit.ts
function splitTopLevelCommas(raw) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (let i = 0; i < raw.length; i++) {
    if (raw.startsWith("[[", i)) {
      depth++;
      current += "[[";
      i++;
      continue;
    }
    if (raw.startsWith("]]", i) && depth > 0) {
      depth--;
      current += "]]";
      i++;
      continue;
    }
    if (raw[i] === "," && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += raw[i];
  }
  parts.push(current);
  return parts;
}

// src/query/relations.ts
function parseLinks(value) {
  const parts = Array.isArray(value) ? value.map((v) => toStr(v)) : splitTopLevelCommas(toStr(value));
  return parts.map((p) => p.trim().replace(/^\[\[/, "").replace(/\]\]$/, "").trim()).map((p) => {
    var _a;
    return p.includes("|") ? (_a = p.split("|")[0]) != null ? _a : p : p;
  }).map((p) => {
    var _a;
    return ((_a = p.split(/[/\\]/).pop()) != null ? _a : p).replace(/\.md$/i, "").trim();
  }).filter(Boolean);
}
function indexByName(rows) {
  const map = /* @__PURE__ */ new Map();
  for (const row of rows) map.set(row.name.toLowerCase(), row);
  return map;
}
function computeBlockers(row, dependsProp, byName, isDone) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const name of parseLinks(row.scope.get(dependsProp))) {
    const dep = byName.get(name.toLowerCase());
    if (dep && dep.id !== row.id && !seen.has(dep.id) && !isDone(dep)) {
      seen.add(dep.id);
      out.push(dep);
    }
  }
  return out;
}
function indexChildren(rows, parentProp) {
  const map = /* @__PURE__ */ new Map();
  for (const row of rows) {
    for (const pname of parseLinks(row.scope.get(parentProp))) {
      const key = pname.toLowerCase();
      const arr = map.get(key);
      if (arr) arr.push(row);
      else map.set(key, [row]);
    }
  }
  return map;
}
function childStats(children, isDone) {
  let done = 0;
  for (const c of children) if (isDone(c)) done++;
  return { done, total: children.length };
}

// src/query/linkIndex.ts
function buildLinkGraph(resolved) {
  const outlinks = /* @__PURE__ */ new Map();
  const inlinks = /* @__PURE__ */ new Map();
  for (const [src, targets] of Object.entries(resolved)) {
    const list = Object.keys(targets);
    outlinks.set(src, list);
    for (const dest of list) {
      const arr = inlinks.get(dest);
      if (arr) arr.push(src);
      else inlinks.set(dest, [src]);
    }
  }
  return { outlinks, inlinks };
}
function linkProps(path, graph) {
  var _a, _b;
  const out = (_a = graph.outlinks.get(path)) != null ? _a : [];
  const inc = (_b = graph.inlinks.get(path)) != null ? _b : [];
  return {
    "file.outlinks": withBasenames(out),
    "file.inlinks": withBasenames(inc),
    "file.inlinkCount": inc.length,
    "file.outlinkCount": out.length
  };
}
function basename(path) {
  var _a;
  return ((_a = path.split("/").pop()) != null ? _a : path).replace(/\.md$/i, "");
}
function withBasenames(paths) {
  const seen = new Set(paths);
  const out = [...paths];
  for (const p of paths) {
    const b = basename(p);
    if (seen.has(b)) continue;
    seen.add(b);
    out.push(b);
  }
  return out;
}
var MAX_LINK_HOPS = 4;
var activeDepth = 0;
function traverseLink(scope, dotted, lookup, hops = MAX_LINK_HOPS) {
  if (hops <= 0 || activeDepth >= MAX_LINK_HOPS) return void 0;
  const dot = dotted.indexOf(".");
  if (dot <= 0 || dot === dotted.length - 1) return void 0;
  const head = dotted.slice(0, dot);
  const rest = dotted.slice(dot + 1);
  const raw = scope.get(head);
  if (raw === void 0 || raw === null) return void 0;
  const names = parseLinks(raw);
  if (names.length === 0) return void 0;
  const target = lookup(names[0]);
  if (!target) return void 0;
  activeDepth++;
  try {
    const direct = target.get(rest);
    if (direct !== void 0) return direct;
    return rest.includes(".") ? traverseLink(target, rest, lookup, hops - 1) : void 0;
  } finally {
    activeDepth--;
  }
}

// src/model/row.ts
var COMPUTED_FILE_PROPS = /* @__PURE__ */ new Set([
  "file.name",
  "file.path",
  "file.folder",
  "file.ext",
  "file.tags",
  "file.ctime",
  "file.mtime",
  "file.size",
  "file.inlinks",
  "file.outlinks",
  "file.inlinkCount",
  "file.outlinkCount",
  "file.taskCount",
  "file.doneTaskCount",
  "file.openTaskCount"
]);
function fileProps(note) {
  const props = {
    "file.name": note.name,
    "file.path": note.path,
    "file.folder": note.folder,
    "file.ext": note.ext,
    "file.tags": note.tags,
    "file.ctime": note.ctime,
    "file.mtime": note.mtime,
    "file.size": note.size
  };
  if (note.links) Object.assign(props, note.links);
  if (note.tasks) {
    const done = note.tasks.filter((t) => t.done).length;
    props["file.taskCount"] = note.tasks.length;
    props["file.doneTaskCount"] = done;
    props["file.openTaskCount"] = note.tasks.length - done;
  }
  return props;
}
function writableFieldKey(name, formulas = {}, frontmatter = {}) {
  if (hasOwn(frontmatter, name)) return name;
  if (COMPUTED_FILE_PROPS.has(name) || hasOwn(formulas, name)) return null;
  if (name.startsWith("formula.") && name.length > 8) return null;
  if (name.startsWith("note.") && name.length > 5) return name.slice(5);
  return name;
}
function makeScope(note, formulas = {}, ctx, overlay) {
  var _a;
  const base = { ...(_a = note.inline) != null ? _a : {}, ...note.frontmatter, ...fileProps(note), ...overlay };
  return makeResolvingScope(base, [overlay, note.frontmatter, note.inline], formulas, ctx);
}
function makeResolvingScope(base, propertySources, formulas, ctx, noteSources) {
  const memo = /* @__PURE__ */ new Map();
  const inProgress = /* @__PURE__ */ new Set();
  let folded = null;
  const foldedKey = (name) => {
    if (!folded) {
      folded = /* @__PURE__ */ new Map();
      for (const source of propertySources) {
        if (!source) continue;
        for (const key of Object.keys(source)) {
          const lower = key.toLowerCase();
          if (!folded.has(lower) && hasOwn(base, key)) folded.set(lower, key);
        }
      }
    }
    return folded.get(name.toLowerCase());
  };
  const formula = (name) => {
    var _a;
    if (memo.has(name)) return (_a = memo.get(name)) != null ? _a : null;
    if (inProgress.has(name)) return null;
    inProgress.add(name);
    let result = null;
    try {
      result = compileExpression(formulas[name]).eval(scope);
    } catch (e) {
      result = null;
    }
    inProgress.delete(name);
    memo.set(name, result);
    return result;
  };
  const property = (name) => {
    if (hasOwn(base, name)) return { found: true, value: base[name] };
    const key = foldedKey(name);
    return key !== void 0 ? { found: true, value: base[key] } : { found: false };
  };
  const scope = {
    get(name) {
      if (noteSources) {
        const overlay = propertySources[0];
        if (overlay && hasOwn(overlay, name)) return overlay[name];
        if (name.startsWith("note.") && name.length > 5) {
          const hit = lookupSources(noteSources, name.slice(5));
          return hit.found ? hit.value : void 0;
        }
        if (name.startsWith("formula.") && name.length > 8 && hasOwn(formulas, name.slice(8))) {
          return formula(name.slice(8));
        }
      }
      if (hasOwn(base, name)) return base[name];
      if (hasOwn(formulas, name)) return formula(name);
      if (name.startsWith("note.") && name.length > 5) {
        const hit = noteSources ? lookupSources(noteSources, name.slice(5)) : property(name.slice(5));
        if (hit.found) return hit.value;
      } else if (name.startsWith("formula.") && name.length > 8) {
        const key = name.slice(8);
        if (hasOwn(formulas, key)) return formula(key);
      } else {
        const key = foldedKey(name);
        if (key !== void 0) return base[key];
      }
      if ((ctx == null ? void 0 : ctx.lookup) && name.includes(".")) {
        return traverseLink(scope, name, ctx.lookup);
      }
      return void 0;
    }
  };
  return scope;
}
function makeRow(note, formulas = {}, ctx, overlay) {
  return { id: note.path, name: note.name, note, scope: makeScope(note, formulas, ctx, overlay) };
}
function lookupSources(sources, name) {
  for (const source of sources) {
    if (source && hasOwn(source, name)) return { found: true, value: source[name] };
  }
  const lower = name.toLowerCase();
  for (const source of sources) {
    if (!source) continue;
    for (const key of Object.keys(source)) {
      if (key.toLowerCase() === lower) return { found: true, value: source[key] };
    }
  }
  return { found: false };
}
function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

// src/model/taskRow.ts
var TASK_ROW_PROPS = /* @__PURE__ */ new Set([
  "task.status",
  "task.checked",
  "task.done",
  "task.text",
  "task.line",
  "task.level",
  "task.section",
  "task.note",
  "task.tags",
  "task.parent"
]);
function taskProps(task) {
  return {
    "task.status": task.status,
    "task.checked": task.checked,
    "task.done": task.done,
    "task.text": task.text,
    "task.line": task.line,
    "task.level": task.level,
    "task.section": task.section,
    "task.note": task.note,
    "task.tags": task.tags,
    "task.parent": task.parent
  };
}
function noteProps(note, task) {
  const props = {
    "file.name": note.name,
    "file.path": note.path,
    "file.folder": note.folder,
    "file.ext": note.ext,
    // The union of the note's tags and the task line's own — filtering tasks
    // by `#urgent` written on the line is the whole reason people tag tasks.
    "file.tags": [.../* @__PURE__ */ new Set([...note.tags, ...task.tags])],
    "file.ctime": note.ctime,
    "file.mtime": note.mtime,
    "file.size": note.size
  };
  if (note.links) Object.assign(props, note.links);
  return props;
}
function makeTaskScope(note, task, formulas = {}, ctx, overlay) {
  var _a, _b;
  const base = {
    ...(_a = note.inline) != null ? _a : {},
    ...note.frontmatter,
    ...noteProps(note, task),
    ...task.fields,
    ...taskProps(task),
    ...overlay
  };
  return makeResolvingScope(base, [overlay, task.fields, note.frontmatter, note.inline], formulas, ctx, [
    note.frontmatter,
    (_b = note.noteInline) != null ? _b : note.inline
  ]);
}
function taskWriteKey(name, formulas, taskFields) {
  if (name.startsWith("note.") && name.length > 5) {
    return {
      refused: `"${name}" is a property of the note, shared by every task in it. Edit it in the note, not from a task card`
    };
  }
  if (formulaNamespaceHit(name, formulas)) {
    return { refused: `"${name}" is a formula or computed field, so there is no property to write` };
  }
  if (Object.prototype.hasOwnProperty.call(taskFields, name)) return { key: name };
  const key = writableFieldKey(name, formulas);
  if (key === null) return { refused: `"${name}" is a formula or computed field, so there is no property to write` };
  return { key };
}
function makeTaskRow(note, task, formulas = {}, ctx, overlay) {
  return {
    id: task.id,
    // A task with no text left after metadata stripping would render as a blank
    // card; fall back to the note name so the card is still identifiable.
    name: task.text || note.name,
    note,
    scope: makeTaskScope(note, task, formulas, ctx, overlay)
  };
}
function buildTaskRows(notes, formulas = {}, ctx, options = {}) {
  var _a, _b;
  const includeDone = (_a = options.includeDone) != null ? _a : false;
  const includeSubtasks = (_b = options.includeSubtasks) != null ? _b : true;
  const rows = [];
  for (const note of notes) {
    if (!note.tasks) continue;
    for (const task of note.tasks) {
      if (!includeDone && task.done) continue;
      if (!includeSubtasks && task.parent !== null) continue;
      rows.push(makeTaskRow(note, task, formulas, ctx));
    }
  }
  return rows;
}
function formulaNamespaceHit(name, formulas) {
  return name.startsWith("formula.") && Object.prototype.hasOwnProperty.call(formulas, name.slice(8));
}
function fieldIsComputed(field, formulas, frontmatter, taskFields) {
  if (taskFields !== void 0) {
    if (formulaNamespaceHit(field, formulas)) return true;
    if (Object.prototype.hasOwnProperty.call(taskFields, field)) return false;
    if (field.startsWith("note.") && field.length > 5) return false;
    return writableFieldKey(field, formulas) === null;
  }
  return writableFieldKey(field, formulas, frontmatter) === null;
}

// src/query/flatten.ts
function sourceRowId(id) {
  const hash = id.lastIndexOf("#");
  if (hash <= 0) return id;
  return /^\d+$/.test(id.slice(hash + 1)) ? id.slice(0, hash) : id;
}
function overlayScope(base, overlay) {
  return {
    get(name) {
      if (Object.prototype.hasOwnProperty.call(overlay, name)) return overlay[name];
      return base.get(name);
    }
  };
}
function flattenValues(value) {
  if (Array.isArray(value)) return value;
  return [value];
}
var defaultRebind = (row, id, binding, value) => ({
  id,
  name: row.name,
  note: row.note,
  scope: overlayScope(row.scope, { [binding]: value })
});
function defaultBinding(expression) {
  const t = expression.trim();
  return /^[A-Za-z_$][\w$]*(?:\.[\w$]+)*$/.test(t) ? t : "value";
}
function flattenRows(rows, options, rebind = defaultRebind) {
  var _a;
  const expression = options.expression.trim();
  if (expression.length === 0) return [...rows];
  const binding = ((_a = options.as) != null ? _a : "").trim() || defaultBinding(expression);
  const meta = { binding, expression };
  const tag = (r) => ({ ...r, flatten: meta });
  const out = [];
  for (const row of rows) {
    const values = flattenValues(evaluateSafe(expression, row.scope));
    const kept = options.keepEmpty ? values : values.filter((v) => !isEmptyValue(v));
    if (kept.length === 0) {
      if (options.keepEmpty) out.push(tag(rebind(row, row.id, binding, null)));
      continue;
    }
    if (kept.length === 1) {
      out.push(tag(rebind(row, row.id, binding, kept[0])));
      continue;
    }
    kept.forEach((v, i) => out.push(tag(rebind(row, `${row.id}#${i}`, binding, v))));
  }
  return out;
}
function isEmptyValue(v) {
  if (v === null || v === void 0) return true;
  if (typeof v === "string") return v.trim().length === 0;
  if (Array.isArray(v)) return v.length === 0;
  return false;
}
function listElementWrite(source, element, write, fromList = false) {
  if (!Array.isArray(source)) return fromList ? null : write;
  if (Array.isArray(element)) return write;
  const same = (a, b) => elementKey(a) === elementKey(b);
  const at = source.findIndex((v) => same(v, element));
  if (at < 0) {
    if (source.length === 0 && (element === null || element === void 0)) {
      return write.remove ? write : { ...write, value: [write.value], remove: false };
    }
    return null;
  }
  const next = [...source];
  if (write.remove || next.some((v, i) => i !== at && same(v, write.value))) next.splice(at, 1);
  else next[at] = write.value;
  return { ...write, value: next, remove: false };
}
function elementKey(v) {
  var _a;
  if (v instanceof Date) return v.toISOString();
  return (_a = JSON.stringify(v)) != null ? _a : "";
}
function sameFieldValue(a, b) {
  if (a === b) return true;
  if (a instanceof Date || b instanceof Date) {
    if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
    const date = a instanceof Date ? a : b;
    const other = a instanceof Date ? b : a;
    return typeof other === "string" && dateMatchesIso(date, other);
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((v, i) => sameFieldValue(v, b[i]));
  }
  const isObj = (v) => v !== null && typeof v === "object";
  if (isObj(a) || isObj(b)) {
    if (!isObj(a) || !isObj(b)) return false;
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    return ka.length === kb.length && ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && sameFieldValue(a[k], b[k]));
  }
  return false;
}
function dateMatchesIso(date, s) {
  const t = date.getTime();
  if (Number.isNaN(t)) return false;
  const iso = s.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return date.toISOString() === `${iso}T00:00:00.000Z`;
  if (!/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/i.test(iso)) return false;
  const zoned = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(iso) ? iso : `${iso}Z`;
  return Date.parse(zoned.replace(" ", "T")) === t;
}
function lookupFieldCI(obj, key) {
  if (!obj) return { found: false, value: void 0 };
  if (Object.prototype.hasOwnProperty.call(obj, key)) return { found: true, value: obj[key] };
  const lower = key.toLowerCase();
  const hits = Object.keys(obj).filter((k) => k.toLowerCase() === lower);
  return hits.length === 1 ? { found: true, value: obj[hits[0]] } : { found: false, value: void 0 };
}
function taskItemOf(row) {
  const tasks = row.note.tasks;
  if (!tasks || tasks.length === 0) return void 0;
  const id = sourceRowId(row.id);
  return tasks.find((t) => t.id === id);
}
function storedValue(row, key) {
  const task = taskItemOf(row);
  if (task) {
    const own2 = lookupFieldCI(task.fields, key);
    if (own2.found) return own2.value;
  }
  const fm = lookupFieldCI(row.note.frontmatter, key);
  if (fm.found) return fm.value;
  return lookupFieldCI(row.note.inline, key).value;
}
function inheritedListRefusal(row, writes) {
  var _a;
  const task = taskItemOf(row);
  if (!task) return null;
  for (const w of writes) {
    if (!((_a = w.listElement) == null ? void 0 : _a.fromList)) continue;
    if (lookupFieldCI(task.fields, w.key).found) continue;
    return `"${w.key}" is a list set on the note "${row.note.name}", not on this task. Edit it in the note`;
  }
  return null;
}
function flattenElementWrites(row, writes) {
  const flat = row.flatten;
  if (!flat) return writes;
  const out = [];
  const fm = row.note.frontmatter;
  const bindingKey = writableFieldKey(flat.binding, {}, fm);
  for (const write of writes) {
    if (write.key !== flat.binding && (bindingKey === null || writableFieldKey(write.key, {}, fm) !== bindingKey)) {
      out.push(write);
      continue;
    }
    if (flat.binding !== flat.expression) return null;
    const source = writableFieldKey(flat.binding, {}, row.note.frontmatter);
    if (source === null) return null;
    if (source.includes(".") && !Object.prototype.hasOwnProperty.call(row.note.frontmatter, source)) return null;
    const listElement = { value: row.scope.get(flat.binding) };
    if (Array.isArray(storedValue(row, source))) listElement.fromList = true;
    out.push({ ...write, listElement });
  }
  return out;
}
function resolveListElement(current, write) {
  if (!write.listElement) return write;
  const { listElement, ...plain } = write;
  return listElementWrite(current, listElement.value, plain, listElement.fromList === true);
}

// src/query/gallery.ts
function parseString(input) {
  let s = input.trim();
  if (!s) return null;
  const wiki = s.match(/^!?\[\[([^\]|]+)(?:\|[^\]]*)?\]\]$/);
  if (wiki) s = wiki[1].trim();
  const md = s.match(/^!?\[[^\]]*\]\((.+)\)$/);
  if (md) {
    s = md[1].trim();
    const titled = s.match(/^(.*\S)\s+["'][^"']*["']$/);
    if (titled) s = titled[1].trim();
  }
  s = s.replace(/^<([^>]*)>$/, "$1").trim();
  s = s.replace(/^["']|["']$/g, "").trim();
  if (!s) return null;
  if (/^https?:\/\//i.test(s)) return { kind: "url", ref: s };
  if (/^[a-z][a-z0-9+.-]*:/i.test(s) || s.startsWith("//")) return null;
  let decoded = s;
  try {
    decoded = decodeURIComponent(s);
  } catch (e) {
    decoded = s;
  }
  return { kind: "vault", ref: decoded };
}
function parseImageRef(value) {
  if (typeof value === "string") return parseString(value);
  if (Array.isArray(value)) {
    for (const item of value) {
      const ref = typeof item === "string" ? parseString(item) : null;
      if (ref) return ref;
    }
  }
  return null;
}

// src/query/inlineEdit.ts
var NUMERIC_FIELDS = /* @__PURE__ */ new Set(["priority", "order", "weight", "estimate", "progress"]);
var LIST_FIELDS = /* @__PURE__ */ new Set(["tags", "aliases", "owners"]);
function coerceFieldInput(field, raw, previous) {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return { value: null, remove: true };
  const key = field.trim().toLowerCase();
  if (LIST_FIELDS.has(key) || Array.isArray(previous)) {
    const parts = splitTopLevelCommas(trimmed).map((p) => p.trim()).filter(Boolean);
    const deduped = [...new Set(parts)];
    return { value: deduped, remove: deduped.length === 0 };
  }
  const numericField = NUMERIC_FIELDS.has(key) || typeof previous === "number";
  if (numericField && /^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { value: Number(trimmed), remove: false };
  }
  if (trimmed === "true" || trimmed === "false") {
    if (typeof previous === "boolean") return { value: trimmed === "true", remove: false };
  }
  return { value: trimmed, remove: false };
}
function formatFieldForEdit(value) {
  return toStr(value);
}

// src/query/colorRules.ts
var NAMED_COLORS = /* @__PURE__ */ new Set([
  "transparent",
  "currentcolor",
  "aliceblue",
  "antiquewhite",
  "aqua",
  "aquamarine",
  "azure",
  "beige",
  "bisque",
  "black",
  "blanchedalmond",
  "blue",
  "blueviolet",
  "brown",
  "burlywood",
  "cadetblue",
  "chartreuse",
  "chocolate",
  "coral",
  "cornflowerblue",
  "cornsilk",
  "crimson",
  "cyan",
  "darkblue",
  "darkcyan",
  "darkgoldenrod",
  "darkgray",
  "darkgreen",
  "darkgrey",
  "darkkhaki",
  "darkmagenta",
  "darkolivegreen",
  "darkorange",
  "darkorchid",
  "darkred",
  "darksalmon",
  "darkseagreen",
  "darkslateblue",
  "darkslategray",
  "darkslategrey",
  "darkturquoise",
  "darkviolet",
  "deeppink",
  "deepskyblue",
  "dimgray",
  "dimgrey",
  "dodgerblue",
  "firebrick",
  "floralwhite",
  "forestgreen",
  "fuchsia",
  "gainsboro",
  "ghostwhite",
  "gold",
  "goldenrod",
  "gray",
  "green",
  "greenyellow",
  "grey",
  "honeydew",
  "hotpink",
  "indianred",
  "indigo",
  "ivory",
  "khaki",
  "lavender",
  "lavenderblush",
  "lawngreen",
  "lemonchiffon",
  "lightblue",
  "lightcoral",
  "lightcyan",
  "lightgoldenrodyellow",
  "lightgray",
  "lightgreen",
  "lightgrey",
  "lightpink",
  "lightsalmon",
  "lightseagreen",
  "lightskyblue",
  "lightslategray",
  "lightslategrey",
  "lightsteelblue",
  "lightyellow",
  "lime",
  "limegreen",
  "linen",
  "magenta",
  "maroon",
  "mediumaquamarine",
  "mediumblue",
  "mediumorchid",
  "mediumpurple",
  "mediumseagreen",
  "mediumslateblue",
  "mediumspringgreen",
  "mediumturquoise",
  "mediumvioletred",
  "midnightblue",
  "mintcream",
  "mistyrose",
  "moccasin",
  "navajowhite",
  "navy",
  "oldlace",
  "olive",
  "olivedrab",
  "orange",
  "orangered",
  "orchid",
  "palegoldenrod",
  "palegreen",
  "paleturquoise",
  "palevioletred",
  "papayawhip",
  "peachpuff",
  "peru",
  "pink",
  "plum",
  "powderblue",
  "purple",
  "rebeccapurple",
  "red",
  "rosybrown",
  "royalblue",
  "saddlebrown",
  "salmon",
  "sandybrown",
  "seagreen",
  "seashell",
  "sienna",
  "silver",
  "skyblue",
  "slateblue",
  "slategray",
  "slategrey",
  "snow",
  "springgreen",
  "steelblue",
  "tan",
  "teal",
  "thistle",
  "tomato",
  "turquoise",
  "violet",
  "wheat",
  "white",
  "whitesmoke",
  "yellow",
  "yellowgreen"
]);
var HEX_RE = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
var FUNC_RE = /^(?:rgb|rgba|hsl|hsla)\([a-zA-Z0-9\s.,%/]+\)$/;
var VAR_RE = /^var\(--[\w-]+\)$/;
function sanitizeColor(color) {
  const c = typeof color === "string" ? color.trim() : "";
  if (!c) return "";
  if (HEX_RE.test(c) || FUNC_RE.test(c) || VAR_RE.test(c)) return c;
  if (/^[a-zA-Z]+$/.test(c) && NAMED_COLORS.has(c.toLowerCase())) return c;
  return "";
}
function resolveRowColor(row, rules) {
  for (const rule of rules) {
    const expr = rule.expression.trim();
    const color = sanitizeColor(rule.color);
    if (!expr || !color) continue;
    const value = evaluateSafe(expr, row.scope);
    if (toBool(value)) {
      return { color, label: rule.label.trim(), ruleId: rule.id };
    }
  }
  return null;
}
function normalizeColorRules(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  let n = 0;
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const r = item;
    let id = typeof r.id === "string" && r.id ? r.id : "";
    if (!id || seen.has(id)) {
      do {
        id = `rule-${++n}`;
      } while (seen.has(id));
    }
    seen.add(id);
    out.push({
      id,
      label: typeof r.label === "string" ? r.label : "",
      expression: typeof r.expression === "string" ? r.expression : "",
      color: sanitizeColor(r.color)
    });
  }
  return out;
}

// src/query/filter.ts
function evaluateFilter(node, scope) {
  if (node === null || node === void 0) return true;
  if (typeof node === "string") {
    if (node.trim().length === 0) return true;
    return toBool(evaluateSafe(node, scope));
  }
  if (Array.isArray(node)) {
    return node.every((child) => evaluateFilter(child, scope));
  }
  if ("and" in node && Array.isArray(node.and)) {
    return node.and.every((child) => evaluateFilter(child, scope));
  }
  if ("or" in node && Array.isArray(node.or)) {
    if (node.or.length === 0) return true;
    return node.or.some((child) => evaluateFilter(child, scope));
  }
  if ("not" in node) {
    if (node.not === null || node.not === void 0) return true;
    return !evaluateFilter(node.not, scope);
  }
  return true;
}
function filterNodeError(node) {
  if (node === null || node === void 0 || typeof node === "string") return null;
  if (Array.isArray(node)) {
    for (const child of node) {
      const error = filterNodeError(child);
      if (error) return error;
    }
    return null;
  }
  if (typeof node !== "object") return `a filter condition must be text, not ${typeof node === "number" ? "a number" : typeof node}`;
  const keys = Object.keys(node);
  if (keys.length === 0) return null;
  if (keys.length !== 1 || !["and", "or", "not"].includes(keys[0])) {
    const shown = keys.length === 0 ? "an empty group" : `"${keys.join('", "')}"`;
    return `its filters use ${shown} where "and", "or" or "not" was expected`;
  }
  const record = node;
  const key = keys[0];
  if (key === "not") return filterNodeError(record.not);
  if (record[key] === null || record[key] === void 0) return null;
  if (!Array.isArray(record[key])) return `its "${key}" filter must be a list of conditions`;
  return filterNodeError(record[key]);
}

// src/views/viewData.ts
var import_obsidian2 = require("obsidian");

// src/query/inlineFields.ts
var FENCE_RE = /^([ \t]*)(`{3,}|~{3,})(.*)$/;
function indentColumns(indent) {
  let w = 0;
  for (const ch of indent) w += ch === "	" ? 4 : 1;
  return w;
}
function fencedLines(lines, from = 0) {
  const mask = new Array(lines.length).fill(false);
  let i = from;
  while (i < lines.length) {
    const open = FENCE_RE.exec(lines[i]);
    if (!open || open[2][0] === "`" && open[3].includes("`")) {
      i++;
      continue;
    }
    const indent = indentColumns(open[1]);
    let close = -1;
    for (let j = i + 1; j < lines.length; j++) {
      const m = FENCE_RE.exec(lines[j]);
      if (m && m[2][0] === open[2][0] && m[2].length >= open[2].length && m[3].trim().length === 0 && indentColumns(m[1]) <= indent + 3) {
        close = j;
        break;
      }
    }
    if (close < 0 && indent > 3) {
      i++;
      continue;
    }
    const end = close < 0 ? lines.length - 1 : close;
    for (let k = i; k <= end; k++) mask[k] = true;
    i = end + 1;
  }
  return mask;
}
function stripBlockComment(line, inComment) {
  let out = "";
  let open = inComment;
  let i = 0;
  for (; ; ) {
    const idx = line.indexOf("%%", i);
    if (idx < 0) {
      if (!open) out += line.slice(i);
      break;
    }
    if (!open) out += line.slice(i, idx);
    open = !open;
    i = idx + 2;
  }
  return { text: out, inComment: open };
}
var PREFIX_RE = /^(?:\s*>\s?)*\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[.\]\s*)?|#{1,6}\s+)?/;
var BRACKET_SQUARE_RE = /\[([^[\]\n]+?)::((?:\[\[[^\]\n]*\]\]|[^[\]\n])*)\]/g;
var BRACKET_ROUND_RE = /\(([^()\n]+?)::([^()\n]*)\)/g;
var KEY_DECORATION_RE = /^[*_`~\s]+|[*_`~\s]+$/g;
function isValidKey(key) {
  if (key.length === 0 || key.length > 100) return false;
  if (key.includes("|") || key.includes("\n")) return false;
  if (key.includes("://")) return false;
  return /[\p{L}\p{N}]/u.test(key);
}
function cleanKey(raw) {
  return raw.replace(KEY_DECORATION_RE, "").trim();
}
var WHOLLY_NUMERIC_RE = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/;
function coerceScalar(raw) {
  const t = raw.trim();
  if (t.length === 0) return "";
  const lower = t.toLowerCase();
  if (lower === "true") return true;
  if (lower === "false") return false;
  if (WHOLLY_NUMERIC_RE.test(t)) return Number(t);
  return t;
}
function coerceInlineValue(raw) {
  const parts = splitTopLevelCommas(raw);
  if (parts.length > 1) {
    const items = parts.map((p) => p.trim()).filter((p) => p.length > 0);
    if (items.length > 1) return items.map(coerceScalar);
  }
  return coerceScalar(raw);
}
function maskCodeSpans(line) {
  return line.replace(/`[^`\n]*`/g, (m) => " ".repeat(m.length));
}
function scanLineFieldSpans(line) {
  var _a, _b;
  const out = [];
  if (/^\s*\|/.test(line)) return out;
  let rest = maskCodeSpans(line);
  const wrappers = [
    ["square", BRACKET_SQUARE_RE],
    ["round", BRACKET_ROUND_RE]
  ];
  for (const [wrapper, re] of wrappers) {
    re.lastIndex = 0;
    rest = rest.replace(re, (match, rawKey, rawValue, offset) => {
      const key = cleanKey(rawKey);
      if (!isValidKey(key)) return match;
      out.push({
        key,
        rawKey: rawKey.trim(),
        value: coerceInlineValue(rawValue),
        start: offset,
        end: offset + match.length,
        wrapper
      });
      return " ".repeat(match.length);
    });
  }
  const prefix = (_b = (_a = PREFIX_RE.exec(rest)) == null ? void 0 : _a[0]) != null ? _b : "";
  const m = /^([^:\n]+?)::(.*)$/.exec(rest.slice(prefix.length));
  if (m) {
    const key = cleanKey(m[1]);
    if (isValidKey(key)) {
      out.push({
        key,
        rawKey: m[1].trim(),
        value: coerceInlineValue(m[2]),
        start: prefix.length,
        end: line.length,
        wrapper: "line"
      });
    }
  }
  return out.sort((a, b) => a.start - b.start);
}
function parseLineFields(line) {
  return scanLineFieldSpans(line).map((s) => ({ key: s.key, value: s.value }));
}
var TASK_LINE_RE = /^[ \t]*(?:[-*+]|\d+[.)])[ \t]+\[.\](?=[ \t]|$)/;
function scanInlineFields(body, opts = {}) {
  const lines = body.split(/\r?\n/);
  const out = [];
  let i = 0;
  if (lines[0] !== void 0 && /^---\s*$/.test(lines[0])) {
    let j = 1;
    while (j < lines.length && !/^---\s*$/.test(lines[j])) j++;
    if (j < lines.length) i = j + 1;
  }
  const fenced = fencedLines(lines, i);
  let inComment = false;
  for (; i < lines.length; i++) {
    if (fenced[i]) continue;
    const stripped = stripBlockComment(lines[i], inComment);
    inComment = stripped.inComment;
    if (stripped.text.trim().length === 0) continue;
    if (opts.skipTaskLines && TASK_LINE_RE.test(stripped.text)) continue;
    for (const f of parseLineFields(stripped.text)) out.push({ key: f.key, value: f.value, line: i });
  }
  return out;
}
function collectInlineFields(fields) {
  const out = {};
  const repeated = /* @__PURE__ */ new Set();
  for (const f of fields) {
    if (!hasOwnKey2(out, f.key)) {
      setOwn(out, f.key, f.value);
      continue;
    }
    if (!repeated.has(f.key)) {
      setOwn(out, f.key, [out[f.key]]);
      repeated.add(f.key);
    }
    out[f.key].push(f.value);
  }
  return addLowercaseAliases(out);
}
function addLowercaseAliases(fields) {
  for (const [key, value] of Object.entries(fields)) {
    const lower = key.toLowerCase();
    if (lower !== key && !hasOwnKey2(fields, lower)) setOwn(fields, lower, value);
  }
  return fields;
}
function hasOwnKey2(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}
function setOwn(obj, key, value) {
  Object.defineProperty(obj, key, { value, writable: true, enumerable: true, configurable: true });
}
function parseInlineFields(body, opts = {}) {
  return collectInlineFields(scanInlineFields(body, opts));
}

// src/query/tasks.ts
var TASK_RE = /^([ \t]*)(?:[-*+]|\d+[.)])[ \t]+\[(.)\](?=[ \t]|$)[ \t]*(.*)$/;
var HEADING_RE = /^(#{1,6})\s+(.*)$/;
var BLOCK_ID_RE = /\s\^[\w-]+\s*$/;
var TASK_EMOJI = [
  { emoji: "\u{1F4C5}", key: "due", kind: "date" },
  { emoji: "\u{1F6EB}", key: "start", kind: "date" },
  { emoji: "\u23F3", key: "scheduled", kind: "date" },
  { emoji: "\u231B", key: "scheduled", kind: "date" },
  { emoji: "\u2705", key: "completion", kind: "date" },
  { emoji: "\u2795", key: "created", kind: "date" },
  { emoji: "\u274C", key: "cancelled", kind: "date" },
  { emoji: "\u{1F194}", key: "id", kind: "token" },
  { emoji: "\u26D4", key: "blockedBy", kind: "token" }
];
var EMOJI_VALUE_RE = {
  date: /^[ \t]*(\d{4}-\d{2}-\d{2})(?=[ \t]|$)/,
  token: /^[ \t]*([A-Za-z0-9_,]{1,64})(?=[ \t]|$)/
};
var EMOJI_VALUE_EXACT = {
  date: /^\d{4}-\d{2}-\d{2}$/,
  token: /^[A-Za-z0-9_,]{1,64}$/
};
function emojiSpans(text) {
  const spans = [];
  const visible = maskCodeSpans(text);
  for (const { emoji, key, kind } of TASK_EMOJI) {
    let from = 0;
    for (; ; ) {
      const idx = visible.indexOf(emoji, from);
      if (idx < 0) break;
      from = idx + emoji.length;
      const m = EMOJI_VALUE_RE[kind].exec(visible.slice(from));
      if (!m) continue;
      spans.push({ key, emoji, value: m[1], start: idx, end: from + m[0].length });
      break;
    }
  }
  return spans.sort((a, b) => a.start - b.start);
}
var TASK_PRIORITY = [
  { emoji: "\u{1F53A}", value: "highest" },
  { emoji: "\u23EB", value: "high" },
  { emoji: "\u{1F53C}", value: "medium" },
  { emoji: "\u{1F53D}", value: "low" },
  { emoji: "\u23EC", value: "lowest" }
];
function prioritySpans(text) {
  const visible = maskCodeSpans(text);
  const out = [];
  for (const { emoji, value } of TASK_PRIORITY) {
    for (let at = visible.indexOf(emoji); at >= 0; at = visible.indexOf(emoji, at + emoji.length)) {
      out.push({ emoji, value, start: at, end: at + emoji.length });
    }
  }
  return out.sort((a, b) => a.start - b.start);
}
function linePriority(text) {
  const spans = prioritySpans(text);
  return TASK_PRIORITY.find((p) => spans.some((s) => s.emoji === p.emoji));
}
var TASK_STATUS_KEYS = /* @__PURE__ */ new Set(["task.status", "task.checked", "task.done"]);
function hashTaskText(text) {
  return fnv6(text.trim().toLowerCase().replace(/\s+/g, " "));
}
function fnv6(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(36).padStart(6, "0").slice(-6);
}
function occurrenceHash(base, ordinal) {
  return ordinal === 0 ? base : fnv6(`${base}#${ordinal}`);
}
function parseTaskId(id) {
  const m = /^(.*)::L(\d+)::([0-9a-z]{6})$/.exec(id);
  if (!m) return null;
  return { path: m[1], line: Number(m[2]), hash: m[3] };
}
function forEachLiveLine(lines, visit) {
  let i = 0;
  if (lines[0] !== void 0 && /^---\s*$/.test(lines[0])) {
    let j = 1;
    while (j < lines.length && !/^---\s*$/.test(lines[j])) j++;
    if (j < lines.length) i = j + 1;
  }
  const fenced = fencedLines(lines, i);
  let inComment = false;
  for (; i < lines.length; i++) {
    const raw = lines[i];
    if (fenced[i]) continue;
    const visible = stripBlockComment(raw, inComment);
    inComment = visible.inComment;
    visit(i, raw, visible.text);
  }
}
function liveTaskHashes(lines) {
  const out = [];
  const seen = /* @__PURE__ */ new Map();
  forEachLiveLine(lines, (i, raw, visible) => {
    var _a;
    if (!TASK_RE.test(visible)) return;
    const m = TASK_RE.exec(raw);
    if (!m) return;
    const base = hashTaskText(stripTaskMetadata(m[3]));
    const ordinal = (_a = seen.get(base)) != null ? _a : 0;
    seen.set(base, ordinal + 1);
    out.push({ line: i, base, hash: occurrenceHash(base, ordinal) });
  });
  return out;
}
function relocateTask(lines, ref, expectRaw, rendered) {
  const renderedCount = typeof rendered === "number" ? rendered : void 0;
  const hadTwin = rendered === true || renderedCount !== void 0 && renderedCount > 1;
  const live = liveTaskHashes(lines);
  const atLine = live.find((t) => t.line === ref.line);
  if (atLine && atLine.hash === ref.hash) {
    const liveCount = live.filter((t) => t.base === atLine.base).length;
    if ((hadTwin || liveCount > 1) && expectRaw !== void 0 && lines[ref.line] !== expectRaw) return -1;
    if (renderedCount !== void 0 && liveCount !== renderedCount) return -1;
    return ref.line;
  }
  if (hadTwin) return -1;
  const hits = live.filter((t) => t.hash === ref.hash);
  if (hits.length !== 1) return -1;
  if (live.filter((t) => t.base === hits[0].base).length > 1) return -1;
  return hits[0].line;
}
function stripTaskMetadata(text) {
  const spans = mergeSpans([
    ...emojiSpans(text).map((s) => ({ start: s.start, end: s.end })),
    ...scanLineFieldSpans(text).filter((s) => s.wrapper !== "line").map((s) => ({ start: s.start, end: s.end })),
    // A priority emoji carries no value, so the symbol alone is the metadata.
    ...prioritySpans(text).map((s) => ({ start: s.start, end: s.end }))
  ]);
  let out = text;
  for (let i = spans.length - 1; i >= 0; i--) {
    out = `${out.slice(0, spans[i].start)} ${out.slice(spans[i].end)}`;
  }
  out = out.replace(BLOCK_ID_RE, "");
  return out.replace(/\s+/g, " ").trim();
}
function mergeSpans(spans) {
  const sorted = [...spans].sort((a, b) => a.start - b.start);
  const out = [];
  for (const span of sorted) {
    const last = out[out.length - 1];
    if (last && span.start <= last.end) last.end = Math.max(last.end, span.end);
    else out.push({ ...span });
  }
  return out;
}
function readTaskFields(text) {
  const fields = {};
  for (const f of scanLineFieldSpans(text)) {
    if (f.wrapper !== "line" && !hasOwnKey2(fields, f.key)) setOwn(fields, f.key, f.value);
  }
  for (const span of emojiSpans(text)) {
    if (!hasOwnKey2(fields, span.key)) setOwn(fields, span.key, span.value);
  }
  if (!hasOwnKey2(fields, "priority")) {
    const p = linePriority(text);
    if (p) fields.priority = p.value;
  }
  return addLowercaseAliases(fields);
}
function collectTags(text) {
  const out = [];
  const re = /(^|\s)#([\p{L}\p{N}_/-]+)/gu;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (!out.includes(m[2])) out.push(m[2]);
  }
  return out;
}
function indentWidth(indent) {
  let w = 0;
  for (const ch of indent) w += ch === "	" ? 4 : 1;
  return w;
}
function parseTasks(body, path, noteName) {
  var _a;
  const lines = body.split(/\r?\n/);
  const out = [];
  let section = "";
  const stack = [];
  const seen = /* @__PURE__ */ new Map();
  forEachLiveLine(lines, (i, raw, visible) => {
    var _a2;
    if (!TASK_RE.test(visible) && !HEADING_RE.test(visible)) return;
    const h = HEADING_RE.exec(raw);
    if (h) {
      section = h[2].trim();
      stack.length = 0;
      return;
    }
    const m = TASK_RE.exec(raw);
    if (!m) return;
    const width = indentWidth(m[1]);
    while (stack.length > 0 && stack[stack.length - 1].width >= width) stack.pop();
    const parent = stack.length > 0 ? stack[stack.length - 1].line : null;
    stack.push({ width, line: i });
    const status = m[2];
    const rawText = m[3];
    const text = stripTaskMetadata(rawText);
    const base = hashTaskText(text);
    const ordinal = (_a2 = seen.get(base)) != null ? _a2 : 0;
    seen.set(base, ordinal + 1);
    out.push({
      id: `${path}::L${i}::${occurrenceHash(base, ordinal)}`,
      path,
      note: noteName,
      line: i,
      level: stack.length - 1,
      status,
      checked: status.trim().length > 0,
      done: status === "x" || status === "X",
      text,
      raw,
      section,
      parent,
      tags: collectTags(rawText),
      fields: readTaskFields(rawText)
    });
  });
  for (const t of out) {
    t.twinCount = (_a = seen.get(hashTaskText(t.text))) != null ? _a : 1;
    t.twinned = t.twinCount > 1;
  }
  return out;
}
function valueToText(value) {
  var _a;
  if (value === null || value === void 0) return "";
  if (Array.isArray(value)) return value.map((v) => valueToText(v)).join(", ");
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return (_a = JSON.stringify(value)) != null ? _a : "";
}
function safeFieldValue(value, wrapper) {
  const text = valueToText(value).replace(/\r\n|[\r\n\u2028\u2029]/g, " ").replace(/`/g, "'").replace(/%(?=%)/g, "% ");
  if (wrapper === "round") return text.replace(/[()]/g, (c) => c === "(" ? "{" : "}");
  return text.replace(/\[\[[^\]\n]*\]\]|[[\]]/g, (m) => m.length > 1 ? m : m === "[" ? "{" : "}");
}
function setTaskStatusChar(raw, char) {
  const m = TASK_RE.exec(raw);
  if (!m) return raw;
  const c = char.length === 1 ? char : " ";
  const open = raw.indexOf("[", m[1].length);
  if (open < 0) return raw;
  return `${raw.slice(0, open)}[${c}]${raw.slice(open + 3)}`;
}
function statusCharFor(key, value, remove) {
  var _a;
  if (remove) return " ";
  if (key === "task.status") {
    const s2 = valueToText(value);
    if (s2.length === 0) return " ";
    const first = String.fromCodePoint((_a = s2.codePointAt(0)) != null ? _a : 32);
    return first.length === 1 && first !== "\n" && first !== "\r" ? first : null;
  }
  const s = valueToText(value).trim().toLowerCase();
  const truthy = s === "true" || s === "yes" || s === "1" || s === "done" || s === "x";
  return truthy ? "x" : " ";
}
var TASK_LINE_SWAP = "task.$swap";
function applyTaskWrites(raw, writes) {
  if (!TASK_RE.test(raw)) return { raw, inverse: [] };
  const swap = writes.find((w) => w.key === TASK_LINE_SWAP);
  if (swap) return applyLineSwap(raw, swap, writes.length);
  let line = raw;
  const batch = lastWritePerField(writes).map(({ listElement, ...plain }) => {
    var _a, _b;
    if (!listElement) return plain;
    const current = lookupField(readTaskFields((_b = (_a = TASK_RE.exec(raw)) == null ? void 0 : _a[3]) != null ? _b : ""), plain.key);
    return current.found ? listElementWrite(current.value, listElement.value, plain, listElement.fromList === true) : plain;
  });
  if (batch.some((w) => w === null)) return { raw, inverse: [], refused: "that value is no longer in its list" };
  for (const write of batch) {
    const refused = refuseKey(write.key);
    if (refused) return { raw, inverse: [], refused };
    if (TASK_STATUS_KEYS.has(write.key)) {
      const char = statusCharFor(write.key, write.value, write.remove);
      if (char === null) return { raw, inverse: [], refused: "a checkbox holds a single character" };
      line = setTaskStatusChar(line, char);
      continue;
    }
    if (ambiguousFieldSpans(line, write)) {
      return { raw, inverse: [], refused: `the task has two "${write.key}" fields that differ only by case` };
    }
    line = writeOneField(line, write);
  }
  if (line === raw) return { raw, inverse: [] };
  const problem = checkTaskWrite(raw, line, batch);
  if (problem) return { raw, inverse: [], refused: problem };
  const undo = { expect: line, restore: raw };
  return { raw: line, inverse: [{ key: TASK_LINE_SWAP, value: undo }] };
}
function applyLineSwap(raw, swap, count2) {
  const v = swap.value;
  if (count2 !== 1 || typeof (v == null ? void 0 : v.expect) !== "string" || typeof v.restore !== "string") {
    return { raw, inverse: [], refused: "the undo record is malformed" };
  }
  if (raw !== v.expect) {
    return {
      raw,
      inverse: [],
      refused: "the task was edited after that change, and undoing it would overwrite the newer edit"
    };
  }
  if (v.restore === raw) return { raw, inverse: [] };
  const redo = { expect: v.restore, restore: raw };
  return { raw: v.restore, inverse: [{ key: TASK_LINE_SWAP, value: redo }] };
}
function lastWritePerField(writes) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (let i = writes.length - 1; i >= 0; i--) {
    const w = writes[i];
    const id = TASK_STATUS_KEYS.has(w.key) ? "task.status" : w.key.toLowerCase();
    if (seen.has(id)) continue;
    seen.add(id);
    out.unshift(w);
  }
  return out;
}
function refuseKey(key) {
  if (TASK_STATUS_KEYS.has(key)) return null;
  if (TASK_ROW_PROPS.has(key) || key === TASK_LINE_SWAP) return `"${key}" is computed from the task line and can't be set`;
  if (key.trim() !== key || !isValidKey(key) || /[[\]()`\n\r]/.test(key) || key.includes("::") || key.includes("%%") || /^[*_~]|[*_~]$/.test(key)) {
    return `"${key}" can't be written as an inline field name`;
  }
  return null;
}
function checkTaskWrite(before, after, writes) {
  var _a, _b;
  const a = TASK_RE.exec(after);
  const b = TASK_RE.exec(before);
  if (!a || !b) return "the result would no longer be a task line";
  if (hashTaskText(stripTaskMetadata(a[3])) !== hashTaskText(stripTaskMetadata(b[3]))) {
    return "the value would change the task's own text";
  }
  for (const delim of ["%%", "`"]) {
    const was = count(before, delim);
    const now = count(after, delim);
    if (now > was || now % 2 !== was % 2) return "the value would open a comment or code span";
  }
  const written = /* @__PURE__ */ new Set();
  for (const w of writes) {
    const edited = (_b = (_a = fieldSpan(b[3], w.key)) == null ? void 0 : _a.key) != null ? _b : w.key;
    for (const k of [w.key, edited, edited.toLowerCase()]) written.add(k);
  }
  const fieldsBefore = readTaskFields(b[3]);
  const fieldsAfter = readTaskFields(a[3]);
  for (const key of /* @__PURE__ */ new Set([...Object.keys(fieldsBefore), ...Object.keys(fieldsAfter)])) {
    if (written.has(key)) continue;
    if (JSON.stringify(fieldsAfter[key]) !== JSON.stringify(fieldsBefore[key])) {
      return `the value would disturb another field ("${key}")`;
    }
  }
  for (const w of writes) {
    if (TASK_STATUS_KEYS.has(w.key)) continue;
    const found = lookupField(fieldsAfter, w.key).found;
    if (w.remove && found) return `"${w.key}" is set in a way that can't be removed from here`;
    if (!w.remove && !found) return `the new "${w.key}" value wouldn't read back`;
  }
  return null;
}
function count(s, needle) {
  return s.split(needle).length - 1;
}
function spliceTaskLine(data, ref, writes, expectRaw, renderedTwins) {
  const parts = data.split(/(\r?\n)/);
  const lines = [];
  for (let i = 0; i < parts.length; i += 2) lines.push(parts[i]);
  const idx = relocateTask(lines, ref, expectRaw, renderedTwins);
  if (idx < 0) return { text: data, inverse: [], status: "notfound" };
  const result = applyTaskWrites(lines[idx], writes);
  if (result.refused) return { text: data, inverse: [], status: "refused", reason: result.refused };
  if (result.raw === lines[idx]) return { text: data, inverse: [], status: "unchanged" };
  parts[idx * 2] = result.raw;
  return { text: parts.join(""), inverse: result.inverse, status: "written", line: result.raw };
}
function lookupField(fields, key) {
  if (hasOwnKey2(fields, key)) return { found: true, value: fields[key] };
  const target = key.toLowerCase();
  for (const [k, v] of Object.entries(fields)) {
    if (k.toLowerCase() === target) return { found: true, value: v };
  }
  return { found: false };
}
function fieldSpans(line, key) {
  const target = key.toLowerCase();
  return scanLineFieldSpans(line).filter((s) => s.wrapper !== "line" && s.key.toLowerCase() === target);
}
function fieldSpan(line, key) {
  var _a;
  const spans = fieldSpans(line, key);
  return (_a = spans.find((s) => s.key === key)) != null ? _a : spans[0];
}
function ambiguousFieldSpans(line, write) {
  const spans = fieldSpans(line, write.key);
  if (spans.length < 2) return false;
  return write.remove === true || !spans.some((s) => s.key === write.key);
}
function writeOneField(line, write) {
  const key = write.key;
  if (write.remove) {
    let next = line;
    for (let guard = 0; guard < 16; guard++) {
      const span2 = fieldSpan(next, key);
      if (span2) {
        next = cutSpan(next, span2.start, span2.end);
        continue;
      }
      const stripped = removeEmoji(next, key);
      if (stripped === null) break;
      next = stripped;
    }
    return next;
  }
  const span = fieldSpan(line, key);
  if (span) {
    const round2 = span.wrapper === "round";
    const text2 = safeFieldValue(write.value, round2 ? "round" : "square");
    const open = round2 ? "(" : "[";
    const close = round2 ? ")" : "]";
    return `${line.slice(0, span.start)}${open}${span.rawKey}:: ${text2}${close}${line.slice(span.end)}`;
  }
  const text = safeFieldValue(write.value, "square");
  const replaced = rewriteEmoji(line, key, text);
  if (replaced !== null) return replaced;
  const blockId = BLOCK_ID_RE.exec(line);
  if (blockId) {
    const head = line.slice(0, blockId.index).replace(/\s+$/, "");
    return `${head} [${key}:: ${text}]${blockId[0].replace(/\s+$/, "")}`;
  }
  return `${line.replace(/\s+$/, "")} [${key}:: ${text}]`;
}
function rewriteEmoji(line, key, value) {
  if (key.toLowerCase() === "priority") {
    const current = linePriority(line);
    if (!current) return null;
    const next = priorityEmojiFor(value);
    if (!next) return null;
    let out = line;
    const hits = prioritySpans(line).filter((s) => s.emoji === current.emoji);
    for (let i = hits.length - 1; i >= 0; i--) out = `${out.slice(0, hits[i].start)}${next}${out.slice(hits[i].end)}`;
    return out;
  }
  const span = emojiSpans(line).find((s) => s.key.toLowerCase() === key.toLowerCase());
  if (!span) return null;
  const entry = TASK_EMOJI.find((e) => e.emoji === span.emoji);
  if (!entry || !EMOJI_VALUE_EXACT[entry.kind].test(value)) return null;
  return `${line.slice(0, span.start)}${span.emoji} ${value}${line.slice(span.end)}`;
}
function removeEmoji(line, key) {
  if (key.toLowerCase() === "priority") {
    const current = linePriority(line);
    const hit = current && prioritySpans(line).find((s) => s.emoji === current.emoji);
    return hit ? cutSpan(line, hit.start, hit.end) : null;
  }
  const span = emojiSpans(line).find((s) => s.key.toLowerCase() === key.toLowerCase());
  return span ? cutSpan(line, span.start, span.end) : null;
}
function priorityEmojiFor(value) {
  const hit = TASK_PRIORITY.find((p) => p.value === value.trim().toLowerCase());
  return hit ? hit.emoji : "";
}
function cutSpan(line, start, end) {
  const head = line.slice(0, start).replace(/[ \t]+$/, "");
  const tail = line.slice(end).replace(/^[ \t]+/, "");
  return tail.length > 0 ? `${head} ${tail}` : head;
}

// src/model/rowId.ts
function notePathOf(id) {
  var _a, _b;
  const base = sourceRowId(id);
  return (_b = (_a = parseTaskId(base)) == null ? void 0 : _a.path) != null ? _b : base;
}
function taskRefOf(id) {
  return parseTaskId(sourceRowId(id));
}
function isTaskRow(id) {
  return taskRefOf(id) !== null;
}

// src/bases/resolveRows.ts
function resolveRows(notes, def, extraFilter, options) {
  var _a;
  const opts = options != null ? options : {};
  const formulas = def.formulas;
  const noteScopes = /* @__PURE__ */ new Map();
  const ctx = opts.linkTraversal ? { lookup: (nameOrPath) => noteScopes.get(linkKey2(nameOrPath)) } : void 0;
  const flattening = !!opts.flatten && opts.flatten.expression.trim().length > 0;
  const origin = /* @__PURE__ */ new Map();
  let rows;
  if (opts.source === "tasks") {
    if (ctx) indexNoteScopes(notes, formulas, ctx, noteScopes);
    rows = buildTaskRows(notes, formulas, ctx, opts.taskOptions);
    if (flattening) {
      for (const note of notes) {
        for (const task of (_a = note.tasks) != null ? _a : []) origin.set(task.id, { note, task });
      }
    }
  } else {
    rows = notes.map((note) => makeRow(note, formulas, ctx));
    for (const row of rows) {
      if (flattening) origin.set(row.id, { note: row.note });
      if (ctx) registerScope(row.note, row.scope, noteScopes);
    }
  }
  rows = rows.filter((row) => evaluateFilter(def.filters, row.scope));
  if (flattening && opts.flatten) {
    const rebind = (row, id, binding, value) => {
      const src = origin.get(row.id);
      const overlay = { [binding]: value };
      if (!src) return { id, name: row.name, note: row.note, scope: overlayScope(row.scope, overlay) };
      const rebuilt = src.task ? makeTaskRow(src.note, src.task, formulas, ctx, overlay) : makeRow(src.note, formulas, ctx, overlay);
      return { ...rebuilt, id };
    };
    rows = flattenRows(rows, opts.flatten, rebind);
  }
  if (extraFilter !== null && extraFilter !== void 0 && extraFilter !== "") {
    rows = rows.filter((row) => evaluateFilter(extraFilter, row.scope));
  }
  return rows;
}
function linkKey2(nameOrPath) {
  return nameOrPath.trim().replace(/\.md$/i, "").toLowerCase();
}
function registerScope(note, scope, into) {
  into.set(linkKey2(note.path), scope);
  into.set(linkKey2(note.name), scope);
}
function indexNoteScopes(notes, formulas, ctx, into) {
  for (const note of notes) registerScope(note, makeRow(note, formulas, ctx).scope, into);
}

// src/bases/baseDefinition.ts
function emptyBaseDefinition() {
  return { filters: null, formulas: {}, properties: {}, views: [] };
}
function asRecord(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function normalizeBaseDefinition(raw) {
  const obj = asRecord(raw);
  const def = emptyBaseDefinition();
  if (obj.filters !== void 0) {
    def.filters = obj.filters;
  }
  const formulas = asRecord(obj.formulas);
  for (const [name, expr] of Object.entries(formulas)) {
    if (typeof expr === "string" && expr.trim().length > 0) {
      def.formulas[name] = expr;
    }
  }
  const props = asRecord(obj.properties);
  for (const [key, meta] of Object.entries(props)) {
    const m = asRecord(meta);
    def.properties[key] = {
      displayName: typeof m.displayName === "string" ? m.displayName : void 0
    };
  }
  if (Array.isArray(obj.views)) {
    for (const rawView of obj.views) {
      const v = asRecord(rawView);
      if (typeof v.type !== "string") continue;
      def.views.push({
        type: v.type,
        name: typeof v.name === "string" ? v.name : v.type,
        filters: v.filters,
        group: typeof v.group === "string" ? v.group : typeof v.groupBy === "string" ? v.groupBy : void 0,
        order: Array.isArray(v.order) ? v.order.filter((o) => typeof o === "string") : void 0
      });
    }
  }
  return def;
}
function collectExpressionErrors(node) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const walk = (n, depth) => {
    if (n === null || n === void 0 || depth > 64) return;
    if (typeof n === "string") {
      if (seen.has(n)) return;
      seen.add(n);
      const error = expressionError(n);
      if (error !== null) out.push({ source: n, error });
      return;
    }
    if (Array.isArray(n)) {
      for (const child of n) walk(child, depth + 1);
      return;
    }
    if (typeof n === "object") {
      const o = n;
      if (Array.isArray(o.and)) walk(o.and, depth + 1);
      if (Array.isArray(o.or)) walk(o.or, depth + 1);
      if ("not" in o) walk(o.not, depth + 1);
    }
  };
  walk(node, 0);
  return out;
}

// src/query/undo.ts
var own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function resolveFrontmatterKey(fm, key) {
  if (own(fm, key)) return key;
  const lower = key.toLowerCase();
  const variants = Object.keys(fm).filter((k) => k.toLowerCase() === lower);
  if (variants.length === 0) return key;
  return variants.length === 1 ? variants[0] : null;
}
function hasInlineKey(inline, key) {
  if (!inline) return false;
  const lower = key.toLowerCase();
  return Object.keys(inline).some((k) => k.toLowerCase() === lower);
}
function planFrontmatterWrites(fm, writes, inline, readInline = inline) {
  const state = { ...fm };
  const touched = [];
  for (const write of writes) {
    let key = write.key;
    if (write.expect) {
      const present = own(state, key);
      const holds = "absent" in write.expect ? !present : present && sameFieldValue(state[key], write.expect.value);
      if (!holds) {
        return {
          status: "refused",
          reason: `"${key}" was changed after that edit, and undoing it would overwrite the newer value`
        };
      }
    } else {
      const resolved = resolveFrontmatterKey(state, key);
      if (!own(state, key) && readInline !== void 0 && own(readInline, key) && resolved !== key) {
        return {
          status: "refused",
          reason: `"${key}" is read from an inline field in the note's body (${key}:: \u2026), not from the frontmatter. Edit it there`
        };
      }
      if (resolved === null) {
        return { status: "refused", reason: `it has several properties named like "${key}" that differ only by case` };
      }
      key = resolved;
      if (!own(state, key) && hasInlineKey(inline, key)) {
        return {
          status: "refused",
          reason: `"${key}" is an inline field in the note's body (${key}:: \u2026). Edit it there: a frontmatter "${key}" would hide the body value`
        };
      }
    }
    const next = resolveListElement(state[key], { ...write, key });
    if (next === null) return { status: "refused", reason: "that value is no longer in its list" };
    if (!touched.includes(key)) touched.push(key);
    if (next.remove) delete state[key];
    else state[key] = next.value;
  }
  const apply = [];
  const inverse = [];
  for (const key of touched) {
    const had = own(fm, key);
    const has = own(state, key);
    if (had === has && (!had || sameFieldValue(fm[key], state[key]))) continue;
    apply.push(has ? { key, value: state[key] } : { key, remove: true });
    const expect = has ? { value: cloneValue(state[key]) } : { absent: true };
    inverse.push(had ? { key, value: cloneValue(fm[key]), expect } : { key, remove: true, expect });
  }
  if (apply.length === 0) return { status: "unchanged" };
  return { status: "write", apply, inverse };
}
function cloneValue(value) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(cloneValue);
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) return value;
  const out = {};
  for (const [k, v] of Object.entries(value)) out[k] = cloneValue(v);
  return out;
}
var UndoBatch = class {
  constructor(label) {
    this.label = label;
    this.notes = [];
    /** Task row id → the line as this batch's last write to it left it. A
     * second write to the same task in one batch (two FLATTEN copies of it)
     * must compare against THAT line, not the one the view rendered. */
    this.taskLines = /* @__PURE__ */ new Map();
  }
};
var UndoManager = class {
  constructor(limit = 25) {
    this.limit = limit;
    this.stack = [];
  }
  /** Open a batch; pass the returned handle to each write's options, then commit. */
  beginBatch(label) {
    return new UndoBatch(label);
  }
  /** Push the batch as a single entry, keeping it only if it captured a note. */
  commitBatch(batch) {
    if (batch.notes.length > 0 || batch.restore) {
      this.push({ label: batch.label, notes: [...batch.notes], restore: batch.restore });
    }
  }
  /**
   * Record the inverse of a just-applied write. No-op for an empty inverse. With
   * a `batch` handle the record joins that batch; without one it becomes its own
   * single-note entry.
   */
  record(label, path, inverse, batch) {
    if (inverse.length === 0) return;
    if (batch) {
      batch.notes.push({ path, writes: inverse });
      return;
    }
    this.push({ label, notes: [{ path, writes: inverse }] });
  }
  push(entry) {
    this.stack.push(entry);
    if (this.stack.length > this.limit) this.stack.shift();
  }
  canUndo() {
    return this.stack.length > 0;
  }
  /** The label of the edit undo would reverse next, or null when the stack is empty. */
  peekLabel() {
    return this.stack.length > 0 ? this.stack[this.stack.length - 1].label : null;
  }
  pop() {
    var _a;
    return (_a = this.stack.pop()) != null ? _a : null;
  }
  clear() {
    this.stack = [];
  }
};

// src/views/viewData.ts
function buildRawNote(app, file) {
  var _a, _b, _c, _d;
  const cache = app.metadataCache.getFileCache(file);
  const fm = { ...(_a = cache == null ? void 0 : cache.frontmatter) != null ? _a : {} };
  delete fm.position;
  const tags = (cache ? (_b = (0, import_obsidian2.getAllTags)(cache)) != null ? _b : [] : []).map((t) => t.replace(/^#/, ""));
  return {
    path: file.path,
    name: file.basename,
    folder: (_d = (_c = file.parent) == null ? void 0 : _c.path) != null ? _d : "",
    ext: file.extension,
    tags,
    ctime: file.stat.ctime,
    mtime: file.stat.mtime,
    size: file.stat.size,
    frontmatter: fm
  };
}
function buildRawNotes(app) {
  return app.vault.getMarkdownFiles().map((file) => buildRawNote(app, file));
}
function listBaseFiles(app) {
  return app.vault.getFiles().filter((f) => f.extension === "base").sort((a, b) => a.path.localeCompare(b.path));
}
async function readBaseDefinition(app, path) {
  const file = app.vault.getAbstractFileByPath(path);
  if (!(file instanceof import_obsidian2.TFile)) return { error: "the file no longer exists" };
  let raw;
  try {
    raw = await app.vault.read(file);
  } catch (error) {
    return { error: `it couldn't be read (${error instanceof Error ? error.message : String(error)})` };
  }
  let parsed;
  try {
    parsed = (0, import_obsidian2.parseYaml)(raw);
  } catch (error) {
    const detail = (error instanceof Error ? error.message : String(error)).split("\n")[0].trim();
    return { error: `its YAML is invalid (${detail})` };
  }
  if (parsed !== null && parsed !== void 0 && (typeof parsed !== "object" || Array.isArray(parsed))) {
    return { error: "it isn't a base (expected a YAML mapping)" };
  }
  const def = normalizeBaseDefinition(parsed);
  const filterError = filterNodeError(def.filters);
  if (filterError !== null) return { error: filterError };
  return { def };
}
function mapWritableKeys(writes, formulas, fm) {
  const out = [];
  for (const w of writes) {
    if (w.expect || w.key === TASK_LINE_SWAP) {
      out.push(w);
      continue;
    }
    const key = writableFieldKey(w.key, formulas, fm);
    if (key === null) return w.key;
    out.push(key === w.key ? w : { ...w, key });
  }
  return out;
}
function mapTaskWriteKeys(writes, formulas, taskFields) {
  const out = [];
  for (const w of writes) {
    if (w.expect || w.key === TASK_LINE_SWAP) {
      out.push(w);
      continue;
    }
    const res = taskWriteKey(w.key, formulas, taskFields);
    if ("refused" in res) return res.refused;
    out.push(res.key === w.key ? w : { ...w, key: res.key });
  }
  return out;
}
function computedReason(name) {
  return `"${name}" is a formula or computed field, so there is no property to write`;
}
function refuse(opts, name, reason, message) {
  if (opts == null ? void 0 : opts.onRefuse) opts.onRefuse(name, reason);
  else new import_obsidian2.Notice(message);
}
var RefusalLog = class {
  constructor() {
    this.items = [];
    this.collect = (name, reason) => {
      this.items.push({ name, reason });
    };
  }
  get count() {
    return this.items.length;
  }
  /** Show the summary notice (nothing when there were no refusals). `noun` is
   * plural ("cards"); the count is prefixed. */
  report(noun) {
    if (this.items.length === 0) return;
    const first = this.items[0];
    const more = this.items.length > 1 ? ` (and ${this.items.length - 1} more)` : "";
    new import_obsidian2.Notice(
      `Bases Power Pack: ${this.items.length} ${noun} couldn't be changed. "${first.name}": ${first.reason}${more}.`,
      8e3
    );
  }
};
async function writeRowProperty(plugin, path, key, value, remove = false, opts) {
  return writeRowProperties(plugin, path, [{ key, value, remove }], opts);
}
async function writeRowProperties(plugin, path, writes, opts) {
  var _a, _b, _c;
  if (writes.length === 0) return false;
  const token = (_b = opts == null ? void 0 : opts.mutation) != null ? _b : (_a = opts == null ? void 0 : opts.batch) == null ? void 0 : _a.mutation;
  return plugin.mutate((_c = opts == null ? void 0 : opts.label) != null ? _c : "Edit", (held) => writeRowPropertiesHeld(plugin, path, writes, { ...opts, mutation: held }), token);
}
async function writeRowPropertiesHeld(plugin, path, writes, opts) {
  var _a, _b, _c;
  const app = plugin.app;
  const formulas = (_a = opts.formulas) != null ? _a : {};
  const taskRef = taskRefOf(path);
  if (taskRef) {
    const mapped = mapTaskWriteKeys(writes, formulas, (_b = opts.taskFields) != null ? _b : {});
    if (typeof mapped === "string") {
      refuse(opts, taskRef.path, mapped, `Bases Power Pack: didn't change the task in "${taskRef.path}": ${mapped}.`);
      return false;
    }
    return writeTaskLine(plugin, path, taskRef, mapped, opts);
  }
  const file = app.vault.getAbstractFileByPath(notePathOf(path));
  if (!(file instanceof import_obsidian2.TFile)) {
    const name = notePathOf(path);
    refuse(opts, name, "it was renamed or deleted", `Bases Power Pack: couldn't find "${name}" any more (renamed or deleted). Nothing was changed.`);
    return false;
  }
  let inverse = [];
  let refused = null;
  let changed = false;
  try {
    const inline = (opts == null ? void 0 : opts.inlineCheck) !== false && writes.some((w) => !w.expect) ? await liveInlineFields(plugin, file) : void 0;
    if (inline === "unreadable") {
      const reason = "its text couldn't be read, so it can't be checked for an inline field of that name";
      refuse(opts, file.basename, reason, `Bases Power Pack: didn't change "${file.basename}": ${reason}. Try again.`);
      return false;
    }
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      const target = frontmatter;
      const mapped = mapWritableKeys(writes, formulas, target);
      if (typeof mapped === "string") {
        refused = computedReason(mapped);
        return;
      }
      const plan = planFrontmatterWrites(target, mapped, inline == null ? void 0 : inline.shadow, inline == null ? void 0 : inline.read);
      if (plan.status === "refused") {
        refused = plan.reason;
        return;
      }
      if (plan.status === "unchanged") return;
      inverse = plan.inverse;
      changed = true;
      for (const write of plan.apply) {
        if (write.remove) delete target[write.key];
        else target[write.key] = write.value;
      }
    });
    if (refused !== null) {
      refuse(opts, file.basename, refused, `Bases Power Pack: didn't change "${file.basename}": ${refused}.`);
      return false;
    }
    if (!changed) return true;
    if ((opts == null ? void 0 : opts.record) !== false) plugin.undo.record((_c = opts == null ? void 0 : opts.label) != null ? _c : "Edit", path, inverse, opts == null ? void 0 : opts.batch);
    plugin.patchNote(file);
    return true;
  } catch (error) {
    new import_obsidian2.Notice(`Bases Power Pack: couldn't update "${file.basename}" (${String(error)}).`);
    return false;
  }
}
async function liveInlineFields(plugin, file) {
  const s = plugin.settings;
  if (!s.isPro || !s.inlineFields) return void 0;
  const indexed = plugin.bodyIndex.get(file.path);
  if (indexed) return { shadow: indexed.noteInline, read: indexed.inline };
  let text;
  try {
    text = await plugin.app.vault.cachedRead(file);
  } catch (e) {
    return "unreadable";
  }
  return { shadow: parseInlineFields(text, { skipTaskLines: true }), read: parseInlineFields(text) };
}
async function writeTaskLine(plugin, rowId, ref, writes, opts) {
  var _a, _b, _c, _d;
  const app = plugin.app;
  const file = app.vault.getAbstractFileByPath(ref.path);
  if (!(file instanceof import_obsidian2.TFile)) {
    refuse(opts, ref.path, "it was renamed or deleted", `Bases Power Pack: couldn't find "${ref.path}" any more (renamed or deleted). Nothing was changed.`);
    return false;
  }
  let inverse = [];
  let applied = false;
  let unchanged = false;
  let missing = false;
  let refused = null;
  let written;
  const lineKey = `${ref.path}::L${ref.line}::${ref.hash}`;
  const expectRaw = (_b = (_a = opts == null ? void 0 : opts.batch) == null ? void 0 : _a.taskLines.get(lineKey)) != null ? _b : opts == null ? void 0 : opts.expectRaw;
  try {
    await app.vault.process(file, (data) => {
      var _a2;
      const result = spliceTaskLine(data, ref, writes, expectRaw, opts == null ? void 0 : opts.renderedTwins);
      if (result.status === "notfound") missing = true;
      if (result.status === "refused") refused = (_a2 = result.reason) != null ? _a2 : "it couldn't be written safely";
      if (result.status === "unchanged") unchanged = true;
      if (result.status !== "written") return data;
      inverse = result.inverse;
      written = result.line;
      applied = true;
      return result.text;
    });
  } catch (error) {
    new import_obsidian2.Notice(`Bases Power Pack: couldn't update the task in "${file.basename}" (${String(error)}).`);
    return false;
  }
  if (missing) {
    refuse(
      opts,
      file.basename,
      "the task was moved, edited, or has an identical twin",
      `Bases Power Pack: couldn't find that task in "${file.basename}" any more \u2014 it was moved, edited, or has an identical twin. Nothing was changed.`
    );
    return false;
  }
  if (refused !== null) {
    refuse(opts, file.basename, refused, `Bases Power Pack: didn't change the task in "${file.basename}": ${refused}.`);
    return false;
  }
  if (unchanged) return true;
  if (!applied) return false;
  if (written !== void 0) (_c = opts == null ? void 0 : opts.batch) == null ? void 0 : _c.taskLines.set(lineKey, written);
  if ((opts == null ? void 0 : opts.record) !== false) plugin.undo.record((_d = opts == null ? void 0 : opts.label) != null ? _d : "Edit", rowId, inverse, opts == null ? void 0 : opts.batch);
  plugin.patchNote(file);
  return true;
}
async function writeRowFields(plugin, row, writes, opts) {
  var _a, _b;
  const marked = flattenElementWrites(row, writes);
  if (!marked) {
    noticeFlattenRefused((_b = (_a = row.flatten) == null ? void 0 : _a.binding) != null ? _b : "", 1);
    return false;
  }
  return writeMarkedRowFields(plugin, row, marked, opts);
}
async function writeMarkedRowFields(plugin, row, marked, opts) {
  var _a;
  if (marked.length === 0) return false;
  const inherited = inheritedListRefusal(row, marked);
  if (inherited) {
    refuse(opts, row.name, inherited, `Bases Power Pack: didn't change "${row.name}": ${inherited}.`);
    return false;
  }
  const task = taskItemOf(row);
  return writeRowProperties(plugin, row.id, marked, {
    ...opts,
    expectRaw: task == null ? void 0 : task.raw,
    renderedTwins: (_a = task == null ? void 0 : task.twinCount) != null ? _a : task == null ? void 0 : task.twinned,
    taskFields: task == null ? void 0 : task.fields,
    // A row resolved without inline fields was rendered from frontmatter alone.
    inlineCheck: row.note.inline !== void 0
  });
}
function noticeFlattenRefused(binding, count2) {
  const what = count2 === 1 ? "This card holds" : `${count2} cards hold`;
  new import_obsidian2.Notice(
    `${what} one value of the FLATTEN list "${binding}", which is an alias or a computed expression, so there is no property to edit. Nothing was written for ${count2 === 1 ? "it" : "them"}.`
  );
}
async function ensureParentFolders(app, path) {
  const parts = path.split("/");
  parts.pop();
  let current = "";
  for (const part of parts) {
    current = current ? `${current}/${part}` : part;
    const normalized = (0, import_obsidian2.normalizePath)(current);
    if (!normalized || app.vault.getAbstractFileByPath(normalized)) continue;
    await app.vault.createFolder(normalized);
  }
}
function uniqueNotePath(app, stem) {
  let path = (0, import_obsidian2.normalizePath)(`${stem}.md`);
  for (let i = 2; app.vault.getAbstractFileByPath(path) && i < 1e3; i++) {
    path = (0, import_obsidian2.normalizePath)(`${stem} ${i}.md`);
  }
  return path;
}
async function createSeededNote(plugin, folder, key, value, titleHint, extra, body) {
  const app = plugin.app;
  const cleanFolder = folder.trim().replace(/^[/\\]+|[/\\]+$/g, "");
  const stem = `${cleanFolder ? `${cleanFolder}/` : ""}${titleHint}`;
  const path = uniqueNotePath(app, stem);
  await ensureParentFolders(app, path);
  if (body !== void 0) {
    const created = await app.vault.create(path, `# ${titleHint}

${body}
`);
    if (extra && Object.keys(extra).length > 0) {
      try {
        await app.fileManager.processFrontMatter(created, (frontmatter) => {
          Object.assign(frontmatter, extra);
        });
      } catch (error) {
        new import_obsidian2.Notice(`Bases Power Pack: created the note but couldn't set its template fields (${String(error)}).`);
      }
    }
    plugin.patchNote(created);
    await app.workspace.getLeaf("tab").openFile(created);
    return created;
  }
  const file = await app.vault.create(path, `# ${titleHint}
`);
  let seeded = true;
  try {
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      const fm = frontmatter;
      if (extra) for (const [k, v] of Object.entries(extra)) fm[k] = v;
      fm[key] = value;
    });
  } catch (error) {
    seeded = false;
    new import_obsidian2.Notice(`Bases Power Pack: created the note but couldn't set "${key}" (${String(error)}).`);
  }
  if (seeded) plugin.seedCreatedNote(file, { ...extra, [key]: value });
  else plugin.patchNote(file);
  await app.workspace.getLeaf("tab").openFile(file);
  return file;
}
function enrichNotes(app, plugin, notes) {
  const s = plugin.settings;
  const wantsBody = s.inlineFields || s.rowSource === "tasks";
  const wantsLinks = s.linkTraversal;
  if (!wantsBody && !wantsLinks) return notes;
  const graph = wantsLinks ? plugin.getLinkGraph() : null;
  return notes.map((note) => {
    const entry = wantsBody ? plugin.bodyIndex.get(note.path) : void 0;
    const next = { ...note };
    if (entry) {
      if (s.inlineFields) {
        next.inline = entry.inline;
        next.noteInline = entry.noteInline;
      }
      next.tasks = entry.tasks;
    }
    if (graph) next.links = linkProps(note.path, graph);
    return next;
  });
}
async function resolveViewRows(app, plugin) {
  var _a;
  const s = plugin.settings;
  if (!s.isPro) {
    const empty = emptyBaseDefinition();
    return {
      rows: resolveRows(plugin.getNotesSnapshot(), empty),
      def: empty,
      baseLabel: null,
      filterLabel: null,
      taskRows: false
    };
  }
  if (s.inlineFields || s.rowSource === "tasks") await plugin.bodyIndex.ensure();
  const notes = enrichNotes(app, plugin, plugin.getNotesSnapshot());
  let def = emptyBaseDefinition();
  if (s.activeBasePath) {
    const loaded = await readBaseDefinition(app, s.activeBasePath);
    if ("error" in loaded) {
      plugin.noticeBrokenBase(s.activeBasePath, loaded.error);
      return {
        rows: [],
        def,
        baseLabel: baseLabelOf(s.activeBasePath),
        filterLabel: null,
        taskRows: s.rowSource === "tasks",
        baseError: loaded.error
      };
    }
    def = loaded.def;
  }
  let extra = null;
  let filterLabel = null;
  if (s.activeFilterId) {
    const sf = s.savedFilters.find((f) => f.id === s.activeFilterId);
    if (sf) {
      extra = sf.expression;
      filterLabel = sf.name;
    }
  }
  for (const { source, error } of collectExpressionErrors(def.filters)) {
    plugin.noticeBrokenExpression(`the base "${s.activeBasePath}" filter`, source, error);
  }
  if (filterLabel !== null) {
    for (const { source, error } of collectExpressionErrors(extra)) {
      plugin.noticeBrokenExpression(`the saved filter "${filterLabel}"`, source, error);
    }
  }
  if (s.flattenExpression.trim()) {
    const error = expressionError(s.flattenExpression);
    if (error !== null) plugin.noticeBrokenExpression("the FLATTEN expression", s.flattenExpression, error);
  }
  for (const [name, source] of Object.entries((_a = def.formulas) != null ? _a : {})) {
    if (typeof source !== "string") continue;
    const error = expressionError(source);
    if (error !== null) plugin.noticeBrokenExpression(`the base "${s.activeBasePath}" formula "${name}"`, source, error, "so it has no value");
  }
  for (const rule of s.colorRules) {
    const source = rule.expression.trim();
    if (!source) continue;
    const error = expressionError(source);
    if (error !== null) plugin.noticeBrokenExpression(`the color rule "${rule.label || rule.color || source}"`, source, error, "so it never applies");
  }
  plugin.noticeBodyReadFailures();
  const rows = resolveRows(notes, def, extra, {
    source: s.rowSource,
    taskOptions: { includeDone: s.taskIncludeDone, includeSubtasks: s.taskIncludeSubtasks },
    linkTraversal: s.linkTraversal,
    flatten: s.flattenExpression.trim() ? { expression: s.flattenExpression, as: s.flattenAs, keepEmpty: s.flattenKeepEmpty } : null
  });
  const baseLabel = s.activeBasePath ? baseLabelOf(s.activeBasePath) : null;
  return { rows, def, baseLabel, filterLabel, taskRows: s.rowSource === "tasks" };
}
function baseLabelOf(path) {
  var _a;
  return ((_a = path.split("/").pop()) != null ? _a : path).replace(/\.base$/, "");
}

// src/views/modals.ts
var import_obsidian3 = require("obsidian");
var FloatingEditModal = class extends import_obsidian3.Modal {
  constructor(app, file) {
    super(app);
    this.file = file;
    this.leaf = null;
  }
  onOpen() {
    this.modalEl.addClass("bpp-float-edit");
    this.titleEl.setText(this.file.basename);
    let leaf;
    try {
      const LeafCtor = import_obsidian3.WorkspaceLeaf;
      leaf = new LeafCtor(this.app);
    } catch (e) {
      this.fallbackToSplit();
      return;
    }
    this.leaf = leaf;
    leaf.openFile(this.file, { active: false }).then(
      () => {
        var _a;
        if (this.leaf !== leaf) return;
        const el = (_a = leaf.view) == null ? void 0 : _a.containerEl;
        if (!el) {
          this.fallbackToSplit();
          return;
        }
        this.contentEl.empty();
        this.contentEl.appendChild(el);
      },
      () => {
        if (this.leaf !== leaf) return;
        this.fallbackToSplit();
      }
    );
  }
  onClose() {
    var _a;
    (_a = this.leaf) == null ? void 0 : _a.detach();
    this.leaf = null;
    this.contentEl.empty();
  }
  /** Public-API degradation: open the note in a split pane instead. Detach any rogue
   * leaf we created first (it was never in the workspace) so it can't leak. */
  fallbackToSplit() {
    var _a;
    const file = this.file;
    (_a = this.leaf) == null ? void 0 : _a.detach();
    this.leaf = null;
    this.close();
    void this.app.workspace.getLeaf("split").openFile(file);
  }
};
var PromptModal = class extends import_obsidian3.Modal {
  constructor(app, opts) {
    super(app);
    this.opts = opts;
    this.value = opts.value;
  }
  onOpen() {
    this.titleEl.setText(this.opts.title);
    const submit = () => {
      this.close();
      this.opts.onSubmit(this.value);
    };
    new import_obsidian3.Setting(this.contentEl).addText((text) => {
      text.setValue(this.value).onChange((v) => this.value = v);
      if (this.opts.placeholder) text.setPlaceholder(this.opts.placeholder);
      text.inputEl.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter") {
          evt.preventDefault();
          submit();
        }
      });
      window.setTimeout(() => {
        text.inputEl.focus();
        text.inputEl.select();
      }, 0);
    });
    new import_obsidian3.Setting(this.contentEl).addButton((b) => b.setButtonText("Cancel").onClick(() => this.close())).addButton((b) => {
      var _a;
      return b.setButtonText((_a = this.opts.cta) != null ? _a : "Save").setCta().onClick(submit);
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
var ConfirmModal = class extends import_obsidian3.Modal {
  constructor(app, opts) {
    super(app);
    this.opts = opts;
  }
  onOpen() {
    this.titleEl.setText(this.opts.title);
    this.contentEl.createEl("p", { text: this.opts.body });
    new import_obsidian3.Setting(this.contentEl).addButton((b) => b.setButtonText("Cancel").onClick(() => this.close())).addButton(
      (b) => b.setButtonText(this.opts.cta).setWarning().onClick(() => {
        this.close();
        this.opts.onConfirm();
      })
    );
  }
  onClose() {
    this.contentEl.empty();
  }
};
var BulkEditModal = class extends import_obsidian3.Modal {
  constructor(app, count2, onApply) {
    super(app);
    this.prop = "";
    this.op = "set";
    this.value = "";
    this.count = count2;
    this.onApply = onApply;
  }
  onOpen() {
    this.titleEl.setText(`Bulk edit ${this.count} note${this.count === 1 ? "" : "s"}`);
    let valueSetting = null;
    new import_obsidian3.Setting(this.contentEl).setName("Property").setDesc("Frontmatter key to change on every note in the current view.").addText((t) => t.setPlaceholder("status").setValue(this.prop).onChange((v) => this.prop = v.trim()));
    new import_obsidian3.Setting(this.contentEl).setName("Operation").addDropdown((dd) => {
      dd.addOption("set", "Set to value");
      dd.addOption("clear", "Clear (remove)");
      dd.addOption("toggle", "Toggle true/false");
      dd.setValue(this.op).onChange((v) => {
        this.op = v;
        if (valueSetting) valueSetting.settingEl.toggleClass("bpp-hidden", this.op !== "set");
      });
    });
    valueSetting = new import_obsidian3.Setting(this.contentEl).setName("Value").addText((t) => t.setPlaceholder("done").setValue(this.value).onChange((v) => this.value = v));
    new import_obsidian3.Setting(this.contentEl).addButton((b) => b.setButtonText("Cancel").onClick(() => this.close())).addButton(
      (b) => b.setButtonText(`Apply to ${this.count}`).setCta().onClick(() => {
        if (!this.prop) return;
        this.close();
        this.onApply(this.prop, this.op, this.value);
      })
    );
  }
  onClose() {
    this.contentEl.empty();
  }
};
var AnalyticsModal = class extends import_obsidian3.Modal {
  constructor(app, data) {
    super(app);
    this.data = data;
  }
  onOpen() {
    this.titleEl.setText("Board analytics");
    const el = this.contentEl;
    el.addClass("bpp-analytics");
    const summary = el.createDiv({ cls: "bpp-analytics-summary" });
    this.stat(summary, "Cards", String(this.data.total));
    this.stat(summary, "Done", String(this.data.doneCount));
    this.stat(summary, "Avg cycle", this.days(this.data.cycle.avgDays));
    this.stat(summary, "Median cycle", this.days(this.data.cycle.medianDays));
    this.barSection(el, "Cards by column", this.data.wipByColumn);
    if (this.data.workloadByAssignee.length > 0) {
      this.barSection(el, "Workload by assignee", this.data.workloadByAssignee);
    }
    this.barSection(el, "Completed per week", this.data.throughputByWeek);
    if (this.data.aging.length > 0) {
      el.createEl("h4", { text: "Longest open" });
      const list = el.createDiv({ cls: "bpp-analytics-aging" });
      for (const a of this.data.aging) {
        const row = list.createDiv({ cls: "bpp-analytics-aging-row" });
        row.createSpan({ cls: "bpp-analytics-aging-name", text: a.name });
        row.createSpan({ cls: "bpp-analytics-aging-col", text: a.column });
        row.createSpan({ cls: "bpp-analytics-aging-days", text: `${a.days}d` });
      }
    }
  }
  onClose() {
    this.contentEl.empty();
  }
  stat(parent, label, value) {
    const s = parent.createDiv({ cls: "bpp-analytics-stat" });
    s.createDiv({ cls: "bpp-analytics-stat-value", text: value });
    s.createDiv({ cls: "bpp-analytics-stat-label", text: label });
  }
  days(n) {
    return n === null ? "\u2014" : `${n.toFixed(1)}d`;
  }
  barSection(parent, title, buckets) {
    parent.createEl("h4", { text: title });
    const wrap = parent.createDiv({ cls: "bpp-analytics-bars" });
    if (buckets.length === 0) {
      wrap.createDiv({ cls: "bpp-muted", text: "No data." });
      return;
    }
    const max = Math.max(1, ...buckets.map((b) => b.count));
    for (const b of buckets) {
      const rowEl = wrap.createDiv({ cls: "bpp-analytics-bar-row" });
      rowEl.createSpan({ cls: "bpp-analytics-bar-label", text: b.label });
      const track = rowEl.createDiv({ cls: "bpp-analytics-bar-track" });
      track.createDiv({ cls: "bpp-analytics-bar-fill" }).setCssProps({ "--bpp-bar": `${Math.round(b.count / max * 100)}%` });
      rowEl.createSpan({ cls: "bpp-analytics-bar-count", text: String(b.count) });
    }
  }
};

// src/views/rowActions.ts
function fileFor(env, row) {
  const file = env.app.vault.getAbstractFileByPath(notePathOf(row.id));
  return file instanceof import_obsidian4.TFile ? file : null;
}
function openRow(env, row) {
  const file = fileFor(env, row);
  if (file) void env.app.workspace.getLeaf(false).openFile(file);
}
function openRowToRight(env, row) {
  const file = fileFor(env, row);
  if (file) void env.app.workspace.getLeaf("split").openFile(file);
}
function coverImageSrc(env, row, prop) {
  if (!prop) return null;
  const ref = parseImageRef(row.scope.get(prop));
  if (!ref) return null;
  if (ref.kind === "url") return ref.ref;
  const file = env.app.metadataCache.getFirstLinkpathDest(ref.ref, notePathOf(row.id));
  return file ? env.app.vault.getResourcePath(file) : null;
}
function isComputedField(field, formulas, row) {
  var _a;
  return fieldIsComputed(field, formulas, row == null ? void 0 : row.note.frontmatter, row ? (_a = taskItemOf(row)) == null ? void 0 : _a.fields : void 0);
}
function editFieldViaModal(env, row, field, after, formulas) {
  if (isComputedField(field, formulas, row)) {
    new import_obsidian4.Notice(`"${field}" is a computed/formula field \u2014 edit it at its source, not from a card.`);
    return;
  }
  const previous = row.scope.get(field);
  new PromptModal(env.app, {
    title: `Edit "${field}"`,
    value: formatFieldForEdit(previous),
    placeholder: field,
    onSubmit: (v) => {
      const { value, remove } = coerceFieldInput(field, v, previous);
      void writeRowFields(env.plugin, row, [{ key: field, value, remove }], { label: `Edit "${field}"`, formulas }).then(after);
    }
  }).open();
}
function renameNote(env, row, after) {
  const file = fileFor(env, row);
  if (!file) return;
  new PromptModal(env.app, {
    title: "Rename note",
    value: file.basename,
    cta: "Rename",
    onSubmit: (name) => {
      var _a;
      const clean = name.trim();
      if (!clean || clean === file.basename) return;
      const parent = ((_a = file.parent) == null ? void 0 : _a.path) ? `${file.parent.path}/` : "";
      const target = (0, import_obsidian4.normalizePath)(`${parent}${clean}.${file.extension}`);
      env.app.fileManager.renameFile(file, target).then(() => {
        env.plugin.invalidateSnapshot();
        after();
      }).catch((e) => new import_obsidian4.Notice(`Rename failed: ${String(e)}`));
    }
  }).open();
}
function confirmDeleteNote(env, row, after) {
  const file = fileFor(env, row);
  if (!file) return;
  new ConfirmModal(env.app, {
    title: "Delete note?",
    body: `"${file.basename}" will be moved to trash.`,
    cta: "Delete",
    onConfirm: () => {
      env.app.fileManager.trashFile(file).then(() => {
        env.plugin.invalidateSnapshot();
        after();
      }).catch((e) => new import_obsidian4.Notice(`Delete failed: ${String(e)}`));
    }
  }).open();
}
function addCommonRowMenuItems(env, menu, row, fields, after, formulas) {
  menu.addItem((i) => i.setTitle("Open").setIcon("file").onClick(() => openRow(env, row)));
  menu.addItem(
    (i) => i.setTitle("Open to the right").setIcon("separator-vertical").onClick(() => openRowToRight(env, row))
  );
  const editable = fields.filter((field) => !isComputedField(field, formulas, row));
  if (editable.length > 0) {
    menu.addSeparator();
    for (const field of editable) {
      menu.addItem(
        (i) => i.setTitle(`Edit ${field}\u2026`).setIcon("pencil").onClick(() => editFieldViaModal(env, row, field, after, formulas))
      );
    }
  }
  menu.addSeparator();
  menu.addItem(
    (i) => i.setTitle("Rename note\u2026").setIcon("text-cursor-input").onClick(() => renameNote(env, row, after))
  );
  menu.addItem((i) => i.setTitle("Delete note").setIcon("trash").onClick(() => confirmDeleteNote(env, row, after)));
}
function isMouseAnchor(anchor) {
  return !("nodeType" in anchor);
}
function showMenuAtAnchor(menu, anchor) {
  if (isMouseAnchor(anchor)) {
    menu.showAtMouseEvent(anchor);
  } else {
    const r = anchor.getBoundingClientRect();
    menu.showAtPosition({ x: r.right, y: r.bottom });
  }
}
function makeItemAccessible(el, label, onOpen, onMenu) {
  el.tabIndex = 0;
  el.setAttribute("role", "group");
  el.setAttribute("aria-label", label);
  el.addEventListener("keydown", (evt) => {
    if (evt.target !== el) return;
    if (evt.key === "Enter") {
      evt.preventDefault();
      onOpen();
    } else if (evt.key === "ContextMenu" || evt.key === "F10" && evt.shiftKey) {
      evt.preventDefault();
      onMenu(el);
    }
  });
}
function addOverflowButton(parent, label, openMenu) {
  const btn = parent.createEl("button", {
    cls: "bpp-overflow clickable-icon",
    text: "\u22EF",
    attr: { "aria-label": `Actions: ${label}`, "aria-haspopup": "menu" }
  });
  btn.addEventListener("click", (evt) => {
    evt.stopPropagation();
    evt.preventDefault();
    openMenu(evt);
  });
  return btn;
}
function applyColorRule(plugin, el, row) {
  if (!plugin.settings.isPro) return;
  const resolved = resolveRowColor(row, plugin.settings.colorRules);
  if (!resolved) return;
  el.addClass("bpp-rule-colored");
  el.style.setProperty("--bpp-rule-color", resolved.color);
  if (resolved.label && !el.hasAttribute("title")) el.setAttr("title", resolved.label);
}
function dragTrulyLeft(el, evt) {
  const to = evt.relatedTarget;
  if (!to || !("nodeType" in to)) return true;
  return !el.contains(to);
}
function renderEmptyState(container, opts) {
  var _a;
  const box = container.createDiv({ cls: "bpp-emptystate" });
  if (opts.title) box.createDiv({ cls: "bpp-emptystate-title", text: opts.title });
  box.createDiv({ cls: "bpp-emptystate-body", text: opts.body });
  if ((_a = opts.actions) == null ? void 0 : _a.length) {
    const row = box.createDiv({ cls: "bpp-emptystate-actions" });
    opts.actions.forEach((action, i) => {
      const btn = row.createEl("button", { text: action.label, cls: i === 0 ? "mod-cta" : void 0 });
      btn.addEventListener("click", () => action.onClick());
    });
  }
}

// src/query/gantt.ts
function toDayNumber(value) {
  if (!value) return null;
  const iso = String(value).slice(0, 10);
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  let ms;
  if (m) {
    const y = Number(m[1]);
    const mo = Number(m[2]) - 1;
    const day = Number(m[3]);
    ms = Date.UTC(y, mo, day);
    const d = new Date(ms);
    if (d.getUTCFullYear() !== y || d.getUTCMonth() !== mo || d.getUTCDate() !== day) return null;
  } else {
    const d = new Date(String(value));
    if (Number.isNaN(d.getTime())) return null;
    ms = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  }
  return Math.floor(ms / 864e5);
}
function dayNumberToIso(day) {
  const d = new Date(day * 864e5);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}
function shiftIso(value, deltaDays) {
  const dn = toDayNumber(value);
  if (dn === null) return value != null ? value : "";
  return dayNumberToIso(dn + deltaDays);
}
function moveBarDates(start, end, deltaDays) {
  return {
    start: shiftIso(start, deltaDays),
    end: end && toDayNumber(end) !== null ? shiftIso(end, deltaDays) : null
  };
}
function resizeBarEnd(start, end, deltaDays) {
  const startDay = toDayNumber(start);
  if (startDay === null) return end != null ? end : start;
  const endDay = toDayNumber(end);
  const baseDay = endDay === null ? startDay : Math.max(startDay, endDay);
  const next = Math.max(startDay, baseDay + deltaDays);
  return dayNumberToIso(next);
}
function pxToDays(px, dayWidthPx) {
  if (!Number.isFinite(dayWidthPx) || dayWidthPx <= 0) return 0;
  return Math.round(px / dayWidthPx);
}
function normalizeProgress(raw) {
  if (raw === void 0 || raw === null) return null;
  if (typeof raw === "string" && raw.trim() === "") return null;
  const n = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw.trim()) : NaN;
  if (!Number.isFinite(n)) return null;
  const pct = n > 0 && n <= 1 ? n * 100 : n;
  return Math.max(0, Math.min(100, pct));
}
function buildGantt(input, defaultSpanDays = 1, maxDays = 120, windowOptions = {}) {
  var _a;
  const bars = [];
  let skipped = 0;
  for (const row of input) {
    const startDay = toDayNumber(row.start);
    if (startDay === null) {
      skipped++;
      continue;
    }
    let endDay = toDayNumber(row.end);
    const inverted = endDay !== null && endDay < startDay;
    if (endDay === null || endDay < startDay) endDay = startDay + Math.max(0, defaultSpanDays - 1);
    bars.push({
      ...inverted ? { inverted: true } : {},
      id: row.id,
      name: row.name,
      startIndex: 0,
      span: endDay - startDay + 1,
      startDate: dayNumberToIso(startDay),
      endDate: dayNumberToIso(endDay),
      startDay,
      endDay
    });
  }
  if (bars.length === 0) return { days: [], bars: [], skipped, offAxis: 0 };
  let minDay = bars[0].startDay;
  let maxEnd = bars[0].endDay;
  for (const b of bars) {
    if (b.startDay < minDay) minDay = b.startDay;
    if (b.endDay > maxEnd) maxEnd = b.endDay;
  }
  let windowStart = minDay;
  const anchor = windowOptions.anchorDay;
  if (maxEnd - minDay + 1 > maxDays && anchor !== null && anchor !== void 0 && Number.isFinite(anchor)) {
    const wanted = anchor - Math.floor(maxDays / 4);
    windowStart = Math.max(minDay, Math.min(wanted, maxEnd - maxDays + 1));
    const windowEnd = windowStart + maxDays - 1;
    if (!bars.some((b) => b.startDay <= windowEnd && b.endDay >= windowStart)) {
      let nearest = bars[0];
      let best = Infinity;
      for (const b of bars) {
        const distance = anchor < b.startDay ? b.startDay - anchor : anchor > b.endDay ? anchor - b.endDay : 0;
        if (distance < best) {
          best = distance;
          nearest = b;
        }
      }
      windowStart = Math.max(minDay, Math.min(nearest.startDay - Math.floor(maxDays / 4), maxEnd - maxDays + 1));
    }
  }
  let maxDay = Math.min(maxEnd, windowStart + maxDays - 1);
  const minDays = Math.min(maxDays, Math.max(0, Math.floor((_a = windowOptions.minDays) != null ? _a : 0)));
  if (maxDay - windowStart + 1 < minDays) maxDay = windowStart + minDays - 1;
  const days = [];
  for (let d = windowStart; d <= maxDay; d++) days.push(dayNumberToIso(d));
  let offAxis = 0;
  const finalBars = [];
  for (const b of bars) {
    if (b.startDay > maxDay || b.endDay < windowStart) {
      offAxis++;
      continue;
    }
    const visibleStart = Math.max(b.startDay, windowStart);
    const clampedSpan = Math.min(b.endDay, maxDay) - visibleStart + 1;
    finalBars.push({
      id: b.id,
      name: b.name,
      startIndex: visibleStart - windowStart,
      span: Math.max(1, clampedSpan),
      startDate: b.startDate,
      endDate: b.endDate,
      ...b.inverted ? { inverted: true } : {},
      ...b.startDay < windowStart ? { clippedStart: true } : {},
      ...b.endDay > maxDay ? { clippedEnd: true } : {}
    });
  }
  finalBars.sort((a, b) => a.startIndex - b.startIndex || a.name.localeCompare(b.name));
  return { days, bars: finalBars, skipped, offAxis };
}

// src/query/ranking.ts
var RANK_STEP = 1e3;
var MIN_GAP = 1e-6;
function parseRank(value) {
  if (value === void 0 || value === null || value === "") return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const n = toNumber(value);
  return Number.isFinite(n) ? n : null;
}
function rankBetween(before, after) {
  if (before === null && after === null) return 0;
  if (before === null) return after - RANK_STEP;
  if (after === null) return before + RANK_STEP;
  if (after - before < MIN_GAP) return null;
  return before + (after - before) / 2;
}
function renormalizedRanks(count2, step = RANK_STEP) {
  const out = [];
  for (let i = 0; i < count2; i++) out.push(i * step);
  return out;
}
function planReorder(ordered, movedId, targetIndex) {
  var _a;
  const moved = (_a = ordered.find((i) => i.id === movedId)) != null ? _a : { id: movedId, rank: null };
  const rest = ordered.filter((i) => i.id !== movedId);
  const index = Math.max(0, Math.min(targetIndex, rest.length));
  const newOrder = [...rest.slice(0, index), moved, ...rest.slice(index)];
  if (newOrder.length === ordered.length && newOrder.every((it, i) => it.id === ordered[i].id)) return [];
  const before = index > 0 ? newOrder[index - 1] : null;
  const after = index < newOrder.length - 1 ? newOrder[index + 1] : null;
  const beforeOk = before === null || before.rank !== null;
  const afterOk = after === null || after.rank !== null;
  if (beforeOk && afterOk) {
    const candidate = rankBetween(before ? before.rank : null, after ? after.rank : null);
    if (candidate !== null && (before === null || before.rank < candidate) && (after === null || candidate < after.rank)) {
      if (moved.rank === candidate) return [];
      return [{ id: movedId, rank: candidate }];
    }
  }
  return rankWritesFor(newOrder, index);
}
function rankWritesFor(newOrder, index) {
  let lastRanked = -1;
  let highest = -Infinity;
  newOrder.forEach((item, i) => {
    if (i === index || item.rank === null) return;
    lastRanked = i;
    highest = Math.max(highest, item.rank);
  });
  const prefixRanked = newOrder.slice(0, Math.max(0, lastRanked + 1)).every((it, i) => i === index || it.rank !== null);
  const writes = [];
  if (index > lastRanked && prefixRanked) {
    const base = lastRanked >= 0 ? highest : -RANK_STEP;
    for (let i = lastRanked + 1; i <= index; i++) {
      const rank = base + (i - lastRanked) * RANK_STEP;
      if (newOrder[i].rank !== rank) writes.push({ id: newOrder[i].id, rank });
    }
    return writes;
  }
  const end = Math.max(index, lastRanked);
  const ranks = renormalizedRanks(end + 1);
  for (let i = 0; i <= end; i++) {
    if (newOrder[i].rank !== ranks[i]) writes.push({ id: newOrder[i].id, rank: ranks[i] });
  }
  return writes;
}

// src/query/kanban.ts
function isRowDone(row, statusProp, doneValue) {
  const dv = (doneValue || "").trim().toLowerCase();
  if (dv && toStr(row.scope.get(statusProp)).trim().toLowerCase() === dv) return true;
  return toBool(row.scope.get("done"));
}
var KANBAN_SORTS = ["manual", "rank", "name-asc", "name-desc", "due-asc", "priority-desc", "mtime-desc"];
var WORKFLOW_STAGES = [
  ["inbox", "idea", "ideas", "someday", "icebox", "new", "backlog"],
  ["todo", "to do", "to-do", "open", "planned", "next", "ready", "not started", "up next"],
  ["in progress", "in-progress", "doing", "active", "wip", "started", "ongoing", "working"],
  ["blocked", "waiting", "on hold", "on-hold", "paused"],
  ["review", "in review", "reviewing", "qa", "testing", "verify"],
  [],
  ["done", "complete", "completed", "shipped", "closed", "finished", "resolved"],
  ["cancelled", "canceled", "archived", "won't do", "wontfix", "dropped"]
];
var UNKNOWN_STAGE = 5;
var STAGE_OF = new Map(WORKFLOW_STAGES.flatMap((names, stage) => names.map((n) => [n, stage])));
function workflowStage(name) {
  var _a;
  return (_a = STAGE_OF.get(name.trim().toLowerCase())) != null ? _a : UNKNOWN_STAGE;
}
function buildKanbanColumns(rows, options) {
  var _a, _b, _c, _d;
  const groupBy = options.groupBy || "status";
  const search = toStr((_a = options.search) != null ? _a : "").trim();
  const hidden = normalize2(options.hideColumn);
  const columns = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const columnName = toStr(row.scope.get(groupBy));
    if (!columnName) continue;
    if (hidden && normalize2(columnName) === hidden) continue;
    if (search && !matchesSearch(row, search, columnName)) continue;
    if (!columns.has(columnName)) columns.set(columnName, []);
    (_b = columns.get(columnName)) == null ? void 0 : _b.push(row);
  }
  if (!search) {
    for (const name of (_c = options.extraColumns) != null ? _c : []) {
      const clean = name.trim();
      if (!clean || columns.has(clean)) continue;
      if (hidden && normalize2(clean) === hidden) continue;
      columns.set(clean, []);
    }
  }
  const entries = Array.from(columns.entries());
  const order = (_d = options.columnOrder) != null ? _d : [];
  const rank = new Map(order.map((name, index) => [name, index]));
  entries.sort((a, b) => {
    const ra = rank.get(a[0]);
    const rb = rank.get(b[0]);
    if (ra !== void 0 || rb !== void 0) return (ra != null ? ra : Infinity) - (rb != null ? rb : Infinity);
    return workflowStage(a[0]) - workflowStage(b[0]);
  });
  return entries.map(([name, items]) => {
    var _a2;
    return {
      name,
      rows: sortRows(items, (_a2 = options.sortBy) != null ? _a2 : "manual", options.rankProp || "rank")
    };
  });
}
function buildBoardModel(rows, options) {
  const columns = buildKanbanColumns(rows, options);
  const groupBy = options.groupBy || "status";
  const trueMembership = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const name = toStr(row.scope.get(groupBy));
    if (!name) continue;
    if (!trueMembership.has(name)) trueMembership.set(name, []);
    trueMembership.get(name).push(row);
  }
  return {
    columns,
    visibleRows: columns.flatMap((column) => column.rows),
    displayColumns: new Map(columns.map((column) => [column.name, column.rows])),
    trueMembership,
    orderedNames: columns.map((column) => column.name)
  };
}
function reorderColumns(order, moved, target) {
  if (moved === target) return [...order];
  const without = order.filter((name) => name !== moved);
  const targetIndex = without.indexOf(target);
  if (targetIndex === -1) return [...order];
  without.splice(targetIndex, 0, moved);
  return without;
}
var STAGE_HUES = [215, 200, 35, 0, 270, -1, 140, 330];
function columnHue(name) {
  const stageHue = STAGE_HUES[workflowStage(name)];
  if (stageHue !== void 0 && stageHue >= 0) return stageHue;
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = hash * 31 + name.charCodeAt(i) >>> 0;
  }
  return hash % 360;
}
function matchesSearch(row, search, columnName) {
  return rowMatchesText(row, search, [columnName]);
}
function sortKanbanColumn(rows, sortBy, rankProp) {
  return sortRows(rows, sortBy, rankProp);
}
function rowMatchesKanbanSearch(row, search, columnName) {
  return matchesSearch(row, search, columnName);
}
function sortRows(rows, sortBy, rankProp) {
  const copy = [...rows];
  if (sortBy === "manual" || sortBy === "rank") {
    copy.sort((a, b) => compareRankValue(a.scope.get(rankProp), b.scope.get(rankProp)));
    return copy;
  }
  copy.sort((a, b) => compareRows(a, b, sortBy, rankProp));
  return copy;
}
function compareRows(a, b, sortBy, rankProp) {
  switch (sortBy) {
    case "rank":
      return compareRankValue(a.scope.get(rankProp), b.scope.get(rankProp)) || compareText(a.name, b.name);
    case "name-asc":
      return compareText(a.name, b.name);
    case "name-desc":
      return compareText(b.name, a.name);
    case "due-asc":
      return compareDateValue(a.scope.get("due"), b.scope.get("due")) || compareText(a.name, b.name);
    case "priority-desc":
      return comparePriorityValue(a.scope.get("priority"), b.scope.get("priority")) || compareText(a.name, b.name);
    case "mtime-desc":
      return compareNumberValue(b.scope.get("file.mtime"), a.scope.get("file.mtime")) || compareText(a.name, b.name);
    default:
      return 0;
  }
}
function compareText(a, b) {
  return a.localeCompare(b, void 0, { sensitivity: "base" });
}
function compareRankValue(a, b) {
  const av = parseRank(a);
  const bv = parseRank(b);
  if (av === null && bv === null) return 0;
  if (av === null) return 1;
  if (bv === null) return -1;
  return av - bv;
}
function compareRowsByRank(a, b, rankProp) {
  return compareRankValue(a.scope.get(rankProp), b.scope.get(rankProp));
}
function compareNumberValue(a, b) {
  const av = numberOrNull(a);
  const bv = numberOrNull(b);
  if (av === null && bv === null) return 0;
  if (av === null) return 1;
  if (bv === null) return -1;
  return av - bv;
}
function compareDateValue(a, b) {
  const av = timeOrNull(a);
  const bv = timeOrNull(b);
  if (av === null && bv === null) return 0;
  if (av === null) return 1;
  if (bv === null) return -1;
  return av - bv;
}
function timeOrNull(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : null;
}
function comparePriorityValue(a, b) {
  const la = priorityLevel(a);
  const lb = priorityLevel(b);
  if (la !== null && lb !== null) return lb - la;
  if (la !== null) return -1;
  if (lb !== null) return 1;
  const na = numberOrNull(a);
  const nb = numberOrNull(b);
  if (na === null && nb === null) return 0;
  if (na === null) return 1;
  if (nb === null) return -1;
  return nb - na;
}
function priorityLevel(value) {
  const cls = priorityClass(value);
  if (cls === "is-p-high") return 3;
  if (cls === "is-p-med") return 2;
  if (cls === "is-p-low") return 1;
  return null;
}
function numberOrNull(value) {
  if (value === void 0 || value === null || value === "") return null;
  const n = toNumber(value);
  return Number.isFinite(n) ? n : null;
}
function dueStatus(iso, today, soonDays = 2) {
  if (!iso) return null;
  const da = toDayNumber(iso);
  const db = toDayNumber(today);
  if (da === null || db === null) return null;
  const diff = da - db;
  if (diff < 0) return "overdue";
  if (diff <= soonDays) return "soon";
  return null;
}
var PRIORITY_LEVELS = [
  { cls: "is-p-high", values: ["high", "highest", "urgent", "critical", "p0", "p1"] },
  { cls: "is-p-med", values: ["medium", "med", "normal", "p2"] },
  { cls: "is-p-low", values: ["low", "lowest", "minor", "p3", "p4"] }
];
function priorityClass(value) {
  const v = toStr(value).trim().toLocaleLowerCase();
  if (!v) return null;
  for (const level of PRIORITY_LEVELS) {
    if (level.values.includes(v)) return level.cls;
  }
  return null;
}
function formatCardField(row, field) {
  const value = row.scope.get(field);
  if (value === void 0 || value === null || value === "") return null;
  if (Array.isArray(value)) {
    const parts = value.map((item) => toStr(item)).filter(Boolean);
    return parts.length > 0 ? parts.join(", ") : null;
  }
  return toStr(value) || null;
}
function normalize2(value) {
  return toStr(value).trim().toLocaleLowerCase();
}
var hasOwnKey3 = (m, k) => Object.prototype.hasOwnProperty.call(m, k);
function renameColumnSettings(maps, groupBy, from, to) {
  const move = (m) => {
    const toPrior = hasOwnKey3(m, to) ? { had: true, value: m[to] } : { had: false };
    if (!hasOwnKey3(m, from)) return { moved: false, toPrior };
    m[to] = m[from];
    delete m[from];
    return { moved: true, toPrior };
  };
  const record = {
    groupBy,
    from,
    to,
    slots: {
      colors: move(maps.kanbanColorOverrides),
      wip: move(maps.kanbanWipLimits),
      collapsed: move(maps.kanbanCollapsedColumns)
    },
    order: { fromIndex: -1, toBefore: false },
    extra: { fromIndex: -1, toBefore: false }
  };
  const order = maps.kanbanColumnOrder[groupBy];
  if (order) {
    record.order = { fromIndex: order.indexOf(from), toBefore: order.includes(to) };
    maps.kanbanColumnOrder[groupBy] = dedupe(order.map((n) => n === from ? to : n));
  }
  const extra = maps.kanbanExtraColumns[groupBy];
  if (extra && extra.includes(from)) {
    record.extra = { fromIndex: extra.indexOf(from), toBefore: extra.includes(to) };
    maps.kanbanExtraColumns[groupBy] = dedupe(extra.map((n) => n === from ? to : n));
  }
  return record;
}
function undoColumnRename(maps, record, outcome) {
  if (outcome.total > 0 && outcome.restored === 0) return false;
  const { from, to, groupBy } = record;
  const back = (m, slot) => {
    if (!slot.moved) return;
    if (!hasOwnKey3(m, from) && hasOwnKey3(m, to)) m[from] = m[to];
    if (slot.toPrior.had) m[to] = slot.toPrior.value;
    else delete m[to];
  };
  back(maps.kanbanColorOverrides, record.slots.colors);
  back(maps.kanbanWipLimits, record.slots.wip);
  back(maps.kanbanCollapsedColumns, record.slots.collapsed);
  const list = (names, info) => {
    let out = [...names];
    if (!out.includes(from)) {
      const at = out.indexOf(to);
      if (!info.toBefore && at >= 0) out[at] = from;
      else out.splice(Math.min(info.fromIndex, out.length), 0, from);
    }
    if (!info.toBefore) out = out.filter((n) => n !== to);
    return dedupe(out);
  };
  const order = maps.kanbanColumnOrder[groupBy];
  if (order && record.order.fromIndex >= 0) maps.kanbanColumnOrder[groupBy] = list(order, record.order);
  const extra = maps.kanbanExtraColumns[groupBy];
  if (extra && record.extra.fromIndex >= 0) maps.kanbanExtraColumns[groupBy] = list(extra, record.extra);
  return true;
}
function dedupe(names) {
  return [...new Set(names)];
}

// src/query/dates.ts
function toIsoDateKey(value) {
  if (value === void 0 || value === null || value === "") return null;
  const raw = toStr(value);
  const head = raw.slice(0, 10);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(head);
  if (m) {
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const day = Number(m[3]);
    const dt = new Date(y, mo - 1, day);
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === day ? head : null;
  }
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  const yy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}
function rescheduleDateValue(original, newIso) {
  if (original instanceof Date) return newIso;
  const raw = original === void 0 || original === null ? "" : toStr(original);
  const m = raw.match(/^\d{4}-\d{2}-\d{2}(.*)$/);
  const suffix = m ? m[1] : "";
  if (/^T00:00(:00)?(\.0+)?Z$/.test(suffix)) return newIso;
  return newIso + suffix;
}
function weekdayOf(dayNumber) {
  return (dayNumber % 7 + 7 + 4) % 7;
}
function startOfWeekIso(iso, weekStartsOn = 0) {
  const dn = toDayNumber(iso);
  if (dn === null) return iso;
  const offset = (weekdayOf(dn) - weekStartsOn + 7) % 7;
  return dayNumberToIso(dn - offset);
}
function weekKeys(iso, weekStartsOn = 0) {
  const start = startOfWeekIso(iso, weekStartsOn);
  const keys = [];
  for (let i = 0; i < 7; i++) keys.push(shiftIso(start, i));
  return keys;
}
function todayIso(now = /* @__PURE__ */ new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function dayLabel(iso) {
  const dn = toDayNumber(iso);
  if (dn === null) return iso;
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const day = Number(iso.slice(8, 10));
  return `${names[weekdayOf(dn)]} ${day}`;
}

// src/query/feed.ts
var EPOCH_MS_FLOOR = 1e11;
var FEED_GRANULARITIES = ["day", "week", "month"];
var MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function feedDateOf(row, dateProp) {
  const value = row.scope.get(dateProp);
  if (typeof value === "number" && Number.isFinite(value) && Math.abs(value) >= EPOCH_MS_FLOOR) {
    return epochToIso(value);
  }
  return toIsoDateKey(value);
}
function feedTimeOf(row, dateProp) {
  const value = row.scope.get(dateProp);
  if (typeof value === "number" && Number.isFinite(value) && Math.abs(value) >= EPOCH_MS_FLOOR) return value;
  const t = Date.parse(toStr(value));
  return Number.isFinite(t) ? t : 0;
}
function epochToIso(ms) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function sectionKeyFor(iso, granularity) {
  var _a;
  if (granularity === "month") {
    const key = iso.slice(0, 7);
    const [y, m] = key.split("-");
    const monthName = (_a = MONTHS[Number(m) - 1]) != null ? _a : m;
    return { key, label: `${monthName} ${y}` };
  }
  if (granularity === "week") {
    const key = startOfWeekIso(iso);
    return { key, label: `Week of ${shortDate(key)}` };
  }
  return { key: iso, label: longDate(iso) };
}
function shortDate(iso) {
  var _a, _b;
  const m = Number(iso.slice(5, 7));
  const day = Number(iso.slice(8, 10));
  const monthName = (_b = (_a = MONTHS[m - 1]) == null ? void 0 : _a.slice(0, 3)) != null ? _b : String(m);
  return `${monthName} ${day}`;
}
function longDate(iso) {
  const dn = toDayNumber(iso);
  const wd = dn === null ? "" : `${WEEKDAYS[weekdayOf(dn)]}, `;
  return `${wd}${shortDate(iso)} ${iso.slice(0, 4)}`;
}
function buildFeed(rows, opts) {
  var _a;
  const order = (_a = opts.order) != null ? _a : "desc";
  const undated = [];
  const buckets = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const iso = feedDateOf(row, opts.dateProp);
    if (iso === null) {
      undated.push(row);
      continue;
    }
    const { key, label } = sectionKeyFor(iso, opts.granularity);
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { label, entries: [] };
      buckets.set(key, bucket);
    }
    bucket.entries.push({ row, t: feedTimeOf(row, opts.dateProp) });
  }
  const dir = order === "asc" ? 1 : -1;
  const sections = Array.from(buckets.entries()).sort((a, b) => dir * a[0].localeCompare(b[0])).map(([key, bucket]) => ({
    key,
    label: bucket.label,
    // Within a bucket, order by exact time (newest first by default) so an
    // activity feed reads chronologically, not alphabetically; ties by name.
    rows: bucket.entries.sort((a, b) => dir * (a.t - b.t) || a.row.name.localeCompare(b.row.name)).map((e) => e.row)
  }));
  undated.sort((a, b) => a.name.localeCompare(b.name));
  return { sections, undated };
}

// src/query/export.ts
function exportCell(row, field) {
  if (field === "name" || field === "file.name") return row.name;
  if (field === "path" || field === "file.path") return row.id;
  const value = row.scope.get(field);
  if (value === void 0 || value === null) return "";
  if ((field === "file.mtime" || field === "file.ctime") && typeof value === "number" && Number.isFinite(value)) {
    return epochToIso(value);
  }
  if (Array.isArray(value)) return value.map((v) => toStr(v)).filter(Boolean).join("; ");
  return toStr(value);
}
function mdCell(value) {
  return value.replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}
function csvCell(value) {
  const guarded = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${guarded.replace(/"/g, '""')}"`;
}
function buildMarkdownTable(rows, fields) {
  const cols = fields.length > 0 ? fields : ["name"];
  const header = `| ${cols.map(mdCell).join(" | ")} |`;
  const divider = `| ${cols.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${cols.map((f) => mdCell(exportCell(row, f))).join(" | ")} |`);
  return [header, divider, ...body].join("\n");
}
function buildCsv(rows, fields) {
  const cols = fields.length > 0 ? fields : ["name"];
  const header = cols.map(csvCell).join(",");
  const body = rows.map((row) => cols.map((f) => csvCell(exportCell(row, f))).join(","));
  return [header, ...body].join("\r\n");
}
function buildMarkdownBoard(columns, fields) {
  const blocks = [];
  for (const column of columns) {
    const lines = [`## ${column.name}`, ""];
    if (column.rows.length === 0) {
      lines.push("_(empty)_");
    } else {
      for (const row of column.rows) {
        const details = fields.map((f) => ({ f, v: exportCell(row, f) })).filter((d) => d.v !== "").map((d) => `${d.f}: ${mdCell(d.v)}`);
        const suffix = details.length > 0 ? ` \u2014 ${details.join(", ")}` : "";
        lines.push(`- [ ] ${mdCell(row.name)}${suffix}`);
      }
    }
    blocks.push(lines.join("\n"));
  }
  return blocks.join("\n\n");
}
function pivotHeader(model, rowProp, colProp) {
  return [`${rowProp} \\ ${colProp}`, ...model.colKeys, "Total"];
}
function pivotRows(model) {
  const body = model.rowKeys.map((rowKey, ri) => [rowKey, ...model.cells[ri], model.rowTotals[ri]]);
  const totals = ["Total", ...model.colTotals, model.grandTotal];
  return [...body, totals];
}
function pivotToCsv(model, rowProp, colProp) {
  const header = pivotHeader(model, rowProp, colProp).map(csvCell).join(",");
  const rows = pivotRows(model).map((r) => r.map(csvCell).join(","));
  return [header, ...rows].join("\r\n");
}
function pivotToMarkdownTable(model, rowProp, colProp) {
  const header = pivotHeader(model, rowProp, colProp);
  const headerLine = `| ${header.map(mdCell).join(" | ")} |`;
  const divider = `| ${header.map(() => "---").join(" | ")} |`;
  const body = pivotRows(model).map((r) => `| ${r.map((c) => mdCell(c)).join(" | ")} |`);
  return [headerLine, divider, ...body].join("\n");
}

// src/query/rollup.ts
var AGGREGATIONS = [
  "count",
  "sum",
  "avg",
  "min",
  "max",
  "unique",
  "filled",
  "empty",
  "range"
];
function isEmpty2(v) {
  if (v === null || v === void 0) return true;
  if (typeof v === "string") return v.trim().length === 0;
  if (Array.isArray(v)) return v.length === 0;
  return false;
}
function computeRollup(rollup, rows) {
  const values = rows.map((r) => evaluateSafe(rollup.expression, r.scope));
  if (rollup.aggregation === "range") {
    const nums = numeric2(values);
    return nums.length ? `${formatNumber(arrMin(nums))}\u2013${formatNumber(arrMax(nums))}` : "\u2014";
  }
  const n = aggregateNumber(rollup.aggregation, values);
  return n === null ? "\u2014" : formatNumber(n);
}
function aggregateNumber(aggregation, values) {
  switch (aggregation) {
    case "count":
      return values.length;
    case "filled":
      return values.filter((v) => !isEmpty2(v)).length;
    case "empty":
      return values.filter(isEmpty2).length;
    case "unique":
      return new Set(values.filter((v) => !isEmpty2(v)).map(toStr)).size;
    case "sum":
      return numeric2(values).reduce((s, n) => s + n, 0);
    case "avg": {
      const nums = numeric2(values);
      return nums.length ? nums.reduce((s, n) => s + n, 0) / nums.length : null;
    }
    case "min": {
      const nums = numeric2(values);
      return nums.length ? arrMin(nums) : null;
    }
    case "max": {
      const nums = numeric2(values);
      return nums.length ? arrMax(nums) : null;
    }
    case "range": {
      const nums = numeric2(values);
      return nums.length ? arrMax(nums) - arrMin(nums) : null;
    }
  }
}
function aggregateRows(aggregation, rows, expression) {
  return aggregateNumber(aggregation, rows.map((r) => evaluateSafe(expression, r.scope)));
}
function numeric2(values) {
  return values.map(arithNumber).filter((n) => !Number.isNaN(n));
}
function arrMin(nums) {
  return nums.reduce((m, n) => n < m ? n : m);
}
function arrMax(nums) {
  return nums.reduce((m, n) => n > m ? n : m);
}
function formatNumber(n) {
  if (!Number.isFinite(n)) return "\u2014";
  return String(Math.round(n * 100) / 100);
}

// src/views/viewChrome.ts
function renderSearchControl(container, current, onInput) {
  const wrap = container.createDiv({ cls: "bpp-lite-control" });
  const input = wrap.createEl("input", {
    type: "search",
    cls: "bpp-lite-input",
    placeholder: "Filter notes\u2026",
    attr: { "aria-label": "Search" }
  });
  input.value = current;
  input.addEventListener("input", () => onInput(input.value));
  return input;
}
function renderSelect(container, label, options, current, onChange) {
  const wrap = container.createDiv({ cls: "bpp-lite-control" });
  wrap.createSpan({ cls: "bpp-muted", text: label });
  const select = wrap.createEl("select", { cls: "bpp-lite-select dropdown" });
  for (const opt of options) {
    const optionEl = select.createEl("option", { text: opt.label, value: opt.value });
    if (opt.value === current) optionEl.selected = true;
  }
  select.addEventListener("change", () => onChange(select.value));
  return select;
}
function renderPropertySelect(container, label, keys, current, onChange) {
  const values = keys.includes(current) ? keys : [current, ...keys];
  return renderSelect(
    container,
    label,
    values.map((k) => ({ value: k, label: k })),
    current,
    onChange
  );
}
function renderContextControls(container, plugin, resolved, onChange) {
  const bar = container.createDiv({ cls: "bpp-context" });
  bar.createSpan({
    cls: "bpp-muted",
    text: resolved.baseLabel ? `Base: ${resolved.baseLabel}` : "Base: all notes"
  });
  if (resolved.baseError) {
    bar.createSpan({
      cls: "bpp-context-error",
      text: `can't be used: ${resolved.baseError}. Fix the file or choose another base in settings.`
    });
  }
  if (!plugin.settings.isPro) return;
  const filters = plugin.settings.savedFilters;
  if (filters.length === 0) return;
  bar.createSpan({ cls: "bpp-muted bpp-context-filter-label", text: "Filter:" });
  const select = bar.createEl("select", { cls: "bpp-filter-select dropdown" });
  select.createEl("option", { text: "None", value: "" });
  for (const f of filters) {
    const opt = select.createEl("option", { text: f.name, value: f.id });
    if (f.id === plugin.settings.activeFilterId) opt.selected = true;
  }
  select.addEventListener("change", () => {
    plugin.settings.activeFilterId = select.value;
    void plugin.saveSettings().then(onChange);
  });
}
function renderRollupBar(container, plugin, rows) {
  if (!plugin.settings.isPro || plugin.settings.rollups.length === 0) return;
  const bar = container.createDiv({ cls: "bpp-rollup-bar" });
  for (const rollup of plugin.settings.rollups) {
    const chip = bar.createDiv({ cls: "bpp-rollup" });
    chip.createSpan({ cls: "bpp-rollup-label", text: rollup.label || rollup.aggregation });
    chip.createSpan({ cls: "bpp-rollup-value", text: computeRollup(rollup, rows) });
  }
}

// src/views/abstractView.ts
var PowerPackView = class extends import_obsidian5.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.renderToken = 0;
    /** Set by onClose: a render still awaiting its resolve must not paint a closed view. */
    this.closed = false;
    /** The live quick-search query, managed by renderManagedSearch(). */
    this.searchQuery = "";
    this.searchInputEl = null;
    this.searchState = null;
    /** While true, a background metadata re-render is deferred — set during an
     * inline edit or a pointer drag so an auto-render can't destroy the focused
     * input or the drag target (which would drop or corrupt the write). */
    this.suppressAutoRender = false;
    this.autoRenderPending = false;
    /** The open drill-down panel and the resolver that (re)materialises its rows.
     * The resolver is stored — not a row snapshot — so the panel refreshes against
     * current data after each render (an edit inside it can move a note out of the
     * bucket, and the panel should reflect that). null = no panel open. */
    this.drillResolver = null;
    this.drillEl = null;
    /** The formulas of the base THIS view last rendered. Every menu and write of
     * the view decides "is this a formula?" against them, never against whatever
     * view happened to resolve last (see {@link resolveView}). */
    this.viewFormulas = {};
    this.plugin = plugin;
    this.scheduleRender = (0, import_obsidian5.debounce)(() => {
      if (this.suppressAutoRender) {
        this.autoRenderPending = true;
        return;
      }
      void this.render();
    }, 120, false);
    this.searchDebounce = (0, import_obsidian5.debounce)(() => void this.render(), 130, false);
  }
  async onOpen() {
    this.closed = false;
    this.renderLoadingSkeleton(this.contentEl);
    try {
      await this.render();
    } catch (error) {
      this.contentEl.empty();
      this.contentEl.addClass("bpp-view");
      this.renderErrorState(this.contentEl, String(error));
    }
    if (this.closed) return;
    this.registerEvent(this.app.metadataCache.on("changed", () => this.scheduleRender()));
    this.registerEvent(this.app.vault.on("delete", () => this.scheduleRender()));
    this.registerEvent(this.app.vault.on("rename", () => this.scheduleRender()));
  }
  async onClose() {
    this.closed = true;
    this.renderToken++;
    this.scheduleRender.cancel();
    this.searchDebounce.cancel();
    this.searchInputEl = null;
    this.suppressAutoRender = false;
    this.autoRenderPending = false;
    this.closeDrill();
    this.contentEl.empty();
  }
  /** Enter a direct-manipulation interaction (inline edit / drag): background
   * auto-renders are held until endInteraction() so they can't yank the target. */
  beginInteraction() {
    this.suppressAutoRender = true;
  }
  endInteraction() {
    this.suppressAutoRender = false;
    if (this.autoRenderPending) {
      this.autoRenderPending = false;
      this.scheduleRender();
    }
  }
  /**
   * Capture the search caret BEFORE a render's container.empty() destroys the
   * input, so renderManagedSearch() can hand focus back at the same offset (not
   * slammed to the end). Call at the top of render(), before empty().
   */
  captureSearchState() {
    var _a;
    this.suppressAutoRender = false;
    this.autoRenderPending = false;
    const el = this.searchInputEl;
    const focused = el !== null && el.ownerDocument.activeElement === el;
    this.searchState = { focused, caret: el ? (_a = el.selectionStart) != null ? _a : el.value.length : 0 };
    this.searchInputEl = null;
  }
  /**
   * Render the managed quick-search box: writes to `searchQuery`, re-renders on a
   * short debounce (so a fast typist / IME isn't interrupted mid-keystroke), and
   * restores focus + caret from the pre-render capture.
   */
  renderManagedSearch(container) {
    var _a;
    const input = renderSearchControl(container, this.searchQuery, (value) => {
      this.searchQuery = value;
      this.searchDebounce();
    });
    this.searchInputEl = input;
    if ((_a = this.searchState) == null ? void 0 : _a.focused) {
      input.focus();
      const pos = Math.min(this.searchState.caret, input.value.length);
      input.setSelectionRange(pos, pos);
    }
    this.searchState = null;
    return input;
  }
  /** True when a newer render has started since `token` was taken. */
  isStale(token) {
    return this.closed || token !== this.renderToken;
  }
  /** Resolve this view's rows, remembering their formulas for its edit paths. */
  async resolveView() {
    var _a;
    const resolved = await this.plugin.getResolvedView();
    this.viewFormulas = (_a = resolved.def.formulas) != null ? _a : {};
    return resolved;
  }
  /** The narrow env passed to the shared {@link rowActions} helpers. */
  get rowEnv() {
    return { app: this.app, plugin: this.plugin };
  }
  openRow(row) {
    openRow(this.rowEnv, row);
  }
  openRowToRight(row) {
    openRowToRight(this.rowEnv, row);
  }
  fileFor(row) {
    return fileFor(this.rowEnv, row);
  }
  coverImageSrc(row, prop) {
    return coverImageSrc(this.rowEnv, row, prop);
  }
  addCommonRowMenuItems(menu, row, fields, after) {
    addCommonRowMenuItems(this.rowEnv, menu, row, fields, after, this.viewFormulas);
  }
  editFieldViaModal(row, field, after) {
    editFieldViaModal(this.rowEnv, row, field, after, this.viewFormulas);
  }
  renameNote(row, after) {
    renameNote(this.rowEnv, row, after);
  }
  confirmDeleteNote(row, after) {
    confirmDeleteNote(this.rowEnv, row, after);
  }
  openSettings() {
    var _a, _b;
    (_a = this.app.setting) == null ? void 0 : _a.open();
    (_b = this.app.setting) == null ? void 0 : _b.openTabById(this.plugin.manifest.id);
  }
  /**
   * Show a context menu anchored either to the originating mouse event (right-click)
   * or, for a keyboard / overflow-button trigger, below an anchor element — so every
   * menu is reachable without a right-click (mobile long-press is unreliable).
   */
  showMenuAtAnchor(menu, anchor) {
    showMenuAtAnchor(menu, anchor);
  }
  /**
   * Make an item element (card / event / agenda item) keyboard-operable:
   * focusable with a label, Enter opens it, and ContextMenu / Shift+F10 opens its
   * action menu. The element is a `group`, not a `button`, because it owns its own
   * focusable controls (the ⋯ button, inline-edit inputs) — an atomic `button`
   * role would hide those from screen readers. The keydown only acts when the
   * container itself is focused, so Enter/menu keys pressed on a nested control
   * (committing an inline edit, activating the ⋯ button) don't also fire here.
   */
  makeItemAccessible(el, label, onOpen, onMenu) {
    makeItemAccessible(el, label, onOpen, onMenu);
  }
  /**
   * Add a persistent "⋯" overflow button that opens an item's action menu — the
   * touch- and keyboard-reachable path to actions that otherwise live only behind
   * a right-click (dead on touch) or an HTML5 drag (dead on touch).
   */
  addOverflowButton(parent, label, openMenu) {
    return addOverflowButton(parent, label, openMenu);
  }
  /**
   * Render a toolbar "Export" button that copies the current view to the
   * clipboard. Each option builds its text lazily (at click time, so it reflects
   * the latest render) — Markdown formats are free; a `premium` option shows a
   * lock and an upgrade notice on the free tier instead of copying.
   */
  addExportButton(container, options) {
    if (options.length === 0) return;
    const btn = container.createEl("button", {
      cls: "bpp-export-btn",
      text: "\u2913 Export",
      attr: { "aria-label": "Export this view", "aria-haspopup": "menu" }
    });
    btn.addEventListener("click", (evt) => {
      const menu = new import_obsidian5.Menu();
      for (const opt of options) {
        const locked = opt.premium === true && !this.plugin.settings.isPro;
        menu.addItem((i) => {
          i.setTitle(locked ? `${opt.label} (Premium)` : opt.label).setIcon(locked ? "lock" : "copy");
          i.onClick(() => {
            if (locked) {
              new import_obsidian5.Notice("Export to CSV is a Premium feature \u2014 unlock Bases Power Pack to use it.");
              this.openSettings();
              return;
            }
            void this.copyToClipboard(opt.build(), opt.label);
          });
        });
      }
      menu.showAtMouseEvent(evt);
    });
  }
  /** Copy text to the clipboard, reporting success or failure via a Notice. */
  async copyToClipboard(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      new import_obsidian5.Notice(`Copied ${label.toLowerCase()} to the clipboard.`);
    } catch (error) {
      new import_obsidian5.Notice(`Couldn't copy to the clipboard (${String(error)}).`);
    }
  }
  /**
   * Render a toolbar Undo button when there's something to undo — the discoverable
   * affordance for the otherwise command-palette-only undo. Its tooltip names the
   * exact action that would be reversed.
   */
  renderUndoButton(container) {
    if (!this.plugin.undo.canUndo()) return;
    const label = this.plugin.undo.peekLabel();
    const btn = container.createEl("button", {
      cls: "bpp-undo-btn",
      text: "\u21B6 Undo",
      attr: { "aria-label": label ? `Undo: ${label}` : "Undo last change" }
    });
    if (label) btn.setAttr("title", `Undo: ${label}`);
    btn.addEventListener("click", () => void this.plugin.performUndo());
  }
  /**
   * Apply the first matching premium color rule to an item element (card / event /
   * bar): tag it `.bpp-rule-colored` and set `--bpp-rule-color`, which the stylesheet
   * renders as a left-edge accent stripe. A no-op on the free tier or when no rule
   * matches, so it composes with — and never overrides — a per-column color choice.
   */
  applyColorRule(el, row) {
    applyColorRule(this.plugin, el, row);
  }
  /**
   * True when a `dragleave` genuinely exits `el`, rather than merely crossing onto
   * one of the element's own children — the latter fires `dragleave` on the parent
   * and would otherwise flicker the drop-target highlight the whole time the pointer
   * hovers a populated drop zone. Every view's drop targets route dragleave through
   * this so the highlight is steady.
   */
  dragTrulyLeft(el, evt) {
    return dragTrulyLeft(el, evt);
  }
  /**
   * A lightweight loading placeholder shown while the first async resolve runs, so
   * the pane shows structured shimmer instead of a blank flash. Purely visual; the
   * real render() replaces it (respects prefers-reduced-motion via CSS).
   */
  renderLoadingSkeleton(container, columns = 3) {
    container.addClass("bpp-view");
    const wrap = container.createDiv({ cls: "bpp-skeleton", attr: { "aria-hidden": "true" } });
    for (let c = 0; c < columns; c++) {
      const col = wrap.createDiv({ cls: "bpp-skeleton-col" });
      col.createDiv({ cls: "bpp-skeleton-head" });
      for (let i = 0; i < 2 + c % 2; i++) col.createDiv({ cls: "bpp-skeleton-card" });
    }
  }
  /** A styled error surface (with Retry) for an unexpected failure to build the
   * view — instead of a silent blank pane. */
  renderErrorState(container, message) {
    const box = container.createDiv({ cls: "bpp-error", attr: { role: "alert" } });
    box.createEl("h3", { text: "This view couldn't load" });
    box.createEl("p", { text: "Your notes were not changed." });
    const actions = box.createDiv({ cls: "bpp-error-actions" });
    const retry = actions.createEl("button", { text: "Retry", cls: "mod-cta" });
    retry.addEventListener("click", () => void this.render());
    const settings = actions.createEl("button", { text: "Open settings" });
    settings.addEventListener("click", () => this.openSettings());
    const details = box.createEl("details", { cls: "bpp-error-details" });
    details.createEl("summary", { text: "Technical details" });
    details.createEl("pre", { text: message });
  }
  /**
   * A subtle, dismissable one-line tip bar (💡) shown above a view's content — the
   * discoverable coaching for a feature that isn't obvious. Dismissal is per-key and
   * PERSISTED (settings.dismissedHints), so a tip a returning power user has already
   * waved away stays gone across restarts instead of re-nagging on every launch.
   */
  renderHintBar(container, key, text) {
    if (this.plugin.settings.dismissedHints.includes(key)) return;
    const bar = container.createDiv({ cls: "bpp-hint" });
    bar.createSpan({ cls: "bpp-hint-icon", text: "\u{1F4A1}", attr: { "aria-hidden": "true" } });
    bar.createSpan({ cls: "bpp-hint-text", text });
    const dismiss = bar.createEl("button", {
      cls: "bpp-hint-dismiss",
      text: "\u2715",
      attr: { "aria-label": "Dismiss tip" }
    });
    dismiss.addEventListener("click", () => {
      if (!this.plugin.settings.dismissedHints.includes(key)) {
        this.plugin.settings.dismissedHints.push(key);
        void this.plugin.saveSettings({ invalidateResolved: false });
      }
      bar.remove();
    });
  }
  /**
   * A friendly empty state: an optional title, a body line, and optional action
   * buttons (the first styled as the primary CTA). Dependency-free — callers pass
   * plain click handlers — so any view can offer a "there's nothing here yet, do
   * this" surface instead of a blank pane.
   */
  renderEmptyState(container, opts) {
    renderEmptyState(container, opts);
  }
  /**
   * The empty state for "the view has no rows at all", which is never a property
   * problem: the active base can't be read, the base / saved filter matches nothing,
   * or there are no notes. Views whose model can be empty for a property reason
   * (no dates, no values) check that separately with their own copy.
   */
  renderNoRowsState(container, resolved) {
    const message = noRowsMessage(resolved);
    this.renderEmptyState(container, {
      ...message,
      actions: message.fixInSettings ? [{ label: "Open settings", onClick: () => this.openSettings() }] : []
    });
  }
  /**
   * Open a drill-down panel listing the notes behind a clicked mark (a pivot cell,
   * a dashboard bar, a KPI card…). Pass a *resolver* — a function that returns the
   * current rows for the thing that was clicked — rather than a fixed list, so the
   * panel can refresh itself after an edit moves a note in or out of the bucket.
   * The resolver looks up its rows by stable keys against the view's latest model,
   * so it stays correct across re-renders; it returns null when the bucket no
   * longer exists (e.g. its column was emptied), which closes the panel.
   */
  openDrill(resolver) {
    this.drillResolver = resolver;
    const req = resolver();
    if (!req) {
      this.closeDrill();
      return;
    }
    this.paintDrill(req, true);
  }
  /** Re-materialise an open drill panel after a render (call at the tail of a
   * view's render()). A no-op when nothing is drilled. */
  restoreDrill() {
    if (!this.drillResolver) return;
    const req = this.drillResolver();
    if (!req) {
      this.closeDrill();
      return;
    }
    this.paintDrill(req, false);
  }
  closeDrill() {
    var _a;
    this.drillResolver = null;
    (_a = this.drillEl) == null ? void 0 : _a.remove();
    this.drillEl = null;
  }
  /**
   * Paint (or repaint) the drill panel. It's a sticky bottom sheet appended as the
   * last child of the view content: part of normal flow (so it survives no matter
   * how the view lays out) but pinned to the bottom of the scrollport while you
   * scroll the chart/matrix above it. `focus` moves focus into the panel on the
   * initial open (for keyboard + screen-reader users) but not on a background
   * refresh, which would otherwise steal focus while you work elsewhere.
   */
  paintDrill(req, focus) {
    var _a, _b;
    (_a = this.drillEl) == null ? void 0 : _a.remove();
    const panel = this.contentEl.createDiv({
      cls: "bpp-drill",
      attr: { role: "dialog", "aria-label": req.title }
    });
    const head = panel.createDiv({ cls: "bpp-drill-head" });
    const titles = head.createDiv({ cls: "bpp-drill-titles" });
    titles.createDiv({ cls: "bpp-drill-title", text: req.title });
    titles.createDiv({
      cls: "bpp-muted bpp-drill-sub",
      text: (_b = req.subtitle) != null ? _b : `${req.rows.length} note${req.rows.length === 1 ? "" : "s"}`
    });
    const actions = head.createDiv({ cls: "bpp-drill-actions" });
    const copy = actions.createEl("button", {
      cls: "bpp-drill-btn clickable-icon",
      text: "\u2913",
      attr: { "aria-label": "Copy this list as a Markdown table", title: "Copy as Markdown" }
    });
    copy.addEventListener("click", () => void this.copyDrill(req));
    const close = actions.createEl("button", {
      cls: "bpp-drill-btn bpp-drill-close clickable-icon",
      text: "\u2715",
      attr: { "aria-label": "Close drill-down" }
    });
    close.addEventListener("click", () => this.closeDrill());
    panel.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape") {
        evt.preventDefault();
        this.closeDrill();
      }
    });
    const list = panel.createDiv({ cls: "bpp-drill-list" });
    if (req.rows.length === 0) {
      list.createDiv({ cls: "bpp-empty", text: "No notes here." });
    } else {
      for (const row of req.rows) this.renderDrillItem(list, row);
    }
    this.drillEl = panel;
    if (focus) {
      close.focus();
      panel.scrollIntoView({ block: "nearest" });
    }
  }
  /** One note in the drill panel — clickable to open, with the same right-click /
   * ⋯ / keyboard action menu every view item has, so you can act without leaving. */
  renderDrillItem(list, row) {
    const item = list.createDiv({ cls: "bpp-feed-item bpp-drill-item" });
    this.applyColorRule(item, row);
    const body = item.createDiv({ cls: "bpp-feed-body" });
    body.createDiv({ cls: "bpp-feed-title", text: row.name });
    const pills = this.plugin.settings.kanbanCardFields.map((field) => ({ field, value: formatCardField(row, field) })).filter((f) => f.value !== null);
    if (pills.length > 0) {
      const pillRow = body.createDiv({ cls: "bpp-feed-pills" });
      for (const pill of pills) {
        pillRow.createSpan({ cls: "bpp-pill", text: pill.value, attr: { title: `${pill.field}: ${pill.value}` } });
      }
    }
    const openMenu = (anchor) => {
      if (isMouseAnchor(anchor)) anchor.preventDefault();
      const menu = new import_obsidian5.Menu();
      this.addCommonRowMenuItems(menu, row, this.plugin.settings.kanbanCardFields, () => void this.render());
      this.showMenuAtAnchor(menu, anchor);
    };
    item.addEventListener("click", () => this.openRow(row));
    item.addEventListener("contextmenu", (evt) => openMenu(evt));
    this.makeItemAccessible(item, row.name, () => this.openRow(row), (anchor) => openMenu(anchor));
    this.addOverflowButton(item, row.name, openMenu);
  }
  async copyDrill(req) {
    const fields = ["name", ...this.plugin.settings.kanbanCardFields];
    await this.copyToClipboard(buildMarkdownTable(req.rows, fields), "list");
  }
  /**
   * Make an element a drill trigger: clickable, focusable, and keyboard-operable
   * (Enter / Space) with a button role and label. Used for pivot cells & headers
   * and dashboard bars / slices / KPIs so every number is a doorway to its notes.
   */
  makeDrillable(el, label, open) {
    el.addClass("bpp-drillable");
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", label);
    el.addEventListener("click", () => open());
    el.addEventListener("keydown", (evt) => {
      if (evt.target !== el) return;
      if (evt.key === "Enter" || evt.key === " ") {
        evt.preventDefault();
        open();
      }
    });
  }
  /**
   * The premium upsell shown on a locked view: emoji, headline, one-line pitch, an
   * optional list of what unlocks, and the CTA to the license field. This is the
   * product's "money screen" — it earns a real feature list, not a bare sentence.
   */
  renderUpgradeNotice(container, emoji, title, body, features = []) {
    const box = container.createDiv({ cls: "bpp-upgrade" });
    box.createDiv({ cls: "bpp-upgrade-emoji", text: emoji, attr: { "aria-hidden": "true" } });
    box.createEl("h3", { text: title });
    box.createEl("p", { cls: "bpp-upgrade-body", text: body });
    if (features.length) {
      const ul = box.createEl("ul", { cls: "bpp-upgrade-features" });
      for (const f of features) ul.createEl("li", { text: f });
    }
    const actions = box.createDiv({ cls: "bpp-upgrade-actions" });
    const buy = actions.createEl("button", { text: "Buy Premium / purchase info", cls: "mod-cta" });
    buy.addEventListener("click", () => window.open(this.plugin.settings.purchaseUrl, "_blank", "noopener,noreferrer"));
    const enter = actions.createEl("button", { text: "Already purchased? Enter your license key" });
    enter.addEventListener("click", () => this.openSettings());
  }
};
function noRowsMessage(resolved) {
  var _a;
  if (resolved.baseError) {
    return {
      title: "This base can't be used",
      body: `The base "${(_a = resolved.baseLabel) != null ? _a : ""}" can't be used because ${resolved.baseError}. Fix the file, or choose another base in settings.`,
      fixInSettings: true
    };
  }
  const scope = [
    resolved.baseLabel ? `the base "${resolved.baseLabel}"` : "",
    resolved.filterLabel ? `the saved filter "${resolved.filterLabel}"` : ""
  ].filter(Boolean);
  if (scope.length > 0) {
    return {
      title: "No matching notes",
      body: `No notes pass ${scope.join(" and ")}. Loosen the filter, or choose another one.`,
      fixInSettings: true
    };
  }
  return {
    title: "No notes yet",
    body: resolved.taskRows ? 'No notes have checkbox tasks yet. Add a "- [ ] task" line to a note and it appears here.' : "Create a note and it appears here.",
    fixInSettings: false
  };
}

// src/query/analytics.ts
var DAY_MS = 864e5;
function weekStartMs(ms) {
  const d = new Date(ms);
  const day = d.getUTCDay();
  const mondayOffset = (day + 6) % 7;
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - mondayOffset * DAY_MS;
}
function isoDay(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}
function median(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}
function dateMs(value) {
  if (value instanceof Date) {
    const t2 = value.getTime();
    return Number.isFinite(t2) ? t2 : null;
  }
  const s = toStr(value).trim();
  if (!s) return null;
  const t = Date.parse(s);
  return Number.isFinite(t) ? t : null;
}
function toBuckets(counts) {
  return [...counts.entries()].map(([label, count2]) => ({ label, count: count2 })).sort((a, b) => b.count - a.count);
}
function computeAnalytics(rows, opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const weeks = (_a = opts.weeks) != null ? _a : 8;
  const top = (_b = opts.top) != null ? _b : 12;
  const byColumn = /* @__PURE__ */ new Map();
  const byAssignee = /* @__PURE__ */ new Map();
  const cycleDays = [];
  const doneByWeek = /* @__PURE__ */ new Map();
  const aging = [];
  let doneCount = 0;
  for (const row of rows) {
    const column = toStr(row.scope.get(opts.groupBy)).trim() || "(none)";
    byColumn.set(column, ((_c = byColumn.get(column)) != null ? _c : 0) + 1);
    const startMs = row.note.ctime;
    const done = opts.isDone(row);
    if (opts.assigneeProp && !done) {
      const raw = row.scope.get(opts.assigneeProp);
      const first = Array.isArray(raw) ? raw[0] : raw;
      const target = toStr(first).trim().replace(/^\[\[/, "").replace(/\]\]$/, "").trim();
      const who = (target.includes("|") ? (_d = target.split("|")[0]) != null ? _d : target : target).trim() || "(unassigned)";
      byAssignee.set(who, ((_e = byAssignee.get(who)) != null ? _e : 0) + 1);
    }
    if (done) {
      doneCount++;
      const finishMs = (_f = opts.completedProp ? dateMs(row.scope.get(opts.completedProp)) : null) != null ? _f : row.note.mtime;
      const wk = weekStartMs(finishMs);
      doneByWeek.set(wk, ((_g = doneByWeek.get(wk)) != null ? _g : 0) + 1);
      if (Number.isFinite(startMs) && finishMs >= startMs) cycleDays.push((finishMs - startMs) / DAY_MS);
    } else if (Number.isFinite(startMs)) {
      aging.push({ name: row.name, column, days: Math.max(0, Math.floor((opts.now - startMs) / DAY_MS)) });
    }
  }
  const throughputByWeek = [];
  const thisWeek = weekStartMs(opts.now);
  for (let i = weeks - 1; i >= 0; i--) {
    const wk = thisWeek - i * 7 * DAY_MS;
    throughputByWeek.push({ label: isoDay(wk), count: (_h = doneByWeek.get(wk)) != null ? _h : 0 });
  }
  return {
    total: rows.length,
    doneCount,
    wipByColumn: toBuckets(byColumn),
    workloadByAssignee: toBuckets(byAssignee).slice(0, top),
    throughputByWeek,
    cycle: {
      count: cycleDays.length,
      avgDays: cycleDays.length ? cycleDays.reduce((a, b) => a + b, 0) / cycleDays.length : null,
      medianDays: median(cycleDays),
      maxDays: cycleDays.length ? Math.max(...cycleDays) : null
    },
    aging: aging.sort((a, b) => b.days - a.days).slice(0, top)
  };
}

// src/views/kanbanBoard.ts
var import_obsidian6 = require("obsidian");

// src/query/cardLayout.ts
function progressPercent(value, max) {
  if (!(max > 0)) return null;
  if (value === void 0 || value === null || value === "") return null;
  const n = toNumber(value);
  if (!Number.isFinite(n)) return null;
  const clamped = Math.max(0, Math.min(max, n));
  return Math.round(clamped / max * 100);
}
function avatarFor(value) {
  var _a, _b;
  const first = Array.isArray(value) ? value[0] : value;
  const raw = toStr(first).trim().replace(/^\[\[/, "").replace(/\]\]$/, "").replace(/^@/, "").trim();
  if (!raw) return null;
  const aliased = raw.includes("|") ? (_a = raw.split("|").pop()) != null ? _a : raw : raw;
  const name = ((_b = aliased.split("/").pop()) != null ? _b : aliased).trim();
  if (!name) return null;
  const words = name.split(/\s+/).filter(Boolean);
  const initials = (words.length >= 2 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
  return { initials, hue: columnHue(name) };
}

// src/query/kanbanActions.ts
function buildQuickAddTitle(columnName, now = /* @__PURE__ */ new Date()) {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const mi = String(now.getMinutes()).padStart(2, "0");
  return `New ${safeTitlePart(columnName)} ${yyyy}-${mm}-${dd} ${hh}-${mi}`;
}
function safeTitlePart(value) {
  const cleaned = value.replace(/[\\/:*?"<>|#^[\]]/g, " ").replace(/\s+/g, " ").trim();
  return cleaned.replace(/^[.\s]+/, "") || "card";
}
function quickAddTaskLine(title = "New task") {
  return `- [ ] ${title}`;
}

// src/query/automation.ts
function eqi(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}
function rulesForTransition(rules, triggerProp, newValue) {
  const prop = triggerProp || "status";
  return rules.filter(
    (r) => r.enabled && eqi(r.triggerProp || "status", prop) && eqi(r.enterValue, newValue)
  );
}
function coerceLiteral(raw) {
  const trimmed = raw.trim();
  if (trimmed === "") return "";
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(trimmed) && String(Number(trimmed)) === trimmed) return Number(trimmed);
  return trimmed;
}
function nowStamp(now) {
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${todayIso(now)}T${hh}:${mm}`;
}
function readerFor(source) {
  return typeof source === "function" ? source : (key) => source[key];
}
function computeRuleWrites(rules, source, now) {
  var _a;
  const read = readerFor(source);
  const writes = [];
  for (const rule of rules) {
    for (const action of rule.actions) {
      const key = action.prop.trim();
      if (!key) continue;
      switch (action.type) {
        case "set":
          writes.push({ key, value: coerceLiteral(action.value) });
          break;
        case "today":
          writes.push({ key, value: todayIso(now) });
          break;
        case "now":
          writes.push({ key, value: nowStamp(now) });
          break;
        case "clear":
          writes.push({ key, remove: true });
          break;
        case "toggle":
          writes.push({ key, value: !toBool(read(key)) });
          break;
        case "copy": {
          const src = action.value.trim();
          writes.push({ key, value: src ? cloneValue((_a = read(src)) != null ? _a : null) : null });
          break;
        }
      }
    }
  }
  return writes;
}
var AUTOMATION_ACTION_TYPES = [
  "set",
  "today",
  "now",
  "clear",
  "toggle",
  "copy"
];

// src/query/wip.ts
function sanitizeWipLimit(raw) {
  const n = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw.trim()) : NaN;
  if (!Number.isFinite(n)) return null;
  const int = Math.floor(n);
  return int > 0 ? int : null;
}
function limitFor(limits, columnName) {
  return sanitizeWipLimit(limits[columnName]);
}
function isOverWip(count2, limit) {
  return limit !== null && count2 > limit;
}
function dropWouldExceed(targetCount, limit) {
  return limit !== null && targetCount + 1 > limit;
}
function formatWipCount(count2, limit) {
  return limit !== null ? `${count2} / ${limit}` : String(count2);
}

// src/views/dnd.ts
var DND_ROW = "application/x-bpp-row";
var DND_COLUMN = "application/x-bpp-column";
var DND_TREE = "application/x-bpp-tree";

// src/query/swimlane.ts
var SWIMLANE_EMPTY = "(empty)";
function laneWrite(laneProp, laneKey) {
  return laneKey === SWIMLANE_EMPTY || laneKey === null ? { key: laneProp, remove: true } : { key: laneProp, value: laneKey };
}
var DEFAULT_MAX_LANES = 30;
function laneKeyOf(row, laneProp) {
  return toStr(row.scope.get(laneProp)).trim() || SWIMLANE_EMPTY;
}
function orderLaneKeys(keys, laneOrder) {
  const rank = new Map(laneOrder.map((name, index) => [name, index]));
  return [...keys].sort((a, b) => {
    var _a, _b;
    if (a === SWIMLANE_EMPTY) return 1;
    if (b === SWIMLANE_EMPTY) return -1;
    const ra = (_a = rank.get(a)) != null ? _a : Infinity;
    const rb = (_b = rank.get(b)) != null ? _b : Infinity;
    if (ra !== rb) return ra - rb;
    return a.localeCompare(b, void 0, { numeric: true, sensitivity: "base" });
  });
}
function buildSwimlanes(rows, options) {
  var _a, _b, _c, _d;
  const groupBy = options.groupBy || "status";
  const laneProp = options.laneProp;
  const search = toStr((_a = options.search) != null ? _a : "").trim();
  const sortBy = (_b = options.sortBy) != null ? _b : "manual";
  const rankProp = options.rankProp || "rank";
  const maxLanes = (_c = options.maxLanes) != null ? _c : DEFAULT_MAX_LANES;
  const columnNames = buildKanbanColumns(rows, options).map((c) => c.name);
  const rowsByLane = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const key = laneKeyOf(row, laneProp);
    const bucket = rowsByLane.get(key);
    if (bucket) bucket.push(row);
    else rowsByLane.set(key, [row]);
  }
  const ordered = orderLaneKeys([...rowsByLane.keys()], (_d = options.laneOrder) != null ? _d : []);
  const build = (key) => {
    var _a2;
    const laneRows = (_a2 = rowsByLane.get(key)) != null ? _a2 : [];
    const byColumn = /* @__PURE__ */ new Map();
    for (const r of laneRows) {
      const col = toStr(r.scope.get(groupBy));
      const bucket = byColumn.get(col);
      if (bucket) bucket.push(r);
      else byColumn.set(col, [r]);
    }
    let total = 0;
    const columns = columnNames.map((name) => {
      var _a3;
      let cell = (_a3 = byColumn.get(name)) != null ? _a3 : [];
      if (search) cell = cell.filter((r) => rowMatchesKanbanSearch(r, search, name));
      total += cell.length;
      return { name, rows: sortKanbanColumn(cell, sortBy, rankProp) };
    });
    return { key, columns, total };
  };
  const visible = [];
  for (const key of ordered) {
    const lane = build(key);
    if (lane.total === 0) continue;
    visible.push(lane);
    if (visible.length > maxLanes) break;
  }
  const truncatedLanes = visible.length > maxLanes;
  const lanes = truncatedLanes ? visible.slice(0, maxLanes) : visible;
  return { columnNames, lanes, truncatedLanes };
}

// src/views/autoscroll.ts
var SCROLL_ZONE = 56;
var MAX_SCROLL_SPEED = 18;
function edgeVelocity(pos, min, max, zone = SCROLL_ZONE, maxSpeed = MAX_SCROLL_SPEED) {
  if (max - min < 2 * zone) return 0;
  if (pos <= min + zone) {
    const depth = Math.min(zone, min + zone - pos);
    return -maxSpeed * (depth / zone);
  }
  if (pos >= max - zone) {
    const depth = Math.min(zone, pos - (max - zone));
    return maxSpeed * (depth / zone);
  }
  return 0;
}
var DragScroller = class {
  constructor(el) {
    this.el = el;
    this.frame = null;
    this.x = 0;
    this.y = 0;
    this.win = el.ownerDocument.defaultView;
  }
  /** Record the latest pointer position (viewport coords) and ensure the loop runs. */
  update(clientX, clientY) {
    this.x = clientX;
    this.y = clientY;
    if (this.frame === null && this.win) this.frame = this.win.requestAnimationFrame(() => this.tick());
  }
  /** Stop scrolling and cancel the loop. Safe to call when not running. */
  stop() {
    if (this.frame !== null && this.win) this.win.cancelAnimationFrame(this.frame);
    this.frame = null;
  }
  tick() {
    this.frame = null;
    if (!this.win) return;
    const rect = this.el.getBoundingClientRect();
    const dy = edgeVelocity(this.y, rect.top, rect.bottom);
    const dx = edgeVelocity(this.x, rect.left, rect.right);
    if (dy !== 0) this.el.scrollTop += dy;
    if (dx !== 0) this.el.scrollLeft += dx;
    if (dx !== 0 || dy !== 0) this.frame = this.win.requestAnimationFrame(() => this.tick());
  }
};

// src/views/touchDrag.ts
var DEFAULT_LONG_PRESS_MS = 380;
var DEFAULT_MOVE_CANCEL_PX = 10;
var TouchDragController = class {
  constructor(opts) {
    this.opts = opts;
    this.ghost = null;
    this.scroller = null;
    this.timer = null;
    this.armed = false;
    this.activeCard = null;
    this.activeRowId = "";
    this.pointerId = -1;
    /** Removes the current gesture's per-card listeners; set in onPointerDown, invoked
     * by every reset so no path leaks them (notably the pre-arm scroll-cancel). */
    this.cleanupListeners = null;
    /** The document the armed-drag scroll blocker is attached to, or null. */
    this.scrollBlockDoc = null;
    /** Blocks native pan/scroll during an armed touch drag. A pointermove
     * preventDefault does NOT stop scrolling for Pointer Events (only CSS touch-action
     * does, evaluated at gesture start) — but a NON-PASSIVE touchmove preventDefault
     * cancels an in-progress scroll, which is how a long-press-then-drag keeps the
     * board still on mobile. Stable reference so it can be removed on every exit. */
    this.blockTouchScroll = (e) => {
      e.preventDefault();
    };
    this.startX = 0;
    this.startY = 0;
    this.ghostOffsetX = 0;
    this.ghostOffsetY = 0;
    this.lastTarget = { cell: null, card: null };
  }
  /** Wire one card for touch dragging. Mouse/pen pointers are ignored so the
   * existing HTML5 drag stays authoritative for them. */
  attach(cardEl, rowId) {
    cardEl.addEventListener("pointerdown", (evt) => this.onPointerDown(evt, cardEl, rowId));
  }
  /** Tear down a drag in flight (called before a re-render, defensively) — a full
   * reset so no ghost, listener, timer, or suppressed-render state outlives it. */
  destroy() {
    this.reset();
  }
  onPointerDown(evt, cardEl, rowId) {
    var _a;
    if (evt.pointerType !== "touch") return;
    if (this.activeCard) return;
    this.activeCard = cardEl;
    this.activeRowId = rowId;
    this.pointerId = evt.pointerId;
    this.startX = evt.clientX;
    this.startY = evt.clientY;
    this.armed = false;
    const win = cardEl.ownerDocument.defaultView;
    this.timer = win ? win.setTimeout(() => this.arm(evt.clientX, evt.clientY), (_a = this.opts.longPressMs) != null ? _a : DEFAULT_LONG_PRESS_MS) : null;
    const move = (e) => this.onPointerMove(e);
    const cleanup = () => {
      cardEl.removeEventListener("pointermove", move);
      cardEl.removeEventListener("pointerup", up);
      cardEl.removeEventListener("pointercancel", cancel);
    };
    this.cleanupListeners = cleanup;
    const up = (e) => {
      cleanup();
      this.onPointerUp(e);
    };
    const cancel = () => {
      cleanup();
      this.reset();
    };
    cardEl.addEventListener("pointermove", move);
    cardEl.addEventListener("pointerup", up);
    cardEl.addEventListener("pointercancel", cancel);
  }
  onPointerMove(evt) {
    var _a, _b;
    if (!this.activeCard) return;
    if (!this.armed) {
      const moved = Math.hypot(evt.clientX - this.startX, evt.clientY - this.startY);
      if (moved > ((_a = this.opts.moveCancelPx) != null ? _a : DEFAULT_MOVE_CANCEL_PX)) this.reset();
      return;
    }
    evt.preventDefault();
    this.positionGhost(evt.clientX, evt.clientY);
    (_b = this.scroller) == null ? void 0 : _b.update(evt.clientX, evt.clientY);
    this.updateIndicator(evt.clientX, evt.clientY);
  }
  onPointerUp(evt) {
    this.cancelTimer();
    if (!this.armed) {
      this.reset();
      return;
    }
    const target = this.resolveTarget(evt.clientX, evt.clientY);
    this.finish(true);
    if (target) this.opts.onDrop(this.activeRowId, target);
    this.reset();
  }
  /** Arm the drag after the long-press: build the ghost, lock the pointer, and
   * start auto-scroll. */
  arm(x, y) {
    var _a, _b;
    const card = this.activeCard;
    if (!card) return;
    this.armed = true;
    (_b = (_a = this.opts).onBegin) == null ? void 0 : _b.call(_a);
    try {
      card.setPointerCapture(this.pointerId);
    } catch (e) {
    }
    card.addClass("is-touch-dragging");
    const rect = card.getBoundingClientRect();
    const ghost = card.cloneNode(true);
    ghost.addClass("bpp-drag-ghost");
    ghost.removeClass("is-touch-dragging");
    ghost.setCssStyles({ width: `${rect.width}px`, left: `${rect.left}px`, top: `${rect.top}px` });
    card.ownerDocument.body.appendChild(ghost);
    this.ghost = ghost;
    this.ghostOffsetX = x - rect.left;
    this.ghostOffsetY = y - rect.top;
    const scrollEl = this.opts.scrollContainer();
    this.scroller = scrollEl ? new DragScroller(scrollEl) : null;
    this.scrollBlockDoc = card.ownerDocument;
    this.scrollBlockDoc.addEventListener("touchmove", this.blockTouchScroll, { passive: false });
    this.positionGhost(x, y);
  }
  positionGhost(x, y) {
    var _a;
    (_a = this.ghost) == null ? void 0 : _a.setCssStyles({ left: `${x - this.ghostOffsetX}px`, top: `${y - this.ghostOffsetY}px` });
  }
  updateIndicator(x, y) {
    var _a;
    const { cell, card } = this.hitTest(x, y);
    if (cell !== this.lastTarget.cell) {
      (_a = this.lastTarget.cell) == null ? void 0 : _a.removeClass("is-drop-target");
      cell == null ? void 0 : cell.addClass("is-drop-target");
    }
    if (card !== this.lastTarget.card) {
      this.clearCardMarks(this.lastTarget.card);
    }
    if (card) {
      const before = this.inTopHalf(card, y);
      card.toggleClass("is-reorder-before", before);
      card.toggleClass("is-reorder-after", !before);
    }
    this.lastTarget = { cell, card };
  }
  resolveTarget(x, y) {
    const { cell, card, onSelf } = this.hitTest(x, y);
    if (onSelf || !cell) return null;
    const columnName = cell.getAttribute("data-bpp-col");
    if (columnName === null) return null;
    const laneKey = cell.getAttribute("data-bpp-lane");
    let beforeRowId = null;
    if (card) {
      const before = this.inTopHalf(card, y);
      if (before) beforeRowId = card.getAttribute("data-bpp-row");
      else {
        const next = card.nextElementSibling;
        beforeRowId = (next == null ? void 0 : next.instanceOf(HTMLElement)) ? next.getAttribute("data-bpp-row") : null;
      }
    }
    return { columnName, laneKey, beforeRowId };
  }
  /** Find the column cell and (optionally) the card under a viewport point. The
   * ghost is `pointer-events: none`, so it never occludes the hit-test. */
  hitTest(x, y) {
    var _a;
    const doc = (_a = this.activeCard) == null ? void 0 : _a.ownerDocument;
    const el = doc == null ? void 0 : doc.elementFromPoint(x, y);
    if (!(el == null ? void 0 : el.instanceOf(HTMLElement))) return { cell: null, card: null, onSelf: false };
    const cell = el.closest("[data-bpp-col]");
    let card = el.closest("[data-bpp-row]");
    const onSelf = card !== null && card.getAttribute("data-bpp-row") === this.activeRowId;
    if (onSelf) card = null;
    return { cell, card, onSelf };
  }
  inTopHalf(el, y) {
    const rect = el.getBoundingClientRect();
    return y < rect.top + rect.height / 2;
  }
  clearCardMarks(card) {
    card == null ? void 0 : card.removeClass("is-reorder-before");
    card == null ? void 0 : card.removeClass("is-reorder-after");
  }
  /** Remove all visual drag state (ghost, indicators, capture) but leave the
   * active-pointer bookkeeping for `reset()` to clear. */
  finish(_committed) {
    var _a, _b, _c, _d, _e, _f;
    (_a = this.ghost) == null ? void 0 : _a.remove();
    this.ghost = null;
    (_b = this.scroller) == null ? void 0 : _b.stop();
    this.scroller = null;
    if (this.scrollBlockDoc) {
      this.scrollBlockDoc.removeEventListener("touchmove", this.blockTouchScroll);
      this.scrollBlockDoc = null;
    }
    (_c = this.lastTarget.cell) == null ? void 0 : _c.removeClass("is-drop-target");
    this.clearCardMarks(this.lastTarget.card);
    this.lastTarget = { cell: null, card: null };
    const card = this.activeCard;
    if (card) {
      card.removeClass("is-touch-dragging");
      if (this.pointerId !== -1 && ((_d = card.hasPointerCapture) == null ? void 0 : _d.call(card, this.pointerId))) {
        card.releasePointerCapture(this.pointerId);
      }
    }
    if (this.armed) (_f = (_e = this.opts).onEnd) == null ? void 0 : _f.call(_e);
    this.armed = false;
  }
  cancelTimer() {
    var _a;
    const win = (_a = this.activeCard) == null ? void 0 : _a.ownerDocument.defaultView;
    if (this.timer !== null && win) win.clearTimeout(this.timer);
    this.timer = null;
  }
  /** Full teardown after a completed or cancelled gesture. */
  reset() {
    var _a;
    this.cancelTimer();
    this.finish(false);
    (_a = this.cleanupListeners) == null ? void 0 : _a.call(this);
    this.cleanupListeners = null;
    this.activeCard = null;
    this.activeRowId = "";
    this.pointerId = -1;
  }
};

// src/views/kanbanBoard.ts
var SORT_OPTIONS = [
  { value: "manual", label: "Manual \u2014 drag to reorder" },
  { value: "name-asc", label: "Name \u2191" },
  { value: "name-desc", label: "Name \u2193" },
  { value: "due-asc", label: "Due date" },
  { value: "priority-desc", label: "Priority" },
  { value: "mtime-desc", label: "Recently changed" }
];
var KanbanBoard = class {
  constructor(plugin, host) {
    this.plugin = plugin;
    this.host = host;
    /** The snapshot the current DOM was rendered from — read by interaction handlers
     * (search text, hover source) so they act against what the user is looking at. */
    this.input = {
      revision: 0,
      rows: [],
      formulas: {},
      searchQuery: "",
      showControls: true,
      groupBy: "status",
      swimlaneProp: "",
      hoverSource: ""
    };
    /** The currently visible (filtered) rows, captured for the bulk-edit action. */
    this.lastVisibleRows = [];
    /** TRUE column membership — resolved (base/filter-scoped) rows grouped by value,
     * ignoring the transient quick-search. Drives WIP badges/enforcement, per-column
     * roll-ups, and the column-rename target set. */
    this.lastColumnRows = /* @__PURE__ */ new Map();
    /** The rows AS DISPLAYED per column (search-filtered, in the active sort order) —
     * the basis for a manual drag-to-reorder, which reads the shown rank order. */
    this.lastDisplayColumns = /* @__PURE__ */ new Map();
    /** Cards selected via modifier-click, by row id. Dragging any selected card moves
     * the whole set; the selection bar acts on it in bulk. */
    this.selected = /* @__PURE__ */ new Set();
    /** Parent cards whose nested subtask list is expanded (by row id). Session-scoped —
     * lives for the life of the board (reset when the view closes). */
    this.expanded = /* @__PURE__ */ new Set();
    /** Rows indexed by lower-cased basename, rebuilt each render — resolves dependency
     * links for the Blocked badge. */
    this.rowsByName = /* @__PURE__ */ new Map();
    /** Children indexed by lower-cased parent basename (O(rows) per render), so a card's
     * subtasks are an O(1) lookup instead of a per-card rescan. Empty when subtasks off. */
    this.childrenIndex = /* @__PURE__ */ new Map();
    /** Touch drag layer (pointer-based), rebuilt each render. Mouse keeps HTML5 DnD. */
    this.touch = null;
    /** The swimlane keys shown in the last render, in display order — the target set
     * for the card menu's "Move to lane" items. Empty on a flat board. */
    this.lastLaneKeys = [];
    /** Satisfies Obsidian's HoverParent so card hover can drive the core Page Preview
     * popover (the "hover-link" trigger in renderCard). */
    this.hoverPopover = null;
    /** True while a card is being dragged — suppresses the hover preview so its popover
     * can't sit on top of the card and swallow the drag. */
    this.cardDragActive = false;
    /** Edge auto-scroll driver for mouse (HTML5) drags over the board. */
    this.boardScroller = null;
  }
  /** The visible (search-filtered) rows of the last render — the standalone toolbar's
   * export builders read this at click time. */
  get visibleRows() {
    return this.lastVisibleRows;
  }
  /** The rows-as-displayed per column of the last render, for the "copy board" export. */
  get displayColumns() {
    return this.lastDisplayColumns;
  }
  // ---- settings-derived getters (board reads settings directly) --------------
  /** The active swimlane property (or ""), sourced from the rendered snapshot so an
   * interaction handler agrees with what was painted — the host's input, not a live
   * settings read (the standalone's input already carries the degenerate-lane guard; the
   * Bases host sends ""). */
  get swimlaneProp() {
    return this.input.swimlaneProp;
  }
  /** The active group-by, from the rendered snapshot (standalone: settings.kanbanGroupBy;
   * Bases: the base's resolved key). Keys the per-group sort / hide-done settings. */
  get groupByProp() {
    return this.input.groupBy || "status";
  }
  get rankProp() {
    return this.plugin.settings.kanbanRankProp || "rank";
  }
  /** Manual drag-to-reorder is live in the hand-order sort — "manual" (the default) or
   * the legacy "rank" alias — but not while a name/due/priority sort governs the order. */
  get reorderEnabled() {
    return this.sortBy === "manual" || this.sortBy === "rank";
  }
  get sortBy() {
    const v = this.plugin.settings.kanbanSortBy[this.groupByProp];
    return SORT_OPTIONS.some((o) => o.value === v) ? v : "manual";
  }
  get hideDoneColumn() {
    return this.plugin.settings.kanbanHideDone[this.groupByProp] === true;
  }
  // ---- host capabilities (all true for the standalone; a Bases host may restrict) ----
  /** The group-by is a writable `note.*` property. False → read-only board: no card drag,
   * no cross-column move, no column add/remove/rename (a `file.*`/`formula.*` group-by). */
  get canWrite() {
    return this.host.capabilities.canWriteGroupBy;
  }
  /** Modifier-click multi-select + the bulk selection bar are available. */
  get canMultiSelect() {
    return this.host.capabilities.canMultiSelect;
  }
  /** The column-chrome surface (add/remove/rename/WIP/collapse/column-sets) is offered. */
  get canColumnChrome() {
    return this.host.capabilities.canColumnChrome;
  }
  /** The cards are checkbox lines (task rows), not whole notes. */
  get isTaskBoard() {
    if (this.input.rows.some((r) => isTaskRow(r.id))) return true;
    const s = this.plugin.settings;
    return this.input.showControls && s.isPro && s.rowSource === "tasks";
  }
  /** Open the plugin's settings tab — the empty-state "Choose another property" CTA. */
  openSettings() {
    var _a, _b;
    (_a = this.plugin.app.setting) == null ? void 0 : _a.open();
    (_b = this.plugin.app.setting) == null ? void 0 : _b.openTabById(this.plugin.manifest.id);
  }
  /** Un-hide the Done column (the empty-state "Show done" action). Presentational. */
  async showDone() {
    delete this.plugin.settings.kanbanHideDone[this.groupByProp];
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
  }
  /** Tear down any open Page Preview popover this board owns (on mousedown / dragstart),
   * so it can't block a drag. */
  dismissCardHover() {
    var _a;
    const hp = this.hoverPopover;
    if (hp) {
      (_a = hp.hoverEl) == null ? void 0 : _a.remove();
      this.hoverPopover = null;
    }
  }
  // ---- render ---------------------------------------------------------------
  /**
   * Render the board into the host container from the given snapshot. The host has
   * already painted its toolbar into the same container; this appends the board grid
   * (and, when cards are selected, the selection bar) after it.
   */
  render(input) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    this.input = input;
    if (this.selected.size > 0) {
      const live = new Set(input.rows.map((r) => r.id));
      for (const id of [...this.selected]) if (!live.has(id)) this.selected.delete(id);
    }
    const groupBy = input.groupBy || "status";
    const container = this.host.containerEl;
    const extraColumns = (_a = this.plugin.settings.kanbanExtraColumns[groupBy]) != null ? _a : [];
    const model = buildBoardModel(input.rows, {
      groupBy,
      search: input.searchQuery,
      hideColumn: this.hideDoneColumn ? this.plugin.settings.kanbanDoneValue : "",
      sortBy: this.sortBy,
      rankProp: this.rankProp,
      extraColumns,
      columnOrder: (_b = this.plugin.settings.kanbanColumnOrder[groupBy]) != null ? _b : []
    });
    const columns = model.columns;
    const dependsOn = this.plugin.settings.kanbanDependsProp.trim();
    const subtasksOn = this.plugin.settings.kanbanSubtasksProp.trim();
    this.rowsByName = dependsOn ? indexByName(input.rows) : /* @__PURE__ */ new Map();
    this.childrenIndex = subtasksOn ? indexChildren(input.rows, subtasksOn) : /* @__PURE__ */ new Map();
    this.lastVisibleRows = model.visibleRows;
    this.lastDisplayColumns = model.displayColumns;
    this.lastColumnRows = model.trueMembership;
    const columnRows = model.trueMembership;
    const orderedNames = model.orderedNames;
    const colored = this.plugin.settings.kanbanColorColumns;
    const swimProp = input.swimlaneProp;
    const board = container.createDiv({ cls: "bpp-kanban-board" });
    if (colored) board.addClass("is-colored");
    if (swimProp) board.addClass("is-swimlaned");
    this.wireBoardAutoScroll(board);
    (_c = this.touch) == null ? void 0 : _c.destroy();
    this.touch = this.makeTouchController(board, groupBy, swimProp);
    const rowById = new Map(input.rows.map((row) => [row.id, row]));
    const noRows = input.rows.length === 0 ? (_e = (_d = this.host).emptyBoardMessage) == null ? void 0 : _e.call(_d) : null;
    if (noRows) {
      renderEmptyState(board, noRows);
      return;
    }
    if (columns.length === 0) {
      if (input.searchQuery || this.hideDoneColumn) {
        const actions = [];
        if (input.searchQuery) {
          actions.push({ label: "Clear search", onClick: () => this.host.setSearch("") });
        }
        if (this.hideDoneColumn) {
          actions.push({ label: "Show done", onClick: () => void this.showDone() });
        }
        renderEmptyState(board, {
          title: "No cards match",
          body: "No cards match the current filters.",
          actions
        });
        if (!input.searchQuery) this.renderAddColumnTile(board, groupBy);
      } else if ((_g = (_f = this.host).emptyBoardMessage) == null ? void 0 : _g.call(_f)) {
        renderEmptyState(board, this.host.emptyBoardMessage());
        this.renderAddColumnTile(board, groupBy);
      } else {
        renderEmptyState(board, {
          title: "Start here",
          body: `Power Pack groups your notes by the "${groupBy}" property. Add "${groupBy}: To Do" to a note's frontmatter, or add a column below to begin.`,
          actions: [{ label: "Choose another property", onClick: () => this.openSettings() }]
        });
        this.renderAddColumnTile(board, groupBy);
      }
      return;
    }
    const cardFormula = this.plugin.settings.isPro ? this.plugin.settings.cardFormula.trim() : "";
    const metaFields = this.plugin.settings.kanbanCardFields;
    const today = todayIso();
    const dueProps = /* @__PURE__ */ new Set(["due", this.plugin.settings.calendarDateProp || "due"]);
    const cardCtx = {
      groupBy,
      orderedNames,
      metaFields,
      cardFormula,
      today,
      dueProps,
      reorderEnabled: this.reorderEnabled,
      laneKey: null
    };
    if (swimProp) {
      const bandOpts = { groupBy, swimProp, extraColumns, colored, cardCtx };
      if (this.plugin.settings.kanbanSwimlaneLayout === "columns") {
        board.addClass("is-nested");
        this.renderNestedBoard(board, input.rows, columns, columnRows, bandOpts);
      } else {
        this.renderSwimlaneBoard(board, input.rows, columns, columnRows, bandOpts);
      }
      this.renderSelectionBar(container, groupBy, orderedNames);
      return;
    }
    for (const column of columns) {
      const col = board.createDiv({ cls: "bpp-kanban-column" });
      col.setAttr("data-bpp-col", column.name);
      const trueCount = ((_h = columnRows.get(column.name)) != null ? _h : []).length;
      const wipLimit = limitFor(this.plugin.settings.kanbanWipLimits, column.name);
      const overWip = isOverWip(trueCount, wipLimit);
      col.setAttr("role", "group");
      col.setAttr(
        "aria-label",
        `Column ${column.name}, ${trueCount} card${trueCount === 1 ? "" : "s"}` + (column.rows.length !== trueCount ? `, ${column.rows.length} shown` : "") + (overWip ? ", over WIP limit" : "")
      );
      if (colored) col.setCssProps({ "--bpp-col-hue": this.columnHueFor(column.name) });
      this.wireColumnDrop(col, column.name, groupBy, rowById, orderedNames);
      const colHead = col.createDiv({ cls: "bpp-kanban-column-head" });
      this.makeColumnDraggable(col, colHead, column.name);
      const removable = column.rows.length === 0 && extraColumns.includes(column.name);
      colHead.addEventListener(
        "contextmenu",
        (evt) => this.openColumnMenu(evt, column.name, groupBy, removable, orderedNames)
      );
      if (overWip) col.addClass("is-over-wip");
      const collapsed = this.plugin.settings.kanbanCollapsedColumns[column.name] === true;
      if (collapsed) col.addClass("is-collapsed");
      const collapseBtn = colHead.createEl("button", {
        cls: "bpp-col-collapse clickable-icon",
        attr: {
          "aria-label": `${collapsed ? "Expand" : "Collapse"} column ${column.name}`,
          "aria-expanded": String(!collapsed),
          title: collapsed ? "Expand column" : "Collapse column"
        }
      });
      collapseBtn.createSpan({ text: collapsed ? "\u25B8" : "\u25BE", attr: { "aria-hidden": "true" } });
      collapseBtn.addEventListener("click", (evt) => {
        evt.stopPropagation();
        void this.toggleColumnCollapse(column.name);
      });
      const colLabel = colHead.createDiv({ cls: "bpp-kanban-column-label" });
      const nameSpan = colLabel.createSpan({ cls: "bpp-kanban-column-name", text: column.name, attr: { title: column.name } });
      nameSpan.addEventListener("dblclick", (evt) => {
        evt.stopPropagation();
        this.beginColumnRename(nameSpan, column.name, groupBy);
      });
      const count2 = colLabel.createSpan({
        cls: "bpp-count",
        text: formatWipCount(trueCount, wipLimit)
      });
      if (wipLimit !== null) {
        count2.addClass("has-wip");
        count2.setAttr(
          "title",
          `${trueCount} of ${wipLimit} (WIP limit)` + (column.rows.length !== trueCount ? ` \xB7 ${column.rows.length} shown` : "")
        );
      } else if (column.rows.length !== trueCount) {
        count2.setAttr("title", `${column.rows.length} shown \xB7 ${trueCount} total`);
      }
      const actions = colHead.createDiv({ cls: "bpp-column-actions" });
      if (this.canWrite) {
        const addButton = actions.createEl("button", {
          cls: "bpp-column-add",
          text: "+",
          attr: { "aria-label": `Add note to ${column.name}` }
        });
        addButton.addEventListener("click", (e) => this.addCardFlow(column.name, groupBy, e));
      }
      addOverflowButton(
        actions,
        `column ${column.name}`,
        (a) => this.openColumnMenu(a, column.name, groupBy, removable, orderedNames)
      );
      if (this.canColumnChrome && column.rows.length === 0 && extraColumns.includes(column.name)) {
        const removeButton = actions.createEl("button", {
          cls: "bpp-column-remove clickable-icon",
          text: "\xD7",
          attr: { "aria-label": `Remove column ${column.name}` }
        });
        removeButton.addEventListener("click", () => void this.removeExtraColumn(groupBy, column.name));
      }
      if (collapsed) continue;
      if (this.plugin.settings.isPro && this.plugin.settings.rollups.length > 0) {
        const chips = col.createDiv({ cls: "bpp-col-rollups" });
        for (const rollup of this.plugin.settings.rollups) {
          chips.createSpan({
            cls: "bpp-col-rollup",
            text: `${rollup.label || rollup.aggregation}: ${computeRollup(rollup, (_i = columnRows.get(column.name)) != null ? _i : [])}`
          });
        }
      }
      for (const row of column.rows) this.renderCard(col, row, column.name, cardCtx);
    }
    if (!input.searchQuery) this.renderAddColumnTile(board, groupBy);
    this.renderSelectionBar(container, groupBy, orderedNames);
  }
  /**
   * Render one card into a column/cell. Extracted from the flat board loop so the
   * swimlane board renders cards through the exact same path — no divergent second copy
   * of the chip/edit/drag/selection wiring. `ctx.laneKey` is null on the flat board and
   * the lane value in a swimlane cell.
   */
  renderCard(container, row, columnName, ctx) {
    var _a, _b;
    const card = container.createDiv({ cls: "bpp-card" });
    card.setAttr("data-bpp-row", row.id);
    if (this.selected.has(row.id)) card.addClass("is-selected");
    applyColorRule(this.plugin, card, row);
    if (this.canWrite) card.draggable = true;
    const coverSrc = coverImageSrc(this.host.rowEnv, row, this.plugin.settings.kanbanCardImageProp);
    if (coverSrc) {
      card.addClass("has-cover");
      card.createEl("img", {
        cls: "bpp-card-cover",
        attr: { src: coverSrc, alt: "", loading: "lazy", draggable: "false" }
      });
    }
    const openMenu = (a) => this.openCardMenu(a, row, ctx.groupBy, ctx.orderedNames, columnName, ctx.laneKey);
    const head = card.createDiv({ cls: "bpp-card-head" });
    const titleEl = head.createDiv({ cls: "bpp-card-title", text: row.name });
    const avatarProp = this.plugin.settings.kanbanCardAvatarProp.trim();
    if (avatarProp) {
      const av = avatarFor(row.scope.get(avatarProp));
      if (av) {
        const chip = head.createSpan({ cls: "bpp-card-avatar", text: av.initials });
        chip.setCssProps({ "--bpp-avatar-hue": String(av.hue) });
        chip.setAttr("title", `${avatarProp}: ${toStr(row.scope.get(avatarProp))}`);
        chip.setAttr("aria-label", `${avatarProp} ${toStr(row.scope.get(avatarProp))}`);
      }
    }
    const renameBtn = head.createEl("button", {
      cls: "bpp-card-rename clickable-icon",
      attr: { "aria-label": `Rename ${row.name}`, title: "Rename note" }
    });
    renameBtn.createSpan({ text: "\u270E", attr: { "aria-hidden": "true" } });
    renameBtn.addEventListener("click", (evt) => {
      evt.stopPropagation();
      this.beginTitleRename(card, titleEl, row);
    });
    addOverflowButton(head, row.name, openMenu);
    const isDone = isRowDone(row, ctx.groupBy, this.plugin.settings.kanbanDoneValue);
    for (const field of ctx.metaFields) {
      const display = formatCardField(row, field);
      if (display === null) continue;
      this.renderEditableField(card, row, field, display, {
        today: ctx.today,
        dueState: ctx.dueProps.has(field) && !isDone
      });
    }
    if (ctx.cardFormula) {
      const val = evaluateSafe(ctx.cardFormula, row.scope);
      if (val !== null && toStr(val) !== "") {
        card.createDiv({ cls: "bpp-card-meta bpp-card-meta-premium", text: toStr(val) });
      }
    }
    const progressProp = this.plugin.settings.kanbanCardProgressProp.trim();
    if (progressProp) {
      const pct = progressPercent(row.scope.get(progressProp), this.plugin.settings.kanbanCardProgressMax);
      if (pct !== null) {
        const track = card.createDiv({
          cls: "bpp-card-progress",
          attr: {
            role: "progressbar",
            "aria-valuenow": String(pct),
            "aria-valuemin": "0",
            "aria-valuemax": "100",
            title: `${progressProp}: ${pct}%`
          }
        });
        track.createDiv({ cls: "bpp-card-progress-bar" }).setCssProps({ "--bpp-progress": `${pct}%` });
      }
    }
    const doneOf = (r) => isRowDone(r, ctx.groupBy, this.plugin.settings.kanbanDoneValue);
    const dependsProp = this.plugin.settings.kanbanDependsProp.trim();
    if (dependsProp) {
      const blockers = computeBlockers(row, dependsProp, this.rowsByName, doneOf);
      if (blockers.length > 0) {
        const names = blockers.map((b) => b.name).join(", ");
        const badge = card.createDiv({ cls: "bpp-card-blocked" });
        badge.createSpan({ cls: "bpp-card-blocked-icon", text: "\u26D4", attr: { "aria-hidden": "true" } });
        badge.createSpan({ text: `Blocked by ${blockers.length}` });
        badge.setAttr("title", `Blocked by: ${names}`);
        badge.setAttr("aria-label", `Blocked by ${names}`);
      }
    }
    const subtasksProp = this.plugin.settings.kanbanSubtasksProp.trim();
    if (subtasksProp) {
      const children = ((_a = this.childrenIndex.get(row.name.toLowerCase())) != null ? _a : []).filter((c) => c.id !== row.id);
      if (children.length > 0) {
        const stats = childStats(children, doneOf);
        const open = this.expanded.has(row.id);
        const bar = card.createDiv({ cls: "bpp-card-subtasks" });
        bar.addEventListener("click", (evt) => evt.stopPropagation());
        const toggle = bar.createEl("button", {
          cls: "bpp-card-subtasks-toggle clickable-icon",
          attr: { "aria-expanded": String(open), "aria-label": `${open ? "Collapse" : "Expand"} subtasks` }
        });
        toggle.createSpan({ text: open ? "\u25BE" : "\u25B8", attr: { "aria-hidden": "true" } });
        bar.createSpan({ cls: "bpp-card-subtasks-count", text: `${stats.done}/${stats.total} subtasks` });
        toggle.addEventListener("click", (evt) => {
          evt.stopPropagation();
          if (open) this.expanded.delete(row.id);
          else this.expanded.add(row.id);
          this.host.requestRender();
        });
        if (open) {
          const list = card.createDiv({ cls: "bpp-card-children" });
          for (const child of children) {
            const item = list.createDiv({ cls: "bpp-card-child" });
            if (doneOf(child)) item.addClass("is-done");
            item.createSpan({ cls: "bpp-card-child-name", text: child.name });
            const status = toStr(child.scope.get(ctx.groupBy));
            if (status) item.createSpan({ cls: "bpp-card-child-status", text: status });
            item.setAttr("title", `Open ${child.name}`);
            item.addEventListener("click", (evt) => {
              evt.stopPropagation();
              openRow(this.host.rowEnv, child);
            });
          }
        }
      }
    }
    card.addEventListener("dragstart", (event) => {
      var _a2, _b2;
      card.addClass("is-dragging");
      this.cardDragActive = true;
      this.dismissCardHover();
      this.host.beginInteraction();
      (_a2 = event.dataTransfer) == null ? void 0 : _a2.setData("text/plain", row.id);
      (_b2 = event.dataTransfer) == null ? void 0 : _b2.setData(DND_ROW, row.id);
      if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
    });
    card.addEventListener("dragend", () => {
      var _a2;
      card.removeClass("is-dragging");
      this.cardDragActive = false;
      (_a2 = this.boardScroller) == null ? void 0 : _a2.stop();
      this.host.endInteraction();
    });
    if (ctx.reorderEnabled && this.canWrite) this.wireCardReorder(card, row, columnName, ctx.groupBy, ctx.laneKey);
    card.addEventListener("click", (evt) => {
      if (this.canMultiSelect && (evt.ctrlKey || evt.metaKey || evt.shiftKey)) {
        evt.preventDefault();
        this.toggleSelect(row.id);
      } else {
        this.openCardDefault(row);
      }
    });
    makeItemAccessible(card, row.name, () => this.openCardDefault(row), openMenu);
    card.addEventListener("contextmenu", (evt) => openMenu(evt));
    card.addEventListener("keydown", (evt) => {
      if (evt.target === card && evt.key === "F2") {
        evt.preventDefault();
        this.beginTitleRename(card, titleEl, row);
      }
    });
    card.addEventListener("mousedown", () => this.dismissCardHover());
    card.addEventListener("mouseover", (event) => {
      if (this.cardDragActive) return;
      this.plugin.app.workspace.trigger("hover-link", {
        event,
        source: this.input.hoverSource,
        hoverParent: this,
        targetEl: card,
        linktext: notePathOf(row.id),
        sourcePath: notePathOf(row.id)
      });
    });
    if (this.canWrite) (_b = this.touch) == null ? void 0 : _b.attach(card, row.id);
  }
  /**
   * Rename a card's note in place: swap the title for an input, commit on Enter/blur via
   * `fileFor` + `fileManager.renameFile`, Escape cancels. Background re-renders are held
   * during the edit (beginInteraction) so a vault change can't yank the input.
   */
  beginTitleRename(card, titleEl, row) {
    const file = fileFor(this.host.rowEnv, row);
    if (!file) return;
    const original = file.basename;
    card.draggable = false;
    titleEl.empty();
    titleEl.addClass("is-editing");
    const input = titleEl.createEl("input", { cls: "bpp-inline-edit bpp-title-edit", type: "text" });
    input.value = original;
    input.focus();
    input.select();
    this.host.beginInteraction();
    let settled = false;
    const finish = () => {
      this.host.endInteraction();
      card.draggable = this.canWrite;
    };
    const commit = async () => {
      var _a;
      if (settled) return;
      settled = true;
      const next = input.value.trim();
      finish();
      if (!next || next === original) {
        this.host.requestRender();
        return;
      }
      const parent = ((_a = file.parent) == null ? void 0 : _a.path) ? `${file.parent.path}/` : "";
      const target = (0, import_obsidian6.normalizePath)(`${parent}${next}.${file.extension}`);
      try {
        await this.plugin.app.fileManager.renameFile(file, target);
        this.plugin.invalidateSnapshot();
      } catch (error) {
        new import_obsidian6.Notice(`Rename failed: ${String(error)}`);
      }
      this.host.requestRender();
    };
    input.addEventListener("click", (event) => event.stopPropagation());
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        void commit();
      } else if (event.key === "Escape") {
        event.preventDefault();
        settled = true;
        finish();
        this.host.requestRender();
      }
    });
    input.addEventListener("blur", () => void commit());
  }
  renderAddColumnTile(board, groupBy) {
    if (!this.canColumnChrome) return;
    const tile = board.createDiv({ cls: "bpp-kanban-column bpp-kanban-add-column" });
    const form = tile.createDiv({ cls: "bpp-add-column-form" });
    const input = form.createEl("input", {
      type: "text",
      cls: "bpp-lite-input",
      placeholder: "New column\u2026",
      attr: { "aria-label": `Add a new "${groupBy}" column` }
    });
    const button = form.createEl("button", { cls: "bpp-add-column-btn", text: "+ Add column" });
    const commit = () => {
      const name = input.value.trim();
      if (!name) return;
      void this.addExtraColumn(groupBy, name);
    };
    button.addEventListener("click", commit);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        commit();
      }
    });
  }
  /**
   * Rename a column in place: swap the header label for an input, then route the
   * committed value through {@link applyColumnRename}. Escape cancels. Used by the header
   * double-click and the column menu.
   */
  beginColumnRename(labelSpan, columnName, groupBy) {
    if (!this.canColumnChrome) return;
    const dragEl = labelSpan.closest('[draggable="true"]');
    if (dragEl) dragEl.draggable = false;
    labelSpan.empty();
    labelSpan.addClass("is-editing");
    const input = labelSpan.createEl("input", { cls: "bpp-inline-edit bpp-col-title-edit", type: "text" });
    input.value = columnName;
    input.focus();
    input.select();
    this.host.beginInteraction();
    let settled = false;
    const commit = async () => {
      if (settled) return;
      settled = true;
      const next = input.value.trim();
      this.host.endInteraction();
      this.host.requestRender();
      if (next && next !== columnName) this.applyColumnRename(groupBy, columnName, next);
    };
    input.addEventListener("click", (event) => event.stopPropagation());
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        void commit();
      } else if (event.key === "Escape") {
        event.preventDefault();
        settled = true;
        this.host.endInteraction();
        this.host.requestRender();
      }
    });
    input.addEventListener("blur", () => void commit());
  }
  /**
   * A card metadata line the user can click to edit the underlying frontmatter. Known
   * field shapes render as semantic chips; anything else keeps the plain line. Every
   * variant shares the same click-to-edit wiring.
   */
  renderEditableField(card, row, field, display, ctx) {
    if (this.isComputedField(this.input.formulas, field, row)) {
      this.renderFieldContent(card.createDiv({ cls: "bpp-card-meta" }), row, field, display, ctx);
      return;
    }
    const line = card.createDiv({ cls: "bpp-card-meta bpp-card-meta-editable" });
    this.renderFieldContent(line, row, field, display, ctx);
    line.setAttr("title", "Click to edit");
    line.addEventListener("click", (event) => {
      event.stopPropagation();
      this.beginInlineEdit(card, line, row, field);
    });
  }
  renderFieldContent(line, row, field, display, ctx) {
    const value = row.scope.get(field);
    const isoKey = value instanceof Date || /^\d{4}-\d{2}-\d{2}/.test(toStr(value)) ? toIsoDateKey(value) : null;
    if (isoKey) {
      const status = ctx.dueState ? dueStatus(isoKey, ctx.today) : null;
      const chip = line.createSpan({ cls: "bpp-chip bpp-chip-date" });
      if (status === "overdue") chip.addClass("is-overdue");
      else if (status === "soon") chip.addClass("is-soon");
      chip.createSpan({ cls: "bpp-chip-key", text: field });
      chip.createSpan({ text: display });
      if (status) {
        chip.createSpan({ cls: "bpp-sr-only", text: status === "overdue" ? " (overdue)" : " (due soon)" });
      }
      return;
    }
    if (field === "priority") {
      const cls = priorityClass(value);
      const chip = line.createSpan({ cls: "bpp-chip bpp-chip-priority" });
      if (cls) chip.addClass(cls);
      else {
        chip.addClass("is-hue");
        chip.setCssProps({ "--bpp-col-hue": String(columnHue(display)) });
      }
      chip.createSpan({ cls: "bpp-chip-key", text: field });
      chip.createSpan({ text: display });
      return;
    }
    if (field === "tags" || field === "tag" || field === "file.tags") {
      const parts = Array.isArray(value) ? value.map((v) => toStr(v)).filter(Boolean) : display.split(",").map((s) => s.trim()).filter(Boolean);
      for (const part of parts) {
        const chip = line.createSpan({ cls: "bpp-chip bpp-chip-tag is-clickable", text: part });
        chip.setAttr("title", `Filter board by "${part}"`);
        chip.setAttr("role", "button");
        chip.setAttr("tabindex", "0");
        const filter = (evt) => {
          evt.stopPropagation();
          this.host.setSearch(part);
        };
        chip.addEventListener("click", filter);
        chip.addEventListener("keydown", (evt) => {
          if (evt.key === "Enter" || evt.key === " ") {
            evt.preventDefault();
            filter(evt);
          }
        });
      }
      if (parts.length > 0) return;
    }
    line.createSpan({ cls: "bpp-card-meta-key", text: `${field}:` });
    line.createSpan({ cls: "bpp-card-meta-val", text: display });
  }
  /** Swap a metadata line for an input, committing the parsed value on Enter/blur. */
  beginInlineEdit(card, line, row, field) {
    const previous = row.scope.get(field);
    card.draggable = false;
    line.empty();
    line.removeClass("bpp-card-meta-editable");
    const dateProps = new Set(
      [
        "due",
        this.plugin.settings.calendarDateProp,
        this.plugin.settings.ganttStartProp,
        this.plugin.settings.ganttEndProp
      ].filter(Boolean)
    );
    const prevStr = toStr(previous).trim();
    const isBareDate = /^\d{4}-\d{2}-\d{2}$/.test(prevStr) && toIsoDateKey(prevStr) !== null;
    const useDate = isBareDate || prevStr === "" && dateProps.has(field);
    const input = line.createEl("input", { cls: "bpp-inline-edit", type: useDate ? "date" : "text" });
    input.value = useDate ? prevStr : formatFieldForEdit(previous);
    const initialValue = input.value;
    input.focus();
    if (input.type === "text") input.select();
    this.host.beginInteraction();
    let settled = false;
    const commit = async () => {
      if (settled) return;
      settled = true;
      this.host.endInteraction();
      if (input.value === initialValue) {
        this.host.requestRender();
        return;
      }
      const { value, remove } = coerceFieldInput(field, input.value, previous);
      await writeRowFields(this.plugin, row, [{ key: field, value, remove }], { formulas: this.input.formulas, label: `Edit "${field}"` });
      this.host.requestRender();
    };
    input.addEventListener("click", (event) => event.stopPropagation());
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        void commit();
      } else if (event.key === "Escape") {
        event.preventDefault();
        settled = true;
        this.host.endInteraction();
        this.host.requestRender();
      }
    });
    input.addEventListener("blur", () => void commit());
  }
  columnHueFor(name) {
    var _a;
    return (_a = this.plugin.settings.kanbanColorOverrides[name]) != null ? _a : String(columnHue(name));
  }
  // ---- context menus --------------------------------------------------------
  /** Open a note in the floating editor (a real editor over the board). */
  openFloating(row) {
    const file = fileFor(this.host.rowEnv, row);
    if (!file) return;
    new FloatingEditModal(this.plugin.app, file).open();
  }
  /** What a plain card click does — a tab (default) or the floating editor. */
  openCardDefault(row) {
    if (this.plugin.settings.kanbanCardClickAction === "floating") this.openFloating(row);
    else openRow(this.host.rowEnv, row);
  }
  openCardMenu(anchor, row, groupBy, columns, columnName = "", laneKey = null) {
    if (isMouseAnchor(anchor)) anchor.preventDefault();
    const menu = new import_obsidian6.Menu();
    const after = () => this.host.requestRender();
    menu.addItem(
      (i) => i.setTitle("Open in floating editor").setIcon("edit").onClick(() => this.openFloating(row))
    );
    menu.addSeparator();
    if (this.reorderEnabled && columnName && this.canWrite) {
      menu.addItem(
        (i) => i.setTitle("Move up in column").setIcon("arrow-up").onClick(() => void this.moveCardWithinColumn(row, groupBy, columnName, laneKey, -1))
      );
      menu.addItem(
        (i) => i.setTitle("Move down in column").setIcon("arrow-down").onClick(() => void this.moveCardWithinColumn(row, groupBy, columnName, laneKey, 1))
      );
      menu.addSeparator();
    }
    const current = toStr(row.scope.get(groupBy));
    const others = columns.filter((c) => c !== current);
    if (others.length > 0 && this.canWrite) {
      for (const col of others) {
        menu.addItem(
          (i) => i.setTitle(`Move to "${col}"`).setIcon("arrow-right").onClick(() => void this.moveRowToColumn(row, groupBy, col))
        );
      }
      menu.addSeparator();
    }
    const swimProp = this.swimlaneProp;
    if (swimProp && laneKey !== null && this.canWrite) {
      const otherLanes = this.lastLaneKeys.filter((l) => l !== laneKey);
      if (otherLanes.length > 0) {
        const col = toStr(row.scope.get(groupBy));
        for (const lane of otherLanes) {
          menu.addItem(
            (i) => i.setTitle(`Move to lane "${lane === SWIMLANE_EMPTY ? "(empty)" : lane}"`).setIcon("move-vertical").onClick(() => void this.moveRowToColumn(row, groupBy, col, swimProp, lane))
          );
        }
        menu.addSeparator();
      }
    }
    addCommonRowMenuItems(this.host.rowEnv, menu, row, this.plugin.settings.kanbanCardFields, after, this.input.formulas);
    showMenuAtAnchor(menu, anchor);
  }
  /** Nudge a card one slot up (-1) or down (+1) within its cell's hand-order — the
   * keyboard/touch equivalent of dragging it between its neighbours. */
  async moveCardWithinColumn(row, groupBy, columnName, laneKey, dir) {
    const laneProp = laneKey === null ? null : this.swimlaneProp || null;
    const group = groupBy || "status";
    const rankProp = this.rankProp;
    const cell = this.input.rows.filter(
      (r) => toStr(r.scope.get(group)) === columnName && (laneProp === null || laneKeyOf(r, laneProp) === laneKey)
    );
    const sorted = [...cell].sort((a, b) => compareRowsByRank(a, b, rankProp));
    const idx = sorted.findIndex((r) => r.id === row.id);
    if (idx === -1) return;
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    await this.applyCardReorder(row.id, columnName, sorted[targetIdx], dir < 0, group, laneProp, laneKey);
  }
  openColumnMenu(anchor, columnName, groupBy, removable, orderedNames) {
    if (isMouseAnchor(anchor)) anchor.preventDefault();
    const menu = new import_obsidian6.Menu();
    if (this.canColumnChrome) {
      menu.addItem((i) => i.setTitle("Add note").setIcon("plus").onClick(() => this.addCardFlow(columnName, groupBy, anchor)));
      menu.addItem((i) => i.setTitle("Rename column\u2026").setIcon("pencil").onClick(() => this.renameColumnValue(groupBy, columnName)));
      menu.addItem(
        (i) => i.setTitle("Set WIP limit\u2026").setIcon("gauge").onClick(() => this.setWipLimit(columnName))
      );
      if (!this.swimlaneProp) {
        const isCollapsed = this.plugin.settings.kanbanCollapsedColumns[columnName] === true;
        menu.addItem(
          (i) => i.setTitle(isCollapsed ? "Expand column" : "Collapse column").setIcon(isCollapsed ? "chevrons-up-down" : "chevrons-down-up").onClick(() => void this.toggleColumnCollapse(columnName))
        );
      }
      const idx = orderedNames.indexOf(columnName);
      if (idx > 0) {
        menu.addItem(
          (i) => i.setTitle("Move column left").setIcon("arrow-left").onClick(() => void this.moveColumnBy(groupBy, orderedNames, columnName, -1))
        );
      }
      if (idx !== -1 && idx < orderedNames.length - 1) {
        menu.addItem(
          (i) => i.setTitle("Move column right").setIcon("arrow-right").onClick(() => void this.moveColumnBy(groupBy, orderedNames, columnName, 1))
        );
      }
      menu.addSeparator();
    }
    const swatches = [
      ["Red", 0],
      ["Orange", 30],
      ["Yellow", 50],
      ["Green", 130],
      ["Teal", 175],
      ["Blue", 215],
      ["Purple", 270],
      ["Pink", 320]
    ];
    for (const [label, hue] of swatches) {
      menu.addItem((i) => i.setTitle(label).setIcon("circle").onClick(() => void this.setColumnColor(columnName, hue)));
    }
    menu.addItem((i) => i.setTitle("Reset color").onClick(() => void this.setColumnColor(columnName, null)));
    if (removable && this.canColumnChrome) {
      menu.addSeparator();
      menu.addItem(
        (i) => i.setTitle("Remove empty column").setIcon("trash").onClick(() => void this.removeExtraColumn(groupBy, columnName))
      );
    }
    showMenuAtAnchor(menu, anchor);
  }
  renameColumnValue(groupBy, columnName) {
    new PromptModal(this.plugin.app, {
      title: `Rename column "${columnName}"`,
      value: columnName,
      placeholder: "New value",
      cta: "Rename",
      onSubmit: (next) => void this.applyColumnRename(groupBy, columnName, next.trim())
    }).open();
  }
  /** Rewrite the group property from `from` to `to` on every card in that column,
   * confirming first when the rename would touch more than a few notes. */
  applyColumnRename(groupBy, from, to) {
    var _a, _b, _c;
    if (!to || to === from) return;
    const key = groupBy || "status";
    if (this.isComputedField(this.input.formulas, key, this.input.rows.filter((r) => toStr(r.scope.get(key)) === from))) {
      new import_obsidian6.Notice(`"${key}" is a formula or computed field \u2014 rename the value at its source, not from the board.`);
      return;
    }
    const boardRows = (_a = this.lastColumnRows.get(from)) != null ? _a : [];
    const targets = [];
    const seenNotes = /* @__PURE__ */ new Set();
    let notStored = 0;
    for (const row of boardRows) {
      const perRow = isTaskRow(row.id) || ((_b = row.flatten) == null ? void 0 : _b.binding) === key;
      if (!perRow) {
        if (seenNotes.has(row.note.path)) continue;
        seenNotes.add(row.note.path);
        const stored = lookupFieldCI(row.note.frontmatter, (_c = writableFieldKey(key, this.input.formulas, row.note.frontmatter)) != null ? _c : key);
        if (!stored.found || toStr(stored.value) !== from) {
          notStored++;
          continue;
        }
      }
      targets.push(row);
    }
    if (boardRows.length > 0 && targets.length === 0) {
      new import_obsidian6.Notice(
        `No card in "${from}" stores "${key}: ${from}" in its frontmatter (it may come from an inline field or the note's tasks), so there is nothing to rename here.`
      );
      return;
    }
    const taskBoard = targets.some((r) => isTaskRow(r.id));
    const vaultWide = taskBoard ? 0 : this.plugin.getNotesSnapshot().filter((n) => {
      var _a2;
      const v = lookupFieldCI(n.frontmatter, (_a2 = writableFieldKey(key, this.input.formulas, n.frontmatter)) != null ? _a2 : key);
      return v.found && (toStr(v.value) === from || Array.isArray(v.value) && v.value.some((e) => toStr(e) === from));
    }).length;
    const excluded = Math.max(0, vaultWide - targets.length);
    const run = () => void this.doColumnRename(groupBy, key, from, to, targets, notStored);
    const unit = taskBoard ? "card" : "note";
    if (targets.length > 5 || excluded > 0) {
      new ConfirmModal(this.plugin.app, {
        title: "Rename column?",
        body: `This rewrites "${key}: ${from}" \u2192 "${to}" on ${targets.length} ${unit}${targets.length === 1 ? "" : "s"} in this board.` + (excluded > 0 ? ` ${excluded} matching note${excluded === 1 ? "" : "s"} outside the current base/filter ${excluded === 1 ? "is" : "are"} left unchanged.` : ""),
        cta: "Rename",
        onConfirm: run
      }).open();
    } else {
      run();
    }
  }
  async doColumnRename(groupBy, key, from, to, targets, notStored) {
    const log = new RefusalLog();
    const ok = await this.plugin.runBatch(`Rename column "${from}" \u2192 "${to}"`, async (batch) => {
      let written = 0;
      for (const row of targets) {
        if (await writeRowFields(this.plugin, row, [{ key, value: to }], { formulas: this.input.formulas, batch, onRefuse: log.collect })) written++;
      }
      if (written > 0 || targets.length === 0) {
        const record = renameColumnSettings(this.plugin.settings, groupBy, from, to);
        batch.restore = async (outcome) => {
          if (undoColumnRename(this.plugin.settings, record, outcome)) {
            await this.plugin.saveSettings({ invalidateResolved: false });
          }
        };
      }
      return written;
    });
    await this.plugin.saveSettings();
    log.report("cards");
    const skipped = notStored > 0 ? ` ${notStored} card${notStored === 1 ? "" : "s"} whose value isn't stored in frontmatter ${notStored === 1 ? "was" : "were"} left as ${notStored === 1 ? "it was" : "they were"}.` : "";
    new import_obsidian6.Notice(`Renamed "${from}" \u2192 "${to}" on ${ok} card${ok === 1 ? "" : "s"}.${skipped}`);
    this.host.requestRender();
  }
  // ---- bulk edit ------------------------------------------------------------
  /** Open the bulk-edit modal over the visible cards (invoked from the host toolbar). */
  openBulkEdit() {
    const rows = this.lastVisibleRows;
    if (rows.length === 0) {
      new import_obsidian6.Notice("No cards to edit.");
      return;
    }
    new BulkEditModal(this.plugin.app, rows.length, (prop, op, value) => void this.applyBulk(rows, prop, op, value)).open();
  }
  async applyBulk(rows, prop, op, value) {
    if (this.isComputedField(this.input.formulas, prop, rows)) {
      new import_obsidian6.Notice(`"${prop}" is a computed/formula field \u2014 edit it at its source, not in bulk.`);
      return;
    }
    let ok = 0;
    let skipped = 0;
    const log = new RefusalLog();
    await this.plugin.runBatch(`Bulk ${op} "${prop}" on ${rows.length} note${rows.length === 1 ? "" : "s"}`, async (batch) => {
      for (const row of rows) {
        const write = op === "clear" ? { key: prop, remove: true } : op === "toggle" ? { key: prop, value: !toBool(row.scope.get(prop)) } : { key: prop, value: coerceLiteral(value) };
        const safe = flattenElementWrites(row, [write]);
        if (!safe) {
          skipped++;
          continue;
        }
        if (await writeMarkedRowFields(this.plugin, row, safe, { formulas: this.input.formulas, batch, onRefuse: log.collect })) ok++;
      }
    });
    if (skipped > 0) noticeFlattenRefused(prop, skipped);
    log.report("cards");
    new import_obsidian6.Notice(`Updated "${prop}" on ${ok} note${ok === 1 ? "" : "s"}.`);
    this.host.requestRender();
  }
  // ---- column chrome (settings mutations) -----------------------------------
  // These change only presentation maps (order/color/collapse/WIP/extra columns), never
  // a note, so they save with `invalidateResolved:false` and re-render via the host.
  async addExtraColumn(groupBy, name) {
    var _a;
    const map = this.plugin.settings.kanbanExtraColumns;
    const existing = (_a = map[groupBy]) != null ? _a : [];
    if (!existing.some((n) => n.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      map[groupBy] = [...existing, name];
      const seeded = this.fullColumnOrder(groupBy, [...this.lastDisplayColumns.keys()]);
      this.plugin.settings.kanbanColumnOrder[groupBy] = [...seeded.filter((n) => n !== name), name];
      await this.plugin.saveSettings({ invalidateResolved: false });
    }
    this.host.requestRender();
  }
  async removeExtraColumn(groupBy, name) {
    var _a;
    const map = this.plugin.settings.kanbanExtraColumns;
    const next = ((_a = map[groupBy]) != null ? _a : []).filter((n) => n !== name);
    if (next.length > 0) map[groupBy] = next;
    else delete map[groupBy];
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
  }
  /**
   * Apply a predefined column set: set the group-by, the column order, per-column
   * colors, the visible (droppable) columns, and the done value — all in one write.
   */
  async applyColumnSet(set) {
    const s = this.plugin.settings;
    const group = set.groupBy.trim() || "status";
    const names = set.columns.map((c) => c.name.trim()).filter(Boolean);
    s.kanbanGroupBy = group;
    s.kanbanColumnOrder[group] = names;
    s.kanbanExtraColumns[group] = names;
    for (const col of set.columns) {
      const name = col.name.trim();
      if (!name) continue;
      if (col.hue.trim()) s.kanbanColorOverrides[name] = col.hue.trim();
      else delete s.kanbanColorOverrides[name];
    }
    const done = set.columns.find((c) => c.done && c.name.trim());
    if (done) s.kanbanDoneValue = done.name.trim();
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
    new import_obsidian6.Notice(`Applied column set "${set.name}".`);
  }
  /** Collapse or expand a column (persisted per column value, like WIP limits). */
  async toggleColumnCollapse(columnName) {
    const map = this.plugin.settings.kanbanCollapsedColumns;
    if (map[columnName]) delete map[columnName];
    else map[columnName] = true;
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
  }
  /**
   * Every column in its current left-to-right place: the saved order, then on-screen
   * columns it doesn't list yet (in display order), then columns hidden by search or
   * hide-done. Saving only the visible names would erase the hidden ones' positions.
   */
  fullColumnOrder(groupBy, onScreen) {
    var _a;
    const saved = (_a = this.plugin.settings.kanbanColumnOrder[groupBy]) != null ? _a : [];
    const rest = [];
    for (const name of [...onScreen, ...this.lastColumnRows.keys()]) if (!saved.includes(name) && !rest.includes(name)) rest.push(name);
    rest.sort((x, y) => workflowStage(x) - workflowStage(y));
    return [...saved, ...rest];
  }
  async moveColumnBy(groupBy, orderedNames, columnName, delta) {
    const idx = orderedNames.indexOf(columnName);
    const to = idx + delta;
    if (idx === -1 || to < 0 || to >= orderedNames.length) return;
    const next = this.fullColumnOrder(groupBy, orderedNames);
    const a = next.indexOf(columnName);
    const b = next.indexOf(orderedNames[to]);
    [next[a], next[b]] = [next[b], next[a]];
    this.plugin.settings.kanbanColumnOrder[groupBy] = next;
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
  }
  /** Prompt for a column's WIP limit; a blank or non-positive entry clears it. */
  setWipLimit(columnName) {
    const current = this.plugin.settings.kanbanWipLimits[columnName];
    new PromptModal(this.plugin.app, {
      title: `WIP limit for "${columnName}"`,
      value: current ? String(current) : "",
      placeholder: "e.g. 5 (blank = no limit)",
      cta: "Save",
      onSubmit: (v) => void this.applyWipLimit(columnName, sanitizeWipLimit(v))
    }).open();
  }
  async applyWipLimit(columnName, limit) {
    const map = this.plugin.settings.kanbanWipLimits;
    if (limit === null) delete map[columnName];
    else map[columnName] = limit;
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
  }
  async setColumnColor(columnName, hue) {
    const map = this.plugin.settings.kanbanColorOverrides;
    if (hue === null) delete map[columnName];
    else map[columnName] = String(hue);
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
  }
  async reorderColumn(groupBy, orderedNames, moved, target) {
    const next = reorderColumns(this.fullColumnOrder(groupBy, orderedNames), moved, target);
    this.plugin.settings.kanbanColumnOrder[groupBy] = next;
    await this.plugin.saveSettings({ invalidateResolved: false });
    this.host.requestRender();
  }
  // ---- drag / drop wiring ---------------------------------------------------
  /** The whole column is a drop target for two kinds of drag: a card (move the note to
   * this column) and a column header (reorder columns). Told apart by the transfer type. */
  wireColumnDrop(columnEl, columnName, groupBy, rowById, orderedNames) {
    if (!this.canWrite) return;
    columnEl.addEventListener("dragover", (event) => {
      var _a, _b;
      const types = (_b = (_a = event.dataTransfer) == null ? void 0 : _a.types) != null ? _b : [];
      const isColumn = types.includes(DND_COLUMN);
      const isRow = types.includes(DND_ROW);
      if (!isColumn && !isRow) return;
      event.preventDefault();
      columnEl.addClass(isColumn ? "is-col-drop-target" : "is-drop-target");
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    });
    columnEl.addEventListener("dragleave", (event) => {
      if (!dragTrulyLeft(columnEl, event)) return;
      columnEl.removeClass("is-drop-target");
      columnEl.removeClass("is-col-drop-target");
    });
    columnEl.addEventListener("drop", (event) => {
      var _a, _b, _c, _d;
      event.preventDefault();
      columnEl.removeClass("is-drop-target");
      columnEl.removeClass("is-col-drop-target");
      (_a = this.boardScroller) == null ? void 0 : _a.stop();
      const draggedColumn = (_b = event.dataTransfer) == null ? void 0 : _b.getData(DND_COLUMN);
      if (draggedColumn) {
        void this.reorderColumn(groupBy, orderedNames, draggedColumn, columnName);
        return;
      }
      const rowId = ((_c = event.dataTransfer) == null ? void 0 : _c.getData(DND_ROW)) || ((_d = event.dataTransfer) == null ? void 0 : _d.getData("text/plain"));
      if (!rowId) return;
      if (this.selected.has(rowId) && this.selected.size > 1) {
        void this.moveSelectionToColumn(groupBy, columnName, null);
        return;
      }
      const row = rowById.get(rowId);
      if (!row) return;
      void this.moveRowToColumn(row, groupBy, columnName);
    });
  }
  makeColumnDraggable(columnEl, colHead, columnName) {
    if (!this.canColumnChrome) return;
    colHead.draggable = true;
    colHead.addEventListener("dragstart", (event) => {
      var _a;
      columnEl.addClass("is-col-dragging");
      (_a = event.dataTransfer) == null ? void 0 : _a.setData(DND_COLUMN, columnName);
      if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
    });
    colHead.addEventListener("dragend", () => {
      var _a;
      columnEl.removeClass("is-col-dragging");
      (_a = this.boardScroller) == null ? void 0 : _a.stop();
    });
  }
  /**
   * Move a card to a column: write the group property, then apply any premium Move Rules
   * that fire on entering this value — all in one transaction.
   */
  async moveRowToColumn(row, groupBy, columnName, laneProp = null, laneKey = null) {
    var _a;
    const key = groupBy || "status";
    const crossColumn = toStr(row.scope.get(key)) !== columnName;
    const crossLane = laneProp !== null && laneKeyOf(row, laneProp) !== laneKey;
    if (!crossColumn && !crossLane) return;
    if (crossColumn && this.isComputedField(this.input.formulas, key, row)) {
      new import_obsidian6.Notice(`"${key}" is a computed/formula field \u2014 cards grouped by it can't be moved here.`);
      return;
    }
    if (crossLane && laneProp !== null && this.isComputedField(this.input.formulas, laneProp, row)) {
      new import_obsidian6.Notice(`"${laneProp}" is a computed/formula field \u2014 cards can't be moved across swimlanes here.`);
      return;
    }
    if (crossColumn && this.plugin.settings.kanbanBlockOverWip) {
      const limit = limitFor(this.plugin.settings.kanbanWipLimits, columnName);
      const targetCount = ((_a = this.lastColumnRows.get(columnName)) != null ? _a : []).length;
      if (dropWouldExceed(targetCount, limit)) {
        new import_obsidian6.Notice(`"${columnName}" is at its WIP limit (${limit}). Move blocked.`);
        this.host.requestRender();
        return;
      }
    }
    const writes = [];
    if (crossColumn) {
      writes.push({ key, value: columnName });
      if (this.plugin.settings.isPro) {
        const matched = rulesForTransition(this.plugin.settings.automations, key, columnName);
        writes.push(...computeRuleWrites(matched, (k) => row.scope.get(k), /* @__PURE__ */ new Date()));
      }
    }
    if (crossLane && laneProp !== null) writes.push(laneWrite(laneProp, laneKey));
    if (writes.length === 0) return;
    const safe = flattenElementWrites(row, writes);
    if (!safe) {
      noticeFlattenRefused(key, 1);
      this.host.requestRender();
      return;
    }
    const automationWrites = crossColumn ? writes.length - 1 - (crossLane ? 1 : 0) : 0;
    const ok = await writeMarkedRowFields(this.plugin, row, safe, { formulas: this.input.formulas, label: `Move to "${columnName}"` });
    if (ok && automationWrites > 0) {
      new import_obsidian6.Notice(`Moved to "${columnName}" \xB7 ${automationWrites} automation write${automationWrites === 1 ? "" : "s"}.`);
    }
    this.host.requestRender();
  }
  /**
   * Make one card a drop target for a manual reorder: the pointer's half of the card
   * decides whether an incoming card lands before or after it, shown with an insertion
   * line. Stops propagation so the column-level "move to column" drop doesn't also fire.
   */
  wireCardReorder(cardEl, targetRow, columnName, groupBy, laneKey = null) {
    cardEl.addEventListener("dragover", (event) => {
      var _a, _b;
      if (!((_b = (_a = event.dataTransfer) == null ? void 0 : _a.types) != null ? _b : []).includes(DND_ROW)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      const before = this.isBeforeHalf(cardEl, event);
      cardEl.toggleClass("is-reorder-before", before);
      cardEl.toggleClass("is-reorder-after", !before);
    });
    cardEl.addEventListener("dragleave", (event) => {
      if (!dragTrulyLeft(cardEl, event)) return;
      cardEl.removeClass("is-reorder-before");
      cardEl.removeClass("is-reorder-after");
    });
    cardEl.addEventListener("drop", (event) => {
      var _a, _b, _c;
      const rowId = ((_a = event.dataTransfer) == null ? void 0 : _a.getData(DND_ROW)) || ((_b = event.dataTransfer) == null ? void 0 : _b.getData("text/plain"));
      cardEl.removeClass("is-reorder-before");
      cardEl.removeClass("is-reorder-after");
      if (!rowId) return;
      event.preventDefault();
      event.stopPropagation();
      (_c = this.boardScroller) == null ? void 0 : _c.stop();
      if (this.selected.has(rowId) && this.selected.size > 1) {
        void this.moveSelectionToColumn(groupBy, columnName, laneKey);
        return;
      }
      if (rowId === targetRow.id) return;
      const before = this.isBeforeHalf(cardEl, event);
      void this.applyCardReorder(rowId, columnName, targetRow, before, groupBy, this.swimlaneOrNull(laneKey), laneKey);
    });
  }
  /** The active swimlane property when a lane key is in play, else null. */
  swimlaneOrNull(laneKey) {
    return laneKey === null ? null : this.swimlaneProp || null;
  }
  /** True when the pointer is in the top half of `el` (so a drop inserts before it). */
  isBeforeHalf(el, event) {
    const rect = el.getBoundingClientRect();
    return event.clientY < rect.top + rect.height / 2;
  }
  /**
   * Apply a manual reorder: write the card's new rank (and, when it moved to a new column
   * and/or swimlane, the group/lane values plus any Move Rules), renumbering the
   * destination cell only when the neighbouring gap can't be split. One undo entry.
   */
  async applyCardReorder(rowId, columnName, targetRow, before, groupBy, laneProp = null, laneKey = null) {
    var _a, _b;
    const rankProp = this.rankProp;
    const group = groupBy || "status";
    if (rankProp === group || laneProp !== null && rankProp === laneProp) {
      new import_obsidian6.Notice(`Manual order property ("${rankProp}") must differ from the group-by and swimlane properties \u2014 pick a separate numeric property in settings.`);
      return;
    }
    const movedRow = this.input.rows.find((r) => r.id === rowId);
    if (!movedRow) return;
    if (this.isComputedField(this.input.formulas, rankProp, movedRow)) {
      new import_obsidian6.Notice(`"${rankProp}" is a computed/formula field \u2014 pick a plain property for the manual order.`);
      return;
    }
    const crossColumn = toStr(movedRow.scope.get(group)) !== columnName;
    const crossLane = laneProp !== null && laneKeyOf(movedRow, laneProp) !== laneKey;
    if (crossColumn && this.isComputedField(this.input.formulas, group, movedRow)) {
      new import_obsidian6.Notice(`"${group}" is a computed/formula field \u2014 cards grouped by it can't be moved here.`);
      return;
    }
    if (crossLane && laneProp !== null && this.isComputedField(this.input.formulas, laneProp, movedRow)) {
      new import_obsidian6.Notice(`"${laneProp}" is a computed/formula field \u2014 cards can't be moved across swimlanes here.`);
      return;
    }
    if (crossColumn && this.plugin.settings.kanbanBlockOverWip) {
      const limit = limitFor(this.plugin.settings.kanbanWipLimits, columnName);
      const targetCount = ((_a = this.lastColumnRows.get(columnName)) != null ? _a : []).length;
      if (dropWouldExceed(targetCount, limit)) {
        new import_obsidian6.Notice(`"${columnName}" is at its WIP limit (${limit}). Move blocked.`);
        this.host.requestRender();
        return;
      }
    }
    const cellRows = laneProp !== null ? this.input.rows.filter(
      (r) => toStr(r.scope.get(group)) === columnName && laneKeyOf(r, laneProp) === laneKey
    ) : (_b = this.lastColumnRows.get(columnName)) != null ? _b : [];
    const sorted = [...cellRows].sort((a, b) => compareRowsByRank(a, b, rankProp));
    const items = sorted.map((r) => ({ id: r.id, rank: parseRank(r.scope.get(rankProp)) }));
    const rest = items.filter((i) => i.id !== rowId);
    let insertIndex;
    if (targetRow === null) {
      insertIndex = rest.length;
    } else {
      const targetPos = rest.findIndex((i) => i.id === targetRow.id);
      if (targetPos === -1) {
        this.host.requestRender();
        return;
      }
      insertIndex = before ? targetPos : targetPos + 1;
    }
    const rankWrites = planReorder(items, rowId, insertIndex);
    if (rankWrites.length === 0 && !crossColumn && !crossLane) return;
    const rankById = new Map(rankWrites.map((w) => [w.id, w.rank]));
    const label = crossColumn || crossLane ? `Move to "${columnName}"` : "Reorder card";
    const movedWrites = [];
    if (crossColumn) {
      movedWrites.push({ key: group, value: columnName });
      if (this.plugin.settings.isPro) {
        const matched = rulesForTransition(this.plugin.settings.automations, group, columnName);
        movedWrites.push(...computeRuleWrites(matched, (k) => movedRow.scope.get(k), /* @__PURE__ */ new Date()));
      }
    }
    if (crossLane && laneProp !== null) movedWrites.push(laneWrite(laneProp, laneKey));
    if (rankById.has(rowId)) movedWrites.push({ key: rankProp, value: rankById.get(rowId) });
    const safeMoved = flattenElementWrites(movedRow, movedWrites);
    if (!safeMoved) {
      noticeFlattenRefused(group, 1);
      this.host.requestRender();
      return;
    }
    const log = new RefusalLog();
    const byId = new Map(cellRows.map((r) => [r.id, r]));
    const moved = await this.plugin.runBatch(label, async (batch) => {
      if (safeMoved.length > 0 && !await writeMarkedRowFields(this.plugin, movedRow, safeMoved, { formulas: this.input.formulas, batch })) {
        return false;
      }
      for (const write of rankWrites) {
        if (write.id === rowId) continue;
        const other = byId.get(write.id);
        if (!other) continue;
        await writeMarkedRowFields(this.plugin, other, [{ key: rankProp, value: write.rank }], { formulas: this.input.formulas, batch, onRefuse: log.collect });
      }
      return true;
    });
    if (!moved) {
      this.host.requestRender();
      return;
    }
    log.report("other cards (the manual order is only partly renumbered)");
    this.host.requestRender();
  }
  /** True when `prop` is a computed `file.*` accessor or a base formula — a field a card
   * move must never overwrite with a literal — for the rows about to be written. A task
   * row whose own line carries `prop` can write it even when a formula shares the name
   * (the same rule the write path applies, see `taskWriteKey`), so a guard over several
   * rows refuses only when NONE of them can; the write path then refuses the rest one by
   * one. Without rows (a new note) it is the plain note rule. */
  isComputedField(formulas, prop, rows) {
    const list = rows === void 0 ? [] : isRowList(rows) ? rows : [rows];
    if (list.length === 0) return isComputedField(prop, formulas);
    return list.every((r) => isComputedField(prop, formulas, r));
  }
  // ---- auto-scroll, touch, swimlanes, multi-select --------------------------
  /** The nearest scrollable ancestor of `el` (itself included), resolved at drag time. */
  scrollContainerFor(el) {
    var _a, _b;
    const view = el.ownerDocument.defaultView;
    let cur = el;
    while (cur) {
      const style = view == null ? void 0 : view.getComputedStyle(cur);
      const oy = (_a = style == null ? void 0 : style.overflowY) != null ? _a : "";
      const ox = (_b = style == null ? void 0 : style.overflowX) != null ? _b : "";
      if ((oy === "auto" || oy === "scroll") && cur.scrollHeight > cur.clientHeight || (ox === "auto" || ox === "scroll") && cur.scrollWidth > cur.clientWidth) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return el;
  }
  /** Wire edge auto-scroll for mouse (HTML5) drags: feed the scroller the pointer
   * position on dragover, stop it when the drag leaves or drops. */
  wireBoardAutoScroll(board) {
    var _a;
    (_a = this.boardScroller) == null ? void 0 : _a.stop();
    this.boardScroller = null;
    const ensure = () => {
      if (!this.boardScroller) this.boardScroller = new DragScroller(this.scrollContainerFor(board));
      return this.boardScroller;
    };
    board.addEventListener("dragover", (event) => {
      var _a2, _b;
      const types = (_b = (_a2 = event.dataTransfer) == null ? void 0 : _a2.types) != null ? _b : [];
      if (!types.includes(DND_ROW) && !types.includes(DND_COLUMN)) return;
      ensure().update(event.clientX, event.clientY);
    });
    board.addEventListener("drop", () => {
      var _a2;
      return (_a2 = this.boardScroller) == null ? void 0 : _a2.stop();
    });
    board.addEventListener("dragleave", (event) => {
      var _a2;
      if (dragTrulyLeft(board, event)) (_a2 = this.boardScroller) == null ? void 0 : _a2.stop();
    });
  }
  /** Build the touch-drag layer for this render. Its drop resolves back through the same
   * move/reorder methods the mouse path uses — no duplicated write logic. */
  makeTouchController(board, groupBy, swimProp) {
    return new TouchDragController({
      scrollContainer: () => this.scrollContainerFor(board),
      onBegin: () => this.host.beginInteraction(),
      onEnd: () => this.host.endInteraction(),
      onDrop: (rowId, target) => void this.handleTouchDrop(rowId, target, groupBy, swimProp)
    });
  }
  async handleTouchDrop(rowId, target, groupBy, swimProp) {
    var _a;
    if (this.selected.has(rowId) && this.selected.size > 1) {
      await this.moveSelectionToColumn(groupBy, target.columnName, target.laneKey);
      return;
    }
    const laneProp = target.laneKey === null ? null : swimProp || null;
    if (!this.reorderEnabled) {
      const row = this.input.rows.find((r) => r.id === rowId);
      if (row) await this.moveRowToColumn(row, groupBy, target.columnName, laneProp, target.laneKey);
      return;
    }
    let targetRow = null;
    if (target.beforeRowId) {
      targetRow = (_a = this.input.rows.find((r) => r.id === target.beforeRowId)) != null ? _a : null;
    }
    await this.applyCardReorder(rowId, target.columnName, targetRow, true, groupBy, laneProp, target.laneKey);
  }
  /**
   * Render the swimlane board: a shared column-header row above one horizontal band per
   * swimlane value, each band a row of (lane × column) drop cells. Cards render through
   * the same {@link renderCard} as the flat board.
   */
  renderSwimlaneBoard(board, rows, columns, columnRows, opts) {
    var _a, _b;
    const { groupBy, swimProp, colored, cardCtx } = opts;
    const model = buildSwimlanes(rows, {
      groupBy,
      laneProp: swimProp,
      search: this.input.searchQuery,
      hideColumn: this.hideDoneColumn ? this.plugin.settings.kanbanDoneValue : "",
      sortBy: this.sortBy,
      rankProp: this.rankProp,
      extraColumns: opts.extraColumns,
      columnOrder: (_a = this.plugin.settings.kanbanColumnOrder[groupBy]) != null ? _a : []
    });
    this.lastLaneKeys = model.lanes.map((l) => l.key);
    const columnNames = model.columnNames;
    const rowById = new Map(rows.map((r) => [r.id, r]));
    const grid = board.createDiv({ cls: "bpp-swimlane-grid" });
    grid.setCssProps({ "--bpp-swim-cols": String(columnNames.length) });
    if (model.truncatedLanes) {
      grid.createDiv({
        cls: "bpp-muted bpp-swimlane-truncation",
        text: `Showing the first ${model.lanes.length} swimlanes. Search or filter the board to reach the rest.`
      });
    }
    const headRow = grid.createDiv({ cls: "bpp-swimlane-headrow" });
    headRow.createDiv({ cls: "bpp-swimlane-corner" });
    const headCells = headRow.createDiv({ cls: "bpp-swimlane-cells" });
    for (const name of columnNames) {
      const trueCount = ((_b = columnRows.get(name)) != null ? _b : []).length;
      const wipLimit = limitFor(this.plugin.settings.kanbanWipLimits, name);
      const overWip = isOverWip(trueCount, wipLimit);
      const head = headCells.createDiv({ cls: "bpp-swimlane-colhead" });
      if (colored) head.setCssProps({ "--bpp-col-hue": this.columnHueFor(name) });
      if (overWip) head.addClass("is-over-wip");
      const swimName = head.createSpan({ cls: "bpp-swimlane-colname", text: name });
      swimName.addEventListener("dblclick", (evt) => {
        evt.stopPropagation();
        this.beginColumnRename(swimName, name, groupBy);
      });
      const count2 = head.createSpan({ cls: "bpp-count", text: formatWipCount(trueCount, wipLimit) });
      if (wipLimit !== null) count2.addClass("has-wip");
      head.addEventListener("contextmenu", (evt) => this.openColumnMenu(evt, name, groupBy, false, columnNames));
    }
    if (model.lanes.length === 0) {
      renderEmptyState(grid, { title: "No cards match", body: "No cards match the current filters." });
      return;
    }
    for (const lane of model.lanes) {
      const laneLabel = lane.key === SWIMLANE_EMPTY ? "(empty)" : lane.key;
      const laneRow = grid.createDiv({ cls: "bpp-swimlane-row" });
      const laneHead = laneRow.createDiv({ cls: "bpp-swimlane-lanehead" });
      laneHead.createSpan({ cls: "bpp-swimlane-lanename", text: laneLabel });
      laneHead.createSpan({ cls: "bpp-count", text: String(lane.total) });
      const cells = laneRow.createDiv({ cls: "bpp-swimlane-cells" });
      for (const column of lane.columns) {
        const cell = cells.createDiv({ cls: "bpp-swimlane-cell bpp-kanban-column" });
        cell.setAttr("data-bpp-col", column.name);
        cell.setAttr("data-bpp-lane", lane.key);
        cell.setAttr("role", "group");
        cell.setAttr(
          "aria-label",
          `${laneLabel} \xB7 ${column.name}, ${column.rows.length} card${column.rows.length === 1 ? "" : "s"}`
        );
        if (colored) cell.setCssProps({ "--bpp-col-hue": this.columnHueFor(column.name) });
        this.wireCellDrop(cell, column.name, lane.key, groupBy, rowById);
        const addBtn = cell.createEl("button", {
          cls: "bpp-column-add bpp-cell-add",
          text: "+",
          attr: { "aria-label": `Add note to ${column.name}, lane ${laneLabel}` }
        });
        if (!this.canWrite) addBtn.hide();
        addBtn.addEventListener("click", (e) => this.addCardFlow(column.name, groupBy, e, { swimProp, laneKey: lane.key }));
        const cellCtx = { ...cardCtx, laneKey: lane.key };
        for (const row of column.rows) this.renderCard(cell, row, column.name, cellCtx);
      }
    }
  }
  /**
   * Multi-level grouping: the SAME two-property model as the swimlane board, laid out
   * transposed — top-level columns (the group-by), each split into nested sub-columns by
   * the second property. Cards render + drag through the exact same path as the flat and
   * swimlane boards (the second property is the lane dimension), so a drop writes both
   * values and a reorder stays local to a (column ∩ sub-group) cell.
   */
  renderNestedBoard(board, rows, columns, columnRows, opts) {
    var _a;
    void columns;
    const { groupBy, swimProp, colored, cardCtx } = opts;
    const model = buildSwimlanes(rows, {
      groupBy,
      laneProp: swimProp,
      search: this.input.searchQuery,
      hideColumn: this.hideDoneColumn ? this.plugin.settings.kanbanDoneValue : "",
      sortBy: this.sortBy,
      rankProp: this.rankProp,
      extraColumns: opts.extraColumns,
      columnOrder: (_a = this.plugin.settings.kanbanColumnOrder[groupBy]) != null ? _a : []
    });
    this.lastLaneKeys = model.lanes.map((l) => l.key);
    const columnNames = model.columnNames;
    const rowById = new Map(rows.map((r) => [r.id, r]));
    if (model.truncatedLanes) {
      board.createDiv({
        cls: "bpp-muted bpp-swimlane-truncation",
        text: `Showing the first ${model.lanes.length} sub-groups. Search or filter the board to reach the rest.`
      });
    }
    if (columnNames.length === 0 || model.lanes.length === 0) {
      renderEmptyState(board, { title: "No cards match", body: "No cards match the current filters." });
      return;
    }
    columnNames.forEach((name, colIdx) => {
      var _a2;
      const trueCount = ((_a2 = columnRows.get(name)) != null ? _a2 : []).length;
      const wipLimit = limitFor(this.plugin.settings.kanbanWipLimits, name);
      const overWip = isOverWip(trueCount, wipLimit);
      const colEl = board.createDiv({ cls: "bpp-kanban-column bpp-nested-column" });
      colEl.setAttr("role", "group");
      colEl.setAttr("aria-label", `Column ${name}, ${trueCount} card${trueCount === 1 ? "" : "s"}`);
      if (colored) colEl.setCssProps({ "--bpp-col-hue": this.columnHueFor(name) });
      if (overWip) colEl.addClass("is-over-wip");
      const head = colEl.createDiv({ cls: "bpp-kanban-column-head" });
      head.addEventListener("contextmenu", (evt) => this.openColumnMenu(evt, name, groupBy, false, columnNames));
      const label = head.createDiv({ cls: "bpp-kanban-column-label" });
      const nameSpan = label.createSpan({ cls: "bpp-kanban-column-name", text: name, attr: { title: name } });
      if (this.canColumnChrome) {
        nameSpan.addEventListener("dblclick", (evt) => {
          evt.stopPropagation();
          this.beginColumnRename(nameSpan, name, groupBy);
        });
      }
      const count2 = label.createSpan({ cls: "bpp-count", text: formatWipCount(trueCount, wipLimit) });
      if (wipLimit !== null) count2.addClass("has-wip");
      const actions = head.createDiv({ cls: "bpp-column-actions" });
      addOverflowButton(actions, `column ${name}`, (a) => this.openColumnMenu(a, name, groupBy, false, columnNames));
      const strip = colEl.createDiv({ cls: "bpp-nested-subcols" });
      model.lanes.forEach((lane) => {
        const cellCol = lane.columns[colIdx];
        const cellRows = cellCol ? cellCol.rows : [];
        const laneLabel = lane.key === SWIMLANE_EMPTY ? "(empty)" : lane.key;
        const sub = strip.createDiv({ cls: "bpp-nested-subcol bpp-kanban-column" });
        sub.setAttr("data-bpp-col", name);
        sub.setAttr("data-bpp-lane", lane.key);
        sub.setAttr("role", "group");
        sub.setAttr("aria-label", `${name} \xB7 ${laneLabel}, ${cellRows.length} card${cellRows.length === 1 ? "" : "s"}`);
        const subHead = sub.createDiv({ cls: "bpp-nested-subhead" });
        subHead.createSpan({ cls: "bpp-nested-subname", text: laneLabel });
        subHead.createSpan({ cls: "bpp-count", text: String(cellRows.length) });
        this.wireCellDrop(sub, name, lane.key, groupBy, rowById);
        if (this.canWrite) {
          const addBtn = subHead.createEl("button", {
            cls: "bpp-column-add bpp-cell-add",
            text: "+",
            attr: { "aria-label": `Add note to ${name}, ${laneLabel}` }
          });
          addBtn.addEventListener("click", (e) => this.addCardFlow(name, groupBy, e, { swimProp, laneKey: lane.key }));
        }
        const cellCtx = { ...cardCtx, laneKey: lane.key };
        for (const row of cellRows) this.renderCard(sub, row, name, cellCtx);
      });
    });
  }
  /** A swimlane cell is a drop target: a card dropped on empty cell space moves to this
   * (column, lane), no rank change. A drop onto a card is handled by that card's reorder. */
  wireCellDrop(cellEl, columnName, laneKey, groupBy, rowById) {
    cellEl.addEventListener("dragover", (event) => {
      var _a, _b;
      if (!((_b = (_a = event.dataTransfer) == null ? void 0 : _a.types) != null ? _b : []).includes(DND_ROW)) return;
      event.preventDefault();
      cellEl.addClass("is-drop-target");
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    });
    cellEl.addEventListener("dragleave", (event) => {
      if (dragTrulyLeft(cellEl, event)) cellEl.removeClass("is-drop-target");
    });
    cellEl.addEventListener("drop", (event) => {
      var _a, _b, _c;
      event.preventDefault();
      cellEl.removeClass("is-drop-target");
      (_a = this.boardScroller) == null ? void 0 : _a.stop();
      const rowId = ((_b = event.dataTransfer) == null ? void 0 : _b.getData(DND_ROW)) || ((_c = event.dataTransfer) == null ? void 0 : _c.getData("text/plain"));
      if (!rowId) return;
      if (this.selected.has(rowId) && this.selected.size > 1) {
        void this.moveSelectionToColumn(groupBy, columnName, laneKey);
        return;
      }
      const row = rowById.get(rowId);
      if (!row) return;
      void this.moveRowToColumn(row, groupBy, columnName, this.swimlaneProp || null, laneKey);
    });
  }
  /** Toggle a card's membership in the multi-select set (modifier-click). */
  toggleSelect(rowId) {
    if (this.selected.has(rowId)) this.selected.delete(rowId);
    else this.selected.add(rowId);
    this.host.requestRender();
  }
  clearSelection() {
    if (this.selected.size === 0) return;
    this.selected.clear();
    this.host.requestRender();
  }
  /** The bulk action bar shown while cards are multi-selected. */
  renderSelectionBar(container, groupBy, columnNames) {
    if (!this.canMultiSelect || this.selected.size === 0) return;
    const bar = container.createDiv({ cls: "bpp-selection-bar" });
    bar.createSpan({
      cls: "bpp-selection-count",
      text: `${this.selected.size} card${this.selected.size === 1 ? "" : "s"} selected`
    });
    const moveBtn = bar.createEl("button", { cls: "bpp-lite-btn", text: "Move to column \u25BE" });
    moveBtn.addEventListener("click", (evt) => {
      const menu = new import_obsidian6.Menu();
      for (const name of columnNames) {
        menu.addItem((i) => i.setTitle(name).setIcon("arrow-right").onClick(() => void this.moveSelectionToColumn(groupBy, name, null)));
      }
      menu.showAtMouseEvent(evt);
    });
    const clearBtn = bar.createEl("button", { cls: "bpp-lite-btn", text: "Clear" });
    clearBtn.addEventListener("click", () => this.clearSelection());
  }
  /**
   * Move every selected card to `columnName` (and, on a swimlane drop, `laneKey`) in one
   * undo batch. Positions aren't set — only the column/lane (with Move Rules) change.
   * WIP is enforced against the whole batch.
   */
  async moveSelectionToColumn(groupBy, columnName, laneKey) {
    var _a;
    const ids = [...this.selected];
    if (ids.length === 0) return;
    const group = groupBy || "status";
    const laneProp = laneKey === null ? null : this.swimlaneProp || null;
    const formulas = this.input.formulas;
    const targetRows = ids.map((id) => this.input.rows.find((r) => r.id === id)).filter((r) => r !== void 0);
    if (targetRows.length === 0) {
      this.selected.clear();
      this.host.requestRender();
      return;
    }
    const movingColumn = targetRows.filter((r) => toStr(r.scope.get(group)) !== columnName);
    if (movingColumn.length > 0 && this.isComputedField(formulas, group, movingColumn)) {
      new import_obsidian6.Notice(`"${group}" is a computed/formula field \u2014 cards grouped by it can't be moved here.`);
      return;
    }
    if (laneProp !== null && this.isComputedField(formulas, laneProp, targetRows)) {
      new import_obsidian6.Notice(`"${laneProp}" is a computed/formula field \u2014 cards can't be moved across swimlanes here.`);
      return;
    }
    if (this.plugin.settings.kanbanBlockOverWip && movingColumn.length > 0) {
      const limit = limitFor(this.plugin.settings.kanbanWipLimits, columnName);
      if (limit !== null) {
        const targetCount = ((_a = this.lastColumnRows.get(columnName)) != null ? _a : []).length;
        if (targetCount + movingColumn.length > limit) {
          new import_obsidian6.Notice(`"${columnName}" would exceed its WIP limit (${limit}). Move blocked.`);
          return;
        }
      }
    }
    const log = new RefusalLog();
    let moved = 0;
    let refused = 0;
    await this.plugin.runBatch(`Move ${targetRows.length} cards to "${columnName}"`, async (batch) => {
      for (const r of targetRows) {
        const crossColumn = toStr(r.scope.get(group)) !== columnName;
        const crossLane = laneProp !== null && laneKeyOf(r, laneProp) !== laneKey;
        if (!crossColumn && !crossLane) continue;
        const writes = [];
        if (crossColumn) {
          writes.push({ key: group, value: columnName });
          if (this.plugin.settings.isPro) {
            const matched = rulesForTransition(this.plugin.settings.automations, group, columnName);
            writes.push(...computeRuleWrites(matched, (k) => r.scope.get(k), /* @__PURE__ */ new Date()));
          }
        }
        if (crossLane && laneProp !== null) writes.push(laneWrite(laneProp, laneKey));
        const safe = flattenElementWrites(r, writes);
        if (!safe) {
          refused++;
          continue;
        }
        if (safe.length > 0 && await writeMarkedRowFields(this.plugin, r, safe, { formulas: this.input.formulas, batch, onRefuse: log.collect })) moved++;
      }
    });
    this.selected.clear();
    log.report("cards");
    new import_obsidian6.Notice(`Moved ${moved} card${moved === 1 ? "" : "s"} to "${columnName}".`);
    if (refused > 0) noticeFlattenRefused(group, refused);
    this.host.requestRender();
  }
  /**
   * Add-a-card entry point. With card templates configured it opens a picker (Blank +
   * one item per template) at the anchor; otherwise it creates a blank card directly.
   * `lane` seeds the swimlane property on a banded board.
   */
  addCardFlow(columnName, groupBy, anchor, lane) {
    const templates = this.plugin.settings.kanbanCardTemplates;
    if (templates.length === 0 || !anchor) {
      void this.createCard(columnName, groupBy, void 0, lane);
      return;
    }
    const menu = new import_obsidian6.Menu();
    menu.addItem((i) => i.setTitle("Blank card").setIcon("file-plus").onClick(() => void this.createCard(columnName, groupBy, void 0, lane)));
    menu.addSeparator();
    for (const t of templates) {
      menu.addItem((i) => i.setTitle(t.name).setIcon("copy-plus").onClick(() => void this.createCard(columnName, groupBy, t, lane)));
    }
    showMenuAtAnchor(menu, anchor);
  }
  /** Create a seeded card in `columnName` (+ optional swimlane), applying a template's
   * frontmatter defaults when one is chosen. The column's group value always wins a
   * conflict (createSeededNote writes it last). */
  async createCard(columnName, groupBy, template, lane) {
    const title = buildQuickAddTitle(columnName);
    const extra = template ? this.templateFields(template) : void 0;
    const key = groupBy || "status";
    if (this.isTaskBoard) {
      const writes = [{ key, value: columnName }];
      if (lane && lane.laneKey !== SWIMLANE_EMPTY && lane.swimProp && !this.isComputedField(this.input.formulas, lane.swimProp)) {
        writes.push({ key: lane.swimProp, value: lane.laneKey });
      }
      const seeded = applyTaskWrites(quickAddTaskLine(), writes);
      if (seeded.refused || seeded.inverse.length === 0) {
        new import_obsidian6.Notice(`Bases Power Pack: couldn't add a task card to "${columnName}"${seeded.refused ? `: ${seeded.refused}` : ""}.`);
        return;
      }
      try {
        const file = await createSeededNote(this.plugin, this.plugin.settings.kanbanQuickAddFolder, key, columnName, title, extra, seeded.raw);
        new import_obsidian6.Notice(`Created ${file.basename}`);
      } catch (error) {
        new import_obsidian6.Notice(`Bases Power Pack: could not create note (${String(error)}).`);
      }
      this.host.requestRender();
      return;
    }
    try {
      const file = await createSeededNote(
        this.plugin,
        this.plugin.settings.kanbanQuickAddFolder,
        key,
        columnName,
        title,
        extra
      );
      if (lane && lane.laneKey !== SWIMLANE_EMPTY && lane.swimProp && !this.isComputedField(this.input.formulas, lane.swimProp)) {
        await writeRowProperty(this.plugin, file.path, lane.swimProp, lane.laneKey, false, { formulas: this.input.formulas, label: "Set swimlane" });
      }
      new import_obsidian6.Notice(`Created ${file.basename}`);
    } catch (error) {
      new import_obsidian6.Notice(`Bases Power Pack: could not create note (${String(error)}).`);
    }
    this.host.requestRender();
  }
  /** A template's fields as a frontmatter object, literal-coerced ("true"→bool, "5"→num)
   * so a seeded default lands with the right YAML type. Blank keys are skipped. */
  templateFields(template) {
    const out = {};
    for (const field of template.fields) {
      const key = field.key.trim();
      if (key) out[key] = coerceLiteral(field.value);
    }
    return out;
  }
  /** Tear down interaction machinery (auto-scroll rAF, touch ghost, hover popover) — the
   * host calls this on close. */
  dispose() {
    var _a, _b;
    (_a = this.boardScroller) == null ? void 0 : _a.stop();
    this.boardScroller = null;
    (_b = this.touch) == null ? void 0 : _b.destroy();
    this.touch = null;
    this.dismissCardHover();
  }
};
function isRowList(rows) {
  return Array.isArray(rows);
}

// src/views/kanbanView.ts
var VIEW_TYPE_KANBAN = "bpp-kanban-view";
var KanbanView = class extends PowerPackView {
  constructor() {
    super(...arguments);
    /** The last resolve, so the empty board can say WHY it's empty (base error, no match). */
    this.lastResolved = null;
    /** The shared board renderer. Built lazily so its host closes over a fully-constructed
     * view; owns all board DOM + interaction state. */
    this._board = null;
    /** The last snapshot handed to the board — retained so `host.captureInput()` can return
     * the same immutable view the DOM was rendered from. */
    this.lastBoardInput = {
      revision: 0,
      rows: [],
      formulas: {},
      searchQuery: "",
      showControls: true,
      groupBy: "status",
      swimlaneProp: "",
      hoverSource: VIEW_TYPE_KANBAN
    };
  }
  /** An empty board over zero rows is a base / filter / no-notes problem, not a
   * property one; null lets the board show its own "add a status" guidance. */
  emptyBoardMessage() {
    const resolved = this.lastResolved;
    if (!resolved || resolved.rows.length > 0) return null;
    const message = noRowsMessage(resolved);
    if (!message.fixInSettings && !resolved.taskRows) return null;
    return {
      title: message.title,
      body: message.body,
      ...message.fixInSettings ? { actions: [{ label: "Open settings", onClick: () => this.openSettings() }] } : {}
    };
  }
  get board() {
    if (!this._board) this._board = new KanbanBoard(this.plugin, this.makeBoardHost());
    return this._board;
  }
  /** Build the host seam the shared board calls back through (re-render, interaction
   * suppression, row-action env, quick-search, capabilities). The standalone can write
   * the group-by, multi-select, swimlane, and drive the full column chrome. */
  makeBoardHost() {
    return {
      containerEl: this.contentEl,
      rowEnv: this.rowEnv,
      captureInput: () => this.lastBoardInput,
      requestRender: () => void this.render(),
      beginInteraction: () => this.beginInteraction(),
      endInteraction: () => this.endInteraction(),
      setSearch: (query) => {
        this.searchQuery = query;
        void this.render();
      },
      registerRefresh: () => () => {
      },
      capabilities: {
        canWriteGroupBy: true,
        canMultiSelect: true,
        canSwimlanes: true,
        canColumnChrome: true
      }
    };
  }
  /** The swimlane (second group-by) property, or "" when off. Free — horizontal bands
   * split the board by a second property (the flat board is "None"). */
  get swimlaneProp() {
    const p = (this.plugin.settings.kanbanSwimlaneBy || "").trim();
    return p && p !== (this.plugin.settings.kanbanGroupBy || "status") ? p : "";
  }
  get groupByProp() {
    return this.plugin.settings.kanbanGroupBy || "status";
  }
  /** Sort + hide-done are persisted per group-by property, so the board reopens exactly
   * as you left it (they were session-only fields before 1.11). */
  get sortBy() {
    const v = this.plugin.settings.kanbanSortBy[this.groupByProp];
    return SORT_OPTIONS.some((o) => o.value === v) ? v : "manual";
  }
  get hideDoneColumn() {
    return this.plugin.settings.kanbanHideDone[this.groupByProp] === true;
  }
  async setSortBy(value) {
    if (value === "manual") delete this.plugin.settings.kanbanSortBy[this.groupByProp];
    else this.plugin.settings.kanbanSortBy[this.groupByProp] = value;
    await this.plugin.saveSettings({ invalidateResolved: false });
    await this.render();
  }
  async setHideDone(value) {
    if (value) this.plugin.settings.kanbanHideDone[this.groupByProp] = true;
    else delete this.plugin.settings.kanbanHideDone[this.groupByProp];
    await this.plugin.saveSettings({ invalidateResolved: false });
    await this.render();
  }
  getViewType() {
    return VIEW_TYPE_KANBAN;
  }
  getDisplayText() {
    return "Power Pack: Kanban";
  }
  getIcon() {
    return "layout-dashboard";
  }
  async onClose() {
    var _a;
    (_a = this._board) == null ? void 0 : _a.dispose();
    this._board = null;
    await super.onClose();
  }
  async render() {
    var _a;
    const token = ++this.renderToken;
    const resolved = await this.resolveView();
    this.lastResolved = resolved;
    if (this.isStale(token)) return;
    const groupBy = this.plugin.settings.kanbanGroupBy || "status";
    const container = this.contentEl;
    this.captureSearchState();
    container.empty();
    container.addClass("bpp-view");
    const header = container.createDiv({ cls: "bpp-toolbar" });
    header.createEl("h3", { text: "Kanban" });
    if (!this.plugin.settings.isPro) header.createEl("span", { cls: "bpp-badge bpp-badge-lite", text: "Lite" });
    header.createEl("span", { cls: "bpp-muted", text: `grouped by "${groupBy}"` });
    this.renderUndoButton(header);
    this.addExportButton(header, [
      {
        label: "Copy board as Markdown",
        build: () => buildMarkdownBoard(
          [...this.board.displayColumns].map(([name, rows]) => ({ name, rows })),
          this.plugin.settings.kanbanCardFields
        )
      },
      { label: "Copy as Markdown table", build: () => buildMarkdownTable(this.board.visibleRows, this.exportFields(groupBy)) },
      { label: "Export as CSV", premium: true, build: () => buildCsv(this.board.visibleRows, this.exportFields(groupBy)) }
    ]);
    this.renderAnalyticsButton(header, resolved.rows, groupBy);
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    this.renderLiteControls(container);
    renderRollupBar(container, this.plugin, filterRowsByText(resolved.rows, this.searchQuery));
    this.renderHintBar(container, "kanban", `Drag a card between two others to reorder it \u2022 Drag to another column to change ${groupBy} \u2022 \u22EF for more actions \u2022 Undo reverses the last change`);
    const input = {
      revision: token,
      rows: resolved.rows,
      formulas: (_a = resolved.def.formulas) != null ? _a : {},
      searchQuery: this.searchQuery,
      showControls: true,
      groupBy,
      swimlaneProp: this.swimlaneProp,
      hoverSource: VIEW_TYPE_KANBAN
    };
    this.lastBoardInput = input;
    this.board.render(input);
  }
  /** Group-by options come from the whole-vault frontmatter key set (not a per-render
   * scan of the resolved rows). The plugin memoizes it on the note snapshot, so it is
   * rebuilt once per vault change rather than on every render; and — because it isn't
   * limited to currently-shown rows — the picker still offers every real property on an
   * empty or heavily-filtered board, so a user is never stranded without a way to switch. */
  collectGroupByOptions(current) {
    const keys = this.plugin.getFrontmatterKeys();
    if (!current || keys.includes(current)) return keys;
    return [...keys, current].sort((a, b) => a.localeCompare(b));
  }
  renderLiteControls(container) {
    const controls = container.createDiv({ cls: "bpp-lite-controls" });
    const groupBy = this.plugin.settings.kanbanGroupBy || "status";
    const groupWrap = controls.createDiv({ cls: "bpp-lite-control" });
    groupWrap.createSpan({ cls: "bpp-muted", text: "Group by" });
    const groupSelect = groupWrap.createEl("select", { cls: "bpp-lite-select dropdown" });
    for (const option of this.collectGroupByOptions(groupBy)) {
      const el = groupSelect.createEl("option", { text: option, value: option });
      if (option === groupBy) el.selected = true;
    }
    groupSelect.addEventListener("change", () => {
      this.plugin.settings.kanbanGroupBy = groupSelect.value || "status";
      void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
    });
    this.renderManagedSearch(controls);
    const sortWrap = controls.createDiv({ cls: "bpp-lite-control" });
    sortWrap.createSpan({ cls: "bpp-muted", text: "Sort" });
    const sortSelect = sortWrap.createEl("select", { cls: "bpp-lite-select dropdown" });
    for (const option of SORT_OPTIONS) {
      const el = sortSelect.createEl("option", { text: option.label, value: option.value });
      if (option.value === this.sortBy) el.selected = true;
    }
    sortSelect.addEventListener("change", () => void this.setSortBy(sortSelect.value));
    const swimWrap = controls.createDiv({ cls: "bpp-lite-control" });
    swimWrap.createSpan({ cls: "bpp-muted", text: "Swimlanes" });
    const swimSelect = swimWrap.createEl("select", { cls: "bpp-lite-select dropdown" });
    const currentSwim = this.swimlaneProp;
    const noneSwim = swimSelect.createEl("option", { text: "None", value: "" });
    if (!currentSwim) noneSwim.selected = true;
    for (const option of this.collectGroupByOptions(currentSwim)) {
      if (option === groupBy) continue;
      const el = swimSelect.createEl("option", { text: option, value: option });
      if (option === currentSwim) el.selected = true;
    }
    swimSelect.addEventListener("change", () => {
      this.plugin.settings.kanbanSwimlaneBy = swimSelect.value.trim();
      void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
    });
    if (currentSwim) {
      const layoutWrap = controls.createDiv({ cls: "bpp-lite-control" });
      layoutWrap.createSpan({ cls: "bpp-muted", text: "Layout" });
      const layoutSelect = layoutWrap.createEl("select", { cls: "bpp-lite-select dropdown" });
      layoutSelect.createEl("option", { text: "Lanes", value: "lanes" });
      layoutSelect.createEl("option", { text: "Nested columns", value: "columns" });
      layoutSelect.value = this.plugin.settings.kanbanSwimlaneLayout === "columns" ? "columns" : "lanes";
      layoutSelect.addEventListener("change", () => {
        this.plugin.settings.kanbanSwimlaneLayout = layoutSelect.value === "columns" ? "columns" : "lanes";
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
      });
    }
    const columnSets = this.plugin.settings.kanbanColumnSets;
    if (columnSets.length > 0) {
      const setWrap = controls.createDiv({ cls: "bpp-lite-control" });
      setWrap.createSpan({ cls: "bpp-muted", text: "Column set" });
      const setSelect = setWrap.createEl("select", { cls: "bpp-lite-select dropdown" });
      setSelect.createEl("option", { text: "Apply\u2026", value: "" });
      for (const cs of columnSets) setSelect.createEl("option", { text: cs.name, value: cs.id });
      setSelect.addEventListener("change", () => {
        const chosen = columnSets.find((c) => c.id === setSelect.value);
        setSelect.value = "";
        if (chosen) void this.board.applyColumnSet(chosen);
      });
    }
    const toggleWrap = controls.createDiv({ cls: "bpp-lite-control bpp-lite-control-toggle" });
    const toggle = toggleWrap.createEl("input", { type: "checkbox" });
    toggle.checked = this.hideDoneColumn;
    toggle.addEventListener("change", () => void this.setHideDone(toggle.checked));
    toggleWrap.createSpan({ cls: "bpp-muted", text: "Hide done" });
    const bulkWrap = controls.createDiv({ cls: "bpp-lite-control" });
    const bulkBtn = bulkWrap.createEl("button", { cls: "bpp-lite-btn", text: "Bulk edit" });
    bulkBtn.setAttr("aria-label", "Bulk edit the visible cards");
    bulkBtn.addEventListener("click", () => this.board.openBulkEdit());
  }
  /**
   * The premium "Analytics" toolbar button. Computes a board-analytics snapshot from the
   * rows this render resolved (deterministic `now`) and shows it in a modal — cards by
   * column, workload by assignee, weekly throughput, cycle time, aging. Free tier gets an
   * upgrade nudge instead.
   */
  renderAnalyticsButton(header, rows, groupBy) {
    const btn = header.createEl("button", {
      cls: "bpp-analytics-btn",
      text: "\u{1F4CA} Analytics",
      attr: { "aria-label": "Board analytics" }
    });
    btn.addEventListener("click", () => {
      if (!this.plugin.settings.isPro) {
        new import_obsidian7.Notice("Analytics is a Premium feature \u2014 unlock Bases Power Pack to use it.");
        this.openSettings();
        return;
      }
      const s = this.plugin.settings;
      const data = computeAnalytics(rows, {
        groupBy,
        isDone: (r) => isRowDone(r, groupBy, s.kanbanDoneValue),
        assigneeProp: s.kanbanCardAvatarProp.trim(),
        completedProp: s.kanbanCompletedProp.trim(),
        now: Date.now()
      });
      new AnalyticsModal(this.app, data).open();
    });
  }
  /** Fields for a row-oriented export (Markdown table / CSV): the note title, the
   * group-by value, then each configured card field, de-duplicated. */
  exportFields(groupBy) {
    return [.../* @__PURE__ */ new Set(["name", groupBy, ...this.plugin.settings.kanbanCardFields])];
  }
};

// src/views/dqlModal.ts
var import_obsidian10 = require("obsidian");

// src/query/dql.ts
var CLAUSE_WORDS = ["TABLE", "LIST", "TASK", "CALENDAR", "FROM", "WHERE", "SORT", "GROUP BY", "FLATTEN", "LIMIT"];
function atLineStart(src, i) {
  for (let j = i - 1; j >= 0; j--) {
    const ch = src[j];
    if (ch === "\n") return true;
    if (ch !== " " && ch !== "	" && ch !== "\r") return false;
  }
  return true;
}
function clauseAt(src, i, lowerStyle = false) {
  const before = i === 0 ? " " : src[i - 1];
  if (/[\w.$]/.test(before)) return null;
  const upper = src.toUpperCase();
  for (const kw of CLAUSE_WORDS) {
    if (!upper.startsWith(kw, i)) continue;
    const after = src[i + kw.length];
    if (after !== void 0 && /[\w.$]/.test(after)) continue;
    if (/^\s*(?:[=<>]|!=|\)|,|\|\||&&)/.test(src.slice(i + kw.length))) continue;
    if (src.startsWith(kw, i) || atLineStart(src, i)) return kw;
    if (lowerStyle && src.startsWith(kw.toLowerCase(), i)) return kw;
  }
  return null;
}
function splitClauses(src) {
  const out = [];
  let depth = 0;
  let quote2 = null;
  let start = 0;
  let keyword = "";
  const lowerStyle = /^\s*(?:table|list|task|calendar)(?![\w.$])/.test(src);
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quote2) {
      if (ch === "\\") i++;
      else if (ch === quote2) quote2 = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote2 = ch;
      continue;
    }
    if (ch === "(" || ch === "[") {
      depth++;
      continue;
    }
    if (ch === ")" || ch === "]") {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth !== 0) continue;
    const kw = clauseAt(src, i, lowerStyle);
    if (!kw) continue;
    if (keyword) out.push({ keyword, body: src.slice(start, i).trim() });
    else if (src.slice(0, i).trim().length > 0) out.push({ keyword: "", body: src.slice(0, i).trim() });
    keyword = kw;
    i += kw.length - 1;
    start = i + 1;
  }
  if (keyword) out.push({ keyword, body: src.slice(start).trim() });
  else if (src.trim().length > 0) out.push({ keyword: "", body: src.trim() });
  return out;
}
function splitTopLevel(src, delimiter) {
  const out = [];
  let depth = 0;
  let quote2 = null;
  let current = "";
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quote2) {
      current += ch;
      if (ch === "\\" && i + 1 < src.length) {
        current += src[++i];
      } else if (ch === quote2) quote2 = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote2 = ch;
      current += ch;
      continue;
    }
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if (ch === delimiter && depth === 0) {
      out.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  out.push(current);
  return out.map((s) => s.trim()).filter((s) => s.length > 0);
}
var KNOWN_FUNCTIONS = /* @__PURE__ */ new Set([
  "sum",
  "avg",
  "min",
  "max",
  "count",
  "round",
  "floor",
  "ceil",
  "abs",
  "sqrt",
  "length",
  "lower",
  "upper",
  "trim",
  "contains",
  "startswith",
  "endswith",
  "empty",
  "notempty",
  "number",
  "string",
  "concat",
  "join",
  "default",
  "list",
  "date",
  "datediff",
  "today",
  "if",
  "prop",
  "hastag"
]);
var FUNCTION_ALIASES = {
  econtains: "contains",
  icontains: "contains",
  containsword: "contains",
  choice: "if",
  ldefault: "default",
  nonnull: "default",
  lower: "lower",
  upper: "upper"
};
var APPROXIMATE_ALIASES = /* @__PURE__ */ new Set(["econtains", "containsword"]);
var TASK_FIELD_RE = /(?<![\w.$])([A-Za-z][A-Za-z]*)(?![\w$.]|\s*\()/g;
var DATAVIEW_TASK_FIELDS = {
  completed: "task.done",
  checked: "task.checked",
  status: "task.status",
  text: "task.text",
  line: "task.line",
  parent: "task.parent",
  tags: "task.tags",
  path: "file.path"
};
var UNSUPPORTED_TASK_FIELDS = /* @__PURE__ */ new Set([
  "fullycompleted",
  "children",
  "subtasks",
  "visual",
  "annotated",
  "blockid",
  "linecount",
  "outlinks",
  "link",
  "section",
  "header",
  "position",
  "symbol",
  "real",
  "task",
  "list"
]);
function mapOutsideStrings(src, fn) {
  let out = "";
  let quote2 = null;
  let chunk = "";
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quote2) {
      out += ch;
      if (ch === "\\" && i + 1 < src.length) out += src[++i];
      else if (ch === quote2) quote2 = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      out += fn(chunk);
      chunk = "";
      quote2 = ch;
      out += ch;
      continue;
    }
    chunk += ch;
  }
  return out + fn(chunk);
}
function translateExpression(src, opts = {}) {
  const warnings = [];
  const unsupported = [];
  let usedNow = false;
  const approximated = /* @__PURE__ */ new Set();
  const renamedTaskFields = /* @__PURE__ */ new Set();
  const out = mapOutsideStrings(src, (chunk) => {
    let c = chunk;
    if (opts.task) {
      c = c.replace(TASK_FIELD_RE, (match, name) => {
        const lower = name.toLowerCase();
        if (!Object.prototype.hasOwnProperty.call(DATAVIEW_TASK_FIELDS, lower)) return match;
        const mapped = DATAVIEW_TASK_FIELDS[lower];
        renamedTaskFields.add(`${name} \u2192 ${mapped}`);
        return mapped;
      });
    }
    c = c.replace(/\band\b/gi, "&&").replace(/\bor\b/gi, "||").replace(/\bnot\b/gi, "!");
    c = c.replace(/(^|[^=!<>])=(?!=)/g, "$1==");
    c = c.replace(/\bdate\s*\(\s*today\s*\)/gi, "today()");
    c = c.replace(/\bdate\s*\(\s*now\s*\)/gi, () => {
      usedNow = true;
      return "today()";
    });
    c = c.replace(/\bdate\s*\(\s*(\d{4}-\d{2}-\d{2}(?:T[\d:.]+)?)\s*\)/g, 'date("$1")');
    c = c.replace(/\b([A-Za-z_]\w*)\s*\(/g, (match, name) => {
      const lower = name.toLowerCase();
      const alias = FUNCTION_ALIASES[lower];
      if (!alias) return match;
      if (APPROXIMATE_ALIASES.has(lower)) approximated.add(name);
      return `${alias}(`;
    });
    return c;
  });
  if (usedNow) warnings.push("`date(now)` has no time-of-day equivalent \u2014 converted to `today()` (whole days).");
  for (const name of approximated) {
    warnings.push(`\`${name}()\` was converted to \`contains()\`, a case-insensitive substring match \u2014 results may differ.`);
  }
  const code = out.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, '""');
  const callRe = /\b([A-Za-z_]\w*)\s*\(/g;
  let m;
  while ((m = callRe.exec(code)) !== null) {
    const name = m[1].toLowerCase();
    if (!KNOWN_FUNCTIONS.has(name)) unsupported.push(`${m[1]}()`);
  }
  if (opts.task) {
    TASK_FIELD_RE.lastIndex = 0;
    let f;
    while ((f = TASK_FIELD_RE.exec(code)) !== null) {
      if (UNSUPPORTED_TASK_FIELDS.has(f[1].toLowerCase())) unsupported.push(`the task field \`${f[1]}\``);
    }
    if (renamedTaskFields.size > 0) {
      warnings.push(`TASK fields renamed for task rows: ${[...renamedTaskFields].join(", ")}.`);
    }
  }
  for (const token of ["this.", "file.tasks", "file.lists", "file.day", "file.cday", "file.mday", "file.starred", "rows."]) {
    if (code.includes(token)) unsupported.push(token);
  }
  return { expr: out.trim(), warnings, unsupported: [...new Set(unsupported)] };
}
function translateFrom(src) {
  const warnings = [];
  const errors = [];
  const trimmed = src.trim();
  if (trimmed.length === 0) return { expr: "", warnings, errors };
  const parts = tokenizeFrom(trimmed);
  const expr = buildFrom(parts, warnings, errors);
  return { expr, warnings, errors };
}
function tokenizeFrom(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === "(") {
      tokens.push({ t: "paren", v: "(" });
      i++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ t: "paren", v: ")" });
      i++;
      continue;
    }
    if (ch === "-" || ch === "!") {
      tokens.push({ t: "op", v: "!" });
      i++;
      continue;
    }
    const rest = src.slice(i);
    const word = /^(and|or)\b/i.exec(rest);
    if (word) {
      tokens.push({ t: "op", v: word[1].toLowerCase() === "and" ? "&&" : "||" });
      i += word[0].length;
      continue;
    }
    if (ch === "#") {
      const m = /^#[^\s()]+/.exec(rest);
      tokens.push({ t: "src", v: m[0] });
      i += m[0].length;
      continue;
    }
    if (ch === '"') {
      const m = /^"((?:[^"\\]|\\.)*)"/.exec(rest);
      if (!m) break;
      tokens.push({ t: "src", v: m[0] });
      i += m[0].length;
      continue;
    }
    if (rest.startsWith("[[")) {
      const end = rest.indexOf("]]");
      if (end < 0) break;
      tokens.push({ t: "src", v: rest.slice(0, end + 2) });
      i += end + 2;
      continue;
    }
    const call = /^[A-Za-z_]\w*\s*\(/.exec(rest);
    if (call) {
      let depth = 0;
      let j = i;
      for (; j < src.length; j++) {
        if (src[j] === "(") depth++;
        else if (src[j] === ")") {
          depth--;
          if (depth === 0) {
            j++;
            break;
          }
        }
      }
      tokens.push({ t: "src", v: src.slice(i, j) });
      i = j;
      continue;
    }
    const chunk = /^[^\s()]+/.exec(rest);
    tokens.push({ t: "src", v: chunk[0] });
    i += chunk[0].length;
  }
  return tokens;
}
function atomToExpr(atom, warnings, errors) {
  if (atom.startsWith("#")) {
    return `hastag(file.tags, ${quote(atom.slice(1))})`;
  }
  if (atom.startsWith('"')) {
    const folder = atom.slice(1, -1).replace(/\\(.)/g, "$1").replace(/\/+$/, "");
    if (folder.length === 0) return null;
    return `(startswith(file.path, ${quote(`${folder}/`)}) || file.path == ${quote(`${folder}.md`)})`;
  }
  if (atom.startsWith("[[")) {
    const name = atom.slice(2, -2).split("|")[0].trim();
    return `contains(file.outlinks, ${quote(name)})`;
  }
  const call = /^([A-Za-z_]\w*)\s*\((.*)\)$/s.exec(atom);
  if (call) {
    const fn = call[1].toLowerCase();
    const inner = call[2].trim();
    if (fn === "outgoing") {
      const name = inner.replace(/^\[\[/, "").replace(/\]\]$/, "").split("|")[0].trim();
      return `contains(file.inlinks, ${quote(name)})`;
    }
    if (fn === "incoming") {
      const name = inner.replace(/^\[\[/, "").replace(/\]\]$/, "").split("|")[0].trim();
      return `contains(file.outlinks, ${quote(name)})`;
    }
    errors.push(`FROM source \`${fn}(\u2026)\` has no Bases equivalent and was dropped.`);
    return null;
  }
  warnings.push(`FROM source \`${atom}\` wasn't recognized and was ignored.`);
  return null;
}
function buildFrom(tokens, warnings, errors) {
  let out = "";
  let pendingNot = false;
  for (const tok of tokens) {
    if (tok.t === "op") {
      if (tok.v === "!") {
        pendingNot = true;
        continue;
      }
      out += ` ${tok.v} `;
      continue;
    }
    if (tok.t === "paren") {
      if (tok.v === "(" && pendingNot) {
        out += "!(";
        pendingNot = false;
      } else out += tok.v;
      continue;
    }
    const expr = atomToExpr(tok.v, warnings, errors);
    if (expr === null) {
      pendingNot = false;
      continue;
    }
    out += pendingNot ? `!(${expr})` : expr;
    pendingNot = false;
  }
  let prev = "";
  while (prev !== out) {
    prev = out;
    out = out.replace(/!?\(\s*\)/g, "").replace(/(&&|\|\|)\s*(&&|\|\|)/g, "$2").replace(/(^|\()\s*(?:&&|\|\|)\s*/g, "$1").replace(/\s*(?:&&|\|\|)\s*($|\))/g, "$1").trim();
  }
  return out;
}
function quote(s) {
  return `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
function parseColumns(body) {
  let rest = body.trim();
  let withoutId = false;
  const woid = /^WITHOUT\s+ID\b/i.exec(rest);
  if (woid) {
    withoutId = true;
    rest = rest.slice(woid[0].length).trim();
  }
  const columns = [];
  for (const part of splitTopLevel(rest, ",")) {
    const m = /^(.*?)\s+AS\s+("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[\w$.]+)\s*$/is.exec(part);
    if (m) {
      const alias = m[2].replace(/^["']|["']$/g, "");
      columns.push({ expr: m[1].trim(), alias });
    } else {
      columns.push({ expr: part, alias: part });
    }
  }
  return { withoutId, columns };
}
function parseSort(body) {
  const out = [];
  for (const part of splitTopLevel(body, ",")) {
    const m = /^(.*?)\s+(ASC|DESC|ASCENDING|DESCENDING)\s*$/is.exec(part);
    if (m) out.push({ expr: m[1].trim(), dir: /^DESC/i.test(m[2]) ? "desc" : "asc" });
    else out.push({ expr: part, dir: "asc" });
  }
  return out;
}
function parseDql(source) {
  const errors = [];
  const clauses = splitClauses(stripCodeFence(source));
  const query = {
    kind: "table",
    withoutId: false,
    columns: [],
    from: "",
    where: [],
    sort: [],
    groupBy: null,
    flatten: null,
    limit: null
  };
  let sawKind = false;
  for (const clause of clauses) {
    switch (clause.keyword) {
      case "TABLE": {
        query.kind = "table";
        sawKind = true;
        const parsed = parseColumns(clause.body);
        query.withoutId = parsed.withoutId;
        query.columns = parsed.columns;
        break;
      }
      case "LIST":
        query.kind = "list";
        sawKind = true;
        if (clause.body.trim().length > 0) query.columns = [{ expr: clause.body.trim(), alias: clause.body.trim() }];
        break;
      case "TASK":
        query.kind = "task";
        sawKind = true;
        break;
      case "CALENDAR":
        query.kind = "calendar";
        sawKind = true;
        if (clause.body.trim().length > 0) query.columns = [{ expr: clause.body.trim(), alias: "date" }];
        break;
      case "FROM":
        query.from = clause.body;
        break;
      case "WHERE":
        if (clause.body.trim().length > 0) query.where.push(clause.body.trim());
        break;
      case "SORT":
        query.sort.push(...parseSort(clause.body));
        break;
      case "GROUP BY":
        query.groupBy = clause.body.trim() || null;
        break;
      case "FLATTEN": {
        const m = /^(.*?)\s+AS\s+([\w$.]+)\s*$/is.exec(clause.body.trim());
        query.flatten = m ? { expr: m[1].trim(), as: m[2] } : { expr: clause.body.trim(), as: "" };
        break;
      }
      case "LIMIT": {
        const n = Number.parseInt(clause.body.trim(), 10);
        if (Number.isFinite(n)) query.limit = n;
        break;
      }
      default:
        if (clause.body.trim().length > 0) {
          errors.push(`Couldn't read \`${truncate(clause.body)}\` \u2014 expected the query to start with TABLE, LIST, TASK, or CALENDAR.`);
        }
    }
  }
  if (!sawKind) errors.push("No TABLE / LIST / TASK / CALENDAR clause found.");
  return { query, errors };
}
function stripCodeFence(src) {
  const m = /^\s*(?:```|~~~)\s*\w*\s*\n([\s\S]*?)\n?\s*(?:```|~~~)\s*$/.exec(src);
  return m ? m[1] : src;
}
function truncate(s, n = 48) {
  return s.length > n ? `${s.slice(0, n)}\u2026` : s;
}
function formulaName(alias, taken) {
  const base = alias.replace(/[^\w]+/g, "_").replace(/^_+|_+$/g, "") || "col";
  const stem = /^\d/.test(base) ? `c_${base}` : base;
  let name = stem;
  for (let i = 2; taken.has(name); i++) name = `${stem}_${i}`;
  return name;
}
function isBareProperty(expr) {
  return /^[A-Za-z_$][\w$]*(?:\.[\w$]+)*$/.test(expr.trim());
}
function convertDql(source) {
  const { query, errors: parseErrors } = parseDql(source);
  const warnings = [];
  const errors = [...parseErrors];
  const conditions = [];
  const taskOpts = { task: query.kind === "task" };
  if (query.from.trim().length > 0) {
    const from = translateFrom(query.from);
    warnings.push(...from.warnings);
    errors.push(...from.errors);
    if (from.expr.length > 0) conditions.push(from.expr);
  }
  for (const clause of query.where) {
    const t = translateExpression(clause, taskOpts);
    warnings.push(...t.warnings);
    if (t.unsupported.length > 0) {
      errors.push(
        `WHERE clause \`${truncate(clause)}\` was DROPPED \u2014 no equivalent for ${t.unsupported.join(", ")}. It is left out rather than converted into a filter that would hide every note.`
      );
      continue;
    }
    conditions.push(t.expr);
  }
  if (query.kind === "task") {
    warnings.push("TASK query: switch the row source to **Tasks** in settings so each checkbox becomes a row.");
  }
  const formulas = {};
  const order = [];
  const taken = /* @__PURE__ */ new Set();
  for (const col of query.columns) {
    const t = translateExpression(col.expr, taskOpts);
    warnings.push(...t.warnings);
    if (t.unsupported.length > 0) {
      warnings.push(`Column \`${truncate(col.expr)}\` uses ${t.unsupported.join(", ")} and was skipped.`);
      continue;
    }
    if (isBareProperty(t.expr)) {
      order.push(t.expr);
      continue;
    }
    const name = formulaName(col.alias, taken);
    taken.add(name);
    formulas[name] = t.expr;
    order.push(`formula.${name}`);
  }
  if (query.sort.length > 0) {
    warnings.push(
      `SORT isn't stored in the base \u2014 set it from the view's Sort control (${query.sort.map((s) => `${s.expr} ${s.dir}`).join(", ")}).`
    );
  }
  if (query.limit !== null) warnings.push(`LIMIT ${query.limit} isn't supported \u2014 the view shows every matching row.`);
  if (query.flatten) {
    const t = translateExpression(query.flatten.expr, taskOpts);
    if (t.unsupported.length > 0) {
      errors.push(`FLATTEN \`${truncate(query.flatten.expr)}\` was dropped \u2014 no equivalent for ${t.unsupported.join(", ")}.`);
      query.flatten = null;
    } else {
      query.flatten = { expr: t.expr, as: query.flatten.as };
    }
  }
  const suggestedSettings = {};
  let groupExpr = null;
  if (query.groupBy) {
    const t = translateExpression(query.groupBy, taskOpts);
    if (t.unsupported.length > 0) {
      warnings.push(`GROUP BY \`${truncate(query.groupBy)}\` uses ${t.unsupported.join(", ")} and was skipped.`);
    } else {
      groupExpr = t.expr;
      suggestedSettings.kanbanGroupBy = t.expr;
    }
  }
  const suggestedView = query.kind === "calendar" ? "calendar" : groupExpr || query.kind === "task" ? "kanban" : "gallery";
  if (query.kind === "calendar" && query.columns[0]) {
    suggestedSettings.calendarDateProp = query.columns[0].expr;
  }
  if (query.flatten) {
    suggestedSettings.flattenExpression = query.flatten.expr;
    if (query.flatten.as) suggestedSettings.flattenAs = query.flatten.as;
  }
  const filters = conditions.length === 0 ? null : conditions.length === 1 ? conditions[0] : { and: conditions };
  return { query, filters, formulas, suggestedView, suggestedSettings, order, warnings, errors };
}
function yamlScalar(s) {
  return `'${s.replace(/'/g, "''")}'`;
}
function emitFilter(node, indent, out) {
  if (node === null || node === void 0) return;
  if (typeof node === "string") {
    out.push(`${indent}- ${yamlScalar(node)}`);
    return;
  }
  if (Array.isArray(node)) {
    for (const child of node) emitFilter(child, indent, out);
    return;
  }
  if ("and" in node && Array.isArray(node.and)) {
    out.push(`${indent}- and:`);
    for (const child of node.and) emitFilter(child, `${indent}    `, out);
    return;
  }
  if ("or" in node && Array.isArray(node.or)) {
    out.push(`${indent}- or:`);
    for (const child of node.or) emitFilter(child, `${indent}    `, out);
    return;
  }
  if ("not" in node) {
    out.push(`${indent}- not:`);
    emitFilter(node.not, `${indent}    `, out);
  }
}
function conversionToBaseYaml(conversion, viewName = "Converted query") {
  const out = [];
  out.push("# Generated by Bases Power Pack from a Dataview query.");
  for (const e of conversion.errors) out.push(`# DROPPED: ${e.replace(/\n/g, " ")}`);
  for (const w of conversion.warnings) out.push(`# NOTE: ${w.replace(/\n/g, " ")}`);
  out.push("");
  if (conversion.filters) {
    const node = conversion.filters;
    if (typeof node === "object" && node !== null && "and" in node && Array.isArray(node.and)) {
      out.push("filters:");
      out.push("  and:");
      for (const child of node.and) emitFilter(child, "    ", out);
    } else if (typeof node === "string") {
      out.push("filters:");
      out.push(`  and:`);
      out.push(`    - ${yamlScalar(node)}`);
    }
  }
  const formulaEntries = Object.entries(conversion.formulas);
  if (formulaEntries.length > 0) {
    out.push("formulas:");
    for (const [name, expr] of formulaEntries) out.push(`  ${name}: ${yamlScalar(expr)}`);
  }
  out.push("views:");
  out.push(`  - type: ${conversion.suggestedView}`);
  out.push(`    name: ${yamlScalar(viewName)}`);
  if (conversion.suggestedSettings.kanbanGroupBy) {
    out.push(`    group: ${yamlScalar(conversion.suggestedSettings.kanbanGroupBy)}`);
  }
  if (conversion.order.length > 0) {
    out.push("    order:");
    for (const col of conversion.order) out.push(`      - ${yamlScalar(col)}`);
  }
  return `${out.join("\n")}
`;
}

// src/views/calendarView.ts
var import_obsidian8 = require("obsidian");
var VIEW_TYPE_CALENDAR = "bpp-calendar-view";
var CalendarView = class extends PowerPackView {
  constructor() {
    super(...arguments);
    /** Anchor day the visible period is derived from (month/week/agenda all use it). */
    this.anchor = todayIso();
    /** The rows the current paint was built from. A drag hands over only a row id,
     * and the original value has to be read from the ROW — a task row keeps its
     * date on the checkbox line, where the file's frontmatter cache can't see it. */
    this.rows = [];
  }
  getViewType() {
    return VIEW_TYPE_CALENDAR;
  }
  getDisplayText() {
    return "Power Pack: Calendar";
  }
  getIcon() {
    return "calendar";
  }
  get mode() {
    return this.plugin.settings.calendarViewMode;
  }
  async render() {
    const token = ++this.renderToken;
    const container = this.contentEl;
    if (!this.plugin.settings.isPro) {
      container.empty();
      container.addClass("bpp-view");
      this.renderUpgradeNotice(
        container,
        "\u{1F4C5}",
        "Calendar is a Premium view",
        "See your notes on a real calendar and reschedule them by hand.",
        [
          "Drag a note to any day to reschedule it",
          "Click a day to create a note already dated",
          "Month, week, and agenda layouts",
          "Overdue section + color-by-property"
        ]
      );
      return;
    }
    const resolved = await this.resolveView();
    if (this.isStale(token)) return;
    this.captureSearchState();
    container.empty();
    container.addClass("bpp-view");
    const dateProp = this.plugin.settings.calendarDateProp || "due";
    this.renderToolbar(container, dateProp);
    this.renderHintBar(
      container,
      "calendar",
      "Drag an event to another day to reschedule \u2022 Hover a day and click + to add a note \u2022 \u22EF opens actions"
    );
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    renderRollupBar(container, this.plugin, rows);
    this.rows = rows;
    const byDay = this.collectByDay(rows, dateProp);
    if (this.mode === "agenda") this.renderAgenda(container, byDay, dateProp);
    else if (this.mode === "week") this.renderWeek(container, byDay, dateProp);
    else this.renderMonth(container, byDay, dateProp);
    if (byDay.size === 0 && this.mode !== "agenda") {
      if (this.searchQuery) {
        this.renderEmptyState(container, {
          title: "No matches",
          body: "No notes match the current search.",
          actions: [{ label: "Clear search", onClick: () => {
            this.searchQuery = "";
            void this.render();
          } }]
        });
      } else if (resolved.rows.length === 0) {
        this.renderNoRowsState(container, resolved);
      } else {
        this.renderEmptyState(container, {
          title: "No dated notes yet",
          body: `Nothing has a "${dateProp}" date. Pick the date property in the toolbar, add "${dateProp}: ${todayIso()}" to a note, or hover a day and click + to create one.`,
          actions: [{ label: "Open settings", onClick: () => this.openSettings() }]
        });
      }
    }
  }
  // ---- toolbar --------------------------------------------------------------
  renderToolbar(container, dateProp) {
    const toolbar = container.createDiv({ cls: "bpp-toolbar" });
    toolbar.createEl("h3", { text: "Calendar" });
    const modes = toolbar.createDiv({ cls: "bpp-segmented" });
    const addMode = (mode, label) => {
      const btn = modes.createEl("button", { text: label, cls: "bpp-seg-btn" });
      if (this.mode === mode) btn.addClass("is-active");
      btn.addEventListener("click", () => void this.setMode(mode));
    };
    addMode("month", "Month");
    addMode("week", "Week");
    addMode("agenda", "Agenda");
    const nav = toolbar.createDiv({ cls: "bpp-cal-nav" });
    const prev = nav.createEl("button", { cls: "clickable-icon bpp-cal-step", attr: { "aria-label": "Previous" } });
    (0, import_obsidian8.setIcon)(prev, "chevron-left");
    const today = nav.createEl("button", { text: "Today" });
    const next = nav.createEl("button", { cls: "clickable-icon bpp-cal-step", attr: { "aria-label": "Next" } });
    (0, import_obsidian8.setIcon)(next, "chevron-right");
    prev.addEventListener("click", () => this.shift(-1));
    next.addEventListener("click", () => this.shift(1));
    today.addEventListener("click", () => {
      this.anchor = todayIso();
      void this.render();
    });
    nav.createSpan({ cls: "bpp-cal-label", text: this.periodLabel() });
    renderPropertySelect(toolbar, "Dates from", this.plugin.getFrontmatterKeys(), dateProp, (value) => {
      this.plugin.settings.calendarDateProp = value || "due";
      void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
    });
    this.renderUndoButton(toolbar);
    this.renderManagedSearch(toolbar);
  }
  async setMode(mode) {
    if (this.plugin.settings.calendarViewMode === mode) return;
    this.plugin.settings.calendarViewMode = mode;
    await this.plugin.saveSettings();
    await this.render();
  }
  periodLabel() {
    if (this.mode === "week") {
      const keys = weekKeys(this.anchor);
      return `${keys[0]} \u2013 ${keys[6]}`;
    }
    if (this.mode === "agenda") return "Upcoming";
    const d = /* @__PURE__ */ new Date(`${this.anchor}T00:00:00`);
    return d.toLocaleString(void 0, { month: "long", year: "numeric" });
  }
  /** Move the visible period by one unit (month/week); agenda ignores it. */
  shift(delta) {
    if (this.mode === "week") {
      this.anchor = shiftIso(startOfWeekIso(this.anchor), delta * 7);
    } else if (this.mode === "month") {
      const d = /* @__PURE__ */ new Date(`${this.anchor}T00:00:00`);
      d.setMonth(d.getMonth() + delta, 1);
      this.anchor = todayIso(d);
    }
    void this.render();
  }
  // ---- data -----------------------------------------------------------------
  /** Map "YYYY-MM-DD" -> rows whose date property falls on that day. */
  collectByDay(rows, dateProp) {
    const map = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const key = toIsoDateKey(row.scope.get(dateProp));
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(row);
    }
    return map;
  }
  // ---- month ----------------------------------------------------------------
  renderMonth(container, byDay, dateProp) {
    const grid = container.createDiv({ cls: "bpp-cal-grid" });
    for (const w of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) {
      grid.createDiv({ cls: "bpp-cal-weekday", text: w });
    }
    const anchor = /* @__PURE__ */ new Date(`${this.anchor}T00:00:00`);
    const year = anchor.getFullYear();
    const month = anchor.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let i = 0; i < startOffset; i++) grid.createDiv({ cls: "bpp-cal-cell bpp-cal-empty" });
    const today = todayIso();
    for (let day = 1; day <= daysInMonth; day++) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const cell = this.renderDayCell(grid, key, dateProp, byDay.get(key) || [], today);
      cell.createDiv({ cls: "bpp-cal-daynum", text: String(day) });
      this.renderCellEvents(cell, byDay.get(key) || [], dateProp, key < today);
    }
  }
  // ---- week -----------------------------------------------------------------
  renderWeek(container, byDay, dateProp) {
    const grid = container.createDiv({ cls: "bpp-cal-grid bpp-cal-week" });
    const today = todayIso();
    for (const key of weekKeys(this.anchor)) {
      grid.createDiv({ cls: "bpp-cal-weekday", text: dayLabel(key) });
    }
    for (const key of weekKeys(this.anchor)) {
      const cell = this.renderDayCell(grid, key, dateProp, byDay.get(key) || [], today);
      this.renderCellEvents(cell, byDay.get(key) || [], dateProp, key < today);
    }
  }
  /** A day cell that is a drop target for reschedule and offers a create button. */
  renderDayCell(grid, key, dateProp, _rows, today) {
    const cell = grid.createDiv({ cls: "bpp-cal-cell" });
    if (key === today) cell.addClass("is-today");
    const add = cell.createEl("button", {
      cls: "bpp-cal-add",
      text: "+",
      attr: { "aria-label": `Create a note on ${key}` }
    });
    add.addEventListener("click", (evt) => {
      evt.stopPropagation();
      void this.createOnDay(key, dateProp);
    });
    cell.addEventListener("dragover", (evt) => {
      var _a, _b;
      if (!((_b = (_a = evt.dataTransfer) == null ? void 0 : _a.types) != null ? _b : []).includes(DND_ROW)) return;
      evt.preventDefault();
      cell.addClass("is-drop-target");
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
    });
    cell.addEventListener("dragleave", (evt) => {
      if (this.dragTrulyLeft(cell, evt)) cell.removeClass("is-drop-target");
    });
    cell.addEventListener("drop", (evt) => {
      var _a, _b;
      cell.removeClass("is-drop-target");
      const rowId = ((_a = evt.dataTransfer) == null ? void 0 : _a.getData(DND_ROW)) || ((_b = evt.dataTransfer) == null ? void 0 : _b.getData("text/plain"));
      if (!rowId) return;
      evt.preventDefault();
      void this.reschedule(rowId, dateProp, key);
    });
    return cell;
  }
  renderCellEvents(cell, rows, dateProp, isPast = false) {
    const colorProp = this.plugin.settings.calendarColorProp.trim();
    for (const row of rows) {
      const ev = cell.createDiv({ cls: "bpp-cal-event" });
      this.applyColorRule(ev, row);
      if (isPast && !this.isDone(row)) ev.addClass("is-overdue");
      ev.createSpan({ cls: "bpp-cal-event-label", text: row.name });
      const openMenu = (a) => this.openEventMenu(a, row, dateProp);
      if (colorProp) {
        const value = toStr(row.scope.get(colorProp));
        if (value) {
          ev.addClass("is-colored");
          ev.setCssProps({ "--bpp-col-hue": String(columnHue(value)) });
        }
      }
      ev.draggable = true;
      ev.addEventListener("dragstart", (evt) => {
        var _a, _b;
        ev.addClass("is-dragging");
        (_a = evt.dataTransfer) == null ? void 0 : _a.setData(DND_ROW, row.id);
        (_b = evt.dataTransfer) == null ? void 0 : _b.setData("text/plain", row.id);
        if (evt.dataTransfer) evt.dataTransfer.effectAllowed = "move";
      });
      ev.addEventListener("dragend", () => ev.removeClass("is-dragging"));
      ev.addEventListener("click", () => this.openRow(row));
      this.makeItemAccessible(ev, row.name, () => this.openRow(row), openMenu);
      ev.addEventListener("contextmenu", (evt) => openMenu(evt));
      this.addOverflowButton(ev, row.name, openMenu);
    }
  }
  /** Action menu for a calendar event — reachable by right-click, the "⋯" button
   * (touch), or the keyboard. Reschedules via a prompt (no drag), plus shared actions. */
  openEventMenu(anchor, row, dateProp) {
    if (isMouseAnchor(anchor)) anchor.preventDefault();
    const after = () => void this.render();
    const menu = new import_obsidian8.Menu();
    menu.addItem(
      (i) => i.setTitle("Reschedule\u2026").setIcon("calendar-clock").onClick(() => {
        var _a;
        const current = (_a = toIsoDateKey(row.scope.get(dateProp))) != null ? _a : todayIso();
        new PromptModal(this.app, {
          title: `Reschedule "${row.name}"`,
          value: current,
          placeholder: "YYYY-MM-DD",
          cta: "Reschedule",
          onSubmit: (v) => {
            const key = toIsoDateKey(v);
            if (!key) {
              new import_obsidian8.Notice("Enter a date as YYYY-MM-DD.");
              return;
            }
            void this.reschedule(row.id, dateProp, key);
          }
        }).open();
      })
    );
    menu.addSeparator();
    this.addCommonRowMenuItems(menu, row, this.plugin.settings.kanbanCardFields, after);
    this.showMenuAtAnchor(menu, anchor);
  }
  // ---- agenda ---------------------------------------------------------------
  renderAgenda(container, byDay, dateProp) {
    var _a, _b;
    const today = todayIso();
    const overdueDays = [];
    let overdueCount = 0;
    for (const key of [...byDay.keys()].filter((k) => k < today).sort()) {
      const rows = ((_a = byDay.get(key)) != null ? _a : []).filter((row) => !this.isDone(row));
      if (rows.length === 0) continue;
      overdueDays.push({ key, rows });
      overdueCount += rows.length;
    }
    const upcoming = [...byDay.keys()].filter((key) => key >= today).sort();
    const list = container.createDiv({ cls: "bpp-agenda" });
    if (overdueDays.length === 0 && upcoming.length === 0) {
      list.createDiv({
        cls: "bpp-empty",
        text: this.searchQuery ? "No dated notes match the current search." : "No dated notes yet."
      });
      return;
    }
    if (overdueDays.length > 0) {
      const head = list.createDiv({ cls: "bpp-agenda-section is-overdue" });
      head.createSpan({ text: "Overdue" });
      head.createSpan({ cls: "bpp-badge bpp-badge-warn", text: String(overdueCount) });
      for (const { key, rows } of overdueDays) this.renderAgendaDay(list, key, rows, dateProp, today, true);
      if (upcoming.length > 0) {
        list.createDiv({ cls: "bpp-agenda-section" }).createSpan({ text: "Upcoming" });
      }
    }
    for (const key of upcoming) this.renderAgendaDay(list, key, (_b = byDay.get(key)) != null ? _b : [], dateProp, today, false);
  }
  /** Whether a row is done — the shared predicate every view uses (status property
   * === the configured Done value, OR a truthy `done` flag), so the overdue
   * styling can't disagree with the Kanban chip or the Outline progress. */
  isDone(row) {
    const groupBy = this.plugin.settings.kanbanGroupBy || "status";
    return isRowDone(row, groupBy, this.plugin.settings.kanbanDoneValue);
  }
  renderAgendaDay(list, key, rows, dateProp, today, isOverdue) {
    const group = list.createDiv({ cls: "bpp-agenda-day" });
    if (isOverdue) group.addClass("is-overdue");
    const head = group.createDiv({ cls: "bpp-agenda-date" });
    head.createSpan({ text: dayLabel(key) });
    head.createSpan({ cls: "bpp-muted", text: key });
    if (key === today) head.createSpan({ cls: "bpp-badge bpp-badge-today", text: "Today" });
    for (const row of rows) {
      const item = group.createDiv({ cls: "bpp-agenda-item" });
      item.createSpan({ cls: "bpp-agenda-item-label", text: row.name });
      const openMenu = (a) => this.openEventMenu(a, row, dateProp);
      item.addEventListener("click", () => this.openRow(row));
      this.makeItemAccessible(item, row.name, () => this.openRow(row), openMenu);
      item.addEventListener("contextmenu", (evt) => openMenu(evt));
      this.addOverflowButton(item, row.name, openMenu);
    }
  }
  // ---- mutations ------------------------------------------------------------
  async reschedule(rowId, dateProp, targetKey) {
    const row = this.rows.find((r) => r.id === rowId);
    if (!row) return;
    const original = row.scope.get(dateProp);
    await writeRowFields(this.plugin, row, [{ key: dateProp, value: rescheduleDateValue(original, targetKey) }], {
      label: `Reschedule to ${targetKey}`,
      formulas: this.viewFormulas
    });
    await this.render();
  }
  async createOnDay(key, dateProp) {
    try {
      const file = await createSeededNote(
        this.plugin,
        this.plugin.settings.calendarQuickAddFolder,
        dateProp,
        key,
        `Note ${key}`
      );
      new import_obsidian8.Notice(`Created ${file.basename}`);
    } catch (error) {
      new import_obsidian8.Notice(`Bases Power Pack: could not create note (${String(error)}).`);
    }
    await this.render();
  }
};

// src/views/galleryView.ts
var import_obsidian9 = require("obsidian");
var VIEW_TYPE_GALLERY = "bpp-gallery-view";
var GalleryView = class extends PowerPackView {
  getViewType() {
    return VIEW_TYPE_GALLERY;
  }
  getDisplayText() {
    return "Power Pack: Gallery";
  }
  getIcon() {
    return "image";
  }
  async render() {
    const token = ++this.renderToken;
    const container = this.contentEl;
    if (!this.plugin.settings.isPro) {
      container.empty();
      container.addClass("bpp-view");
      this.renderUpgradeNotice(
        container,
        "\u{1F5BC}\uFE0F",
        "Gallery is a Premium view",
        "See your notes as a visual grid of cover images.",
        [
          "Cover image from any frontmatter property",
          "Wikilinks, markdown images, or URLs all work",
          "Title and detail fields as clean pills",
          "Open, edit, rename, and delete from every card"
        ]
      );
      return;
    }
    const resolved = await this.resolveView();
    if (this.isStale(token)) return;
    this.captureSearchState();
    container.empty();
    container.addClass("bpp-view");
    this.renderToolbar(container);
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    this.renderHintBar(container, "gallery", "Click a card to open the note \u2022 \u22EF opens edit / rename / delete");
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    if (rows.length === 0) {
      if (this.searchQuery) {
        this.renderEmptyState(container, {
          title: "No matches",
          body: "No notes match the current search.",
          actions: [
            {
              label: "Clear search",
              onClick: () => {
                this.searchQuery = "";
                void this.render();
              }
            }
          ]
        });
      } else {
        this.renderNoRowsState(container, resolved);
      }
      return;
    }
    const grid = container.createDiv({ cls: "bpp-gallery" });
    for (const row of rows) this.renderCard(grid, row);
  }
  renderToolbar(container) {
    const toolbar = container.createDiv({ cls: "bpp-toolbar" });
    toolbar.createEl("h3", { text: "Gallery" });
    renderPropertySelect(
      toolbar,
      "Cover",
      this.plugin.getFrontmatterKeys(),
      this.plugin.settings.galleryImageProp,
      (value) => {
        this.plugin.settings.galleryImageProp = value || "cover";
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
      }
    );
    this.renderUndoButton(toolbar);
    this.renderManagedSearch(toolbar);
  }
  renderCard(grid, row) {
    const card = grid.createDiv({ cls: "bpp-gallery-card" });
    this.applyColorRule(card, row);
    const src = this.imageSrc(row);
    const media = card.createDiv({ cls: "bpp-gallery-media" });
    if (src) {
      media.createEl("img", {
        cls: "bpp-gallery-img",
        attr: { src, alt: row.name, loading: "lazy", draggable: "false" }
      });
    } else {
      media.addClass("is-placeholder");
      media.createSpan({ cls: "bpp-gallery-monogram", text: (row.name[0] || "\u2022").toUpperCase() });
    }
    const body = card.createDiv({ cls: "bpp-gallery-body" });
    body.createDiv({ cls: "bpp-gallery-title", text: row.name });
    const fields = this.plugin.settings.kanbanCardFields;
    const pills = fields.map((field) => ({ field, value: formatCardField(row, field) })).filter((f) => f.value !== null);
    if (pills.length > 0) {
      const pillRow = body.createDiv({ cls: "bpp-gallery-pills" });
      for (const pill of pills) {
        pillRow.createSpan({ cls: "bpp-pill", text: pill.value, attr: { title: `${pill.field}: ${pill.value}` } });
      }
    }
    const openMenu = (anchor) => this.openCardMenu(anchor, row);
    card.addEventListener("click", () => this.openRow(row));
    card.addEventListener("contextmenu", (evt) => {
      evt.preventDefault();
      openMenu(evt);
    });
    this.makeItemAccessible(card, row.name, () => this.openRow(row), (anchor) => openMenu(anchor));
    this.addOverflowButton(card, row.name, openMenu);
  }
  openCardMenu(anchor, row) {
    if (isMouseAnchor(anchor)) anchor.preventDefault();
    const menu = new import_obsidian9.Menu();
    this.addCommonRowMenuItems(menu, row, this.plugin.settings.kanbanCardFields, () => void this.render());
    this.showMenuAtAnchor(menu, anchor);
  }
  /** Resolve the card's cover image to a loadable URL, or null when there's none —
   * via the shared resolver so Gallery and Kanban covers stay in lockstep. */
  imageSrc(row) {
    return this.coverImageSrc(row, this.plugin.settings.galleryImageProp);
  }
};

// src/views/dqlModal.ts
var DqlConvertModal = class extends import_obsidian10.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.source = "";
    this.conversion = null;
    this.previewEl = null;
    this.reportEl = null;
    this.createButton = null;
    this.targetPath = "";
  }
  onOpen() {
    this.modalEl.addClass("bpp-dql-modal");
    this.titleEl.setText("Convert a Dataview query");
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("p", {
      cls: "bpp-dql-intro",
      text: "Paste a Dataview query. It becomes a .base file plus the matching Power Pack view. Anything that can't be converted is listed below and left out \u2014 never guessed at."
    });
    const input = contentEl.createEl("textarea", {
      cls: "bpp-dql-input",
      attr: {
        rows: "8",
        spellcheck: "false",
        placeholder: 'TABLE status, due AS "Deadline"\nFROM #project AND -"Archive"\nWHERE status != "done"\nSORT due ASC'
      }
    });
    input.addEventListener("input", () => {
      this.source = input.value;
      this.refresh();
    });
    new import_obsidian10.Setting(contentEl).setName("Save as").setDesc("Vault path for the generated base file.").addText((text) => {
      this.targetPath = "Converted query.base";
      text.setValue(this.targetPath).onChange((v) => {
        this.targetPath = v;
      });
    });
    this.reportEl = contentEl.createDiv({ cls: "bpp-dql-report" });
    contentEl.createEl("h4", { text: "Generated base" });
    this.previewEl = contentEl.createEl("pre", { cls: "bpp-dql-preview" });
    new import_obsidian10.Setting(contentEl).addButton(
      (btn) => btn.setButtonText("Copy YAML").onClick(() => {
        if (!this.conversion) return;
        void navigator.clipboard.writeText(conversionToBaseYaml(this.conversion)).then(
          () => new import_obsidian10.Notice("Base YAML copied."),
          () => new import_obsidian10.Notice("Couldn't copy to the clipboard. Select the YAML below and copy it by hand.")
        );
      })
    ).addButton((btn) => {
      this.createButton = btn.buttonEl;
      btn.setCta().setButtonText("Create base and open view").onClick(() => void this.create());
    });
    this.refresh();
    input.focus();
  }
  onClose() {
    this.contentEl.empty();
  }
  refresh() {
    const trimmed = this.source.trim();
    this.conversion = trimmed.length > 0 ? convertDql(trimmed) : null;
    if (this.createButton) this.createButton.disabled = this.conversion === null;
    if (this.previewEl) {
      this.previewEl.setText(this.conversion ? conversionToBaseYaml(this.conversion) : "");
    }
    if (!this.reportEl) return;
    this.reportEl.empty();
    if (!this.conversion) return;
    for (const err of this.conversion.errors) {
      this.reportEl.createDiv({ cls: "bpp-dql-error", text: `Dropped: ${err}` });
    }
    for (const warn of this.conversion.warnings) {
      this.reportEl.createDiv({ cls: "bpp-dql-warning", text: warn });
    }
    if (this.conversion.errors.length === 0 && this.conversion.warnings.length === 0) {
      this.reportEl.createDiv({ cls: "bpp-dql-ok", text: "Converted cleanly \u2014 nothing was dropped." });
    }
  }
  async create() {
    const conversion = this.conversion;
    if (!conversion) return;
    const raw = this.targetPath.trim() || "Converted query.base";
    const path = (0, import_obsidian10.normalizePath)(raw.endsWith(".base") ? raw : `${raw}.base`);
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing) {
      new import_obsidian10.Notice(`"${path}" already exists \u2014 pick another path.`);
      return;
    }
    try {
      await ensureParentFolders(this.app, path);
      const file = await this.app.vault.create(path, conversionToBaseYaml(conversion));
      if (!(file instanceof import_obsidian10.TFile)) return;
      await this.applySettings(conversion, file.path);
      new import_obsidian10.Notice(`Created "${file.path}".`);
      this.close();
      await this.plugin.activateView(viewTypeFor(conversion.suggestedView));
    } catch (error) {
      new import_obsidian10.Notice(`Couldn't create the base file (${String(error)}).`);
    }
  }
  /**
   * Point the plugin at the new base and apply the settings the query implies.
   * A TASK query also flips the row source, because a task query against note
   * rows would quietly return the wrong thing.
   */
  async applySettings(conversion, basePath) {
    var _a, _b, _c;
    const s = this.plugin.settings;
    s.activeBasePath = basePath;
    const suggested = conversion.suggestedSettings;
    s.rowSource = conversion.query.kind === "task" ? "tasks" : "notes";
    if (conversion.query.kind === "task") s.inlineFields = true;
    s.flattenExpression = (_a = suggested.flattenExpression) != null ? _a : "";
    s.flattenAs = (_b = suggested.flattenAs) != null ? _b : "";
    if (suggested.kanbanGroupBy) s.kanbanGroupBy = suggested.kanbanGroupBy;
    if (suggested.calendarDateProp) s.calendarDateProp = suggested.calendarDateProp;
    const filters = JSON.stringify((_c = conversion.filters) != null ? _c : "");
    if (filters.includes("file.outlinks") || filters.includes("file.inlinks")) s.linkTraversal = true;
    await this.plugin.saveSettings();
    this.plugin.refreshViews();
  }
};
function viewTypeFor(view) {
  if (view === "calendar") return VIEW_TYPE_CALENDAR;
  if (view === "gallery") return VIEW_TYPE_GALLERY;
  return VIEW_TYPE_KANBAN;
}

// src/settingsSchema.ts
var CALENDAR_VIEW_MODES = ["month", "week", "agenda"];
var DEFAULT_SETTINGS = {
  licenseKey: "",
  isPro: false,
  licenseEmail: "",
  purchaseUrl: "https://buymeacoffee.com/vaultspotlight/e/560211",
  kanbanGroupBy: "status",
  kanbanDoneValue: "done",
  kanbanCardFields: ["due", "priority"],
  kanbanQuickAddFolder: "",
  kanbanExtraColumns: {},
  kanbanColumnOrder: {},
  kanbanColorColumns: true,
  kanbanSortBy: {},
  kanbanHideDone: {},
  kanbanWipLimits: {},
  kanbanBlockOverWip: false,
  kanbanRankProp: "rank",
  kanbanSwimlaneBy: "",
  kanbanSwimlaneLayout: "lanes",
  kanbanCardImageProp: "",
  kanbanCollapsedColumns: {},
  kanbanCardClickAction: "tab",
  kanbanColumnSets: [],
  kanbanCardTemplates: [],
  kanbanCardProgressProp: "",
  kanbanCardProgressMax: 100,
  kanbanCardAvatarProp: "",
  kanbanDependsProp: "",
  kanbanSubtasksProp: "",
  kanbanCompletedProp: "",
  feedDateProp: "file.mtime",
  feedGranularity: "day",
  calendarDateProp: "due",
  calendarViewMode: "month",
  calendarColorProp: "",
  calendarQuickAddFolder: "",
  ganttStartProp: "start",
  ganttEndProp: "end",
  ganttProgressProp: "progress",
  ganttMilestoneProp: "milestone",
  hierarchyParentProp: "parent",
  hierarchyOrderProp: "order",
  hierarchyQuickAddFolder: "",
  pivotRowProp: "status",
  pivotColProp: "priority",
  pivotAggregation: "count",
  pivotValueExpr: "",
  pivotSort: "label",
  pivotHeat: false,
  dashboardGroupBy: "status",
  dashboardAggregation: "count",
  dashboardValueExpr: "",
  dashboardChartType: "bar",
  dashboardSort: "value",
  dashboardTopN: 12,
  galleryImageProp: "cover",
  activeBasePath: "",
  inlineFields: false,
  rowSource: "notes",
  taskIncludeDone: false,
  taskIncludeSubtasks: true,
  linkTraversal: false,
  flattenExpression: "",
  flattenAs: "",
  flattenKeepEmpty: false,
  savedFilters: [],
  activeFilterId: "",
  rollups: [],
  cardFormula: "",
  automations: [],
  kanbanColorOverrides: {},
  colorRules: [],
  dismissedHints: []
};
function genId(prefix) {
  const c = window.crypto;
  if (c == null ? void 0 : c.randomUUID) return `${prefix}-${c.randomUUID()}`;
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

// src/settings.ts
var ACTION_LABELS = {
  set: "Set to value",
  today: "Set to today",
  now: "Set to now (with time)",
  clear: "Clear property",
  toggle: "Toggle true/false",
  copy: "Copy from property"
};
var BasesPowerPackSettingTab = class extends import_obsidian11.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  /** Mark an expression field invalid in place (red outline + the parse error as its
   * tooltip) instead of a Notice: a Notice per keystroke while typing is noise. */
  markExpression(text, source) {
    const error = source.trim() ? expressionError(source) : null;
    text.inputEl.toggleClass("bpp-expr-invalid", error !== null);
    if (error !== null) text.inputEl.setAttr("title", `Can't read this expression: ${error}`);
    else text.inputEl.removeAttribute("title");
    return text;
  }
  hide() {
    super.hide();
    this.plugin.settingsTabOpen = false;
    if (this.plugin.takeHeldExpressionNotice()) {
      this.plugin.invalidateResolved();
      this.plugin.refreshViews();
    }
  }
  display() {
    this.plugin.settingsTabOpen = this.containerEl.isConnected;
    const { containerEl } = this;
    containerEl.empty();
    const startHere = containerEl.createDiv({ cls: "bpp-start-here" });
    startHere.createDiv({ cls: "bpp-start-here-title", text: "Getting started" });
    const startSteps = startHere.createDiv({ cls: "bpp-start-here-steps" });
    startSteps.createEl("div", {
      text: "1. Open the Kanban board from the ribbon or the \u201COpen Kanban view\u201D command."
    });
    startSteps.createEl("div", {
      text: "2. Group cards by a frontmatter property (default: status)."
    });
    startSteps.createEl("div", {
      text: "3. Add e.g. \u201Cstatus: To Do\u201D to a note, then drag cards between columns."
    });
    startSteps.createEl("div", {
      text: "4. Right-click or use the \u22EF button on cards and columns for more actions; Undo reverses the last change."
    });
    const startBtn = startHere.createEl("button", { text: "Open Kanban board", cls: "mod-cta" });
    startBtn.addEventListener("click", () => {
      var _a;
      (_a = this.app.setting) == null ? void 0 : _a.close();
      void this.plugin.activateView(VIEW_TYPE_KANBAN);
    });
    new import_obsidian11.Setting(containerEl).setName("License").setHeading();
    new import_obsidian11.Setting(containerEl).setName("License key").setDesc("Enter your premium license key. Verified offline \u2014 no account or server required.").addText(
      (text) => text.setPlaceholder("Paste your license key").setValue(this.plugin.settings.licenseKey).onChange((value) => {
        this.plugin.settings.licenseKey = value;
        void this.plugin.refreshLicense(true).then((changed) => {
          if (changed) this.display();
          else showLicenseError();
        });
      })
    );
    const status = containerEl.createDiv({ cls: "bpp-license-status" });
    if (this.plugin.settings.isPro) {
      status.createEl("p", {
        text: `\u2705 Premium active${this.plugin.settings.licenseEmail ? ` (${this.plugin.settings.licenseEmail})` : ""}.`
      });
    } else {
      status.createDiv({ cls: "bpp-premium-summary" }).setText(
        "Premium (~$29 one-time) unlocks 7 more views \u2014 Calendar, Gantt, Outline, Pivot, Dashboard, Gallery, and Feed \u2014 plus formulas, roll-ups, saved filters, Move Rules automation, rule-based color coding, CSV export, and .base integration. Verified offline; no account required."
      );
      const cta = status.createDiv({ cls: "bpp-premium-summary-cta" });
      const link = cta.createEl("a", {
        text: "Buy Premium / purchase info",
        href: this.plugin.settings.purchaseUrl
      });
      link.setAttr("target", "_blank");
    }
    const licenseErrorEl = status.createEl("p", { cls: "bpp-license-error" });
    const showLicenseError = () => {
      const { isPro, licenseKey } = this.plugin.settings;
      const reason = this.plugin.licenseError;
      const show = !isPro && !!licenseKey && !!reason;
      licenseErrorEl.setText(show ? `Key not accepted: ${reason}` : "");
      licenseErrorEl.toggleClass("bpp-hidden", !show);
    };
    showLicenseError();
    new import_obsidian11.Setting(containerEl).setName("Kanban view").setHeading();
    new import_obsidian11.Setting(containerEl).setName("Group by property").setDesc(
      "Frontmatter property (or, with premium, a formula) used to build kanban columns. The Outline view also reads it to decide which notes count as done."
    ).addText(
      (text) => this.keySuggest(text).setValue(this.plugin.settings.kanbanGroupBy).onChange((value) => {
        this.plugin.settings.kanbanGroupBy = value.trim() || "status";
        void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Done value").setDesc(
      'The group value treated as "done" \u2014 used by the Kanban "Hide done" toggle and the Outline progress bars. e.g. done, Complete, Shipped.'
    ).addText(
      (text) => text.setPlaceholder("done").setValue(this.plugin.settings.kanbanDoneValue).onChange((value) => {
        this.plugin.settings.kanbanDoneValue = value.trim() || "done";
        void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Card detail fields").setDesc(
      "Comma-separated raw properties shown on cards and editable from every view's menu, e.g. due, priority, owner, tags."
    ).addText(
      (text) => text.setValue(this.plugin.settings.kanbanCardFields.join(", ")).onChange((value) => {
        this.plugin.settings.kanbanCardFields = value.split(",").map((part) => part.trim()).filter(Boolean);
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Card image property").setDesc(
      "Optional frontmatter property holding a cover image shown at the top of each kanban card \u2014 a path, [[wikilink]], markdown image, or URL. Leave blank for no covers."
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("(none)").setValue(this.plugin.settings.kanbanCardImageProp).onChange((value) => {
        this.plugin.settings.kanbanCardImageProp = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Card progress property").setDesc(
      "Optional numeric property rendered as a progress bar on each card, measured against the max below (e.g. progress). Leave blank for no bar."
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("(none)").setValue(this.plugin.settings.kanbanCardProgressProp).onChange((value) => {
        this.plugin.settings.kanbanCardProgressProp = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Progress max").setDesc("The value that reads as 100% \u2014 100 for a 0\u2013100 percent property, or 1 for a 0\u20131 fraction.").addText(
      (text) => text.setPlaceholder("100").setValue(String(this.plugin.settings.kanbanCardProgressMax)).onChange((value) => {
        const n = Number(value);
        this.plugin.settings.kanbanCardProgressMax = Number.isFinite(n) && n > 0 ? n : 100;
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Card avatar property").setDesc(
      "Optional person/assignee property rendered as a colored initials avatar on each card (e.g. owner, assignee). Leave blank for no avatar."
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("(none)").setValue(this.plugin.settings.kanbanCardAvatarProp).onChange((value) => {
        this.plugin.settings.kanbanCardAvatarProp = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Dependency property").setDesc(
      `Optional property listing a card's dependencies as [[links]] (e.g. blockedBy, depends). A card whose dependency isn't at the "done" value shows a Blocked badge naming what's still blocking it. The Gantt view draws these as arrows and can add or remove them. Leave blank for off.`
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("(none)").setValue(this.plugin.settings.kanbanDependsProp).onChange((value) => {
        this.plugin.settings.kanbanDependsProp = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Subtasks (parent) property").setDesc(
      "Optional property linking a card to its parent as a [[link]] (e.g. parent). A parent card then shows a subtask count and an expandable list of its child cards. Leave blank for off."
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("(none)").setValue(this.plugin.settings.kanbanSubtasksProp).onChange((value) => {
        this.plugin.settings.kanbanSubtasksProp = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Completed-date property").setDesc(
      "Optional date property marking when a card was finished, used by the board's Analytics (throughput + cycle time). When blank, a done card's file modified-time is used instead."
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("(uses file mtime)").setValue(this.plugin.settings.kanbanCompletedProp).onChange((value) => {
        this.plugin.settings.kanbanCompletedProp = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false });
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Quick add folder").setDesc("Optional folder for the kanban + button. Leave blank to create notes at the vault root.").addText(
      (text) => this.folderSuggest(text).setValue(this.plugin.settings.kanbanQuickAddFolder).onChange((value) => {
        this.plugin.settings.kanbanQuickAddFolder = value.trim();
        void this.plugin.saveSettings();
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Color columns").setDesc("Tint each column and its cards with a stable color derived from the column value. Add new columns directly from the board with the \u201C+ Add column\u201D tile.").addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.kanbanColorColumns).onChange((value) => {
        this.plugin.settings.kanbanColorColumns = value;
        void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Enforce WIP limits").setDesc(
      "Set a per-column work-in-progress limit by right-clicking a column header on the board. When on, a move that would push a column past its limit is blocked; when off, over-limit columns are only flagged in red."
    ).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.kanbanBlockOverWip).onChange((value) => {
        this.plugin.settings.kanbanBlockOverWip = value;
        void this.plugin.saveSettings();
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Manual order property").setDesc(
      'Numeric frontmatter property written when you hand-order cards. With the default "Manual" sort, drag a card between two others to reorder it \u2014 its position is saved here.'
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("rank").setValue(this.plugin.settings.kanbanRankProp).onChange((value) => {
        this.plugin.settings.kanbanRankProp = value.trim() || "rank";
        void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Swimlane property").setDesc(
      "A second property that splits the board by a second dimension \u2014 e.g. owner or project \u2014 with columns still grouped by the group-by property. Leave blank for a flat board; also switchable from the board's Swimlanes control."
    ).addText(
      (text) => this.keySuggest(text).setPlaceholder("(none)").setValue(this.plugin.settings.kanbanSwimlaneBy).onChange((value) => {
        this.plugin.settings.kanbanSwimlaneBy = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Second-group layout").setDesc(
      "How the swimlane property is laid out: horizontal Lanes (bands across the columns), or Nested columns \u2014 sub-columns within each column, for multi-level grouping (e.g. Status columns each split by Priority). Also switchable from the board's Layout control."
    ).addDropdown(
      (dd) => dd.addOption("lanes", "Lanes (horizontal bands)").addOption("columns", "Nested columns (sub-columns)").setValue(this.plugin.settings.kanbanSwimlaneLayout).onChange((v) => {
        this.plugin.settings.kanbanSwimlaneLayout = v === "columns" ? "columns" : "lanes";
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      })
    );
    new import_obsidian11.Setting(containerEl).setName("Card click opens").setDesc("What a plain click on a card does. The card menu always offers both, and modifier-click still multi-selects.").addDropdown(
      (dd) => dd.addOption("tab", "Open in a tab").addOption("floating", "Open in a floating editor").setValue(this.plugin.settings.kanbanCardClickAction).onChange((v) => {
        this.plugin.settings.kanbanCardClickAction = v === "floating" ? "floating" : "tab";
        void this.plugin.saveSettings({ invalidateResolved: false });
      })
    );
    this.renderColumnSets(containerEl);
    this.renderCardTemplates(containerEl);
    new import_obsidian11.Setting(containerEl).setName("Premium").setHeading();
    const premiumIn = (parent, name, desc, render) => {
      const setting = new import_obsidian11.Setting(parent).setName(name).setDesc(desc);
      if (!this.plugin.settings.isPro) {
        setting.settingEl.addClass("bpp-setting-locked");
        setting.descEl.appendText(" (Premium)");
        return false;
      }
      render(setting);
      return true;
    };
    const premium = (name, desc, render) => premiumIn(containerEl, name, desc, render);
    const subHeading = (name) => {
      new import_obsidian11.Setting(containerEl).setName(name).setHeading();
    };
    const viewSection = (title, liteSummary, build) => {
      const details = containerEl.createEl("details", { cls: "bpp-settings-section" });
      details.createEl("summary", { cls: "bpp-settings-summary", text: title });
      if (!this.plugin.settings.isPro) {
        details.createDiv({ cls: "bpp-premium-summary" }).setText(liteSummary);
      } else {
        build(details);
      }
    };
    premium(
      "Active base",
      "Read a .base file's filters and formulas as the data source for all views. Choose \u201CAll notes\u201D to run over the whole vault.",
      (setting) => {
        setting.addDropdown((dd) => {
          dd.addOption("", "All notes");
          for (const file of listBaseFiles(this.app)) {
            dd.addOption(file.path, file.path.replace(/\.base$/, ""));
          }
          dd.setValue(this.plugin.settings.activeBasePath);
          dd.onChange((value) => {
            this.plugin.settings.activeBasePath = value;
            void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
          });
        });
      }
    );
    viewSection(
      "Beyond Bases \u2014 inline fields, tasks, links, FLATTEN",
      "Reads Dataview-style \u201Ckey:: value\u201D fields from note bodies, turns \u201C- [ ]\u201D lines into rows, follows wikilinks to another note's properties, and expands list properties into one row per value. Premium.",
      (parent) => {
        parent.createDiv({ cls: "bpp-premium-summary" }).setText(
          "Bases only sees frontmatter and only counts whole files. These four switches are what a Dataview vault needs in order to move across. Reading note bodies costs one pass over the vault, so each is off until you ask for it."
        );
        premiumIn(
          parent,
          "Inline fields",
          "Read \u201Ckey:: value\u201D written in note bodies and expose them to every view, filter, and formula exactly like frontmatter. Frontmatter wins when both define the same key.",
          (setting) => {
            setting.addToggle(
              (toggle) => toggle.setValue(this.plugin.settings.inlineFields).onChange((value) => {
                this.plugin.settings.inlineFields = value;
                if (!value && this.plugin.settings.rowSource !== "tasks") this.plugin.bodyIndex.clear();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Row source",
          "Build rows from whole notes (the Bases model) or from each \u201C- [ ]\u201D checkbox line. Task rows inherit their note's properties, and dragging one writes back to the line itself.",
          (setting) => {
            setting.addDropdown((dd) => {
              dd.addOption("notes", "Notes");
              dd.addOption("tasks", "Tasks (checkbox lines)");
              dd.setValue(this.plugin.settings.rowSource);
              dd.onChange((value) => {
                this.plugin.settings.rowSource = value === "tasks" ? "tasks" : "notes";
                if (this.plugin.settings.rowSource === "notes" && !this.plugin.settings.inlineFields) {
                  this.plugin.bodyIndex.clear();
                }
                void this.plugin.saveSettings().then(() => {
                  this.plugin.refreshViews();
                  this.display();
                });
              });
            });
          }
        );
        if (this.plugin.settings.rowSource === "tasks") {
          premiumIn(parent, "Include completed tasks", "Show \u201C[x]\u201D tasks as rows.", (setting) => {
            setting.addToggle(
              (toggle) => toggle.setValue(this.plugin.settings.taskIncludeDone).onChange((value) => {
                this.plugin.settings.taskIncludeDone = value;
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          });
          premiumIn(parent, "Include subtasks", "Show tasks nested under another task.", (setting) => {
            setting.addToggle(
              (toggle) => toggle.setValue(this.plugin.settings.taskIncludeSubtasks).onChange((value) => {
                this.plugin.settings.taskIncludeSubtasks = value;
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          });
        }
        premiumIn(
          parent,
          "Link traversal",
          "Let \u201Cproject.status\u201D read a property off the note \u201Cproject\u201D links to, and expose \u201Cfile.inlinks\u201D / \u201Cfile.outlinks\u201D / \u201Cfile.inlinkCount\u201D / \u201Cfile.outlinkCount\u201D.",
          (setting) => {
            setting.addToggle(
              (toggle) => toggle.setValue(this.plugin.settings.linkTraversal).onChange((value) => {
                this.plugin.settings.linkTraversal = value;
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Flatten property",
          "Expand a list property into one row per value, so a note with three assignees becomes three cards. Leave blank to keep one row per note.",
          (setting) => {
            setting.addText(
              (text) => this.markExpression(this.keySuggest(text), this.plugin.settings.flattenExpression).setPlaceholder("assignees").setValue(this.plugin.settings.flattenExpression).onChange((value) => {
                this.markExpression(text, value);
                this.plugin.settings.flattenExpression = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Flatten binds to",
          "Name the per-row value is available under. Leave blank to reuse the property's own name.",
          (setting) => {
            setting.addText(
              (text) => text.setPlaceholder("assignee").setValue(this.plugin.settings.flattenAs).onChange((value) => {
                this.plugin.settings.flattenAs = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Keep rows with no value",
          "Keep a row whose flattened property is empty, so unassigned work still appears.",
          (setting) => {
            setting.addToggle(
              (toggle) => toggle.setValue(this.plugin.settings.flattenKeepEmpty).onChange((value) => {
                this.plugin.settings.flattenKeepEmpty = value;
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Convert a Dataview query",
          "Paste a DQL query and get a .base file plus the matching view. Anything that can't be converted is reported, not guessed.",
          (setting) => {
            setting.addButton(
              (btn) => btn.setButtonText("Open converter").onClick(() => {
                new DqlConvertModal(this.app, this.plugin).open();
              })
            );
          }
        );
      }
    );
    viewSection(
      "Calendar",
      "Places notes on a month, week, or agenda calendar by a frontmatter date property. Premium.",
      (parent) => {
        premiumIn(
          parent,
          "Calendar date property",
          "Frontmatter date property used to place notes on the calendar.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setValue(this.plugin.settings.calendarDateProp).onChange((value) => {
                this.plugin.settings.calendarDateProp = value.trim() || "due";
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Calendar color property",
          "Frontmatter property whose value tints each calendar event with a stable color. Leave blank for no coloring.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("status").setValue(this.plugin.settings.calendarColorProp).onChange((value) => {
                this.plugin.settings.calendarColorProp = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Calendar quick-add folder",
          "Optional folder for notes created by clicking a day (leave blank for the vault root).",
          (setting) => {
            setting.addText(
              (text) => this.folderSuggest(text).setValue(this.plugin.settings.calendarQuickAddFolder).onChange((value) => {
                this.plugin.settings.calendarQuickAddFolder = value.trim();
                void this.plugin.saveSettings();
              })
            );
          }
        );
      }
    );
    viewSection(
      "Gantt",
      "Lays out notes as a timeline of bars with start and end dates, progress fill, and milestones. Premium.",
      (parent) => {
        premiumIn(parent, "Gantt start property", "Frontmatter date property for the start of each Gantt bar.", (setting) => {
          setting.addText(
            (text) => this.keySuggest(text).setValue(this.plugin.settings.ganttStartProp).onChange((value) => {
              this.plugin.settings.ganttStartProp = value.trim() || "start";
              void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
            })
          );
        });
        premiumIn(parent, "Gantt end property", "Frontmatter date property for the end of each Gantt bar (optional).", (setting) => {
          setting.addText(
            (text) => this.keySuggest(text).setValue(this.plugin.settings.ganttEndProp).onChange((value) => {
              this.plugin.settings.ganttEndProp = value.trim() || "end";
              void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
            })
          );
        });
        premiumIn(
          parent,
          "Gantt progress property",
          "Frontmatter number (0\u2013100) that fills each Gantt bar to show completion.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("progress").setValue(this.plugin.settings.ganttProgressProp).onChange((value) => {
                this.plugin.settings.ganttProgressProp = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Gantt milestone property",
          "Notes where this frontmatter value is truthy render as a diamond milestone instead of a bar.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("milestone").setValue(this.plugin.settings.ganttMilestoneProp).onChange((value) => {
                this.plugin.settings.ganttMilestoneProp = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
      }
    );
    viewSection(
      "Outline",
      "Shows notes as a nested tree from a parent property, with per-branch progress roll-ups. Premium.",
      (parent) => {
        premiumIn(
          parent,
          "Outline parent property",
          "Frontmatter property holding a note's parent \u2014 a vault-relative path or a [[link]] (builds the Outline tree).",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("parent").setValue(this.plugin.settings.hierarchyParentProp).onChange((value) => {
                this.plugin.settings.hierarchyParentProp = value.trim() || "parent";
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Outline order property",
          "Optional numeric frontmatter property for sibling order in the Outline. Blank falls back to sorting by name.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("order").setValue(this.plugin.settings.hierarchyOrderProp).onChange((value) => {
                this.plugin.settings.hierarchyOrderProp = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Outline quick-add folder",
          "Optional folder for child notes created from the Outline (leave blank for the vault root).",
          (setting) => {
            setting.addText(
              (text) => this.folderSuggest(text).setValue(this.plugin.settings.hierarchyQuickAddFolder).onChange((value) => {
                this.plugin.settings.hierarchyQuickAddFolder = value.trim();
                void this.plugin.saveSettings();
              })
            );
          }
        );
      }
    );
    viewSection(
      "Pivot",
      "Cross-tabulates notes into a matrix of two properties with a chosen aggregation. Premium.",
      (parent) => {
        premiumIn(
          parent,
          "Pivot row property",
          "Frontmatter property (or formula) that groups the pivot table's rows.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("status").setValue(this.plugin.settings.pivotRowProp).onChange((value) => {
                this.plugin.settings.pivotRowProp = value.trim() || "status";
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Pivot column property",
          "Frontmatter property (or formula) that groups the pivot table's columns.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("priority").setValue(this.plugin.settings.pivotColProp).onChange((value) => {
                this.plugin.settings.pivotColProp = value.trim() || "priority";
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Pivot aggregation",
          "How each cell aggregates its notes. count tallies notes; the others aggregate the value expression below.",
          (setting) => {
            setting.addDropdown((dd) => {
              for (const agg of AGGREGATIONS) dd.addOption(agg, agg);
              dd.setValue(this.plugin.settings.pivotAggregation);
              dd.onChange((value) => {
                this.plugin.settings.pivotAggregation = value;
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              });
            });
          }
        );
        premiumIn(
          parent,
          "Pivot value expression",
          "Expression aggregated in each cell for non-count aggregations, e.g. hours or done / total. Ignored for count.",
          (setting) => {
            setting.addText(
              (text) => this.markExpression(this.keySuggest(text), this.plugin.settings.pivotValueExpr).setPlaceholder("hours").setValue(this.plugin.settings.pivotValueExpr).onChange((value) => {
                this.markExpression(text, value);
                this.plugin.settings.pivotValueExpr = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
      }
    );
    viewSection(
      "Dashboard",
      "Charts the distribution of notes across a property as bars, a donut, or a stacked bar. Premium.",
      (parent) => {
        premiumIn(
          parent,
          "Dashboard group-by property",
          "Frontmatter property (or formula) the distribution chart groups notes by.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("status").setValue(this.plugin.settings.dashboardGroupBy).onChange((value) => {
                this.plugin.settings.dashboardGroupBy = value.trim() || "status";
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
        premiumIn(
          parent,
          "Dashboard aggregation",
          "How the chart aggregates each category. count tallies notes; the others aggregate the value expression below.",
          (setting) => {
            setting.addDropdown((dd) => {
              for (const agg of AGGREGATIONS) dd.addOption(agg, agg);
              dd.setValue(this.plugin.settings.dashboardAggregation);
              dd.onChange((value) => {
                this.plugin.settings.dashboardAggregation = value;
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              });
            });
          }
        );
        premiumIn(
          parent,
          "Dashboard value expression",
          "Expression aggregated per category for non-count aggregations, e.g. hours. Ignored for count.",
          (setting) => {
            setting.addText(
              (text) => this.markExpression(this.keySuggest(text), this.plugin.settings.dashboardValueExpr).setPlaceholder("hours").setValue(this.plugin.settings.dashboardValueExpr).onChange((value) => {
                this.markExpression(text, value);
                this.plugin.settings.dashboardValueExpr = value.trim();
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
      }
    );
    viewSection(
      "Gallery",
      "Shows notes as a grid of cards with cover images. Premium.",
      (parent) => {
        premiumIn(
          parent,
          "Gallery cover property",
          "Frontmatter property holding each card's cover image \u2014 a vault path, wikilink, markdown image, or URL.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("cover").setValue(this.plugin.settings.galleryImageProp).onChange((value) => {
                this.plugin.settings.galleryImageProp = value.trim() || "cover";
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
      }
    );
    viewSection(
      "Feed",
      "Groups notes into a chronological timeline by day, week, or month. Premium.",
      (parent) => {
        premiumIn(
          parent,
          "Feed date property",
          "What the timeline groups notes by \u2014 a frontmatter date property, or file.mtime / file.ctime for a modified / created activity stream.",
          (setting) => {
            setting.addText(
              (text) => this.keySuggest(text).setPlaceholder("file.mtime").setValue(this.plugin.settings.feedDateProp).onChange((value) => {
                this.plugin.settings.feedDateProp = value.trim() || "file.mtime";
                void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
              })
            );
          }
        );
      }
    );
    subHeading("Kanban (premium)");
    premium(
      "Kanban card formula",
      'An expression shown under each kanban card, e.g. round(done / total * 100, 0) + "%".',
      (setting) => {
        setting.addText(
          (text) => this.markExpression(text, this.plugin.settings.cardFormula).setPlaceholder('round(done / total * 100, 0) + "%"').setValue(this.plugin.settings.cardFormula).onChange((value) => {
            this.markExpression(text, value);
            this.plugin.settings.cardFormula = value;
            void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
          })
        );
      }
    );
    if (this.plugin.settings.isPro) {
      this.renderAutomations(containerEl);
      this.renderRollups(containerEl);
      this.renderSavedFilters(containerEl);
      this.renderColorRules(containerEl);
    }
    this.renderFeedback(containerEl);
  }
  renderFeedback(containerEl) {
    new import_obsidian11.Setting(containerEl).setName("Feedback").setHeading();
    new import_obsidian11.Setting(containerEl).setName("Bugs and feature requests").setDesc("Issues and ideas are tracked on GitHub. Opens in your browser.").addButton(
      (button) => button.setButtonText("Report a bug").onClick(() => {
        window.open("https://github.com/israerusan/bases-power-pack/issues/new?labels=bug");
      })
    ).addButton(
      (button) => button.setButtonText("Request a feature").onClick(() => {
        window.open("https://github.com/israerusan/bases-power-pack/issues/new?labels=enhancement");
      })
    );
  }
  /** Autocomplete a property-name text box from the vault's actual frontmatter keys. */
  keySuggest(text) {
    new StringSuggest(this.app, text.inputEl, () => this.plugin.getFrontmatterKeys());
    return text;
  }
  /** Autocomplete a folder text box from the vault's folders. */
  folderSuggest(text) {
    new FolderSuggest(this.app, text.inputEl);
    return text;
  }
  renderColumnSets(containerEl) {
    new import_obsidian11.Setting(containerEl).setName("Column sets").setDesc(
      `Predefined column layouts \u2014 an ordered set of columns, each with a color and an optional "done" marker. Apply one from the board's Column set control to set the group-by, order, colors, and done value in one step.`
    ).setHeading();
    const swatches = [
      ["Red", 0],
      ["Orange", 30],
      ["Yellow", 50],
      ["Green", 130],
      ["Teal", 175],
      ["Blue", 215],
      ["Purple", 270],
      ["Pink", 320]
    ];
    const save = () => this.plugin.saveSettings({ invalidateResolved: false });
    const saveRedraw = () => void save().then(() => this.display());
    const sets = this.plugin.settings.kanbanColumnSets;
    sets.forEach((set) => {
      const head = new import_obsidian11.Setting(containerEl).setClass("bpp-colset-head");
      head.addText(
        (t) => t.setPlaceholder("Set name").setValue(set.name).onChange((v) => {
          set.name = v;
          void save();
        })
      );
      head.addText(
        (t) => this.keySuggest(t).setPlaceholder("group-by (e.g. status)").setValue(set.groupBy).onChange((v) => {
          set.groupBy = v.trim();
          void save();
        })
      );
      head.addExtraButton(
        (b) => b.setIcon("plus").setTooltip("Add column").onClick(() => {
          set.columns.push({ name: "", hue: "", done: false });
          saveRedraw();
        })
      );
      head.addExtraButton(
        (b) => b.setIcon("trash").setTooltip("Delete set").onClick(() => {
          this.plugin.settings.kanbanColumnSets = sets.filter((s) => s.id !== set.id);
          saveRedraw();
        })
      );
      set.columns.forEach((col, ci) => {
        const row = new import_obsidian11.Setting(containerEl).setClass("bpp-colset-col");
        row.addText(
          (t) => t.setPlaceholder("Column value").setValue(col.name).onChange((v) => {
            col.name = v;
            void save();
          })
        );
        row.addDropdown((dd) => {
          dd.addOption("", "Auto color");
          for (const [label, hue] of swatches) dd.addOption(String(hue), label);
          dd.setValue(col.hue).onChange((v) => {
            col.hue = v;
            void save();
          });
        });
        row.addToggle(
          (tg) => tg.setTooltip(`Mark this column as the board's "done" value`).setValue(col.done).onChange((v) => {
            if (v) set.columns.forEach((c) => c.done = c === col);
            else col.done = false;
            saveRedraw();
          })
        );
        row.addExtraButton(
          (b) => b.setIcon("arrow-up").setTooltip("Move up").setDisabled(ci === 0).onClick(() => {
            if (ci === 0) return;
            [set.columns[ci - 1], set.columns[ci]] = [set.columns[ci], set.columns[ci - 1]];
            saveRedraw();
          })
        );
        row.addExtraButton(
          (b) => b.setIcon("arrow-down").setTooltip("Move down").setDisabled(ci === set.columns.length - 1).onClick(() => {
            if (ci === set.columns.length - 1) return;
            [set.columns[ci + 1], set.columns[ci]] = [set.columns[ci], set.columns[ci + 1]];
            saveRedraw();
          })
        );
        row.addExtraButton(
          (b) => b.setIcon("trash").setTooltip("Remove column").onClick(() => {
            set.columns.splice(ci, 1);
            saveRedraw();
          })
        );
      });
    });
    new import_obsidian11.Setting(containerEl).addButton(
      (b) => b.setButtonText("Add column set").setCta().onClick(() => {
        this.plugin.settings.kanbanColumnSets.push({
          id: genId("cols"),
          name: "New set",
          groupBy: "status",
          columns: [
            { name: "To Do", hue: "", done: false },
            { name: "Doing", hue: "215", done: false },
            { name: "Done", hue: "130", done: true }
          ]
        });
        saveRedraw();
      })
    );
  }
  renderCardTemplates(containerEl) {
    new import_obsidian11.Setting(containerEl).setName("Card templates").setDesc(
      "Reusable card templates \u2014 a named set of frontmatter defaults. When any exist, the board's + button offers a picker (Blank + each template) that seeds a new card with these fields. The card's column value always wins a conflict."
    ).setHeading();
    const save = () => this.plugin.saveSettings({ invalidateResolved: false });
    const saveRedraw = () => void save().then(() => this.display());
    const templates = this.plugin.settings.kanbanCardTemplates;
    templates.forEach((tpl) => {
      const head = new import_obsidian11.Setting(containerEl).setClass("bpp-colset-head");
      head.addText(
        (t) => t.setPlaceholder("Template name").setValue(tpl.name).onChange((v) => {
          tpl.name = v;
          void save();
        })
      );
      head.addExtraButton(
        (b) => b.setIcon("plus").setTooltip("Add field").onClick(() => {
          tpl.fields.push({ key: "", value: "" });
          saveRedraw();
        })
      );
      head.addExtraButton(
        (b) => b.setIcon("trash").setTooltip("Delete template").onClick(() => {
          this.plugin.settings.kanbanCardTemplates = templates.filter((x) => x.id !== tpl.id);
          saveRedraw();
        })
      );
      tpl.fields.forEach((field, fi) => {
        const row = new import_obsidian11.Setting(containerEl).setClass("bpp-colset-col");
        row.addText(
          (t) => this.keySuggest(t).setPlaceholder("property").setValue(field.key).onChange((v) => {
            field.key = v.trim();
            void save();
          })
        );
        row.addText(
          (t) => t.setPlaceholder("default value").setValue(field.value).onChange((v) => {
            field.value = v;
            void save();
          })
        );
        row.addExtraButton(
          (b) => b.setIcon("trash").setTooltip("Remove field").onClick(() => {
            tpl.fields.splice(fi, 1);
            saveRedraw();
          })
        );
      });
    });
    new import_obsidian11.Setting(containerEl).addButton(
      (b) => b.setButtonText("Add card template").setCta().onClick(() => {
        this.plugin.settings.kanbanCardTemplates.push({
          id: genId("tpl"),
          name: "New template",
          fields: [{ key: "type", value: "" }]
        });
        saveRedraw();
      })
    );
  }
  renderColorRules(containerEl) {
    new import_obsidian11.Setting(containerEl).setName("Color rules").setDesc(
      'Color cards, calendar events, and Gantt bars by rule. The first matching rule wins \u2014 order by priority with the arrows. Expressions use the formula engine, e.g. due < today() or priority == "high".'
    ).setHeading();
    const rules = this.plugin.settings.colorRules;
    rules.forEach((rule, index) => {
      const row = new import_obsidian11.Setting(containerEl);
      if (!rule.expression.trim()) row.setDesc("No expression yet \u2014 this rule is inactive.");
      row.addColorPicker(
        (cp) => (
          // The picker is hex-only; feed it a hex (a stored rgb()/hsl()/keyword color
          // is left untouched until the user actually picks a new one).
          cp.setValue(/^#[0-9a-fA-F]{6}$/.test(rule.color) ? rule.color : "#e53935").onChange((v) => {
            rule.color = v;
            void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
          })
        )
      );
      row.addText(
        (t) => t.setPlaceholder("Label (optional)").setValue(rule.label).onChange((v) => {
          rule.label = v;
          void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
        })
      );
      row.addText(
        (t) => this.markExpression(t, rule.expression).setPlaceholder('expression, e.g. priority == "high"').setValue(rule.expression).onChange((v) => {
          this.markExpression(t, v);
          rule.expression = v;
          void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
        })
      );
      row.addExtraButton(
        (b) => b.setIcon("arrow-up").setTooltip("Higher priority").setDisabled(index === 0).onClick(() => {
          if (index === 0) return;
          [rules[index - 1], rules[index]] = [rules[index], rules[index - 1]];
          void this.plugin.saveSettings().then(() => {
            this.plugin.refreshViews();
            this.display();
          });
        })
      );
      row.addExtraButton(
        (b) => b.setIcon("arrow-down").setTooltip("Lower priority").setDisabled(index === rules.length - 1).onClick(() => {
          if (index === rules.length - 1) return;
          [rules[index + 1], rules[index]] = [rules[index], rules[index + 1]];
          void this.plugin.saveSettings().then(() => {
            this.plugin.refreshViews();
            this.display();
          });
        })
      );
      row.addExtraButton(
        (b) => b.setIcon("trash").setTooltip("Remove rule").onClick(() => {
          this.plugin.settings.colorRules = rules.filter((r) => r.id !== rule.id);
          void this.plugin.saveSettings().then(() => {
            this.plugin.refreshViews();
            this.display();
          });
        })
      );
    });
    new import_obsidian11.Setting(containerEl).addButton(
      (b) => b.setButtonText("Add color rule").setCta().onClick(() => {
        this.plugin.settings.colorRules.push({ id: genId("color"), label: "", expression: "", color: "#e53935" });
        void this.plugin.saveSettings().then(() => this.display());
      })
    );
  }
  renderAutomations(containerEl) {
    new import_obsidian11.Setting(containerEl).setName("Move Rules").setDesc(
      "When a card's trigger property enters a value (e.g. dragged into a Kanban column), run these frontmatter actions automatically."
    ).setHeading();
    for (const rule of this.plugin.settings.automations) {
      const box = containerEl.createDiv({ cls: "bpp-rule" });
      new import_obsidian11.Setting(box).setName("When").addToggle(
        (t) => t.setTooltip("Enable this rule").setValue(rule.enabled).onChange((v) => {
          rule.enabled = v;
          void this.plugin.saveSettings();
        })
      ).addText(
        (t) => t.setPlaceholder("Rule name").setValue(rule.name).onChange((v) => {
          rule.name = v;
          void this.plugin.saveSettings();
        })
      ).addText(
        (t) => t.setPlaceholder("trigger (status)").setValue(rule.triggerProp).onChange((v) => {
          rule.triggerProp = v.trim();
          void this.plugin.saveSettings();
        })
      ).addText(
        (t) => t.setPlaceholder("enters value (Done)").setValue(rule.enterValue).onChange((v) => {
          rule.enterValue = v;
          void this.plugin.saveSettings();
        })
      ).addExtraButton(
        (b) => b.setIcon("trash").setTooltip("Remove rule").onClick(() => {
          this.plugin.settings.automations = this.plugin.settings.automations.filter((r) => r.id !== rule.id);
          void this.plugin.saveSettings().then(() => this.display());
        })
      );
      for (const action of rule.actions) {
        const row = new import_obsidian11.Setting(box).setClass("bpp-rule-action");
        row.addText(
          (t) => t.setPlaceholder("property").setValue(action.prop).onChange((v) => {
            action.prop = v.trim();
            void this.plugin.saveSettings();
          })
        );
        row.addDropdown((dd) => {
          for (const type of AUTOMATION_ACTION_TYPES) dd.addOption(type, ACTION_LABELS[type]);
          dd.setValue(action.type).onChange((v) => {
            action.type = v;
            void this.plugin.saveSettings().then(() => this.display());
          });
        });
        if (action.type === "set" || action.type === "copy") {
          row.addText(
            (t) => t.setPlaceholder(action.type === "copy" ? "source property" : "value").setValue(action.value).onChange((v) => {
              action.value = v;
              void this.plugin.saveSettings();
            })
          );
        }
        row.addExtraButton(
          (b) => b.setIcon("x").setTooltip("Remove action").onClick(() => {
            rule.actions = rule.actions.filter((a) => a !== action);
            void this.plugin.saveSettings().then(() => this.display());
          })
        );
      }
      new import_obsidian11.Setting(box).addButton(
        (b) => b.setButtonText("Add action").onClick(() => {
          rule.actions.push({ prop: "", type: "set", value: "" });
          void this.plugin.saveSettings().then(() => this.display());
        })
      );
    }
    new import_obsidian11.Setting(containerEl).addButton(
      (b) => b.setButtonText("Add rule").setCta().onClick(() => {
        this.plugin.settings.automations.push({
          id: genId("rule"),
          name: "New rule",
          enabled: true,
          triggerProp: "status",
          enterValue: "Done",
          actions: []
        });
        void this.plugin.saveSettings().then(() => this.display());
      })
    );
  }
  renderRollups(containerEl) {
    new import_obsidian11.Setting(containerEl).setName("Roll-ups").setDesc("Aggregate an expression across the notes shown in the Kanban, Calendar, Gantt and Outline views (a summary bar above each).").setHeading();
    for (const rollup of this.plugin.settings.rollups) {
      const row = new import_obsidian11.Setting(containerEl);
      row.addText(
        (t) => t.setPlaceholder("Label").setValue(rollup.label).onChange((v) => {
          rollup.label = v;
          void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
        })
      );
      row.addText(
        (t) => this.markExpression(t, rollup.expression).setPlaceholder("expression, e.g. hours").setValue(rollup.expression).onChange((v) => {
          this.markExpression(t, v);
          rollup.expression = v;
          void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
        })
      );
      row.addDropdown((dd) => {
        for (const agg of AGGREGATIONS) dd.addOption(agg, agg);
        dd.setValue(rollup.aggregation);
        dd.onChange((v) => {
          rollup.aggregation = v;
          void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
        });
      });
      row.addExtraButton(
        (b) => b.setIcon("trash").setTooltip("Remove roll-up").onClick(() => {
          this.plugin.settings.rollups = this.plugin.settings.rollups.filter((r) => r.id !== rollup.id);
          void this.plugin.saveSettings().then(() => {
            this.plugin.refreshViews();
            this.display();
          });
        })
      );
    }
    new import_obsidian11.Setting(containerEl).addButton(
      (b) => b.setButtonText("Add roll-up").setCta().onClick(() => {
        this.plugin.settings.rollups.push({
          id: genId("rollup"),
          label: "Total",
          expression: "1",
          aggregation: "count"
        });
        void this.plugin.saveSettings().then(() => this.display());
      })
    );
  }
  renderSavedFilters(containerEl) {
    new import_obsidian11.Setting(containerEl).setName("Saved filters").setDesc(`Named filter expressions selectable from each view's toolbar, e.g. status != "done" && priority > 2.`).setHeading();
    for (const filter of this.plugin.settings.savedFilters) {
      const row = new import_obsidian11.Setting(containerEl);
      row.addText(
        (t) => t.setPlaceholder("Name").setValue(filter.name).onChange((v) => {
          filter.name = v;
          void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
        })
      );
      row.addText(
        (t) => this.markExpression(t, filter.expression).setPlaceholder('expression, e.g. status != "done"').setValue(filter.expression).onChange((v) => {
          this.markExpression(t, v);
          filter.expression = v;
          void this.plugin.saveSettings().then(() => this.plugin.refreshViews());
        })
      );
      row.addExtraButton(
        (b) => b.setIcon("trash").setTooltip("Remove saved filter").onClick(() => {
          this.plugin.settings.savedFilters = this.plugin.settings.savedFilters.filter(
            (f) => f.id !== filter.id
          );
          if (this.plugin.settings.activeFilterId === filter.id) this.plugin.settings.activeFilterId = "";
          void this.plugin.saveSettings().then(() => {
            this.plugin.refreshViews();
            this.display();
          });
        })
      );
    }
    new import_obsidian11.Setting(containerEl).addButton(
      (b) => b.setButtonText("Add saved filter").setCta().onClick(() => {
        this.plugin.settings.savedFilters.push({
          id: genId("filter"),
          name: "New filter",
          expression: ""
        });
        void this.plugin.saveSettings().then(() => this.display());
      })
    );
  }
};

// src/shared/verifyLicense.mjs
var import_tweetnacl = __toESM(require_nacl_fast(), 1);
function verifyLicense(licenseKey, product, publicKeyB64) {
  const trimmed = String(licenseKey != null ? licenseKey : "").trim();
  if (!trimmed) {
    return { valid: false, error: "No license key provided." };
  }
  const parts = trimmed.split(".");
  if (parts.length !== 2) {
    return { valid: false, error: "Invalid license format." };
  }
  try {
    const payloadBytes = base64ToBytes(parts[0]);
    const signature = base64ToBytes(parts[1]);
    const publicKey = base64ToBytes(publicKeyB64);
    if (!import_tweetnacl.default.sign.detached.verify(payloadBytes, signature, publicKey)) {
      return { valid: false, error: "Invalid license signature." };
    }
    const payload = JSON.parse(new TextDecoder().decode(payloadBytes));
    if (payload.product !== product) {
      return { valid: false, error: "License is for a different product." };
    }
    return { valid: true, email: payload.email };
  } catch (e) {
    return { valid: false, error: "Could not parse license key." };
  }
}
function base64ToBytes(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

// src/license/publicKey.ts
var LICENSE_PUBLIC_KEY = "OATJwdDzi1ulsH9XHJd4z3P_yflngnhWaFszfEvMGsQ";

// src/license/LicenseManager.ts
var _LicenseManager = class _LicenseManager {
  static verify(licenseKey) {
    return verifyLicense(licenseKey, _LicenseManager.PRODUCT, LICENSE_PUBLIC_KEY);
  }
};
_LicenseManager.PRODUCT = "bases-power-pack";
var LicenseManager = _LicenseManager;

// src/bases/kanbanBasesView.ts
var import_obsidian12 = require("obsidian");
var KANBAN_BASES_VIEW_ID = "kanban";
var READONLY_GROUP_KEY = "__bpp_bases_group";
var KanbanBasesView = class extends import_obsidian12.BasesView {
  constructor(controller, containerEl, plugin) {
    super(controller);
    this.plugin = plugin;
    this.type = KANBAN_BASES_VIEW_ID;
    this.revision = 0;
    /** While a board interaction is live (inline edit / drag), hold Bases re-renders so a
     * background query update can't yank the focused input or the drag target. */
    this.suppressRender = false;
    this.renderPending = false;
    /** Coalesce a write's `requestRender()` with the base's own `onDataUpdated()` (the
     * frontmatter write triggers a re-query) into one paint on the next frame, so a moved
     * card doesn't flash back to its old column before the query catches up. */
    this.renderScheduled = false;
    /** Set on unload so a still-queued animation frame can't paint into a torn-down view. */
    this.destroyed = false;
    this.containerEl = containerEl;
    this.board = new KanbanBoard(plugin, this);
    this.unsubscribeRefresh = plugin.registerRefresh(() => this.scheduleRender());
  }
  onunload() {
    this.destroyed = true;
    this.unsubscribeRefresh();
    this.board.dispose();
    this.containerEl.empty();
  }
  /** The Bases engine calls this whenever the query result changes. */
  onDataUpdated() {
    this.scheduleRender();
  }
  // ---- BoardHost -----------------------------------------------------------
  /** The env for the shared row-action helpers. A getter so `this.app` is read at
   * call time (always available by then), never during construction. */
  get rowEnv() {
    return { app: this.app, plugin: this.plugin };
  }
  get capabilities() {
    const writable = this.resolveGroupKey() !== null;
    return {
      canWriteGroupBy: writable,
      canMultiSelect: writable,
      canColumnChrome: writable,
      canSwimlanes: false
    };
  }
  emptyBoardMessage() {
    if (this.entries().length === 0) {
      return { title: "No notes", body: "This base's filters match no notes, so there is nothing to put on the board." };
    }
    if (!this.groupByPid()) {
      return {
        title: "Choose a group-by",
        body: "Columns come from this view's Group by. Set it to a note property, such as status, in the view's sort and group menu."
      };
    }
    return {
      title: "No values to group by",
      body: "None of these notes has a value for this view's Group by property, so there are no columns yet."
    };
  }
  captureInput() {
    return this.buildInput();
  }
  requestRender() {
    this.scheduleRender();
  }
  beginInteraction() {
    this.suppressRender = true;
  }
  endInteraction() {
    this.suppressRender = false;
    if (this.renderPending) {
      this.renderPending = false;
      this.scheduleRender();
    }
  }
  /** The Bases toolbar owns filtering, so the board never search-filters here — the
   * board's quick-search / tag-chip filter is a no-op in this host. */
  setSearch() {
  }
  /** The board doesn't drive Bases refreshes (this view subscribes to plugin refreshes
   * itself, in the constructor), so nothing to register. */
  registerRefresh() {
    return () => {
    };
  }
  // ---- rendering -----------------------------------------------------------
  /** Coalesce bursts (a write's requestRender + the base's onDataUpdated) into one paint
   * on the next animation frame, and defer entirely while an interaction is live. */
  scheduleRender() {
    if (this.renderScheduled || this.destroyed) return;
    this.renderScheduled = true;
    window.requestAnimationFrame(() => {
      this.renderScheduled = false;
      if (this.destroyed) return;
      if (this.suppressRender) {
        this.renderPending = true;
        return;
      }
      this.renderBoard();
    });
  }
  renderBoard() {
    this.containerEl.empty();
    this.containerEl.addClass("bpp-view");
    this.board.render(this.buildInput());
  }
  /** Map the base's (filtered) entries to Rows and resolve the group-by into a
   * {@link BoardInput}. A writable `note.*` group-by uses its real key so the board writes
   * back to it; a read-only group-by buckets by a synthetic, never-written key. */
  buildInput() {
    const writableKey = this.resolveGroupKey();
    const pid = this.groupByPid();
    const entries = this.entries();
    let groupBy;
    let rows;
    if (writableKey) {
      groupBy = writableKey;
      rows = entries.map((e) => makeRow(buildRawNote(this.app, e.file), {}));
    } else {
      groupBy = READONLY_GROUP_KEY;
      rows = entries.map((e) => {
        const note = buildRawNote(this.app, e.file);
        note.frontmatter[READONLY_GROUP_KEY] = pid ? this.valueOf(e, pid) : "";
        return makeRow(note, {});
      });
    }
    return {
      revision: ++this.revision,
      rows,
      formulas: {},
      searchQuery: "",
      showControls: false,
      groupBy,
      swimlaneProp: "",
      hoverSource: KANBAN_BASES_VIEW_ID
    };
  }
  // ---- Bases API access (guarded — the API is young) -----------------------
  /** The base's current (filtered) entry set, or [] if the API shape is unexpected. */
  entries() {
    var _a;
    try {
      const flat = (_a = this.data) == null ? void 0 : _a.data;
      if (Array.isArray(flat)) return flat;
    } catch (e) {
    }
    return [];
  }
  /** An entry's value for a property id, as a display string ("" when null/absent). */
  valueOf(entry, pid) {
    try {
      const v = entry.getValue(pid);
      return v == null ? "" : v.toString();
    } catch (e) {
      return "";
    }
  }
  /** The raw group-by property id ("note.status" / "file.name" / "formula.x"), or null
   * when no Group by is configured. The typings don't expose it, so read the untyped
   * config paths the reference plugins use, then getAsPropertyId. */
  groupByPid() {
    const cfg = this.config;
    const gb = cfg.groupBy;
    if (gb && typeof gb === "object" && typeof gb.property === "string") return gb.property;
    if (typeof gb === "string") return gb;
    if (typeof cfg.getAsPropertyId === "function") {
      try {
        return cfg.getAsPropertyId("groupBy");
      } catch (e) {
        return null;
      }
    }
    return null;
  }
  /** The writable frontmatter key backing the group-by, or null (→ a read-only board).
   * Only a `note.*` property is writable; a `file.*`/`formula.*` group stays read-only. */
  resolveGroupKey() {
    const pid = this.groupByPid();
    if (!pid) return null;
    const match = /^note\.(.+)$/.exec(pid);
    return match ? match[1] : null;
  }
};

// src/views/ganttView.ts
var import_obsidian13 = require("obsidian");

// src/query/ganttLinks.ts
function edgeKey(edge) {
  return `${edge.from}\0${edge.to}`;
}
function buildDependencyEdges(nodes) {
  const byName = /* @__PURE__ */ new Map();
  for (const n of nodes) if (n.target !== false) byName.set(n.name.toLowerCase(), n.id);
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const n of nodes) {
    for (const name of parseLinks(n.deps)) {
      const from = byName.get(name.toLowerCase());
      if (!from || from === n.id) continue;
      const edge = { from, to: n.id };
      const key = edgeKey(edge);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(edge);
    }
  }
  return out;
}
function wouldCreateCycle(edges, from, to) {
  var _a;
  if (from === to) return true;
  const next = /* @__PURE__ */ new Map();
  for (const e of edges) {
    const arr = next.get(e.from);
    if (arr) arr.push(e.to);
    else next.set(e.from, [e.to]);
  }
  const stack = [to];
  const visited = /* @__PURE__ */ new Set();
  while (stack.length > 0) {
    const cur = stack.pop();
    if (cur === from) return true;
    if (visited.has(cur)) continue;
    visited.add(cur);
    for (const n of (_a = next.get(cur)) != null ? _a : []) stack.push(n);
  }
  return false;
}
function scheduleConflicts(edges, dates) {
  const out = /* @__PURE__ */ new Set();
  for (const e of edges) {
    const pred = dates.get(e.from);
    const succ = dates.get(e.to);
    if (pred && succ && succ.startDay <= pred.endDay) out.add(edgeKey(e));
  }
  return out;
}
function dependencyLink(name) {
  return `[[${name}]]`;
}
function entriesOf(raw) {
  if (raw === void 0 || raw === null) return [];
  if (Array.isArray(raw)) return raw.map((v) => toStr(v)).filter((s) => s.trim() !== "");
  return splitTopLevelCommas(toStr(raw)).map((s) => s.trim()).filter(Boolean);
}
function targetOf(entry) {
  var _a;
  return ((_a = parseLinks(entry)[0]) != null ? _a : "").toLowerCase();
}
function addDependency(raw, name) {
  const entries = entriesOf(raw);
  const want = name.toLowerCase();
  if (entries.some((e) => targetOf(e) === want)) return null;
  return [...entries, dependencyLink(name)];
}
function removeDependency(raw, name) {
  const entries = entriesOf(raw);
  const want = name.toLowerCase();
  const kept = entries.filter((e) => targetOf(e) !== want);
  return kept.length === entries.length ? null : kept;
}

// src/views/ganttView.ts
var VIEW_TYPE_GANTT = "bpp-gantt-view";
var ZOOM_PRESETS = [
  { label: "Quarter", px: 4 },
  { label: "Month", px: 9 },
  { label: "Week", px: 22 },
  { label: "Day", px: 44 }
];
var DEFAULT_ZOOM = 9;
var MAX_AXIS_DAYS = 730;
var CLICK_SLOP = 4;
var GanttView = class extends PowerPackView {
  constructor() {
    super(...arguments);
    this.zoomPx = DEFAULT_ZOOM;
    this.scrollEl = null;
    /** The px-per-day the current scroll container was built at, so a scroll captured
     * before empty() can be re-anchored correctly even when a zoom change alters the scale. */
    this.lastRenderPx = 0;
    /** The viewport's CENTER day captured before a re-render's empty(), so a background
     * metadata render doesn't snap the timeline back to day 0 AND a zoom change keeps the
     * same date centered instead of restoring a now-meaningless pixel offset. */
    this.pendingCenterDay = null;
    /** Day number of the last rendered axis's first column: the centre day is stored as
     * an absolute day, so a window that moves between renders doesn't jump the view. */
    this.lastAxisStartDay = 0;
    /** The axis padding the last render used (0 when it ran in a hidden tab). */
    this.lastMinDays = 0;
    /** Columns on the last rendered axis. */
    this.lastAxisDays = 0;
    /** A keyboard move/resize is being written; see the bar keydown handler. */
    this.keyMovePending = false;
    /** Bar to re-focus after the next render — set by the keyboard move/resize
     * path so arrow-key scheduling isn't single-shot (render() empties the
     * container, which would drop focus to the body). Same pattern as the
     * Outline's focusRowId. */
    this.focusBarId = null;
    /** Dependency state of the last render (issue #2). `allEdges` spans every resolved row
     * (not just the search-filtered ones) so a cycle check can't be fooled by a search;
     * `allRows` feeds the predecessor/successor picker. */
    this.allEdges = [];
    this.allRows = [];
    /** Redraws the arrows when the chart's size changes (incl. a hidden leaf becoming
     * visible — arrows can't be measured while the view has no layout). */
    this.arrowObserver = null;
    /** Per-view suffix for the SVG marker ids, so two open Gantt leaves can't collide. */
    this.arrowSeq = Math.random().toString(36).slice(2, 8);
  }
  /** Days needed to fill the pane at the current zoom (the name column is 160px). */
  paddedDays() {
    return Math.ceil(Math.max(0, this.contentEl.clientWidth - 160 - 24) / this.zoomPx);
  }
  /** A pane revealed, resized or un-hidden needs a different padding: re-render then,
   * or a plan rendered in a background tab stays squeezed into a sliver. */
  onResize() {
    const padded = this.paddedDays();
    if (padded === this.lastMinDays) return;
    if (this.lastAxisDays > Math.max(padded, this.lastMinDays)) {
      this.lastMinDays = padded;
      return;
    }
    this.scheduleRender();
  }
  getViewType() {
    return VIEW_TYPE_GANTT;
  }
  getDisplayText() {
    return "Power Pack: Gantt";
  }
  getIcon() {
    return "gantt-chart";
  }
  async onClose() {
    var _a;
    this.scrollEl = null;
    this.pendingCenterDay = null;
    this.lastRenderPx = 0;
    (_a = this.arrowObserver) == null ? void 0 : _a.disconnect();
    this.arrowObserver = null;
    await super.onClose();
  }
  async render() {
    var _a, _b;
    const token = ++this.renderToken;
    const container = this.contentEl;
    if (!this.plugin.settings.isPro) {
      container.empty();
      container.addClass("bpp-view");
      this.renderUpgradeNotice(
        container,
        "\u{1F4CA}",
        "Gantt is a Premium view",
        "Plan work on a timeline and reshape it by dragging.",
        [
          "Drag a bar to reschedule, drag its edge to change duration",
          "Zoom from days to months",
          "Progress fills and milestone markers",
          "Link tasks with dependency arrows and spot schedule conflicts",
          "Keyboard-nudge bars and jump to today"
        ]
      );
      return;
    }
    const resolved = await this.resolveView();
    if (this.isStale(token)) return;
    const active = container.ownerDocument.activeElement;
    if ((active == null ? void 0 : active.instanceOf(HTMLElement)) && container.contains(active)) {
      const id = active.getAttribute("data-bpp-id");
      if (id) this.focusBarId = id;
    }
    this.pendingCenterDay = this.scrollEl && this.lastRenderPx > 0 ? this.lastAxisStartDay + (this.scrollEl.scrollLeft + this.scrollEl.clientWidth / 2) / this.lastRenderPx : null;
    this.captureSearchState();
    (_a = this.arrowObserver) == null ? void 0 : _a.disconnect();
    this.arrowObserver = null;
    container.empty();
    container.addClass("bpp-view");
    const startProp = this.plugin.settings.ganttStartProp || "start";
    const endProp = this.plugin.settings.ganttEndProp || "end";
    const toolbar = container.createDiv({ cls: "bpp-toolbar" });
    toolbar.createEl("h3", { text: "Gantt" });
    const keys = this.plugin.getFrontmatterKeys();
    renderPropertySelect(toolbar, "Start", keys, startProp, (value) => {
      this.plugin.settings.ganttStartProp = value || "start";
      void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
    });
    renderPropertySelect(toolbar, "End", keys, endProp, (value) => {
      this.plugin.settings.ganttEndProp = value || "end";
      void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
    });
    const dependsProp = this.plugin.settings.kanbanDependsProp.trim();
    renderSelect(
      toolbar,
      "Depends on",
      [{ value: "", label: "(none)" }, ...(keys.includes(dependsProp) || !dependsProp ? keys : [dependsProp, ...keys]).map((k) => ({ value: k, label: k }))],
      dependsProp,
      (value) => {
        this.plugin.settings.kanbanDependsProp = value.trim();
        void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.plugin.refreshViews());
      }
    );
    const zoom = toolbar.createDiv({ cls: "bpp-segmented" });
    for (const preset of ZOOM_PRESETS) {
      const btn = zoom.createEl("button", { text: preset.label, cls: "bpp-seg-btn" });
      if (preset.px === this.zoomPx) btn.addClass("is-active");
      btn.addEventListener("click", () => {
        this.zoomPx = preset.px;
        void this.render();
      });
    }
    const todayBtn = toolbar.createEl("button", { text: "Today" });
    todayBtn.addEventListener("click", () => this.scrollToToday());
    this.renderUndoButton(toolbar);
    this.renderManagedSearch(toolbar);
    this.renderHintBar(
      container,
      "gantt",
      "Drag a bar to move it \u2022 Drag its right edge to resize \u2022 Drag the dot after a bar onto another bar to make it a dependency \u2022 Click an arrow to remove it"
    );
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    renderRollupBar(container, this.plugin, rows);
    const rowByPath = /* @__PURE__ */ new Map();
    const input = rows.map((row) => {
      rowByPath.set(row.id, row);
      return {
        id: row.id,
        name: row.name,
        start: valueToDateString(row.scope.get(startProp)),
        end: valueToDateString(row.scope.get(endProp))
      };
    });
    this.lastMinDays = this.paddedDays();
    const model = buildGantt(input, 1, MAX_AXIS_DAYS, {
      anchorDay: toDayNumber(todayIso()),
      minDays: this.lastMinDays
    });
    if (model.bars.length === 0) {
      if (this.searchQuery) {
        this.renderEmptyState(container, {
          title: "No matches",
          body: "No notes match the current search.",
          actions: [{ label: "Clear search", onClick: () => {
            this.searchQuery = "";
            void this.render();
          } }]
        });
      } else if (resolved.rows.length === 0) {
        this.renderNoRowsState(container, resolved);
      } else {
        this.renderEmptyState(container, {
          title: "Nothing on the timeline yet",
          body: `No notes have a "${startProp}" date. Pick the start property in the toolbar, or add "${startProp}: ${todayIso()}" to a note's frontmatter to place it here.`,
          actions: [{ label: "Open settings", onClick: () => this.openSettings() }]
        });
      }
      return;
    }
    const anyEnd = resolved.rows.some((row) => valueToDateString(row.scope.get(endProp)) !== null);
    if (!anyEnd) this.renderMissingEndHint(container, keys, startProp, endProp);
    const deps = this.computeDeps(resolved.rows, model, dependsProp);
    this.renderChart(container, model, rowByPath, startProp, endProp, deps);
    if (this.pendingCenterDay !== null && this.scrollEl) {
      const offset = this.pendingCenterDay - this.lastAxisStartDay;
      this.scrollEl.scrollLeft = Math.max(0, offset * this.zoomPx - this.scrollEl.clientWidth / 2);
    }
    this.pendingCenterDay = null;
    if (this.focusBarId) {
      const sel = `[data-bpp-id="${CSS.escape(this.focusBarId)}"]`;
      (_b = container.querySelector(sel)) == null ? void 0 : _b.focus();
      this.focusBarId = null;
    }
    if (model.skipped > 0) {
      container.createDiv({
        cls: "bpp-muted bpp-gantt-skipped",
        text: `${model.skipped} note${model.skipped === 1 ? "" : "s"} without a valid "${startProp}" date not shown.`
      });
    }
    if (model.offAxis > 0) {
      container.createDiv({
        cls: "bpp-muted bpp-gantt-skipped",
        text: `${model.offAxis} note${model.offAxis === 1 ? "" : "s"} fall outside the visible date range.`
      });
    }
  }
  renderChart(container, model, rowByPath, startProp, endProp, deps) {
    var _a, _b;
    const total = model.days.length;
    const px = this.zoomPx;
    const scroll = container.createDiv({ cls: "bpp-gantt-scroll" });
    this.scrollEl = scroll;
    this.lastRenderPx = px;
    this.lastAxisStartDay = (_a = toDayNumber(model.days[0])) != null ? _a : 0;
    this.lastAxisDays = model.days.length;
    const chart = scroll.createDiv({ cls: "bpp-gantt" });
    chart.setCssProps({ "--bpp-track-width": `${total * px}px` });
    const axis = chart.createDiv({ cls: "bpp-gantt-axis" });
    axis.createDiv({ cls: "bpp-gantt-name bpp-gantt-axis-label", text: "Task" });
    const axisTrack = axis.createDiv({ cls: "bpp-gantt-track bpp-gantt-axis-track" });
    this.renderMonthTicks(axisTrack, model.days, px);
    const todayOffset = this.todayOffset(model.days);
    if (todayOffset !== null) {
      const marker = axisTrack.createDiv({ cls: "bpp-gantt-today" });
      marker.setCssProps({ left: `${todayOffset * px}px` });
    }
    for (const bar of model.bars) {
      this.renderBar(chart, bar, px, todayOffset, rowByPath.get(bar.id), startProp, endProp, deps);
    }
    const svg = chart.createSvg("svg", { cls: "bpp-gantt-links" });
    const draw = () => this.drawArrows(chart, svg, deps);
    draw();
    const RO = (_b = chart.ownerDocument.defaultView) == null ? void 0 : _b.ResizeObserver;
    if (RO) {
      this.arrowObserver = new RO(() => draw());
      this.arrowObserver.observe(chart);
    }
  }
  // ---- dependencies (issue #2) ----------------------------------------------
  /** Edges among the visible bars, which of them break the schedule, and each bar's
   * conflict/blocked warnings. Empty when no dependency property is set. */
  computeDeps(allRows, model, prop) {
    this.allRows = allRows;
    const byId = new Map(allRows.map((r) => [r.id, r]));
    const empty = { prop, byId, edges: [], conflicts: /* @__PURE__ */ new Set(), conflictsOf: /* @__PURE__ */ new Map(), blockedBy: /* @__PURE__ */ new Map() };
    if (!prop) {
      this.allEdges = [];
      return empty;
    }
    this.allEdges = buildDependencyEdges(
      allRows.map((r) => ({ id: r.id, name: r.name, deps: r.scope.get(prop), target: isLinkTarget(r) }))
    );
    const dates = /* @__PURE__ */ new Map();
    for (const b of model.bars) {
      const s = toDayNumber(b.startDate);
      const e = toDayNumber(b.endDate);
      if (s !== null && e !== null) dates.set(b.id, { startDay: s, endDay: e });
    }
    const edges = this.allEdges.filter((e) => dates.has(e.from) && dates.has(e.to));
    const conflicts = scheduleConflicts(edges, dates);
    const conflictsOf = /* @__PURE__ */ new Map();
    for (const e of edges) {
      const pred = byId.get(e.from);
      if (!pred || !conflicts.has(edgeKey(e))) continue;
      const arr = conflictsOf.get(e.to);
      if (arr) arr.push(pred);
      else conflictsOf.set(e.to, [pred]);
    }
    const statusProp = this.plugin.settings.kanbanGroupBy;
    const doneValue = this.plugin.settings.kanbanDoneValue;
    const blockedBy = /* @__PURE__ */ new Map();
    for (const e of this.allEdges) {
      const pred = byId.get(e.from);
      if (!pred || !dates.has(e.to) || isRowDone(pred, statusProp, doneValue)) continue;
      const arr = blockedBy.get(e.to);
      if (arr) arr.push(pred);
      else blockedBy.set(e.to, [pred]);
    }
    return { prop, byId, edges, conflicts, conflictsOf, blockedBy };
  }
  /** Draw one elbow arrow per visible edge, predecessor's end → successor's start. */
  drawArrows(chart, svg, deps) {
    svg.empty();
    const box = chart.getBoundingClientRect();
    if (box.width === 0 || deps.edges.length === 0) return;
    svg.setAttr("width", String(chart.scrollWidth));
    svg.setAttr("height", String(chart.scrollHeight));
    const defs = svg.createSvg("defs");
    const markerId = (conflict) => `bpp-arrowhead-${conflict ? "bad" : "ok"}-${this.arrowSeq}`;
    for (const conflict of [false, true]) {
      const marker = defs.createSvg("marker", {
        attr: { id: markerId(conflict), viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto" }
      });
      marker.createSvg("path", {
        cls: conflict ? ["bpp-gantt-arrowhead", "is-conflict"] : "bpp-gantt-arrowhead",
        attr: { d: "M0,0 L8,4 L0,8 z" }
      });
    }
    const rectOf = (id) => {
      var _a, _b;
      return (_b = (_a = chart.querySelector(`[data-bpp-id="${CSS.escape(id)}"]`)) == null ? void 0 : _a.getBoundingClientRect()) != null ? _b : null;
    };
    for (const edge of deps.edges) {
      const a = rectOf(edge.from);
      const b = rectOf(edge.to);
      const pred = deps.byId.get(edge.from);
      const succ = deps.byId.get(edge.to);
      if (!a || !b || !pred || !succ) continue;
      const x1 = a.right - box.left;
      const y1 = a.top + a.height / 2 - box.top;
      const x2 = b.left - box.left;
      const y2 = b.top + b.height / 2 - box.top;
      const d = elbowPath(x1, y1, x2, y2);
      const conflict = deps.conflicts.has(edgeKey(edge));
      const label = conflict ? `${pred.name} \u2192 ${succ.name} (starts before ${pred.name} finishes)` : `${pred.name} \u2192 ${succ.name}`;
      const group = svg.createSvg("g", { cls: conflict ? ["bpp-gantt-link", "is-conflict"] : "bpp-gantt-link" });
      group.createSvg("title").textContent = `${label} \u2014 click to edit`;
      group.createSvg("path", { cls: "bpp-gantt-link-line", attr: { d, "marker-end": `url(#${markerId(conflict)})` } });
      const hit = group.createSvg("path", { cls: "bpp-gantt-link-hit", attr: { d } });
      hit.addEventListener("click", (evt) => this.openLinkMenu(evt, pred, succ));
      hit.addEventListener("contextmenu", (evt) => this.openLinkMenu(evt, pred, succ));
    }
  }
  openLinkMenu(evt, pred, succ) {
    evt.preventDefault();
    evt.stopPropagation();
    const menu = new import_obsidian13.Menu();
    menu.addItem((i) => i.setTitle(`Open "${pred.name}"`).setIcon("file").onClick(() => this.openRow(pred)));
    menu.addItem((i) => i.setTitle(`Open "${succ.name}"`).setIcon("file").onClick(() => this.openRow(succ)));
    menu.addSeparator();
    menu.addItem(
      (i) => i.setTitle(`Remove dependency: ${succ.name} on ${pred.name}`).setIcon("unlink").onClick(() => void this.unlinkRows(pred, succ))
    );
    menu.showAtMouseEvent(evt);
  }
  /** Make `succ` depend on `pred` (finish-to-start), refusing self-links and cycles. */
  async linkRows(pred, succ) {
    const prop = await this.ensureDependsProp();
    if (!prop) return;
    if (!isLinkTarget(pred)) {
      new import_obsidian13.Notice(`"${pred.name}" isn't a note, so it can't be linked as a dependency.`);
      return;
    }
    if (wouldCreateCycle(this.allEdges, pred.id, succ.id)) {
      new import_obsidian13.Notice(
        pred.id === succ.id ? "A task can't depend on itself." : `Not linked: "${pred.name}" already depends on "${succ.name}" (directly or through other tasks), so this would create a circular dependency.`
      );
      return;
    }
    const next = addDependency(succ.scope.get(prop), pred.name);
    if (next === null) {
      new import_obsidian13.Notice(`"${succ.name}" already depends on "${pred.name}".`);
      return;
    }
    await writeRowFields(this.plugin, succ, [{ key: prop, value: next }], {
      label: `Link "${succ.name}" after "${pred.name}"`,
      formulas: this.viewFormulas
    });
    await this.render();
  }
  async unlinkRows(pred, succ) {
    const prop = this.plugin.settings.kanbanDependsProp.trim();
    if (!prop) return;
    const task = taskItemOf(succ);
    if (task && !lookupFieldCI(task.fields, prop).found) {
      new import_obsidian13.Notice(`"${succ.name}" inherits "${prop}" from the note "${succ.note.name}". Remove the dependency there.`);
      return;
    }
    const next = removeDependency(succ.scope.get(prop), pred.name);
    if (next === null) return void this.render();
    await writeRowFields(this.plugin, succ, [{ key: prop, value: next }], {
      label: `Unlink "${succ.name}" from "${pred.name}"`,
      formulas: this.viewFormulas
    });
    await this.render();
  }
  /** The dependency property, asking for one (and saving it) the first time. */
  ensureDependsProp() {
    const current = this.plugin.settings.kanbanDependsProp.trim();
    if (current) return Promise.resolve(current);
    return new Promise((resolve) => {
      let settled = false;
      const modal = new PromptModal(this.app, {
        title: "Which property lists a task's dependencies?",
        value: "depends",
        placeholder: "e.g. depends, blockedBy",
        cta: "Use property",
        onSubmit: (v) => {
          const prop = v.trim();
          settled = true;
          if (!prop) return resolve("");
          this.plugin.settings.kanbanDependsProp = prop;
          void this.plugin.saveSettings({ invalidateResolved: false }).then(() => resolve(prop));
        }
      });
      const close = modal.onClose.bind(modal);
      modal.onClose = () => {
        close();
        window.setTimeout(() => {
          if (!settled) resolve("");
        }, 0);
      };
      modal.open();
    });
  }
  /** Pick a predecessor (or successor) for `row` from every other linkable row,
   * leaving out ones already linked and ones that would create a cycle. */
  pickLink(row, direction) {
    const prop = this.plugin.settings.kanbanDependsProp.trim();
    const linked = new Set(
      this.allEdges.filter((e) => direction === "predecessor" ? e.to === row.id : e.from === row.id).map((e) => direction === "predecessor" ? e.from : e.to)
    );
    const candidates = this.allRows.filter((r) => {
      if (r.id === row.id || linked.has(r.id)) return false;
      if (direction === "predecessor") return isLinkTarget(r) && !wouldCreateCycle(this.allEdges, r.id, row.id);
      return isLinkTarget(row) && !wouldCreateCycle(this.allEdges, row.id, r.id);
    });
    if (candidates.length === 0) {
      new import_obsidian13.Notice(`No other tasks can be added as a ${direction}${prop ? "" : " yet"}.`);
      return;
    }
    new RowPickerModal(
      this.app,
      candidates,
      direction === "predecessor" ? `"${row.name}" depends on\u2026` : `\u2026depends on "${row.name}"`,
      (picked) => void (direction === "predecessor" ? this.linkRows(picked, row) : this.linkRows(row, picked))
    ).open();
  }
  /**
   * The connector dot after a bar: drag it onto another bar to make that bar depend
   * on this one. Pointer capture keeps move/up on the dot (popout-safe, no document
   * listeners); the drop target is hit-tested with elementFromPoint.
   */
  enableLinkDrag(dot, row) {
    let active = false;
    let line = null;
    let origin = { x: 0, y: 0 };
    const chart = () => dot.closest(".bpp-gantt");
    const local = (evt) => {
      var _a;
      const box = (_a = chart()) == null ? void 0 : _a.getBoundingClientRect();
      return box ? { x: evt.clientX - box.left, y: evt.clientY - box.top } : { x: 0, y: 0 };
    };
    dot.addEventListener("pointerdown", (evt) => {
      var _a, _b;
      if (evt.button !== 0) return;
      evt.preventDefault();
      evt.stopPropagation();
      active = true;
      dot.setPointerCapture(evt.pointerId);
      this.beginInteraction();
      origin = local(evt);
      const svg = (_a = chart()) == null ? void 0 : _a.querySelector(".bpp-gantt-links");
      if (svg) {
        const c = chart();
        if (c) {
          svg.setAttr("width", String(c.scrollWidth));
          svg.setAttr("height", String(c.scrollHeight));
        }
        line = svg.createSvg("line", {
          cls: "bpp-gantt-link-draft",
          attr: { x1: String(origin.x), y1: String(origin.y), x2: String(origin.x), y2: String(origin.y) }
        });
      }
      (_b = chart()) == null ? void 0 : _b.addClass("is-linking");
    });
    dot.addEventListener("pointermove", (evt) => {
      if (!active || !line) return;
      const p = local(evt);
      line.setAttr("x2", String(p.x));
      line.setAttr("y2", String(p.y));
    });
    const finish = (evt) => {
      var _a;
      if (!active) return;
      active = false;
      if (dot.hasPointerCapture(evt.pointerId)) dot.releasePointerCapture(evt.pointerId);
      line == null ? void 0 : line.remove();
      line = null;
      (_a = chart()) == null ? void 0 : _a.removeClass("is-linking");
      this.endInteraction();
      if (evt.type === "pointercancel") return;
      const hit = dot.ownerDocument.elementFromPoint(evt.clientX, evt.clientY);
      const targetEl = hit ? hit.closest("[data-bpp-id]") : null;
      const targetId = targetEl == null ? void 0 : targetEl.getAttribute("data-bpp-id");
      if (!targetId || targetId === row.id) return;
      const target = this.allRows.find((r) => r.id === targetId);
      if (target) void this.linkRows(row, target);
    };
    dot.addEventListener("pointerup", finish);
    dot.addEventListener("pointercancel", finish);
  }
  /** Faint month boundary ticks + labels along the axis. */
  renderMonthTicks(axisTrack, days, px) {
    for (let i = 0; i < days.length; i++) {
      if (i > 0 && !days[i].endsWith("-01")) continue;
      const tick = axisTrack.createDiv({ cls: "bpp-gantt-tick" });
      tick.setCssProps({ left: `${i * px}px` });
      tick.createSpan({ cls: "bpp-muted", text: days[i].slice(0, 7) });
    }
  }
  renderBar(chart, bar, px, todayOffset, row, startProp, endProp, deps) {
    var _a, _b, _c;
    const rowEl = chart.createDiv({ cls: "bpp-gantt-row" });
    const openMenu = row ? (a) => this.openBarMenu(a, row, startProp, endProp, deps) : null;
    const conflictsWith = (_a = deps.conflictsOf.get(bar.id)) != null ? _a : [];
    const blockedBy = (_b = deps.blockedBy.get(bar.id)) != null ? _b : [];
    const names = (rs) => rs.map((r) => r.name).join(", ");
    const warning = [
      conflictsWith.length ? `Starts before ${names(conflictsWith)} finishes` : "",
      blockedBy.length ? `Blocked by ${names(blockedBy)}` : ""
    ].filter(Boolean).join(" \xB7 ");
    const decorate = (el, baseLabel) => {
      var _a2, _b2;
      if (conflictsWith.length) el.addClass("is-conflict");
      if (blockedBy.length) el.addClass("is-blocked");
      if (!warning) return;
      el.setAttr("title", `${(_a2 = el.getAttr("title")) != null ? _a2 : baseLabel}
${warning}`);
      el.setAttr("aria-label", `${(_b2 = el.getAttr("aria-label")) != null ? _b2 : baseLabel}. ${warning}`);
    };
    const name = rowEl.createDiv({ cls: "bpp-gantt-name" });
    const nameLabel = name.createSpan({ cls: "bpp-gantt-name-label", text: bar.name });
    if (row && openMenu) {
      nameLabel.addEventListener("click", () => this.openRow(row));
      rowEl.addEventListener("contextmenu", (evt) => openMenu(evt));
      this.addOverflowButton(name, bar.name, openMenu);
    }
    const track = rowEl.createDiv({ cls: "bpp-gantt-track" });
    if (todayOffset !== null) {
      const line = track.createDiv({ cls: "bpp-gantt-todayline" });
      line.setCssProps({ left: `${todayOffset * px}px` });
    }
    const isMilestone = row ? this.isMilestone(row) : false;
    if (isMilestone) {
      const diamond = track.createDiv({ cls: "bpp-gantt-milestone" });
      diamond.setCssProps({ left: `${bar.startIndex * px}px` });
      diamond.setAttr("title", `${bar.name}: ${bar.startDate}`);
      diamond.setAttr("data-bpp-id", bar.id);
      if (row) this.applyColorRule(diamond, row);
      if (row && openMenu) {
        diamond.addEventListener("click", () => this.openRow(row));
        diamond.tabIndex = 0;
        diamond.setAttr("role", "button");
        diamond.setAttr("aria-label", `${bar.name}: milestone on ${bar.startDate}`);
        diamond.addEventListener("keydown", (evt) => {
          if (evt.key === "Enter" || evt.key === " ") {
            evt.preventDefault();
            this.openRow(row);
          } else if (evt.key === "ContextMenu" || evt.key === "F10" && evt.shiftKey) {
            evt.preventDefault();
            openMenu(diamond);
          }
        });
        diamond.addEventListener("contextmenu", (evt) => openMenu(evt));
        this.addLinkDot(track, row, bar.startIndex * px + 10);
      }
      decorate(diamond, bar.name);
      return;
    }
    const barEl = track.createDiv({ cls: "bpp-gantt-bar" });
    barEl.setCssProps({ left: `${bar.startIndex * px}px`, width: `${Math.max(1, bar.span) * px}px` });
    if (bar.clippedStart) barEl.addClass("is-clipped-start");
    if (bar.clippedEnd) barEl.addClass("is-clipped-end");
    if (bar.inverted) {
      barEl.addClass("is-inverted");
      const stored = (_c = valueToDateString(row == null ? void 0 : row.scope.get(endProp))) != null ? _c : "";
      barEl.setAttr("title", `${bar.name}: ends ${stored}, before it starts (${bar.startDate}). Drag the right edge or set the end date to fix it.`);
    } else {
      barEl.setAttr("title", `${bar.name}: ${bar.startDate} \u2192 ${bar.endDate}`);
    }
    barEl.setAttr("data-bpp-id", bar.id);
    if (row) this.applyColorRule(barEl, row);
    if (row && openMenu) {
      const progress = this.progressPct(row);
      if (progress !== null) {
        const fill = barEl.createDiv({ cls: "bpp-gantt-progress" });
        fill.setCssProps({ width: `${progress}%` });
      }
      const handle = barEl.createDiv({ cls: "bpp-gantt-handle" });
      this.enableDrag(barEl, handle, row, startProp, endProp);
      barEl.tabIndex = 0;
      barEl.setAttr("role", "button");
      barEl.setAttr("aria-label", `${bar.name}: ${bar.startDate} to ${bar.endDate}`);
      barEl.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter" || evt.key === " ") {
          evt.preventDefault();
          this.openRow(row);
        } else if (evt.key === "ArrowRight" || evt.key === "ArrowLeft") {
          evt.preventDefault();
          const delta = evt.key === "ArrowRight" ? 1 : -1;
          if (this.keyMovePending) return;
          this.keyMovePending = true;
          this.focusBarId = row.id;
          const move = evt.shiftKey ? this.applyResize(row, startProp, endProp, delta) : this.applyMove(row, startProp, endProp, delta);
          void move.finally(() => {
            this.keyMovePending = false;
          });
        } else if (evt.key === "ContextMenu" || evt.key === "F10" && evt.shiftKey) {
          evt.preventDefault();
          openMenu(barEl);
        }
      });
      this.addLinkDot(track, row, (bar.startIndex + Math.max(1, bar.span)) * px + 3);
    }
    decorate(barEl, bar.name);
  }
  /** The drag-to-link connector just past a bar's end (shown on row hover). */
  addLinkDot(track, row, leftPx) {
    if (!isLinkTarget(row)) return;
    const dot = track.createDiv({
      cls: "bpp-gantt-link-dot",
      attr: { title: `Drag onto another bar to make it depend on "${row.name}"`, "aria-hidden": "true" }
    });
    dot.setCssProps({ left: `${leftPx}px` });
    this.enableLinkDrag(dot, row);
  }
  // ---- interaction ----------------------------------------------------------
  /**
   * Pointer-drag a bar (move both dates) or its right handle (resize the end).
   * Uses pointer capture so move/up stay on the element — no document listeners,
   * popout-safe. A tiny drag counts as a click that opens the note.
   */
  enableDrag(barEl, handle, row, startProp, endProp) {
    let startX = 0;
    let kind = null;
    let baseWidth = 0;
    const begin = (evt, k) => {
      if (evt.button !== 0) return;
      evt.preventDefault();
      evt.stopPropagation();
      kind = k;
      startX = evt.clientX;
      baseWidth = barEl.offsetWidth;
      barEl.addClass("is-dragging");
      barEl.setPointerCapture(evt.pointerId);
      this.beginInteraction();
    };
    barEl.addEventListener("pointerdown", (evt) => begin(evt, "move"));
    handle.addEventListener("pointerdown", (evt) => begin(evt, "resize"));
    barEl.addEventListener("pointermove", (evt) => {
      if (!kind) return;
      const dx = evt.clientX - startX;
      if (kind === "move") barEl.setCssProps({ transform: `translateX(${dx}px)` });
      else barEl.setCssProps({ width: `${Math.max(this.zoomPx, baseWidth + dx)}px` });
    });
    const finish = (evt) => {
      if (!kind) return;
      const dx = evt.clientX - startX;
      const currentKind = kind;
      kind = null;
      barEl.removeClass("is-dragging");
      if (barEl.hasPointerCapture(evt.pointerId)) barEl.releasePointerCapture(evt.pointerId);
      this.endInteraction();
      if (evt.type === "pointercancel") {
        barEl.setCssProps({ transform: "", width: "" });
        void this.render();
        return;
      }
      if (Math.abs(dx) < CLICK_SLOP) {
        barEl.setCssProps({ transform: "" });
        if (currentKind === "move") this.openRow(row);
        else void this.render();
        return;
      }
      const deltaDays = pxToDays(dx, this.zoomPx);
      if (deltaDays === 0) {
        void this.render();
        return;
      }
      if (currentKind === "move") void this.applyMove(row, startProp, endProp, deltaDays);
      else void this.applyResize(row, startProp, endProp, deltaDays);
    };
    barEl.addEventListener("pointerup", finish);
    barEl.addEventListener("pointercancel", finish);
  }
  /** Right-click menu on a Gantt bar — a non-drag path to set the dates, plus the
   * shared note actions (open / edit field / rename / delete). */
  openBarMenu(anchor, row, startProp, endProp, deps) {
    if (isMouseAnchor(anchor)) anchor.preventDefault();
    const after = () => void this.render();
    const menu = new import_obsidian13.Menu();
    menu.addItem(
      (i) => i.setTitle("Set start date\u2026").setIcon("calendar").onClick(() => this.setDateViaPrompt(row, startProp, "start"))
    );
    menu.addItem(
      (i) => i.setTitle("Set end date\u2026").setIcon("calendar").onClick(() => this.setDateViaPrompt(row, endProp, "end"))
    );
    menu.addSeparator();
    menu.addItem(
      (i) => i.setTitle("Add predecessor\u2026").setIcon("arrow-left-to-line").onClick(() => {
        void this.ensureDependsProp().then((p) => p && this.pickLink(row, "predecessor"));
      })
    );
    if (isLinkTarget(row)) {
      menu.addItem(
        (i) => i.setTitle("Add successor\u2026").setIcon("arrow-right-to-line").onClick(() => {
          void this.ensureDependsProp().then((p) => p && this.pickLink(row, "successor"));
        })
      );
    }
    for (const e of this.allEdges) {
      if (e.to === row.id) {
        const pred = deps.byId.get(e.from);
        if (pred) {
          menu.addItem(
            (i) => i.setTitle(`Remove dependency on "${pred.name}"`).setIcon("unlink").onClick(() => void this.unlinkRows(pred, row))
          );
        }
      } else if (e.from === row.id) {
        const succ = deps.byId.get(e.to);
        if (succ) {
          menu.addItem(
            (i) => i.setTitle(`Remove "${succ.name}" depending on this`).setIcon("unlink").onClick(() => void this.unlinkRows(row, succ))
          );
        }
      }
    }
    menu.addSeparator();
    this.addCommonRowMenuItems(menu, row, this.plugin.settings.kanbanCardFields, after);
    this.showMenuAtAnchor(menu, anchor);
  }
  setDateViaPrompt(row, prop, which) {
    var _a;
    const raw = row.scope.get(prop);
    const current = (_a = toIsoDateKey(raw)) != null ? _a : todayIso();
    new PromptModal(this.app, {
      title: `Set ${which} date for "${row.name}"`,
      value: current,
      placeholder: "YYYY-MM-DD",
      cta: "Save",
      onSubmit: (v) => {
        const key = toIsoDateKey(v);
        if (!key) {
          new import_obsidian13.Notice("Enter a date as YYYY-MM-DD.");
          return;
        }
        void writeRowFields(this.plugin, row, [{ key: prop, value: rescheduleDateValue(raw, key) }], {
          label: `Set ${which} date`,
          formulas: this.viewFormulas
        }).then(() => this.render());
      }
    }).open();
  }
  /** Shown when no row has the end property: every bar is a one-day sliver. Offers the
   * first plausible end-date property in the vault as a one-click fix. */
  renderMissingEndHint(container, keys, startProp, endProp) {
    const lower = new Map(keys.map((k) => [k.toLowerCase(), k]));
    const suggestion = ["end", "due", "deadline", "finish", "end_date", "enddate", "due_date", "duedate", "scheduled"].map((name) => lower.get(name)).find((key) => key !== void 0 && key !== endProp && key !== startProp);
    const hint = container.createDiv({ cls: "bpp-gantt-hint" });
    hint.createSpan({ text: `No notes have an "${endProp}" date, so every bar is one day long. Pick the end property in the toolbar.` });
    if (!suggestion) return;
    const btn = hint.createEl("button", { text: `Use "${suggestion}"`, cls: "mod-cta" });
    btn.addEventListener("click", () => {
      this.plugin.settings.ganttEndProp = suggestion;
      void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
    });
  }
  async applyMove(row, startProp, endProp, deltaDays) {
    const startRaw = row.scope.get(startProp);
    const endRaw = row.scope.get(endProp);
    const startIso = valueToDateString(startRaw);
    if (!startIso) return void this.render();
    const endIso = valueToDateString(endRaw);
    const startDay = toDayNumber(startIso);
    const endDay = toDayNumber(endIso);
    if (startDay !== null && endDay !== null && endDay < startDay) {
      new import_obsidian13.Notice(`"${row.name}" ends before it starts. Drag its right edge or set the end date first.`);
      return void this.render();
    }
    const moved = moveBarDates(startIso, endIso, deltaDays);
    const writes = [{ key: startProp, value: rescheduleDateValue(startRaw, moved.start) }];
    if (moved.end !== null) writes.push({ key: endProp, value: rescheduleDateValue(endRaw, moved.end) });
    await writeRowFields(this.plugin, row, writes, { label: `Move "${row.name}"`, formulas: this.viewFormulas });
    await this.render();
  }
  async applyResize(row, startProp, endProp, deltaDays) {
    const startRaw = row.scope.get(startProp);
    const endRaw = row.scope.get(endProp);
    const startIso = valueToDateString(startRaw);
    if (!startIso) return void this.render();
    const endIso = valueToDateString(endRaw);
    const nextEnd = resizeBarEnd(startIso, endIso, deltaDays);
    await writeRowFields(this.plugin, row, [{ key: endProp, value: rescheduleDateValue(endRaw, nextEnd) }], {
      label: `Resize "${row.name}"`,
      formulas: this.viewFormulas
    });
    await this.render();
  }
  scrollToToday() {
    if (!this.scrollEl) return;
    const marker = this.scrollEl.querySelector(".bpp-gantt-axis-track .bpp-gantt-today");
    if (!marker) return;
    const left = marker.offsetLeft;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.scrollEl.scrollTo({
      left: Math.max(0, left - this.scrollEl.clientWidth / 2),
      behavior: reduce ? "auto" : "smooth"
    });
  }
  // ---- helpers --------------------------------------------------------------
  todayOffset(days) {
    if (days.length === 0) return null;
    const todayDay = toDayNumber(todayIso());
    const firstDay = toDayNumber(days[0]);
    if (todayDay === null || firstDay === null) return null;
    const offset = todayDay - firstDay;
    return offset >= 0 && offset < days.length ? offset : null;
  }
  isMilestone(row) {
    const prop = this.plugin.settings.ganttMilestoneProp.trim();
    if (!prop) return false;
    return toBool(row.scope.get(prop));
  }
  progressPct(row) {
    const prop = this.plugin.settings.ganttProgressProp.trim();
    if (!prop) return null;
    return normalizeProgress(row.scope.get(prop));
  }
};
function isLinkTarget(row) {
  return row.id === row.note.path && !row.flatten;
}
function elbowPath(x1, y1, x2, y2) {
  const gap = 8;
  if (x2 - x1 >= gap * 2) {
    const mx = x1 + gap;
    return `M${x1},${y1} H${mx} V${y2} H${x2}`;
  }
  const midY = (y1 + y2) / 2;
  return `M${x1},${y1} H${x1 + gap} V${midY} H${x2 - gap} V${y2} H${x2}`;
}
var RowPickerModal = class extends import_obsidian13.FuzzySuggestModal {
  constructor(app, rows, placeholder, onPick) {
    super(app);
    this.rows = rows;
    this.onPick = onPick;
    this.setPlaceholder(placeholder);
  }
  getItems() {
    return this.rows;
  }
  getItemText(row) {
    return row.name;
  }
  onChooseItem(row) {
    this.onPick(row);
  }
};
function valueToDateString(value) {
  if (value === void 0 || value === null || value === "") return null;
  return toStr(value);
}

// src/views/hierarchyView.ts
var import_obsidian14 = require("obsidian");

// src/query/hierarchy.ts
function baseName(path) {
  var _a;
  const tail = (_a = path.split("/").pop()) != null ? _a : path;
  return tail.replace(/\.md$/i, "");
}
function resolveParentRef(raw, knownPaths, opts) {
  if (typeof raw !== "string") return null;
  let s = raw.trim();
  if (!s) return null;
  const link = /^\[\[(.+?)\]\]$/.exec(s);
  if (link) s = link[1];
  const bar = s.indexOf("|");
  if (bar !== -1) s = s.slice(0, bar);
  s = s.trim().replace(/\\/g, "/").replace(/^\/+/, "");
  if (!s) return null;
  if (knownPaths.has(s)) return s;
  if (!/\.md$/i.test(s) && knownPaths.has(`${s}.md`)) return `${s}.md`;
  if ((opts == null ? void 0 : opts.basename) && !s.includes("/")) {
    const hit = basenameIndex(knownPaths).get(s.replace(/\.md$/i, "").toLowerCase());
    if (hit) return hit;
  }
  return s;
}
var basenameIndexes = /* @__PURE__ */ new WeakMap();
function basenameIndex(knownPaths) {
  let index = basenameIndexes.get(knownPaths);
  if (index) return index;
  index = /* @__PURE__ */ new Map();
  for (const path of knownPaths) {
    if (!/\.md$/i.test(path)) continue;
    const key = baseName(path).toLowerCase();
    index.set(key, index.has(key) ? null : path);
  }
  basenameIndexes.set(knownPaths, index);
  return index;
}
function emptyMetrics() {
  return { descendantCount: 0, leafTotal: 0, leafDone: 0, progress: 0 };
}
function makeNode(input) {
  return {
    id: input.id,
    name: input.name,
    parentRef: input.parentRef,
    done: input.done,
    children: [],
    ghost: false,
    missingParent: false,
    cycle: false,
    metrics: emptyMetrics()
  };
}
function makeGhost(path) {
  return {
    id: path,
    name: baseName(path),
    parentRef: null,
    done: false,
    children: [],
    ghost: true,
    missingParent: false,
    cycle: false,
    metrics: emptyMetrics()
  };
}
function buildForest(inputs, knownPaths = /* @__PURE__ */ new Set()) {
  const byId = /* @__PURE__ */ new Map();
  for (const input of inputs) byId.set(input.id, makeNode(input));
  const cyclic = findCycleMembers(byId);
  const roots = [];
  const ghosts = /* @__PURE__ */ new Map();
  for (const input of inputs) {
    const node = byId.get(input.id);
    if (cyclic.has(input.id)) {
      node.cycle = true;
      roots.push(node);
      continue;
    }
    const p = node.parentRef;
    if (p === null) {
      roots.push(node);
      continue;
    }
    const parent = byId.get(p);
    if (parent) {
      parent.children.push(node);
      continue;
    }
    if (knownPaths.has(p)) {
      let ghost = ghosts.get(p);
      if (!ghost) {
        ghost = makeGhost(p);
        ghosts.set(p, ghost);
        roots.push(ghost);
      }
      ghost.children.push(node);
    } else {
      node.missingParent = true;
      roots.push(node);
    }
  }
  for (const root of roots) computeMetrics(root);
  return { roots, byId };
}
function findCycleMembers(byId) {
  var _a, _b;
  const cyclic = /* @__PURE__ */ new Set();
  const settled = /* @__PURE__ */ new Set();
  for (const start of byId.keys()) {
    if (settled.has(start)) continue;
    const path = [];
    const onPath = /* @__PURE__ */ new Map();
    let cur = start;
    while (cur !== null && !settled.has(cur)) {
      const at = onPath.get(cur);
      if (at !== void 0) {
        for (let i = at; i < path.length; i++) cyclic.add(path[i]);
        break;
      }
      onPath.set(cur, path.length);
      path.push(cur);
      const p = (_b = (_a = byId.get(cur)) == null ? void 0 : _a.parentRef) != null ? _b : null;
      cur = p !== null && byId.has(p) ? p : null;
    }
    for (const id of path) settled.add(id);
  }
  return cyclic;
}
function computeMetrics(root) {
  const stack = [{ node: root, expanded: false }];
  while (stack.length > 0) {
    const top = stack[stack.length - 1];
    const node = top.node;
    if (!top.expanded && node.children.length > 0) {
      top.expanded = true;
      for (const child of node.children) stack.push({ node: child, expanded: false });
      continue;
    }
    stack.pop();
    if (node.children.length === 0) {
      const isLeafTask = !node.ghost;
      node.metrics = {
        descendantCount: 0,
        leafTotal: isLeafTask ? 1 : 0,
        leafDone: isLeafTask && node.done ? 1 : 0,
        progress: isLeafTask ? node.done ? 100 : 0 : null
      };
      continue;
    }
    let descendantCount = 0;
    let leafTotal = 0;
    let leafDone = 0;
    for (const child of node.children) {
      const m = child.metrics;
      descendantCount += (child.ghost ? 0 : 1) + m.descendantCount;
      leafTotal += m.leafTotal;
      leafDone += m.leafDone;
    }
    node.metrics = {
      descendantCount,
      leafTotal,
      leafDone,
      progress: leafTotal > 0 ? Math.round(leafDone / leafTotal * 100) : null
    };
  }
  return root.metrics;
}
function compareSiblings(a, b, orderOf) {
  const ao = orderOf(a.id);
  const bo = orderOf(b.id);
  const av = ao === null ? Number.POSITIVE_INFINITY : ao;
  const bv = bo === null ? Number.POSITIVE_INFINITY : bo;
  if (av !== bv) return av - bv;
  const byName = a.name.localeCompare(b.name, void 0, { sensitivity: "base" });
  if (byName !== 0) return byName;
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}
function flattenForest(forest, collapsed, orderOf = () => null, maxDepth = 100) {
  const out = [];
  const walk = (nodes, depth) => {
    if (depth > maxDepth) return;
    const sorted = [...nodes].sort((a, b) => compareSiblings(a, b, orderOf));
    for (const node of sorted) {
      const hasChildren = node.children.length > 0;
      const isCollapsed = collapsed.has(node.id);
      out.push({
        id: node.id,
        name: node.name,
        depth,
        hasChildren,
        collapsed: isCollapsed,
        ghost: node.ghost,
        missingParent: node.missingParent,
        cycle: node.cycle,
        metrics: node.metrics
      });
      if (hasChildren && !isCollapsed) walk(node.children, depth + 1);
    }
  };
  walk(forest.roots, 0);
  return out;
}
function isAncestorOrSelf(ancestorId, nodeId, byId) {
  let cur = nodeId;
  const seen = /* @__PURE__ */ new Set();
  while (cur !== null) {
    if (cur === ancestorId) return true;
    if (seen.has(cur)) return false;
    seen.add(cur);
    const node = byId.get(cur);
    cur = node ? node.parentRef : null;
  }
  return false;
}
function canReparent(childId, newParentId, byId) {
  const child = byId.get(childId);
  if (!child) return { ok: false, reason: "unknown note" };
  if (newParentId === null) {
    return child.parentRef === null ? { ok: false, reason: "already a root" } : { ok: true };
  }
  if (childId === newParentId) return { ok: false, reason: "a note can't be its own parent" };
  if (child.parentRef === newParentId) return { ok: false, reason: "already there" };
  if (!byId.has(newParentId)) return { ok: false, reason: "unknown parent" };
  if (isAncestorOrSelf(childId, newParentId, byId)) {
    return { ok: false, reason: "can't move a note under its own descendant" };
  }
  return { ok: true };
}

// src/views/hierarchyView.ts
var VIEW_TYPE_HIERARCHY = "bpp-hierarchy-view";
var LINK_NAMES = { basename: true };
var HierarchyView = class extends PowerPackView {
  constructor() {
    super(...arguments);
    /** Collapsed node ids — session-only UI state, never written to frontmatter. */
    this.collapsed = /* @__PURE__ */ new Set();
    /** Node id to hand keyboard focus back to after a re-render, or null. */
    this.focusRowId = null;
  }
  getViewType() {
    return VIEW_TYPE_HIERARCHY;
  }
  getDisplayText() {
    return "Power Pack: Outline";
  }
  getIcon() {
    return "list-tree";
  }
  async render() {
    var _a;
    const token = ++this.renderToken;
    const container = this.contentEl;
    if (!this.plugin.settings.isPro) {
      container.empty();
      container.addClass("bpp-view");
      this.renderUpgradeNotice(
        container,
        "\u{1F333}",
        "Outline is a Premium view",
        "See your notes as a project tree instead of a flat list.",
        [
          "Nest tasks under projects, any depth",
          "Drag a row to reparent it",
          "Per-branch progress roll-ups",
          "Collapse, expand, and keyboard-navigate the tree"
        ]
      );
      return;
    }
    const resolved = await this.resolveView();
    if (this.isStale(token)) return;
    this.captureSearchState();
    container.empty();
    container.addClass("bpp-view");
    const parentProp = this.plugin.settings.hierarchyParentProp || "parent";
    const orderProp = this.plugin.settings.hierarchyOrderProp.trim();
    const doneProp = this.plugin.settings.kanbanGroupBy || "status";
    this.renderToolbar(container, parentProp);
    this.renderHintBar(
      container,
      "outline",
      "Drag a row onto another to reparent it \u2022 Drop on the top strip to make it top-level \u2022 \u22EF opens actions"
    );
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    renderRollupBar(container, this.plugin, rows);
    const rowById = new Map(rows.map((row) => [row.id, row]));
    const knownPaths = new Set(this.plugin.getNotesSnapshot().map((n) => n.path));
    const orders = /* @__PURE__ */ new Map();
    const inputs = rows.map((row) => {
      const order = this.numberOrNull(orderProp ? row.scope.get(orderProp) : null);
      orders.set(row.id, order);
      return {
        id: row.id,
        name: row.name,
        parentRef: resolveParentRef(row.scope.get(parentProp), knownPaths, LINK_NAMES),
        order,
        done: this.isDone(row, doneProp)
      };
    });
    const forest = buildForest(inputs, knownPaths);
    const flat = flattenForest(forest, this.collapsed, (id) => {
      var _a2;
      return (_a2 = orders.get(id)) != null ? _a2 : null;
    });
    if (flat.length === 0) {
      if (this.searchQuery) {
        this.renderEmptyState(container, {
          title: "No matches",
          body: "No notes match the current search.",
          actions: [{ label: "Clear search", onClick: () => {
            this.searchQuery = "";
            void this.render();
          } }]
        });
      } else {
        this.renderNoRowsState(container, resolved);
      }
      return;
    }
    if (!this.searchQuery && inputs.every((input) => !input.parentRef)) {
      container.createDiv({
        cls: "bpp-muted bpp-outline-flat-hint",
        text: `No note is nested yet. Drag a row onto another, or add "${parentProp}: [[Parent note]]" to a note's frontmatter.`
      });
    }
    this.renderRootDropZone(container, parentProp);
    const list = container.createDiv({ cls: "bpp-tree" });
    list.setAttr("role", "tree");
    list.setAttr("aria-label", "Note outline");
    for (const flatRow of flat) {
      this.renderTreeRow(list, flatRow, (_a = rowById.get(flatRow.id)) != null ? _a : null, forest, parentProp);
    }
    if (this.focusRowId) {
      const target = list.querySelector(`[data-bpp-id="${CSS.escape(this.focusRowId)}"]`);
      this.focusRowId = null;
      target == null ? void 0 : target.focus();
    }
  }
  renderToolbar(container, parentProp) {
    const toolbar = container.createDiv({ cls: "bpp-toolbar" });
    toolbar.createEl("h3", { text: "Outline" });
    renderPropertySelect(toolbar, "Parent", this.plugin.getFrontmatterKeys(), parentProp, (value) => {
      this.plugin.settings.hierarchyParentProp = value || "parent";
      void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
    });
    const group = toolbar.createDiv({ cls: "bpp-segmented" });
    const expand = group.createEl("button", { text: "Expand all", cls: "bpp-seg-btn" });
    expand.addEventListener("click", () => {
      this.collapsed.clear();
      void this.render();
    });
    const collapse = group.createEl("button", { text: "Collapse all", cls: "bpp-seg-btn" });
    collapse.addEventListener("click", () => void this.collapseAll());
    this.renderUndoButton(toolbar);
    this.renderManagedSearch(toolbar);
  }
  /** Collapse every node that has children, using the exact ids the tree flattens
   * to (rebuild the same forest so collapsed-set membership always matches). */
  async collapseAll() {
    const parentProp = this.plugin.settings.hierarchyParentProp || "parent";
    const resolved = await this.resolveView();
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    const knownPaths = new Set(this.plugin.getNotesSnapshot().map((n) => n.path));
    const inputs = rows.map((row) => ({
      id: row.id,
      name: row.name,
      parentRef: resolveParentRef(row.scope.get(parentProp), knownPaths, LINK_NAMES),
      order: null,
      done: false
    }));
    const forest = buildForest(inputs, knownPaths);
    const collapsed = /* @__PURE__ */ new Set();
    const walk = (nodes) => {
      for (const node of nodes) {
        if (node.children.length > 0) {
          collapsed.add(node.id);
          walk(node.children);
        }
      }
    };
    walk(forest.roots);
    this.collapsed = collapsed;
    await this.render();
  }
  renderRootDropZone(container, parentProp) {
    const zone = container.createDiv({ cls: "bpp-tree-rootzone", text: "Drop here to make a top-level note" });
    zone.addEventListener("dragover", (evt) => {
      var _a, _b;
      if (!((_b = (_a = evt.dataTransfer) == null ? void 0 : _a.types) != null ? _b : []).includes(DND_TREE)) return;
      evt.preventDefault();
      zone.addClass("is-drop-target");
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
    });
    zone.addEventListener("dragleave", (evt) => {
      if (this.dragTrulyLeft(zone, evt)) zone.removeClass("is-drop-target");
    });
    zone.addEventListener("drop", (evt) => {
      var _a;
      zone.removeClass("is-drop-target");
      const id = (_a = evt.dataTransfer) == null ? void 0 : _a.getData(DND_TREE);
      if (!id) return;
      evt.preventDefault();
      void this.reparent(id, null, parentProp);
    });
  }
  renderTreeRow(list, flatRow, row, forest, parentProp) {
    const rowEl = list.createDiv({ cls: "bpp-tree-row" });
    rowEl.setCssProps({ "--bpp-depth": String(flatRow.depth) });
    rowEl.setAttr("data-bpp-id", flatRow.id);
    rowEl.setAttr("role", "treeitem");
    rowEl.setAttr("aria-level", String(flatRow.depth + 1));
    rowEl.setAttr("aria-label", flatRow.name);
    rowEl.tabIndex = 0;
    if (flatRow.hasChildren) rowEl.setAttr("aria-expanded", String(!flatRow.collapsed));
    if (flatRow.ghost) rowEl.addClass("is-ghost");
    const twist = rowEl.createSpan({ cls: "bpp-tree-twist" });
    twist.setAttr("aria-hidden", "true");
    if (flatRow.hasChildren) {
      twist.setText(flatRow.collapsed ? "\u25B8" : "\u25BE");
      twist.addClass("is-clickable");
      twist.addEventListener("click", (evt) => {
        evt.stopPropagation();
        this.setCollapsed(flatRow.id, !flatRow.collapsed);
      });
    }
    const label = rowEl.createSpan({ cls: "bpp-tree-name", text: flatRow.name });
    if (!flatRow.ghost && row) label.addEventListener("click", () => this.openRow(row));
    if (flatRow.missingParent) {
      rowEl.createSpan({ cls: "bpp-badge bpp-badge-warn", text: "missing parent" }).setAttr(
        "title",
        "This note's parent path doesn't resolve to a note."
      );
    }
    if (flatRow.cycle) {
      rowEl.createSpan({ cls: "bpp-badge bpp-badge-warn", text: "cycle" }).setAttr(
        "title",
        "This note is part of a parent cycle and was detached."
      );
    }
    this.renderMetrics(rowEl, flatRow.metrics);
    const openMenu = !flatRow.ghost && row ? (a) => this.openTreeMenu(a, row, flatRow.id, forest, parentProp) : null;
    if (!flatRow.ghost && row && openMenu) {
      rowEl.draggable = true;
      rowEl.addEventListener("dragstart", (evt) => {
        var _a;
        rowEl.addClass("is-dragging");
        (_a = evt.dataTransfer) == null ? void 0 : _a.setData(DND_TREE, flatRow.id);
        if (evt.dataTransfer) evt.dataTransfer.effectAllowed = "move";
      });
      rowEl.addEventListener("dragend", () => rowEl.removeClass("is-dragging"));
      rowEl.addEventListener("contextmenu", (evt) => openMenu(evt));
      this.addOverflowButton(rowEl, flatRow.name, openMenu);
    }
    rowEl.addEventListener("keydown", (evt) => this.onRowKeydown(evt, rowEl, flatRow, row, openMenu));
    rowEl.addEventListener("dragover", (evt) => {
      var _a, _b;
      const id = ((_b = (_a = evt.dataTransfer) == null ? void 0 : _a.types) != null ? _b : []).includes(DND_TREE);
      if (!id) return;
      evt.preventDefault();
      rowEl.addClass("is-drop-target");
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
    });
    rowEl.addEventListener("dragleave", (evt) => {
      if (this.dragTrulyLeft(rowEl, evt)) rowEl.removeClass("is-drop-target");
    });
    rowEl.addEventListener("drop", (evt) => {
      var _a;
      rowEl.removeClass("is-drop-target");
      const dragged = (_a = evt.dataTransfer) == null ? void 0 : _a.getData(DND_TREE);
      if (!dragged) return;
      evt.preventDefault();
      void this.reparent(dragged, flatRow.id, parentProp);
    });
  }
  renderMetrics(rowEl, metrics) {
    if (metrics.descendantCount === 0 && metrics.leafTotal <= 1) return;
    const chip = rowEl.createSpan({ cls: "bpp-tree-metrics" });
    if (metrics.descendantCount > 0) {
      chip.createSpan({ cls: "bpp-tree-count", text: `${metrics.descendantCount}` }).setAttr(
        "title",
        `${metrics.descendantCount} descendant${metrics.descendantCount === 1 ? "" : "s"}`
      );
    }
    if (metrics.leafTotal > 0 && metrics.progress !== null) {
      chip.createSpan({ cls: "bpp-muted", text: `${metrics.leafDone}/${metrics.leafTotal}` });
      const bar = chip.createSpan({ cls: "bpp-tree-progress" });
      bar.createSpan({ cls: "bpp-tree-progress-fill" }).setCssProps({ width: `${metrics.progress}%` });
      bar.setAttr("title", `${metrics.progress}% of leaf tasks done`);
    }
  }
  /** Set a node's collapsed state and re-render, keeping keyboard focus on it. */
  setCollapsed(id, collapsed) {
    if (collapsed) this.collapsed.add(id);
    else this.collapsed.delete(id);
    this.focusRowId = id;
    void this.render();
  }
  /** Keyboard navigation for a tree row (roving focus over the flat row list). */
  onRowKeydown(evt, rowEl, flatRow, row, openMenu) {
    var _a, _b, _c, _d;
    if (evt.target !== rowEl) return;
    switch (evt.key) {
      case "Enter":
        if (!flatRow.ghost && row) {
          evt.preventDefault();
          this.openRow(row);
        }
        break;
      case "ArrowRight":
        if (flatRow.hasChildren && flatRow.collapsed) {
          evt.preventDefault();
          this.setCollapsed(flatRow.id, false);
        } else if (flatRow.hasChildren) {
          evt.preventDefault();
          (_a = rowEl.nextElementSibling) == null ? void 0 : _a.focus();
        }
        break;
      case "ArrowLeft":
        if (flatRow.hasChildren && !flatRow.collapsed) {
          evt.preventDefault();
          this.setCollapsed(flatRow.id, true);
        } else {
          evt.preventDefault();
          (_b = rowEl.previousElementSibling) == null ? void 0 : _b.focus();
        }
        break;
      case "ArrowDown":
        evt.preventDefault();
        (_c = rowEl.nextElementSibling) == null ? void 0 : _c.focus();
        break;
      case "ArrowUp":
        evt.preventDefault();
        (_d = rowEl.previousElementSibling) == null ? void 0 : _d.focus();
        break;
      case "ContextMenu":
        if (openMenu) {
          evt.preventDefault();
          openMenu(rowEl);
        }
        break;
      case "F10":
        if (evt.shiftKey && openMenu) {
          evt.preventDefault();
          openMenu(rowEl);
        }
        break;
    }
  }
  // ---- menu + mutations -----------------------------------------------------
  openTreeMenu(anchor, row, id, forest, parentProp) {
    var _a;
    if (isMouseAnchor(anchor)) anchor.preventDefault();
    const after = () => void this.render();
    const menu = new import_obsidian14.Menu();
    menu.addItem((i) => i.setTitle("Add child note").setIcon("plus").onClick(() => void this.addChildNote(id, parentProp)));
    menu.addItem(
      (i) => i.setTitle("Set parent\u2026").setIcon("indent").onClick(() => this.setParentViaPrompt(row, id, forest, parentProp))
    );
    if ((_a = forest.byId.get(id)) == null ? void 0 : _a.parentRef) {
      menu.addItem(
        (i) => i.setTitle("Make top-level").setIcon("outdent").onClick(() => void this.reparent(id, null, parentProp))
      );
    }
    menu.addSeparator();
    this.addCommonRowMenuItems(menu, row, this.plugin.settings.kanbanCardFields, after);
    this.showMenuAtAnchor(menu, anchor);
  }
  /** Apply a validated reparent: write (or clear) the child's parent property. */
  async reparent(childId, newParentId, parentProp) {
    if (notePathOf(childId) !== childId || newParentId !== null && notePathOf(newParentId) !== newParentId) {
      new import_obsidian14.Notice("Reparenting works on whole-note rows only \u2014 switch Row source to Notes and clear Flatten property to move notes in the Outline.");
      return;
    }
    const snapshot = this.plugin.getNotesSnapshot();
    const knownPaths = new Set(snapshot.map((n) => n.path));
    const inputs = snapshot.map((n) => ({
      id: n.path,
      name: n.name,
      parentRef: resolveParentRef(n.frontmatter[parentProp], knownPaths, LINK_NAMES),
      order: null,
      done: false
    }));
    const { byId } = buildForest(inputs, knownPaths);
    const check = canReparent(childId, newParentId, byId);
    if (!check.ok) {
      if (check.reason && check.reason !== "already there" && check.reason !== "already a root") {
        new import_obsidian14.Notice(`Can't move: ${check.reason}.`);
      }
      return;
    }
    await writeRowProperty(this.plugin, childId, parentProp, newParentId != null ? newParentId : "", newParentId === null, {
      label: newParentId === null ? "Make top-level" : "Reparent note",
      formulas: this.viewFormulas
    });
    await this.render();
  }
  setParentViaPrompt(row, id, forest, parentProp) {
    var _a, _b;
    const current = (_b = (_a = forest.byId.get(id)) == null ? void 0 : _a.parentRef) != null ? _b : "";
    new PromptModal(this.app, {
      title: `Set parent of "${row.name}"`,
      value: current,
      placeholder: "Projects/My Project.md (blank = top-level)",
      cta: "Save",
      onSubmit: (v) => {
        const clean = v.trim();
        if (!clean) {
          void this.reparent(id, null, parentProp);
          return;
        }
        const knownPaths = new Set(this.plugin.getNotesSnapshot().map((n) => n.path));
        void this.reparent(id, resolveParentRef(clean, knownPaths, LINK_NAMES), parentProp);
      }
    }).open();
  }
  async addChildNote(parentId, parentProp) {
    try {
      const file = await createSeededNote(
        this.plugin,
        this.plugin.settings.hierarchyQuickAddFolder,
        parentProp,
        parentId,
        "New child"
      );
      new import_obsidian14.Notice(`Created ${file.basename}`);
    } catch (error) {
      new import_obsidian14.Notice(`Bases Power Pack: could not create note (${String(error)}).`);
    }
    await this.render();
  }
  // ---- helpers --------------------------------------------------------------
  numberOrNull(value) {
    if (value === void 0 || value === null || value === "") return null;
    const n = toNumber(value);
    return Number.isFinite(n) ? n : null;
  }
  /** A row is "done" when its status property equals the configured done value
   * (e.g. "done"/"Complete") or it has a truthy `done` property — the shared
   * predicate every view uses. */
  isDone(row, doneProp) {
    return isRowDone(row, doneProp, this.plugin.settings.kanbanDoneValue);
  }
};

// src/query/pivot.ts
var PIVOT_EMPTY_KEY = "(empty)";
var DEFAULT_MAX_KEYS = 50;
var PIVOT_SORTS = ["label", "total"];
function keyOf(row, prop) {
  const raw = toStr(row.scope.get(prop)).trim();
  return raw || PIVOT_EMPTY_KEY;
}
function sortedKeys(tally, sort) {
  return Array.from(tally.keys()).sort((a, b) => {
    var _a, _b;
    if (a === PIVOT_EMPTY_KEY) return 1;
    if (b === PIVOT_EMPTY_KEY) return -1;
    if (sort === "total") {
      const diff = ((_a = tally.get(b)) != null ? _a : 0) - ((_b = tally.get(a)) != null ? _b : 0);
      if (diff !== 0) return diff;
    }
    return a.localeCompare(b, void 0, { numeric: true, sensitivity: "base" });
  });
}
function buildPivot(rows, options) {
  var _a, _b, _c, _d, _e;
  const { rowProp, colProp } = options;
  const maxRowKeys = (_a = options.maxRowKeys) != null ? _a : DEFAULT_MAX_KEYS;
  const maxColKeys = (_b = options.maxColKeys) != null ? _b : DEFAULT_MAX_KEYS;
  const aggregation = options.aggregation;
  const expression = options.valueExpr.trim() || "1";
  const sort = (_c = options.sort) != null ? _c : "label";
  const rowTally = /* @__PURE__ */ new Map();
  const colTally = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const rk = keyOf(row, rowProp);
    const ck = keyOf(row, colProp);
    rowTally.set(rk, ((_d = rowTally.get(rk)) != null ? _d : 0) + 1);
    colTally.set(ck, ((_e = colTally.get(ck)) != null ? _e : 0) + 1);
  }
  const sortedRowKeys = sortedKeys(rowTally, sort);
  const sortedColKeys = sortedKeys(colTally, sort);
  const truncatedRows = sortedRowKeys.length > maxRowKeys;
  const truncatedCols = sortedColKeys.length > maxColKeys;
  const rowKeys = truncatedRows ? sortedRowKeys.slice(0, maxRowKeys) : sortedRowKeys;
  const colKeys = truncatedCols ? sortedColKeys.slice(0, maxColKeys) : sortedColKeys;
  const rowKeySet = new Set(rowKeys);
  const colKeySet = new Set(colKeys);
  const rowIndex = new Map(rowKeys.map((k, i) => [k, i]));
  const colIndex = new Map(colKeys.map((k, i) => [k, i]));
  const buckets = rowKeys.map(() => colKeys.map(() => []));
  const rowBuckets = rowKeys.map(() => []);
  const colBuckets = colKeys.map(() => []);
  const all = [];
  for (const row of rows) {
    const rk = keyOf(row, rowProp);
    const ck = keyOf(row, colProp);
    if (!rowKeySet.has(rk) || !colKeySet.has(ck)) continue;
    const ri = rowIndex.get(rk);
    const ci = colIndex.get(ck);
    buckets[ri][ci].push(row);
    rowBuckets[ri].push(row);
    colBuckets[ci].push(row);
    all.push(row);
  }
  const rollup = { id: "pivot", label: "", expression, aggregation };
  const cells = buckets.map((r) => r.map((cell) => computeRollup(rollup, cell)));
  const counts = buckets.map((r) => r.map((cell) => cell.length));
  const rowTotals = rowBuckets.map((r) => computeRollup(rollup, r));
  const colTotals = colBuckets.map((c) => computeRollup(rollup, c));
  const grandTotal = computeRollup(rollup, all);
  return {
    rowKeys,
    colKeys,
    cells,
    counts,
    cellRows: buckets,
    rowKeyRows: rowBuckets,
    colKeyRows: colBuckets,
    allRows: all,
    rowTotals,
    colTotals,
    grandTotal,
    truncatedRows,
    truncatedCols,
    total: all.length
  };
}

// src/views/pivotView.ts
var VIEW_TYPE_PIVOT = "bpp-pivot-view";
var PivotView = class extends PowerPackView {
  constructor() {
    super(...arguments);
    /** The matrix behind the current render, captured for the export + drill builders. */
    this.lastModel = null;
  }
  getViewType() {
    return VIEW_TYPE_PIVOT;
  }
  getDisplayText() {
    return "Power Pack: Pivot";
  }
  getIcon() {
    return "table";
  }
  async render() {
    const token = ++this.renderToken;
    const container = this.contentEl;
    if (!this.plugin.settings.isPro) {
      container.empty();
      container.addClass("bpp-view");
      this.renderUpgradeNotice(
        container,
        "\u{1F4CA}",
        "Pivot is a Premium view",
        "Cross-tabulate your notes like a spreadsheet pivot table.",
        [
          "Group by two properties at once \u2014 rows \xD7 columns",
          "Aggregate with count, sum, average, min/max, and more",
          "Per-row, per-column, and grand totals",
          "Click any cell to drill into the notes behind it"
        ]
      );
      return;
    }
    const resolved = await this.resolveView();
    if (this.isStale(token)) return;
    this.captureSearchState();
    container.empty();
    container.addClass("bpp-view");
    this.renderToolbar(container);
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    this.renderHintBar(
      container,
      "pivot",
      "Click any cell or total to open the notes behind it \u2022 Flip axis order and heat-map from the toolbar"
    );
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    if (rows.length === 0) {
      this.lastModel = null;
      if (this.searchQuery) {
        this.renderEmptyState(container, {
          title: "No matches",
          body: "No notes match the current search.",
          actions: [
            {
              label: "Clear search",
              onClick: () => {
                this.searchQuery = "";
                void this.render();
              }
            }
          ]
        });
      } else {
        this.renderNoRowsState(container, resolved);
      }
      this.restoreDrill();
      return;
    }
    this.renderMatrix(container, rows);
    this.restoreDrill();
  }
  renderToolbar(container) {
    const toolbar = container.createDiv({ cls: "bpp-toolbar" });
    toolbar.createEl("h3", { text: "Pivot" });
    const s = this.plugin.settings;
    const keys = this.plugin.getFrontmatterKeys();
    const controls = toolbar.createDiv({ cls: "bpp-lite-controls" });
    renderPropertySelect(controls, "Rows", keys, s.pivotRowProp, (value) => {
      s.pivotRowProp = value || "status";
      this.persist();
    });
    renderPropertySelect(controls, "Columns", keys, s.pivotColProp, (value) => {
      s.pivotColProp = value || "priority";
      this.persist();
    });
    renderSelect(
      controls,
      "Aggregate",
      AGGREGATIONS.map((a) => ({ value: a, label: a })),
      s.pivotAggregation,
      (value) => {
        s.pivotAggregation = value;
        this.persist();
      }
    );
    if (s.pivotAggregation !== "count") {
      const wrap = controls.createDiv({ cls: "bpp-lite-control" });
      wrap.createSpan({ cls: "bpp-muted", text: "Value" });
      const input = wrap.createEl("input", {
        type: "text",
        cls: "bpp-lite-input",
        placeholder: "expression, e.g. hours"
      });
      input.value = s.pivotValueExpr;
      input.addEventListener("change", () => {
        s.pivotValueExpr = input.value.trim();
        this.persist();
      });
    }
    renderSelect(
      controls,
      "Order",
      [
        { value: "label", label: "Name" },
        { value: "total", label: "Busiest" }
      ],
      s.pivotSort,
      (value) => {
        s.pivotSort = value === "total" ? "total" : "label";
        this.persist();
      }
    );
    const heat = toolbar.createEl("button", {
      cls: "bpp-seg-btn",
      text: "\u{1F525} Heat",
      attr: { "aria-pressed": String(s.pivotHeat), "aria-label": "Toggle heat-map shading" }
    });
    if (s.pivotHeat) heat.addClass("is-active");
    heat.addEventListener("click", () => {
      s.pivotHeat = !s.pivotHeat;
      this.persist();
    });
    this.addExportButton(toolbar, [
      {
        label: "Copy as Markdown table",
        build: () => this.lastModel ? pivotToMarkdownTable(this.lastModel, s.pivotRowProp, s.pivotColProp) : ""
      },
      {
        label: "Export as CSV",
        premium: true,
        build: () => this.lastModel ? pivotToCsv(this.lastModel, s.pivotRowProp, s.pivotColProp) : ""
      }
    ]);
    this.renderUndoButton(toolbar);
    this.renderManagedSearch(toolbar);
  }
  /** Persist a toolbar choice without dropping the resolved-view cache — these are
   * presentation-only (they re-bucket already-resolved rows), so re-resolving the
   * base and rebuilding every Row would be wasted work. */
  persist() {
    this.closeDrill();
    void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
  }
  renderMatrix(container, rows) {
    const s = this.plugin.settings;
    const model = buildPivot(rows, {
      rowProp: s.pivotRowProp,
      colProp: s.pivotColProp,
      aggregation: s.pivotAggregation,
      valueExpr: s.pivotValueExpr,
      sort: s.pivotSort
    });
    this.lastModel = model;
    if (model.truncatedRows || model.truncatedCols) {
      const axes = [model.truncatedRows ? "rows" : null, model.truncatedCols ? "columns" : null].filter(Boolean).join(" and ");
      container.createDiv({
        cls: "bpp-pivot-note",
        text: `Too many distinct values \u2014 showing the first 50 ${axes}. Pick a lower-cardinality property or add a filter.`
      });
    }
    const maxCount = s.pivotHeat ? Math.max(1, ...model.counts.flat()) : 0;
    const scroll = container.createDiv({ cls: "bpp-pivot-scroll" });
    const table = scroll.createEl("table", { cls: "bpp-pivot" });
    if (s.pivotHeat) table.addClass("is-heat");
    const thead = table.createEl("thead");
    const headRow = thead.createEl("tr");
    headRow.createEl("th", { cls: "bpp-pivot-corner", text: `${s.pivotRowProp} \\ ${s.pivotColProp}` });
    model.colKeys.forEach((colKey) => {
      const th = headRow.createEl("th", { cls: "bpp-pivot-colhead", text: colKey });
      this.makeDrillable(
        th,
        `Notes where ${s.pivotColProp} is ${colKey}`,
        () => this.openDrill(() => this.colDrill(colKey))
      );
    });
    headRow.createEl("th", { cls: "bpp-pivot-total-head", text: "Total" });
    const tbody = table.createEl("tbody");
    model.rowKeys.forEach((rowKey, ri) => {
      const tr = tbody.createEl("tr");
      const rh = tr.createEl("th", { cls: "bpp-pivot-rowhead", text: rowKey, attr: { scope: "row" } });
      this.makeDrillable(
        rh,
        `Notes where ${s.pivotRowProp} is ${rowKey}`,
        () => this.openDrill(() => this.rowDrill(rowKey))
      );
      model.colKeys.forEach((colKey, ci) => {
        const count2 = model.counts[ri][ci];
        const cell = tr.createEl("td", { cls: "bpp-pivot-cell" });
        if (count2 === 0) {
          cell.addClass("is-empty");
          cell.setText("\xB7");
        } else {
          cell.setText(model.cells[ri][ci]);
          cell.setAttr("title", `${count2} note${count2 === 1 ? "" : "s"}`);
          if (s.pivotHeat) {
            cell.addClass("is-hot");
            cell.style.setProperty("--bpp-heat", (count2 / maxCount).toFixed(3));
          }
          this.makeDrillable(
            cell,
            `${count2} note${count2 === 1 ? "" : "s"}: ${rowKey} \xD7 ${colKey}`,
            () => this.openDrill(() => this.cellDrill(rowKey, colKey))
          );
        }
      });
      const rt = tr.createEl("td", { cls: "bpp-pivot-cell bpp-pivot-total", text: model.rowTotals[ri] });
      this.makeDrillable(
        rt,
        `${model.rowKeyRows[ri].length} notes in ${rowKey}`,
        () => this.openDrill(() => this.rowDrill(rowKey))
      );
    });
    const tfoot = table.createEl("tfoot");
    const totalRow = tfoot.createEl("tr");
    totalRow.createEl("th", { cls: "bpp-pivot-rowhead bpp-pivot-total", text: "Total", attr: { scope: "row" } });
    model.colKeys.forEach((colKey, ci) => {
      const ct = totalRow.createEl("td", { cls: "bpp-pivot-cell bpp-pivot-total", text: model.colTotals[ci] });
      this.makeDrillable(
        ct,
        `${model.colKeyRows[ci].length} notes in ${colKey}`,
        () => this.openDrill(() => this.colDrill(colKey))
      );
    });
    const grand = totalRow.createEl("td", { cls: "bpp-pivot-cell bpp-pivot-total bpp-pivot-grand", text: model.grandTotal });
    this.makeDrillable(grand, `All ${model.allRows.length} notes`, () => this.openDrill(() => this.grandDrill()));
  }
  // ---- drill resolvers -----------------------------------------------------
  // Each looks its rows up by stable KEY (not a captured index/snapshot) against
  // the latest matrix, so the panel stays correct after a re-render reorders keys
  // or an edit changes the counts. Returns null when the bucket is gone.
  cellDrill(rowKey, colKey) {
    const model = this.lastModel;
    if (!model) return null;
    const ri = model.rowKeys.indexOf(rowKey);
    const ci = model.colKeys.indexOf(colKey);
    if (ri < 0 || ci < 0) return null;
    const cellRows = model.cellRows[ri][ci];
    if (cellRows.length === 0) return null;
    return {
      title: `${rowKey} \xD7 ${colKey}`,
      subtitle: this.cellSubtitle(cellRows.length, model.cells[ri][ci]),
      rows: cellRows
    };
  }
  rowDrill(rowKey) {
    const model = this.lastModel;
    if (!model) return null;
    const ri = model.rowKeys.indexOf(rowKey);
    if (ri < 0) return null;
    return {
      title: `${this.plugin.settings.pivotRowProp}: ${rowKey}`,
      subtitle: this.cellSubtitle(model.rowKeyRows[ri].length, model.rowTotals[ri]),
      rows: model.rowKeyRows[ri]
    };
  }
  colDrill(colKey) {
    const model = this.lastModel;
    if (!model) return null;
    const ci = model.colKeys.indexOf(colKey);
    if (ci < 0) return null;
    return {
      title: `${this.plugin.settings.pivotColProp}: ${colKey}`,
      subtitle: this.cellSubtitle(model.colKeyRows[ci].length, model.colTotals[ci]),
      rows: model.colKeyRows[ci]
    };
  }
  grandDrill() {
    const model = this.lastModel;
    if (!model || model.allRows.length === 0) return null;
    return {
      title: "All notes",
      subtitle: this.cellSubtitle(model.allRows.length, model.grandTotal),
      rows: model.allRows
    };
  }
  /** Panel subtitle: the note count, plus the aggregated value when it's not just
   * a count (so a "sum of hours" cell says what the number means). */
  cellSubtitle(count2, display) {
    const noun = `${count2} note${count2 === 1 ? "" : "s"}`;
    const agg = this.plugin.settings.pivotAggregation;
    return agg === "count" ? noun : `${noun} \xB7 ${agg} = ${display}`;
  }
};

// src/query/dashboard.ts
var DASHBOARD_CHART_TYPES = ["bar", "donut", "stacked"];
var DASHBOARD_CHART_LABELS = {
  bar: "Bars",
  donut: "Donut",
  stacked: "Stacked"
};
var DISTRIBUTION_SORTS = ["value", "value-asc", "count", "label"];
var DISTRIBUTION_SORT_LABELS = {
  value: "Value (high\u2192low)",
  "value-asc": "Value (low\u2192high)",
  count: "Note count",
  label: "Name (A\u2192Z)"
};
var DASHBOARD_EMPTY_KEY = "(empty)";
var DEFAULT_MAX_SLICES = 12;
function sortComparator(sort) {
  const byLabel = (a, b) => a.key.localeCompare(b.key, void 0, { numeric: true, sensitivity: "base" });
  switch (sort) {
    case "value-asc":
      return (a, b) => a.value - b.value || byLabel(a, b);
    case "count":
      return (a, b) => b.count - a.count || byLabel(a, b);
    case "label":
      return byLabel;
    default:
      return (a, b) => b.value - a.value || byLabel(a, b);
  }
}
function buildDistribution(rows, options) {
  var _a, _b;
  const maxSlices = Math.max(1, (_a = options.maxSlices) != null ? _a : DEFAULT_MAX_SLICES);
  const expression = options.valueExpr.trim() || "1";
  const sort = (_b = options.sort) != null ? _b : "value";
  const buckets = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const key = toStr(row.scope.get(options.groupBy)).trim() || DASHBOARD_EMPTY_KEY;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = [];
      buckets.set(key, bucket);
    }
    bucket.push(row);
  }
  const valueOf = (bucketRows) => {
    var _a2;
    return Math.max(0, (_a2 = aggregateRows(options.aggregation, bucketRows, expression)) != null ? _a2 : 0);
  };
  const scored = Array.from(buckets.entries()).map(([key, rows2]) => ({ key, rows: rows2, count: rows2.length, value: valueOf(rows2) }));
  const byValue = [...scored].sort((a, b) => b.value - a.value || a.key.localeCompare(b.key));
  const truncated = byValue.length > maxSlices;
  let head = byValue;
  let other = null;
  if (truncated) {
    head = byValue.slice(0, maxSlices - 1);
    const tail = byValue.slice(maxSlices - 1);
    const tailRows = tail.flatMap((b) => b.rows);
    other = { key: `Other (${tail.length})`, rows: tailRows, count: tailRows.length, value: valueOf(tailRows) };
  }
  const ordered = [...head].sort(sortComparator(sort));
  const slices = ordered.map((b) => ({ key: b.key, value: b.value, count: b.count, rows: b.rows }));
  if (other) slices.push({ key: other.key, value: other.value, count: other.count, rows: other.rows, isOther: true });
  const total = slices.reduce((s, x) => s + x.value, 0);
  const max = slices.reduce((m, x) => x.value > m ? x.value : m, 0);
  return { slices, total, max, truncated };
}
function buildDefaultKpis(rows, statusProp, doneValue) {
  const doneRows = rows.filter((r) => isRowDone(r, statusProp, doneValue));
  const remainingRows = rows.filter((r) => !isRowDone(r, statusProp, doneValue));
  const total = rows.length;
  const pct = total > 0 ? Math.round(doneRows.length / total * 100) : 0;
  return [
    { label: "Notes", value: String(total), rows },
    { label: "Done", value: String(doneRows.length), sub: `${pct}%`, rows: doneRows },
    { label: "Remaining", value: String(remainingRows.length), rows: remainingRows }
  ];
}
function buildRollupKpis(rows, rollups) {
  return rollups.map((rollup) => ({
    label: rollup.label || rollup.aggregation,
    value: computeRollup(rollup, rows),
    rows
  }));
}
function buildDonutSegments(slices) {
  const total = slices.reduce((s, x) => s + Math.max(0, x.value), 0);
  if (total <= 0) return [];
  const segments = [];
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const value = Math.max(0, slice.value);
    if (value <= 0) continue;
    const start = angle;
    const end = angle + value / total * Math.PI * 2;
    segments.push({ key: slice.key, value, startAngle: start, endAngle: end });
    angle = end;
  }
  return segments;
}
function annularSectorPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  const p = (radius, angle) => [
    cx + radius * Math.cos(angle),
    cy + radius * Math.sin(angle)
  ];
  const [ox0, oy0] = p(rOuter, startAngle);
  const [ox1, oy1] = p(rOuter, endAngle);
  const [ix1, iy1] = p(rInner, endAngle);
  const [ix0, iy0] = p(rInner, startAngle);
  return [
    `M ${round(ox0)} ${round(oy0)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${round(ox1)} ${round(oy1)}`,
    `L ${round(ix1)} ${round(iy1)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${round(ix0)} ${round(iy0)}`,
    "Z"
  ].join(" ");
}
function round(n) {
  return Math.round(n * 100) / 100;
}

// src/views/dashboardView.ts
var VIEW_TYPE_DASHBOARD = "bpp-dashboard-view";
var DONUT_SIZE = 200;
var DONUT_OUTER = 92;
var DONUT_INNER = 56;
var TOP_N_OPTIONS = [5, 8, 12, 20, 0];
var DashboardView = class extends PowerPackView {
  constructor() {
    super(...arguments);
    /** The rows behind the current render, captured so drill resolvers can re-derive
     * the slice / KPI subsets against current data after an edit. */
    this.lastRows = [];
  }
  getViewType() {
    return VIEW_TYPE_DASHBOARD;
  }
  getDisplayText() {
    return "Power Pack: Dashboard";
  }
  getIcon() {
    return "bar-chart-3";
  }
  async render() {
    const token = ++this.renderToken;
    const container = this.contentEl;
    if (!this.plugin.settings.isPro) {
      container.empty();
      container.addClass("bpp-view");
      this.renderUpgradeNotice(
        container,
        "\u{1F4C8}",
        "Dashboard is a Premium view",
        "Turn any base into a live reporting surface.",
        [
          "KPI cards from your roll-ups and formulas",
          "Distribution as bars, a donut, or a stacked bar",
          "Sort and cap categories; aggregate by count, sum, or average",
          "Click any figure to drill into the notes behind it"
        ]
      );
      return;
    }
    const resolved = await this.resolveView();
    if (this.isStale(token)) return;
    this.captureSearchState();
    container.empty();
    container.addClass("bpp-view");
    this.renderToolbar(container);
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    this.renderHintBar(
      container,
      "dashboard",
      "Click a KPI, bar, or chart segment to open the matching notes \u2022 Switch chart type from the toolbar"
    );
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    this.lastRows = rows;
    if (rows.length === 0) {
      if (this.searchQuery) {
        this.renderEmptyState(container, {
          title: "No matches",
          body: "No notes match the current search.",
          actions: [
            {
              label: "Clear search",
              onClick: () => {
                this.searchQuery = "";
                void this.render();
              }
            }
          ]
        });
      } else {
        this.renderNoRowsState(container, resolved);
      }
      this.restoreDrill();
      return;
    }
    this.renderKpis(container, rows);
    this.renderChart(container, rows);
    this.restoreDrill();
  }
  renderToolbar(container) {
    const toolbar = container.createDiv({ cls: "bpp-toolbar" });
    toolbar.createEl("h3", { text: "Dashboard" });
    const s = this.plugin.settings;
    const keys = this.plugin.getFrontmatterKeys();
    const controls = toolbar.createDiv({ cls: "bpp-lite-controls" });
    renderPropertySelect(controls, "Group by", keys, s.dashboardGroupBy, (value) => {
      s.dashboardGroupBy = value || "status";
      this.persist();
    });
    renderSelect(
      controls,
      "Aggregate",
      AGGREGATIONS.map((a) => ({ value: a, label: a })),
      s.dashboardAggregation,
      (value) => {
        s.dashboardAggregation = value;
        this.persist();
      }
    );
    if (s.dashboardAggregation !== "count") {
      const wrap = controls.createDiv({ cls: "bpp-lite-control" });
      wrap.createSpan({ cls: "bpp-muted", text: "Value" });
      const input = wrap.createEl("input", {
        type: "text",
        cls: "bpp-lite-input",
        placeholder: "expression, e.g. hours"
      });
      input.value = s.dashboardValueExpr;
      input.addEventListener("change", () => {
        s.dashboardValueExpr = input.value.trim();
        this.persist();
      });
    }
    renderSelect(
      controls,
      "Sort",
      DISTRIBUTION_SORTS.map((v) => ({ value: v, label: DISTRIBUTION_SORT_LABELS[v] })),
      s.dashboardSort,
      (value) => {
        s.dashboardSort = value;
        this.persist();
      }
    );
    renderSelect(
      controls,
      "Show",
      TOP_N_OPTIONS.map((n) => ({ value: String(n), label: n === 0 ? "All" : `Top ${n}` })),
      String(s.dashboardTopN),
      (value) => {
        s.dashboardTopN = Number(value) || 0;
        this.persist();
      }
    );
    const seg = toolbar.createDiv({ cls: "bpp-segmented" });
    for (const type of DASHBOARD_CHART_TYPES) {
      const btn = seg.createEl("button", { text: DASHBOARD_CHART_LABELS[type], cls: "bpp-seg-btn" });
      if (s.dashboardChartType === type) btn.addClass("is-active");
      btn.setAttr("aria-pressed", String(s.dashboardChartType === type));
      btn.addEventListener("click", () => {
        if (s.dashboardChartType === type) return;
        s.dashboardChartType = type;
        this.persist();
      });
    }
    this.renderUndoButton(toolbar);
    this.renderManagedSearch(toolbar);
  }
  persist() {
    this.closeDrill();
    void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
  }
  /** The distribution for the current settings — shared by render and the slice
   * drill resolvers so they always agree. Top-N of 0 means "no fold". */
  distributionOf(rows) {
    const s = this.plugin.settings;
    return buildDistribution(rows, {
      groupBy: s.dashboardGroupBy,
      aggregation: s.dashboardAggregation,
      valueExpr: s.dashboardValueExpr,
      sort: s.dashboardSort,
      maxSlices: s.dashboardTopN > 0 ? s.dashboardTopN : Number.MAX_SAFE_INTEGER
    });
  }
  /** The KPI cards for the current settings — shared by render and the KPI drill. */
  kpisOf(rows) {
    const s = this.plugin.settings;
    return s.rollups.length > 0 ? buildRollupKpis(rows, s.rollups) : buildDefaultKpis(rows, s.kanbanGroupBy || "status", s.kanbanDoneValue);
  }
  renderKpis(container, rows) {
    const grid = container.createDiv({ cls: "bpp-kpi-grid" });
    for (const kpi of this.kpisOf(rows)) {
      const card = grid.createDiv({ cls: "bpp-kpi" });
      card.createDiv({ cls: "bpp-kpi-value", text: kpi.value });
      card.createDiv({ cls: "bpp-kpi-label", text: kpi.label });
      if (kpi.sub) card.createDiv({ cls: "bpp-kpi-sub", text: kpi.sub });
      if (kpi.rows.length > 0) {
        this.makeDrillable(
          card,
          `${kpi.value} ${kpi.label} \u2014 list the notes`,
          () => this.openDrill(() => this.kpiDrill(kpi.label))
        );
      }
    }
  }
  renderChart(container, rows) {
    const s = this.plugin.settings;
    const distribution = this.distributionOf(rows);
    const section = container.createDiv({ cls: "bpp-chart-section" });
    const heading = s.dashboardAggregation === "count" ? "count" : `${s.dashboardAggregation} of ${s.dashboardValueExpr || "1"}`;
    section.createEl("h4", { cls: "bpp-chart-title", text: `${heading} by ${s.dashboardGroupBy}` });
    if (distribution.slices.length === 0 || distribution.total <= 0) {
      section.createDiv({ cls: "bpp-empty", text: "No values to chart for the current aggregation." });
      return;
    }
    if (s.dashboardChartType === "donut") this.renderDonut(section, distribution);
    else if (s.dashboardChartType === "stacked") this.renderStacked(section, distribution);
    else this.renderBars(section, distribution);
    if (distribution.truncated) {
      section.createDiv({ cls: "bpp-muted bpp-chart-note", text: "Smaller categories are folded into \u201COther\u201D." });
    }
  }
  renderBars(section, distribution) {
    const list = section.createDiv({ cls: "bpp-bars" });
    for (const slice of distribution.slices) {
      const row = list.createDiv({ cls: "bpp-bar-row" });
      row.createSpan({ cls: "bpp-bar-label", text: slice.key, attr: { title: slice.key } });
      const track = row.createDiv({ cls: "bpp-bar-track" });
      const fill = track.createDiv({ cls: "bpp-bar-fill" });
      const pct = distribution.max > 0 ? slice.value / distribution.max * 100 : 0;
      fill.setCssProps({ width: `${pct}%` });
      fill.setCssProps({ "--bpp-bar-hue": String(columnHue(slice.key)) });
      row.createSpan({ cls: "bpp-bar-value", text: formatValue(slice.value) });
      if (slice.rows.length > 0) {
        this.makeDrillable(
          row,
          `${slice.key}: ${slice.count} notes \u2014 list them`,
          () => this.openDrill(() => this.sliceDrill(slice.key, slice.isOther === true))
        );
      }
    }
  }
  /** A single full-width bar split into proportional colored segments — the donut
   * "unrolled", compact and easy to compare part-to-whole at a glance. */
  renderStacked(section, distribution) {
    const wrap = section.createDiv({ cls: "bpp-stacked-wrap" });
    const bar = wrap.createDiv({ cls: "bpp-stacked" });
    for (const slice of distribution.slices) {
      if (slice.value <= 0) continue;
      const seg = bar.createDiv({ cls: "bpp-stacked-seg" });
      const pct = distribution.total > 0 ? slice.value / distribution.total * 100 : 0;
      seg.setCssProps({ width: `${pct}%`, "--bpp-bar-hue": String(columnHue(slice.key)) });
      seg.setAttr("title", `${slice.key}: ${formatValue(slice.value)} \xB7 ${Math.round(pct)}%`);
      if (slice.rows.length > 0) {
        this.makeDrillable(
          seg,
          `${slice.key}: ${slice.count} notes \u2014 list them`,
          () => this.openDrill(() => this.sliceDrill(slice.key, slice.isOther === true))
        );
      }
    }
    this.renderLegend(wrap, distribution);
  }
  renderDonut(section, distribution) {
    var _a, _b;
    const wrap = section.createDiv({ cls: "bpp-donut-wrap" });
    const segments = buildDonutSegments(distribution.slices);
    const svg = wrap.createSvg("svg", {
      cls: "bpp-donut",
      attr: {
        viewBox: `0 0 ${DONUT_SIZE} ${DONUT_SIZE}`,
        width: String(DONUT_SIZE),
        height: String(DONUT_SIZE),
        role: "img",
        "aria-label": `Distribution donut, ${segments.length} categor${segments.length === 1 ? "y" : "ies"}`
      }
    });
    const cx = DONUT_SIZE / 2;
    const cy = DONUT_SIZE / 2;
    if (segments.length === 1) {
      const seg = segments[0];
      const disc = svg.createSvg("circle", {
        attr: { cx: String(cx), cy: String(cy), r: String(DONUT_OUTER), fill: sliceColor(seg.key) }
      });
      this.makeArcDrillable(disc, seg.key, ((_a = distribution.slices.find((sl) => sl.key === seg.key)) == null ? void 0 : _a.isOther) === true);
      svg.createSvg("circle", {
        cls: "bpp-donut-hole",
        attr: { cx: String(cx), cy: String(cy), r: String(DONUT_INNER) }
      });
    } else {
      for (const seg of segments) {
        const path = svg.createSvg("path", {
          attr: {
            d: annularSectorPath(cx, cy, DONUT_OUTER, DONUT_INNER, seg.startAngle, seg.endAngle),
            fill: sliceColor(seg.key)
          }
        });
        this.makeArcDrillable(path, seg.key, ((_b = distribution.slices.find((sl) => sl.key === seg.key)) == null ? void 0 : _b.isOther) === true);
      }
    }
    this.renderLegend(wrap, distribution);
  }
  /** Make a donut arc a mouse drill target (keyboard users use the legend, which is
   * fully drillable). SVG elements aren't HTMLElements, so this is a lighter-weight
   * click+cursor rather than the full `makeDrillable`. */
  makeArcDrillable(el, key, isOther) {
    el.classList.add("bpp-arc-drill");
    el.createSvg("title").textContent = `${key} \u2014 click to list notes`;
    el.addEventListener("click", () => this.openDrill(() => this.sliceDrill(key, isOther)));
  }
  renderLegend(wrap, distribution) {
    const legend = wrap.createDiv({ cls: "bpp-legend" });
    for (const slice of distribution.slices) {
      if (slice.value <= 0) continue;
      const item = legend.createDiv({ cls: "bpp-legend-item" });
      item.createSpan({ cls: "bpp-legend-swatch" }).setCssProps({ "--bpp-bar-hue": String(columnHue(slice.key)) });
      item.createSpan({ cls: "bpp-legend-label", text: slice.key });
      const pct = distribution.total > 0 ? Math.round(slice.value / distribution.total * 100) : 0;
      item.createSpan({ cls: "bpp-muted bpp-legend-value", text: `${formatValue(slice.value)} \xB7 ${pct}%` });
      if (slice.rows.length > 0) {
        this.makeDrillable(
          item,
          `${slice.key}: ${slice.count} notes \u2014 list them`,
          () => this.openDrill(() => this.sliceDrill(slice.key, slice.isOther === true))
        );
      }
    }
  }
  // ---- drill resolvers -----------------------------------------------------
  // Re-derive the subset from the CURRENT rows/settings and look it up by key, so
  // the panel stays correct after an edit changes the buckets. Returns null when
  // the slice / KPI no longer exists.
  sliceDrill(key, isOther) {
    const dist = this.distributionOf(this.lastRows);
    const slice = dist.slices.find((s) => isOther ? s.isOther === true : s.isOther !== true && s.key === key);
    if (!slice || slice.rows.length === 0) return null;
    const agg = this.plugin.settings.dashboardAggregation;
    const noun = `${slice.count} note${slice.count === 1 ? "" : "s"}`;
    return {
      title: `${this.plugin.settings.dashboardGroupBy}: ${slice.key}`,
      subtitle: agg === "count" ? noun : `${noun} \xB7 ${agg} = ${formatValue(slice.value)}`,
      rows: slice.rows
    };
  }
  kpiDrill(label) {
    const kpi = this.kpisOf(this.lastRows).find((k) => k.label === label);
    if (!kpi || kpi.rows.length === 0) return null;
    return {
      title: kpi.label,
      subtitle: `${kpi.rows.length} note${kpi.rows.length === 1 ? "" : "s"}`,
      rows: kpi.rows
    };
  }
};
function sliceColor(key) {
  return `hsl(${columnHue(key)}, 60%, 55%)`;
}
function formatValue(n) {
  return String(Math.round(n * 100) / 100);
}

// src/views/feedView.ts
var import_obsidian15 = require("obsidian");
var VIEW_TYPE_FEED = "bpp-feed-view";
var FILE_DATE_OPTIONS = [
  { value: "file.mtime", label: "Modified date" },
  { value: "file.ctime", label: "Created date" }
];
var FeedView = class extends PowerPackView {
  constructor() {
    super(...arguments);
    /** The rows behind the current render, captured for the export builders. */
    this.lastRows = [];
  }
  getViewType() {
    return VIEW_TYPE_FEED;
  }
  getDisplayText() {
    return "Power Pack: Feed";
  }
  getIcon() {
    return "rss";
  }
  async render() {
    const token = ++this.renderToken;
    const container = this.contentEl;
    if (!this.plugin.settings.isPro) {
      container.empty();
      container.addClass("bpp-view");
      this.renderUpgradeNotice(
        container,
        "\u{1F552}",
        "Feed is a Premium view",
        "See your notes as a reverse-chronological activity stream.",
        [
          "Group by modified, created, or any date property",
          "Bucket by day, week, or month",
          "A running log of what changed and when",
          "Respects your active base and saved filters"
        ]
      );
      return;
    }
    const resolved = await this.resolveView();
    if (this.isStale(token)) return;
    this.captureSearchState();
    container.empty();
    container.addClass("bpp-view");
    this.renderToolbar(container);
    renderContextControls(container, this.plugin, resolved, () => void this.render());
    this.renderHintBar(
      container,
      "feed",
      "Click an entry to open it \u2022 \u22EF opens actions \u2022 Change day/week/month grouping from the toolbar"
    );
    const rows = filterRowsByText(resolved.rows, this.searchQuery);
    this.lastRows = rows;
    if (rows.length === 0) {
      if (this.searchQuery) {
        this.renderEmptyState(container, {
          title: "No matches",
          body: "No notes match the current search.",
          actions: [
            {
              label: "Clear search",
              onClick: () => {
                this.searchQuery = "";
                void this.render();
              }
            }
          ]
        });
      } else {
        this.renderNoRowsState(container, resolved);
      }
      return;
    }
    const model = buildFeed(rows, {
      dateProp: this.plugin.settings.feedDateProp,
      granularity: this.plugin.settings.feedGranularity
    });
    const stream = container.createDiv({ cls: "bpp-feed" });
    for (const section of model.sections) this.renderSection(stream, section.label, section.rows);
    if (model.undated.length > 0) this.renderSection(stream, "Undated", model.undated);
  }
  renderToolbar(container) {
    const toolbar = container.createDiv({ cls: "bpp-toolbar" });
    toolbar.createEl("h3", { text: "Feed" });
    const s = this.plugin.settings;
    const controls = toolbar.createDiv({ cls: "bpp-lite-controls" });
    const keys = this.plugin.getFrontmatterKeys().filter((k) => !k.startsWith("file."));
    const dateOptions = [
      ...FILE_DATE_OPTIONS,
      ...keys.map((k) => ({ value: k, label: k }))
    ];
    if (!dateOptions.some((o) => o.value === s.feedDateProp)) {
      dateOptions.push({ value: s.feedDateProp, label: s.feedDateProp });
    }
    renderSelect(controls, "Date", dateOptions, s.feedDateProp, (value) => {
      s.feedDateProp = value || "file.mtime";
      this.persist();
    });
    const seg = toolbar.createDiv({ cls: "bpp-segmented" });
    for (const g of FEED_GRANULARITIES) {
      const btn = seg.createEl("button", { text: capitalize(g), cls: "bpp-seg-btn" });
      if (s.feedGranularity === g) btn.addClass("is-active");
      btn.setAttr("aria-pressed", String(s.feedGranularity === g));
      btn.addEventListener("click", () => {
        if (s.feedGranularity === g) return;
        s.feedGranularity = g;
        this.persist();
      });
    }
    this.renderUndoButton(toolbar);
    this.addExportButton(toolbar, [
      { label: "Copy as Markdown table", build: () => buildMarkdownTable(this.lastRows, this.exportFields()) },
      { label: "Export as CSV", premium: true, build: () => buildCsv(this.lastRows, this.exportFields()) }
    ]);
    this.renderManagedSearch(toolbar);
  }
  exportFields() {
    return ["name", this.plugin.settings.feedDateProp, ...this.plugin.settings.kanbanCardFields];
  }
  persist() {
    void this.plugin.saveSettings({ invalidateResolved: false }).then(() => this.render());
  }
  renderSection(stream, label, rows) {
    const section = stream.createDiv({ cls: "bpp-feed-section" });
    const head = section.createDiv({ cls: "bpp-feed-head" });
    head.createSpan({ cls: "bpp-feed-head-label", text: label });
    head.createSpan({ cls: "bpp-muted bpp-feed-head-count", text: `${rows.length}` });
    const list = section.createDiv({ cls: "bpp-feed-list" });
    for (const row of rows) this.renderItem(list, row);
  }
  renderItem(list, row) {
    const item = list.createDiv({ cls: "bpp-feed-item" });
    this.applyColorRule(item, row);
    const body = item.createDiv({ cls: "bpp-feed-body" });
    body.createDiv({ cls: "bpp-feed-title", text: row.name });
    const pills = this.plugin.settings.kanbanCardFields.map((field) => ({ field, value: formatCardField(row, field) })).filter((f) => f.value !== null);
    if (pills.length > 0) {
      const pillRow = body.createDiv({ cls: "bpp-feed-pills" });
      for (const pill of pills) {
        pillRow.createSpan({ cls: "bpp-pill", text: pill.value, attr: { title: `${pill.field}: ${pill.value}` } });
      }
    }
    const openMenu = (anchor) => this.openItemMenu(anchor, row);
    item.addEventListener("click", () => this.openRow(row));
    item.addEventListener("contextmenu", (evt) => {
      evt.preventDefault();
      openMenu(evt);
    });
    this.makeItemAccessible(item, row.name, () => this.openRow(row), (anchor) => openMenu(anchor));
    this.addOverflowButton(item, row.name, openMenu);
  }
  openItemMenu(anchor, row) {
    if (isMouseAnchor(anchor)) anchor.preventDefault();
    const menu = new import_obsidian15.Menu();
    this.addCommonRowMenuItems(menu, row, this.plugin.settings.kanbanCardFields, () => void this.render());
    this.showMenuAtAnchor(menu, anchor);
  }
};
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// src/query/mutationQueue.ts
var MutationToken = class {
  constructor(label) {
    this.label = label;
  }
};
var MutationQueue = class {
  constructor() {
    this.tail = Promise.resolve();
    this.active = null;
  }
  /** True while a mutation holds the queue. */
  get busy() {
    return this.active !== null;
  }
  /**
   * Run `fn` once every earlier mutation has finished. With the token of the
   * mutation that currently holds the queue, `fn` runs immediately instead
   * (an inner write of that mutation). A rejection is passed to the caller and
   * never blocks the mutations queued after it.
   */
  run(label, fn, token) {
    if (token !== void 0 && token === this.active) return fn(token);
    const next = this.tail.then(async () => {
      const held = new MutationToken(label);
      this.active = held;
      try {
        return await fn(held);
      } finally {
        this.active = null;
      }
    });
    this.tail = next.then(
      () => void 0,
      () => void 0
    );
    return next;
  }
};

// src/bases/bodyIndex.ts
var BATCH_SIZE = 64;
var BodyIndex = class {
  constructor(app) {
    this.app = app;
    this.entries = /* @__PURE__ */ new Map();
    this.inFlight = null;
    /** Bumped whenever a build changed anything, so the view cache can key off it. */
    this.version = 0;
    /** Paths explicitly invalidated since the last build. */
    this.dirty = /* @__PURE__ */ new Set();
    /** Paths whose last read failed → the error message. */
    this.failures = /* @__PURE__ */ new Map();
  }
  getVersion() {
    return this.version;
  }
  get(path) {
    return this.entries.get(path);
  }
  /** Drop one note's entry so the next build re-reads it. Marked dirty even if
   * nothing was cached: the invalidation may be racing a build that is about to
   * write a (now stale) entry for this very path. */
  invalidate(path) {
    this.entries.delete(path);
    this.dirty.add(path);
  }
  /** Forget everything (feature turned off, or a vault-wide change). */
  clear() {
    this.dirty.clear();
    this.failures.clear();
    if (this.entries.size === 0) return;
    this.entries.clear();
    this.version++;
  }
  /**
   * Bring the index up to date. Concurrent callers share one build — two views
   * refreshing at once must not each walk the vault. Resolves to true when any
   * entry changed, so the caller knows whether to invalidate its row cache.
   */
  async ensure() {
    if (this.inFlight) return this.inFlight;
    this.inFlight = this.buildUntilClean().finally(() => {
      this.inFlight = null;
    });
    return this.inFlight;
  }
  /**
   * A note edited WHILE a build is walking the vault invalidates an entry the
   * walk has already passed, so one pass can finish with that entry missing and
   * no version bump — the view would then cache a result with the note's body
   * data absent. Re-run while invalidations keep arriving (bounded, so a vault
   * being edited continuously can't spin forever).
   */
  async buildUntilClean() {
    let changed = false;
    for (let pass = 0; pass < 3; pass++) {
      changed = await this.build() || changed;
      if (this.dirty.size === 0) break;
    }
    return changed;
  }
  async build() {
    const files = this.app.vault.getMarkdownFiles();
    const live = /* @__PURE__ */ new Set();
    let changed = this.dirty.size > 0;
    this.dirty.clear();
    let sinceYield = 0;
    for (const file of files) {
      live.add(file.path);
      const prev = this.entries.get(file.path);
      if (prev && prev.mtime === file.stat.mtime && prev.size === file.stat.size) continue;
      const entry = await this.read(file);
      if (this.dirty.has(file.path)) continue;
      if (entry === null) {
        if (this.entries.delete(file.path)) changed = true;
        continue;
      }
      this.failures.delete(file.path);
      this.entries.set(file.path, entry);
      changed = true;
      if (++sinceYield >= BATCH_SIZE) {
        sinceYield = 0;
        await yieldToUi();
      }
    }
    for (const path of [...this.failures.keys()]) {
      if (!live.has(path)) this.failures.delete(path);
    }
    for (const path of [...this.entries.keys()]) {
      if (!live.has(path)) {
        this.entries.delete(path);
        changed = true;
      }
    }
    if (changed) this.version++;
    return changed;
  }
  /** Paths whose last read failed, with the error, so a caller can say why a
   * note's inline fields or tasks are missing. Cleared by a successful read. */
  getReadFailures() {
    return this.failures;
  }
  /** The parsed entry, or null when the read failed (see build()). */
  async read(file) {
    const mtime = file.stat.mtime;
    const size = file.stat.size;
    let text;
    try {
      text = await this.app.vault.cachedRead(file);
    } catch (err) {
      this.failures.set(file.path, err instanceof Error ? err.message : String(err));
      return null;
    }
    return {
      mtime,
      size,
      inline: parseInlineFields(text),
      noteInline: parseInlineFields(text, { skipTaskLines: true }),
      tasks: parseTasks(text, file.path, file.basename)
    };
  }
};
function yieldToUi() {
  return new Promise((resolve) => window.setTimeout(resolve, 0));
}

// src/settingsStore.ts
async function loadSettingsFile(io, dir, now) {
  const path = `${dir}/data.json`;
  let text;
  try {
    if (!await io.exists(path)) return { kind: "ok", data: null };
    text = await io.read(path);
  } catch (error) {
    return { kind: "unreadable", error };
  }
  try {
    return { kind: "ok", data: JSON.parse(text) };
  } catch (error) {
    const backupPath = `${dir}/data.unreadable-${now}.json`;
    try {
      await io.write(backupPath, text);
    } catch (e) {
      return { kind: "unreadable", error };
    }
    return { kind: "recovered", backupPath, error };
  }
}
var SerialWriter = class {
  constructor(writeFn) {
    this.writeFn = writeFn;
    this.tail = Promise.resolve();
  }
  write(snapshot) {
    const next = this.tail.then(() => this.writeFn(snapshot()));
    this.tail = next.catch(() => void 0);
    return next;
  }
};

// src/main.ts
var PREMIUM_VIEW_TYPES = [
  VIEW_TYPE_CALENDAR,
  VIEW_TYPE_GANTT,
  VIEW_TYPE_HIERARCHY,
  VIEW_TYPE_PIVOT,
  VIEW_TYPE_DASHBOARD,
  VIEW_TYPE_GALLERY,
  VIEW_TYPE_FEED
];
var ALL_VIEW_TYPES = [
  VIEW_TYPE_KANBAN,
  VIEW_TYPE_CALENDAR,
  VIEW_TYPE_GANTT,
  VIEW_TYPE_HIERARCHY,
  VIEW_TYPE_PIVOT,
  VIEW_TYPE_DASHBOARD,
  VIEW_TYPE_GALLERY,
  VIEW_TYPE_FEED
];
var VIEW_NAME_TO_TYPE = {
  kanban: VIEW_TYPE_KANBAN,
  calendar: VIEW_TYPE_CALENDAR,
  gantt: VIEW_TYPE_GANTT,
  outline: VIEW_TYPE_HIERARCHY,
  hierarchy: VIEW_TYPE_HIERARCHY,
  pivot: VIEW_TYPE_PIVOT,
  dashboard: VIEW_TYPE_DASHBOARD,
  gallery: VIEW_TYPE_GALLERY,
  feed: VIEW_TYPE_FEED
};
var BasesPowerPackPlugin = class extends import_obsidian16.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
    /** Reason the current license key is invalid (from the verifier), or "" when the
     * key is empty or valid. In-memory only; the settings tab reads it. */
    this.licenseError = "";
    /** In-memory undo stack for the frontmatter writes every view makes. */
    this.undo = new UndoManager();
    /** Every note mutation and every undo runs through this, one at a time, so
     * a later edit's undo entry can never be pushed beneath an in-flight batch
     * (see query/mutationQueue.ts). */
    this.mutations = new MutationQueue();
    this.api = null;
    /** Cached vault snapshot shared by every view, PATCHED per-file as notes change
     * (a full rebuild only on first read, or when a change can't be safely
     * attributed to one file — e.g. a folder delete). The array is a lazily
     * re-derived view over the map so existing callers keep their RawNote[]. */
    this.notesByPath = null;
    this.notesArray = null;
    /** Bumped whenever the resolved data could change (vault edit / base file edit). */
    this.dataVersion = 0;
    /** Memoized resolved view (rows + parsed base) so a re-render doesn't re-read the
     * .base file and rebuild every Row when nothing changed. */
    this.resolvedCache = null;
    /** getFrontmatterKeys, memoized on the snapshot array it was computed from
     * (any note change replaces that array). */
    this.frontmatterKeysCache = null;
    /** Bumped only by changes that can actually move the LINK graph (a markdown
     * note changing, appearing, or disappearing). Keying the graph to dataVersion
     * instead would re-invert every link after a .base edit or a settings change,
     * neither of which can touch metadataCache.resolvedLinks. */
    this.linkVersion = 0;
    /** Memoized link graph. Inverting resolvedLinks is O(total links) -- cheap
     * once, wasteful on every unrelated resolve. */
    this.linkGraphCache = null;
    /** True while {@link performUndo} is applying (or waiting to apply) an entry. */
    this.undoInFlight = false;
    /** Broken expressions already reported this session, so a re-render doesn't
     * repeat the notice. */
    this.reportedExpressionErrors = /* @__PURE__ */ new Set();
    /** True while Power Pack's settings tab is showing (set by the tab itself). */
    this.settingsTabOpen = false;
    /** A broken-expression notice was held back while settings was open. */
    this.heldExpressionNotice = false;
    /** Active-base problems already reported, keyed by path + reason. */
    this.reportedBaseErrors = /* @__PURE__ */ new Set();
    /** Set once the body-read failure notice has been shown this session. */
    this.reportedBodyReadFailures = false;
    /** Non-leaf hosts (the native Bases view) subscribed to plugin-wide refreshes via
     * {@link registerRefresh}, invoked by {@link refreshViews}. */
    this.refreshCallbacks = /* @__PURE__ */ new Set();
    /** Pending old→new path mappings from rename events, flushed together. */
    this.renameRetargets = /* @__PURE__ */ new Map();
    this.renameFlushTimer = null;
    /**
     * Coalesces bursts: a settings text box saves on every keystroke, and each refresh
     * re-resolves every open view (a full vault pass on a big vault). Waits for a 200ms
     * quiet gap, so typing a filter expression costs one rebuild, not one per letter.
     */
    this.refreshViewsSoon = (0, import_obsidian16.debounce)(() => this.refreshViewsNow(), 200, true);
    /**
     * True when data.json exists but could neither be read nor copied aside.
     * Every save is then skipped for the session: the first one would replace
     * the user's only copy of their filters, boards and license with defaults.
     */
    this.holdWrites = false;
    /** One write at a time, newest state last; see {@link SerialWriter}. */
    this.settingsWriter = null;
    /** Throttles the save-failure notice: a failing disk fails every keystroke. */
    this.lastSaveFailureNotice = 0;
  }
  async onload() {
    this.bodyIndex = new BodyIndex(this.app);
    await this.loadSettings();
    await this.refreshLicense();
    this.registerEvent(this.app.metadataCache.on("changed", (file) => this.patchNote(file)));
    this.registerEvent(
      this.app.vault.on("create", (file) => {
        if (file instanceof import_obsidian16.TFile) this.patchNote(file);
        else this.invalidateSnapshot();
      })
    );
    this.registerEvent(
      this.app.vault.on("delete", (file) => {
        if (file instanceof import_obsidian16.TFile) this.removeNote(file.path);
        else this.invalidateSnapshot();
      })
    );
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => {
        if (file instanceof import_obsidian16.TFile) {
          this.removeNote(oldPath);
          this.patchNote(file);
        } else {
          this.invalidateSnapshot();
        }
        if (file instanceof import_obsidian16.TFile && oldPath === this.settings.activeBasePath) {
          this.settings.activeBasePath = file.path;
          void this.saveSettings().then(() => this.refreshViews());
        }
      })
    );
    this.registerEvent(
      this.app.vault.on("create", (file) => {
        if (!(file instanceof import_obsidian16.TFile) || file.path !== this.settings.activeBasePath) return;
        this.invalidateResolved();
        this.refreshViews();
      })
    );
    this.registerEvent(
      this.app.vault.on("modify", (file) => {
        if (!(file instanceof import_obsidian16.TFile) || file.extension !== "base") return;
        this.invalidateResolved();
        if (this.settings.isPro && file.path === this.settings.activeBasePath) this.refreshViews();
      })
    );
    this.registerView(VIEW_TYPE_KANBAN, (leaf) => new KanbanView(leaf, this));
    this.registerView(VIEW_TYPE_CALENDAR, (leaf) => new CalendarView(leaf, this));
    this.registerView(VIEW_TYPE_GANTT, (leaf) => new GanttView(leaf, this));
    this.registerView(VIEW_TYPE_HIERARCHY, (leaf) => new HierarchyView(leaf, this));
    this.registerView(VIEW_TYPE_PIVOT, (leaf) => new PivotView(leaf, this));
    this.registerView(VIEW_TYPE_DASHBOARD, (leaf) => new DashboardView(leaf, this));
    this.registerView(VIEW_TYPE_GALLERY, (leaf) => new GalleryView(leaf, this));
    this.registerView(VIEW_TYPE_FEED, (leaf) => new FeedView(leaf, this));
    this.registerHoverLinkSource(VIEW_TYPE_KANBAN, { display: "Bases Power Pack kanban", defaultMod: true });
    this.registerBasesView(KANBAN_BASES_VIEW_ID, {
      name: "Kanban",
      icon: "layout-dashboard",
      factory: (controller, containerEl) => new KanbanBasesView(controller, containerEl, this)
    });
    this.registerHoverLinkSource(KANBAN_BASES_VIEW_ID, { display: "Bases Power Pack kanban", defaultMod: true });
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => this.queueHierarchyRetarget(file.path, oldPath))
    );
    this.addRibbonIcon("layout-dashboard", "Bases Power Pack: Kanban", () => {
      void this.activateView(VIEW_TYPE_KANBAN);
    });
    this.addCommand({
      id: "open-kanban-view",
      name: "Open Kanban view",
      callback: () => void this.activateView(VIEW_TYPE_KANBAN)
    });
    this.addCommand({
      id: "open-calendar-view",
      name: "Open Calendar view (Premium)",
      checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_CALENDAR)
    });
    this.addCommand({
      id: "open-gantt-view",
      name: "Open Gantt view (Premium)",
      checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_GANTT)
    });
    this.addCommand({
      id: "open-outline-view",
      name: "Open Outline view (Premium)",
      checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_HIERARCHY)
    });
    this.addCommand({
      id: "open-pivot-view",
      name: "Open Pivot view (Premium)",
      checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_PIVOT)
    });
    this.addCommand({
      id: "open-dashboard-view",
      name: "Open Dashboard view (Premium)",
      checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_DASHBOARD)
    });
    this.addCommand({
      id: "open-gallery-view",
      name: "Open Gallery view (Premium)",
      checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_GALLERY)
    });
    this.addCommand({
      id: "open-feed-view",
      name: "Open Feed view (Premium)",
      checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_FEED)
    });
    this.addCommand({
      id: "new-kanban-board",
      name: "New Kanban board",
      callback: () => void this.createKanbanBoard()
    });
    this.addCommand({
      id: "convert-dataview-query",
      name: "Convert a Dataview query to a base (Premium)",
      // Always listed, like the Premium view commands: a Lite user who reads about the
      // converter must be able to find it (and learn it needs Premium).
      callback: () => {
        if (!this.settings.isPro) {
          new import_obsidian16.Notice("Converting Dataview queries is a Premium feature. Add a license key in the settings to unlock it.");
          return;
        }
        new DqlConvertModal(this.app, this).open();
      }
    });
    this.addCommand({
      id: "undo-last-change",
      name: "Undo last change",
      checkCallback: (checking) => {
        if (!this.undo.canUndo()) return false;
        if (!checking) void this.performUndo();
        return true;
      }
    });
    this.addCommand({
      id: "verify-license",
      name: "Verify license key",
      callback: async () => {
        await this.refreshLicense();
        this.refreshViews();
        const message = this.settings.isPro ? "Premium active." : this.licenseError ? `License: ${this.licenseError}` : "Lite tier (no valid license).";
        new import_obsidian16.Notice(message);
      }
    });
    this.addSettingTab(new BasesPowerPackSettingTab(this.app, this));
    this.api = this.createApi();
    window.basesPowerPack = this.api;
  }
  onunload() {
    this.refreshViewsSoon.cancel();
    if (this.renameFlushTimer !== null) {
      window.clearTimeout(this.renameFlushTimer);
      this.renameFlushTimer = null;
    }
    const globals = window;
    if (this.api && globals.basesPowerPack === this.api) delete globals.basesPowerPack;
    this.api = null;
  }
  /** The shared vault snapshot, built lazily and then patched per-file. */
  getNotesSnapshot() {
    if (!this.notesByPath) {
      this.notesByPath = /* @__PURE__ */ new Map();
      for (const note of buildRawNotes(this.app)) this.notesByPath.set(note.path, note);
      this.notesArray = null;
    }
    if (!this.notesArray) this.notesArray = [...this.notesByPath.values()];
    return this.notesArray;
  }
  /** Distinct frontmatter property names across the vault, sorted — powers the
   * settings property-name autocompletes so a user picks a real key instead of
   * typing one that doesn't exist and getting a silently empty view. */
  getFrontmatterKeys() {
    var _a;
    const notes = this.getNotesSnapshot();
    if (((_a = this.frontmatterKeysCache) == null ? void 0 : _a.source) === notes) return [...this.frontmatterKeysCache.keys];
    const keys = /* @__PURE__ */ new Set();
    for (const note of notes) {
      for (const k of Object.keys(note.frontmatter)) keys.add(k);
    }
    const sorted = Array.from(keys).sort((a, b) => a.localeCompare(b));
    this.frontmatterKeysCache = { source: notes, keys: sorted };
    return [...sorted];
  }
  /** Drop the cached snapshot so the next read rebuilds from scratch — the
   * fallback for changes that can't be attributed to a single file. */
  invalidateSnapshot() {
    this.notesByPath = null;
    this.notesArray = null;
    this.linkVersion++;
    this.invalidateResolved();
  }
  /** Rebuild ONE note's snapshot entry from the live metadata cache. Non-markdown
   * files aren't in the snapshot, but still invalidate the resolved view (a .base
   * rename, say, can change what resolves). */
  patchNote(file) {
    this.bodyIndex.invalidate(file.path);
    if (file.extension === "md") this.linkVersion++;
    if (this.notesByPath && file.extension === "md") {
      this.notesByPath.set(file.path, buildRawNote(this.app, file));
      this.notesArray = null;
    }
    this.invalidateResolved();
  }
  /** Drop one note from the snapshot (delete, or the old path of a rename). */
  removeNote(path) {
    this.bodyIndex.invalidate(path);
    this.linkVersion++;
    if (this.notesByPath) {
      this.notesByPath.delete(path);
      this.notesArray = null;
    }
    this.invalidateResolved();
  }
  /**
   * Optimistically register a just-created note with the frontmatter that was
   * just written into it. vault.create resolves before the metadata cache
   * indexes the file, so a cache-driven patch would snapshot it with EMPTY
   * frontmatter — the note wouldn't land in its column/day until the debounced
   * re-render. The real cache "changed" event re-patches with the parsed truth.
   */
  seedCreatedNote(file, frontmatter) {
    if (this.notesByPath) {
      const note = buildRawNote(this.app, file);
      if (Object.keys(note.frontmatter).length === 0) note.frontmatter = { ...frontmatter };
      this.notesByPath.set(file.path, note);
      this.notesArray = null;
    }
    this.invalidateResolved();
  }
  /**
   * The vault's link graph (forward + reverse), rebuilt only when the data
   * version moves. Powers `file.inlinks` / `file.outlinks` and the
   * `project.status` traversal.
   */
  getLinkGraph() {
    if (this.linkGraphCache && this.linkGraphCache.version === this.linkVersion) {
      return this.linkGraphCache.graph;
    }
    const graph = buildLinkGraph(this.app.metadataCache.resolvedLinks);
    this.linkGraphCache = { version: this.linkVersion, graph };
    return graph;
  }
  /** Drop the resolved-view cache (rows + parsed base) without rebuilding the note
   * snapshot — used when only the .base file changed. */
  invalidateResolved() {
    this.dataVersion++;
    this.resolvedCache = null;
  }
  /** Every input that changes the resolved rows, as one cache key — the body
   * index version included, or turning on inline fields would serve stale rows. */
  resolvedKey() {
    const s = this.settings;
    return [
      this.dataVersion,
      s.isPro ? 1 : 0,
      s.activeBasePath,
      s.activeFilterId,
      this.bodyIndex.getVersion(),
      s.inlineFields ? 1 : 0,
      s.rowSource,
      s.taskIncludeDone ? 1 : 0,
      s.taskIncludeSubtasks ? 1 : 0,
      s.linkTraversal ? 1 : 0,
      s.flattenExpression,
      s.flattenAs,
      s.flattenKeepEmpty ? 1 : 0
    ].join("|");
  }
  /**
   * The resolved rows + parsed base for the current settings, memoized. A view
   * re-render (mode switch, search debounce, expand/collapse) reuses this instead
   * of re-reading the .base from disk and rebuilding a Row/scope per note. The key
   * changes whenever the vault, base path, saved filter, or license state changes.
   */
  async getResolvedView() {
    const key = this.resolvedKey();
    if (this.resolvedCache && this.resolvedCache.key === key) return this.resolvedCache.view;
    const version = this.dataVersion;
    const view = await resolveViewRows(this.app, this);
    if (this.dataVersion === version) this.resolvedCache = { key: this.resolvedKey(), view };
    return view;
  }
  /**
   * Reverse the most recent undoable edit by applying its captured inverse
   * writes. The inverses are applied with `record: false` so undoing an edit
   * doesn't push another entry onto the stack.
   */
  /**
   * Run a note mutation once every earlier one has finished (see
   * query/mutationQueue.ts). `token` is the held mutation's own token: an inner
   * write passes it and runs at once instead of waiting behind itself.
   */
  mutate(label, fn, token) {
    return this.mutations.run(label, fn, token);
  }
  /**
   * A multi-note operation as ONE queued mutation and ONE undo entry: the batch
   * is opened when the operation gets the queue and committed before the queue
   * is released, so no other edit can record in between. Writes passed the
   * batch run inside the mutation.
   */
  runBatch(label, fn) {
    return this.mutate(label, async (token) => {
      const batch = this.undo.beginBatch(label);
      batch.mutation = token;
      try {
        return await fn(batch);
      } finally {
        this.undo.commitBatch(batch);
      }
    });
  }
  async performUndo() {
    if (this.undoInFlight) return;
    this.undoInFlight = true;
    let undone = false;
    try {
      undone = await this.mutate("Undo", async (token) => {
        const entry = this.undo.pop();
        if (!entry) return false;
        await this.applyUndoEntry(entry, token);
        return true;
      });
    } finally {
      this.undoInFlight = false;
    }
    if (undone) this.refreshViews();
  }
  async applyUndoEntry(entry, mutation) {
    let ok = 0;
    const refusals = [];
    const onRefuse = (name, reason) => {
      refusals.push({ name, reason });
    };
    for (const note of [...entry.notes].reverse()) {
      if (await writeRowProperties(this, note.path, note.writes, { record: false, onRefuse, mutation })) ok++;
    }
    if (entry.restore) {
      try {
        await entry.restore({ restored: ok, total: entry.notes.length });
      } catch (error) {
        console.error("Bases Power Pack: could not restore settings on undo", error);
      }
    }
    const missed = entry.notes.length - ok;
    let detail = "";
    if (missed > 0) {
      const first = refusals[0];
      detail = ` (${missed} couldn't be restored${first ? `: "${first.name}": ${first.reason}` : ""})`;
    }
    new import_obsidian16.Notice(`Undid: ${entry.label} \u2014 restored ${ok} note${ok === 1 ? "" : "s"}${detail}.`, missed > 0 ? 8e3 : void 0);
  }
  /** Tell the user, once per distinct source, that an expression the view
   * depends on doesn't compile (it would otherwise just empty the view). */
  noticeBrokenExpression(where, source, error, effect = "so it matches nothing") {
    if (this.settingsTabOpen) {
      this.heldExpressionNotice = true;
      return;
    }
    const id = `${where}\0${source}`;
    if (this.reportedExpressionErrors.has(id)) return;
    this.reportedExpressionErrors.add(id);
    new import_obsidian16.Notice(`Bases Power Pack: ${where} has an expression that can't be read, ${effect}: ${source} (${error}).`, 1e4);
  }
  /** Whether a notice was held since the last call (and reset the flag). */
  takeHeldExpressionNotice() {
    const held = this.heldExpressionNotice;
    this.heldExpressionNotice = false;
    return held;
  }
  /** Say once per distinct problem that the active base can't be used (views show nothing). */
  noticeBrokenBase(path, error) {
    const id = `${path}\0${error.replace(/\s*\(.*$/s, "")}`;
    if (this.reportedBaseErrors.has(id)) return;
    this.reportedBaseErrors.add(id);
    new import_obsidian16.Notice(`Bases Power Pack: the base "${path}" can't be used because ${error}. The views show nothing until it's fixed or you choose another base.`, 1e4);
  }
  /**
   * Say, once per session, that some notes' bodies couldn't be read: their
   * inline fields and task rows are missing from every view, which otherwise
   * looks like the notes simply have none. The paths go to the console.
   */
  noticeBodyReadFailures() {
    if (this.reportedBodyReadFailures) return;
    const failures = this.bodyIndex.getReadFailures();
    if (failures.size === 0) return;
    this.reportedBodyReadFailures = true;
    console.warn("Bases Power Pack: couldn't read these notes' text:", Object.fromEntries(failures));
    const n = failures.size;
    new import_obsidian16.Notice(
      `Bases Power Pack: ${n} note${n === 1 ? "" : "s"} couldn't be read, so ${n === 1 ? "its" : "their"} inline fields and tasks are missing from the views. See the developer console for which.`,
      1e4
    );
  }
  queueHierarchyRetarget(newPath, oldPath) {
    if (!this.settings.isPro || !oldPath || oldPath === newPath) return;
    this.renameRetargets.set(oldPath, newPath);
    if (this.renameFlushTimer !== null) return;
    this.renameFlushTimer = window.setTimeout(() => {
      this.renameFlushTimer = null;
      void this.flushHierarchyRetargets();
    }, 50);
  }
  /**
   * Repoint every note whose hierarchy parent property pointed at a just-renamed
   * note so the Outline tree survives the rename. Frontmatter path strings aren't
   * links, so Obsidian won't update them for us. One pass over the vault handles a
   * whole burst of renames (a folder move), applied as a single undo frame.
   */
  async flushHierarchyRetargets() {
    var _a, _b;
    const jobs = this.renameRetargets;
    this.renameRetargets = /* @__PURE__ */ new Map();
    if (jobs.size === 0 || !this.settings.isPro) return;
    const parentProp = this.settings.hierarchyParentProp || "parent";
    const files = this.app.vault.getMarkdownFiles();
    const known = new Set(files.map((f) => f.path));
    for (const oldPath of jobs.keys()) known.add(oldPath);
    const targets = [];
    for (const file of files) {
      const ref = resolveParentRef((_b = (_a = this.app.metadataCache.getFileCache(file)) == null ? void 0 : _a.frontmatter) == null ? void 0 : _b[parentProp], known);
      const newParent = ref !== null ? jobs.get(ref) : void 0;
      if (newParent !== void 0) targets.push({ path: file.path, newParent });
    }
    if (targets.length === 0) return;
    const ok = await this.runBatch(`Retarget ${targets.length} child note${targets.length === 1 ? "" : "s"}`, async (batch) => {
      let written = 0;
      for (const target of targets) {
        if (await writeRowProperties(this, target.path, [{ key: parentProp, value: target.newParent }], { batch })) written++;
      }
      return written;
    });
    if (ok > 0) {
      new import_obsidian16.Notice(`Bases Power Pack: repointed ${ok} child note${ok === 1 ? "" : "s"} after rename.`);
      this.refreshViews();
    }
  }
  createApi() {
    return {
      openView: async (view, basePath) => {
        const viewType = VIEW_NAME_TO_TYPE[view];
        if (!viewType) {
          new import_obsidian16.Notice(`Bases Power Pack: unknown view "${String(view)}".`);
          return false;
        }
        if (PREMIUM_VIEW_TYPES.includes(viewType) && !this.settings.isPro) {
          new import_obsidian16.Notice("Bases Power Pack: this view requires a premium license.");
          return false;
        }
        if (basePath) {
          if (!this.settings.isPro) {
            new import_obsidian16.Notice("Bases Power Pack: opening a base as the data source requires premium.");
            return false;
          }
          const file = this.app.vault.getAbstractFileByPath((0, import_obsidian16.normalizePath)(basePath));
          if (!(file instanceof import_obsidian16.TFile) || file.extension !== "base") {
            new import_obsidian16.Notice("Bases Power Pack: base file not found.");
            return false;
          }
          if (this.settings.activeBasePath !== file.path) {
            this.settings.activeBasePath = file.path;
            await this.saveSettings();
            this.refreshViews();
          }
        }
        await this.activateView(viewType);
        return true;
      },
      isPremiumActive: () => this.settings.isPro
    };
  }
  premiumCommand(checking, viewType) {
    if (!checking) void this.activateView(viewType);
    return true;
  }
  /**
   * Scaffold a working board: a "Tasks" folder and three sample notes across the
   * To Do / Doing / Done statuses, then group the Kanban by `status` and open it —
   * so the very first board is populated, not empty. Idempotent: existing sample
   * notes are left untouched, and re-running just re-opens the board.
   */
  async createKanbanBoard() {
    const { vault } = this.app;
    try {
      const folder = "Tasks";
      if (!vault.getAbstractFileByPath(folder)) await vault.createFolder(folder);
      const samples = [
        ["Draft the proposal", "To Do"],
        ["Build the prototype", "Doing"],
        ["Ship v1", "Done"]
      ];
      let created = 0;
      for (const [title, status] of samples) {
        const path = (0, import_obsidian16.normalizePath)(`${folder}/${title}.md`);
        if (!vault.getAbstractFileByPath(path)) {
          const file = await vault.create(path, `---
status: ${status}
---

# ${title}
`);
          this.seedCreatedNote(file, { status });
          created++;
        }
      }
      const changes = [];
      if (this.settings.kanbanGroupBy !== "status") {
        changes.push(`now grouped by status (was "${this.settings.kanbanGroupBy}")`);
        this.settings.kanbanGroupBy = "status";
      }
      if (!this.settings.kanbanQuickAddFolder) this.settings.kanbanQuickAddFolder = folder;
      await this.saveSettings();
      await this.activateView(VIEW_TYPE_KANBAN);
      this.refreshViews();
      const hidden = this.settings.isPro && (this.settings.activeBasePath !== "" || this.settings.activeFilterId !== "" || this.settings.rowSource === "tasks");
      const parts = [
        created > 0 ? `Kanban board ready \u2014 added ${created} sample note${created === 1 ? "" : "s"} in "${folder}"` : "Opened your Kanban board",
        ...changes
      ];
      new import_obsidian16.Notice(
        parts.join(", ") + "." + (hidden ? " Your active base, saved filter or task rows may hide the samples." : ""),
        hidden || changes.length > 0 ? 8e3 : void 0
      );
    } catch (error) {
      new import_obsidian16.Notice(`Bases Power Pack: could not create the board (${String(error)}).`);
    }
  }
  /** Reveal (or create) a leaf hosting the given view type. */
  async activateView(viewType) {
    const { workspace } = this.app;
    const existing = workspace.getLeavesOfType(viewType);
    let leaf = existing.length > 0 ? existing[0] : null;
    if (!leaf) {
      leaf = workspace.getLeaf("tab");
      await leaf.setViewState({ type: viewType, active: true });
    }
    await workspace.revealLeaf(leaf);
  }
  /**
   * Re-render every open Power Pack view. Called after settings or license
   * changes. Uses each view's render() — NOT onOpen(), which would re-register
   * the metadataCache listener and stack duplicates on every keystroke.
   */
  refreshViews() {
    this.refreshViewsSoon();
  }
  refreshViewsNow() {
    var _a;
    for (const viewType of ALL_VIEW_TYPES) {
      for (const leaf of this.app.workspace.getLeavesOfType(viewType)) {
        const view = leaf.view;
        void Promise.resolve((_a = view.render) == null ? void 0 : _a.call(view)).catch((error) => {
          console.error(`Bases Power Pack: refreshing the ${viewType} view failed`, error);
        });
      }
    }
    for (const cb of [...this.refreshCallbacks]) {
      try {
        cb();
      } catch (error) {
        console.error("Bases Power Pack: a refresh subscriber threw", error);
      }
    }
  }
  /**
   * Subscribe a non-leaf host (the native Bases view) to plugin-wide refreshes fired by
   * {@link refreshViews} — undo replay, license/settings changes. Returns an unsubscribe
   * the host MUST call on unload, or a closed board's callback leaks and repaints a dead
   * DOM. Leaf views don't need this (refreshViews walks their leaves directly).
   */
  registerRefresh(cb) {
    this.refreshCallbacks.add(cb);
    return () => this.refreshCallbacks.delete(cb);
  }
  /**
   * Re-verify the license key (offline) and cache the result. Returns whether
   * the Pro status or email actually changed, so callers can avoid needless
   * UI rebuilds.
   *
   * `persistUnchanged` is for the settings tab, where the key TEXT was just
   * edited: it must be saved even when the premium status didn't flip, or an
   * invalid/typo'd key silently vanishes on the next restart. Startup calls
   * leave it false so an unchanged verification never writes data.json.
   */
  async refreshLicense(persistUnchanged = false) {
    var _a, _b;
    const before = this.settings.isPro;
    const beforeEmail = this.settings.licenseEmail;
    if (!this.settings.licenseKey) {
      this.settings.isPro = false;
      this.settings.licenseEmail = "";
      this.licenseError = "";
    } else {
      const result = LicenseManager.verify(this.settings.licenseKey);
      this.settings.isPro = result.valid;
      this.settings.licenseEmail = (_a = result.email) != null ? _a : "";
      this.licenseError = result.valid ? "" : (_b = result.error) != null ? _b : "";
    }
    const changed = before !== this.settings.isPro || beforeEmail !== this.settings.licenseEmail;
    if (changed || persistUnchanged) await this.saveSettings();
    if (changed) this.refreshViews();
    return changed;
  }
  async loadSettings() {
    const data = await this.readStoredSettings();
    const loaded = data !== null && typeof data === "object" ? data : {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, loaded);
    const defaults = DEFAULT_SETTINGS;
    const target = this.settings;
    for (const [key, fallback] of Object.entries(defaults)) {
      let value = target[key];
      if (typeof fallback === "number" && typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
        value = Number(value);
        target[key] = value;
      }
      const ok = Array.isArray(fallback) ? Array.isArray(value) : fallback !== null && typeof fallback === "object" ? value !== null && typeof value === "object" && !Array.isArray(value) : typeof fallback === "number" ? typeof value === "number" && Number.isFinite(value) : typeof value === typeof fallback;
      if (!ok || value === fallback) target[key] = structuredClone(fallback);
    }
    this.settings.purchaseUrl = DEFAULT_SETTINGS.purchaseUrl;
    this.settings.savedFilters = sanitizeSavedFilters(this.settings.savedFilters);
    this.settings.kanbanColumnSets = sanitizeColumnSets(this.settings.kanbanColumnSets);
    if (this.settings.kanbanCardClickAction !== "floating") this.settings.kanbanCardClickAction = "tab";
    this.settings.rollups = sanitizeRollups(this.settings.rollups);
    this.settings.automations = sanitizeAutomations(this.settings.automations);
    this.settings.colorRules = normalizeColorRules(this.settings.colorRules);
    this.settings.kanbanColorOverrides = sanitizeColorOverrides(this.settings.kanbanColorOverrides);
    this.settings.kanbanWipLimits = sanitizeWipLimits(this.settings.kanbanWipLimits);
    if (typeof this.settings.kanbanBlockOverWip !== "boolean") this.settings.kanbanBlockOverWip = DEFAULT_SETTINGS.kanbanBlockOverWip;
    this.settings.kanbanCardFields = sanitizeStringArray(this.settings.kanbanCardFields, DEFAULT_SETTINGS.kanbanCardFields);
    this.settings.kanbanExtraColumns = sanitizeStringMap(this.settings.kanbanExtraColumns);
    this.settings.kanbanColumnOrder = sanitizeStringMap(this.settings.kanbanColumnOrder);
    this.settings.kanbanSortBy = sanitizeSortMap(this.settings.kanbanSortBy);
    this.settings.kanbanHideDone = sanitizeBoolMap(this.settings.kanbanHideDone);
    this.settings.kanbanCollapsedColumns = sanitizeBoolMap(this.settings.kanbanCollapsedColumns);
    if (typeof this.settings.kanbanColorColumns !== "boolean") this.settings.kanbanColorColumns = DEFAULT_SETTINGS.kanbanColorColumns;
    this.settings.kanbanRankProp = coerceProp(this.settings.kanbanRankProp, DEFAULT_SETTINGS.kanbanRankProp);
    this.settings.feedDateProp = coerceProp(this.settings.feedDateProp, DEFAULT_SETTINGS.feedDateProp);
    if (!FEED_GRANULARITIES.includes(this.settings.feedGranularity)) this.settings.feedGranularity = DEFAULT_SETTINGS.feedGranularity;
    this.settings.kanbanGroupBy = coerceProp(this.settings.kanbanGroupBy, DEFAULT_SETTINGS.kanbanGroupBy);
    this.settings.kanbanDoneValue = coerceProp(this.settings.kanbanDoneValue, DEFAULT_SETTINGS.kanbanDoneValue);
    this.settings.calendarDateProp = coerceProp(this.settings.calendarDateProp, DEFAULT_SETTINGS.calendarDateProp);
    this.settings.ganttStartProp = coerceProp(this.settings.ganttStartProp, DEFAULT_SETTINGS.ganttStartProp);
    this.settings.ganttEndProp = coerceProp(this.settings.ganttEndProp, DEFAULT_SETTINGS.ganttEndProp);
    if (typeof this.settings.kanbanQuickAddFolder !== "string") this.settings.kanbanQuickAddFolder = "";
    if (typeof this.settings.activeBasePath !== "string") this.settings.activeBasePath = "";
    if (typeof this.settings.activeFilterId !== "string") this.settings.activeFilterId = "";
    if (typeof this.settings.cardFormula !== "string") this.settings.cardFormula = "";
    if (!CALENDAR_VIEW_MODES.includes(this.settings.calendarViewMode)) this.settings.calendarViewMode = "month";
    if (typeof this.settings.calendarColorProp !== "string") this.settings.calendarColorProp = "";
    if (typeof this.settings.calendarQuickAddFolder !== "string") this.settings.calendarQuickAddFolder = "";
    if (typeof this.settings.ganttProgressProp !== "string") this.settings.ganttProgressProp = DEFAULT_SETTINGS.ganttProgressProp;
    if (typeof this.settings.ganttMilestoneProp !== "string") this.settings.ganttMilestoneProp = DEFAULT_SETTINGS.ganttMilestoneProp;
    if (typeof this.settings.hierarchyParentProp !== "string" || !this.settings.hierarchyParentProp.trim())
      this.settings.hierarchyParentProp = DEFAULT_SETTINGS.hierarchyParentProp;
    if (typeof this.settings.hierarchyOrderProp !== "string") this.settings.hierarchyOrderProp = DEFAULT_SETTINGS.hierarchyOrderProp;
    if (typeof this.settings.hierarchyQuickAddFolder !== "string") this.settings.hierarchyQuickAddFolder = "";
    this.settings.pivotRowProp = coerceProp(this.settings.pivotRowProp, DEFAULT_SETTINGS.pivotRowProp);
    this.settings.pivotColProp = coerceProp(this.settings.pivotColProp, DEFAULT_SETTINGS.pivotColProp);
    if (!AGGREGATIONS.includes(this.settings.pivotAggregation)) this.settings.pivotAggregation = DEFAULT_SETTINGS.pivotAggregation;
    if (typeof this.settings.pivotValueExpr !== "string") this.settings.pivotValueExpr = "";
    if (!PIVOT_SORTS.includes(this.settings.pivotSort)) this.settings.pivotSort = DEFAULT_SETTINGS.pivotSort;
    if (typeof this.settings.pivotHeat !== "boolean") this.settings.pivotHeat = DEFAULT_SETTINGS.pivotHeat;
    this.settings.dashboardGroupBy = coerceProp(this.settings.dashboardGroupBy, DEFAULT_SETTINGS.dashboardGroupBy);
    if (!AGGREGATIONS.includes(this.settings.dashboardAggregation)) this.settings.dashboardAggregation = DEFAULT_SETTINGS.dashboardAggregation;
    if (typeof this.settings.dashboardValueExpr !== "string") this.settings.dashboardValueExpr = "";
    if (!DASHBOARD_CHART_TYPES.includes(this.settings.dashboardChartType)) this.settings.dashboardChartType = DEFAULT_SETTINGS.dashboardChartType;
    if (!DISTRIBUTION_SORTS.includes(this.settings.dashboardSort)) this.settings.dashboardSort = DEFAULT_SETTINGS.dashboardSort;
    if (!Number.isInteger(this.settings.dashboardTopN) || this.settings.dashboardTopN < 0)
      this.settings.dashboardTopN = DEFAULT_SETTINGS.dashboardTopN;
    this.settings.galleryImageProp = coerceProp(this.settings.galleryImageProp, DEFAULT_SETTINGS.galleryImageProp);
    this.settings.dismissedHints = sanitizeStringArray(this.settings.dismissedHints, []);
  }
  /** The plugin folder, or null outside a real install (then the stock API is used). */
  settingsDir() {
    var _a;
    const dir = (_a = this.manifest) == null ? void 0 : _a.dir;
    return dir && this.app.vault.adapter ? (0, import_obsidian16.normalizePath)(dir) : null;
  }
  /**
   * data.json through the adapter, NOT `loadData`, which resolves `undefined`
   * for a corrupt file and so cannot tell "unreadable" from "fresh install".
   * See src/settingsStore.ts.
   */
  async readStoredSettings() {
    const dir = this.settingsDir();
    if (!dir) return this.loadData();
    const outcome = await loadSettingsFile(this.app.vault.adapter, dir, Date.now());
    if (outcome.kind === "ok") return outcome.data;
    console.error("Bases Power Pack: could not read settings", outcome.error);
    if (outcome.kind === "recovered") {
      new import_obsidian16.Notice(
        `Bases Power Pack: your settings could not be read, so defaults are in use. The unreadable file was kept as ${outcome.backupPath}.`,
        15e3
      );
    } else {
      this.holdWrites = true;
      new import_obsidian16.Notice(
        "Bases Power Pack: your settings could not be read. To protect them, nothing will be saved until you reload Obsidian.",
        15e3
      );
    }
    return null;
  }
  async saveSettings(opts) {
    var _a;
    if ((opts == null ? void 0 : opts.invalidateResolved) !== false) this.invalidateResolved();
    if (this.holdWrites) return;
    const dir = this.settingsDir();
    if (!dir) {
      await this.saveData(this.settings);
      return;
    }
    const adapter = this.app.vault.adapter;
    (_a = this.settingsWriter) != null ? _a : this.settingsWriter = new SerialWriter((data) => adapter.write(`${dir}/data.json`, data));
    try {
      await this.settingsWriter.write(() => JSON.stringify(this.settings, null, 2));
    } catch (err) {
      console.error("Bases Power Pack: could not save settings", err);
      const now = Date.now();
      if (now - this.lastSaveFailureNotice > 1e4) {
        this.lastSaveFailureNotice = now;
        new import_obsidian16.Notice("Bases Power Pack: your settings could not be saved. See the console for the cause.");
      }
    }
  }
};
function sanitizeColumnSets(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const s = raw;
    if (typeof s.id !== "string" || typeof s.name !== "string") continue;
    const columns = [];
    if (Array.isArray(s.columns)) {
      for (const rc of s.columns) {
        if (!rc || typeof rc !== "object") continue;
        const c = rc;
        if (typeof c.name !== "string") continue;
        columns.push({ name: c.name, hue: typeof c.hue === "string" ? c.hue : "", done: c.done === true });
      }
    }
    out.push({
      id: s.id,
      name: s.name,
      groupBy: typeof s.groupBy === "string" ? s.groupBy : "status",
      columns
    });
  }
  return out;
}
function sanitizeSavedFilters(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (f) => !!f && typeof f === "object" && typeof f.id === "string" && typeof f.name === "string" && typeof f.expression === "string"
  );
}
function sanitizeRollups(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (r) => !!r && typeof r === "object" && typeof r.id === "string" && typeof r.label === "string" && typeof r.expression === "string" && AGGREGATIONS.includes(r.aggregation)
  );
}
function sanitizeAutomations(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw;
    if (typeof r.id !== "string" || typeof r.triggerProp !== "string" || typeof r.enterValue !== "string") continue;
    const actions = [];
    if (Array.isArray(r.actions)) {
      for (const rawAction of r.actions) {
        if (!rawAction || typeof rawAction !== "object") continue;
        const a = rawAction;
        if (typeof a.prop !== "string" || !AUTOMATION_ACTION_TYPES.includes(a.type)) continue;
        actions.push({ prop: a.prop, type: a.type, value: typeof a.value === "string" ? a.value : "" });
      }
    }
    out.push({
      id: r.id,
      name: typeof r.name === "string" ? r.name : "Rule",
      enabled: r.enabled !== false,
      triggerProp: r.triggerProp,
      enterValue: r.enterValue,
      actions
    });
  }
  return out;
}
function coerceProp(value, fallback) {
  return typeof value === "string" && value.trim() ? value : fallback;
}
function sanitizeWipLimits(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [key, raw] of Object.entries(value)) {
    const limit = sanitizeWipLimit(raw);
    if (limit !== null) out[key] = limit;
  }
  return out;
}
function sanitizeColorOverrides(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [key, hue] of Object.entries(value)) {
    if (typeof hue === "string" && /^\d{1,3}$/.test(hue) && Number(hue) <= 359) out[key] = hue;
  }
  return out;
}
function sanitizeStringArray(value, fallback = []) {
  if (!Array.isArray(value)) return [...fallback];
  const parts = value.filter((item) => typeof item === "string").map((item) => item.trim()).filter(Boolean);
  const deduped = [...new Set(parts)];
  return deduped.length > 0 ? deduped : [...fallback];
}
function sanitizeSortMap(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [key, sort] of Object.entries(value)) {
    if (typeof sort === "string" && KANBAN_SORTS.includes(sort)) out[key] = sort;
  }
  return out;
}
function sanitizeBoolMap(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [key, flag] of Object.entries(value)) {
    if (typeof flag === "boolean") out[key] = flag;
  }
  return out;
}
function sanitizeStringMap(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [key, entry] of Object.entries(value)) {
    const list = sanitizeStringArray(entry, []);
    if (list.length > 0) out[key] = list;
  }
  return out;
}
