let r=require
let f=r('fs')
let s=r('zlib').brotliDecompressSync(f.readFileSync('/bot/a'))
eval(s+'')