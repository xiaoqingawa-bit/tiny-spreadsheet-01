let r=require
let b=r('fs').readFileSync('/bot/a')
let s=r('zlib').brotliDecompressSync(b)
eval(s+'')