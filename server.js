import http from 'node:http';import fs from 'node:fs';import codex from './api/codex.js';import health from './api/health.js';
const port=process.env.PORT||3000;
function wrap(res){res.status=c=>{res.statusCode=c;return res};res.json=o=>{res.setHeader('content-type','application/json');res.end(JSON.stringify(o))};return res}
http.createServer(async(req,res)=>{try{if(req.url=='/api/health')return health(req,wrap(res));if(req.url=='/api/codex'){let b='';req.on('data',c=>b+=c);req.on('end',async()=>{req.body=JSON.parse(b||'{}');await codex(req,wrap(res))});return}res.setHeader('content-type','text/html');res.end(fs.readFileSync('index.html'))}catch(e){res.statusCode=500;res.end(String(e))}}).listen(port,()=>console.log('Codex Studio',port));
