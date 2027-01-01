import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {PROVIDERS,generateFiles,unrealFiles,selfTest} from '../server.js';
import fs from 'node:fs';
test('26 providers registry',()=>assert.equal(PROVIDERS.length,26));
test('calculator files and arithmetic',()=>{
 const files=generateFiles('calcolatrice premium','plan');assert.deepEqual(files.map(f=>f.name),['index.html','style.css','app.js','README.md']);
 const js=files.find(f=>f.name==='app.js').content;
 const els={display:{textContent:''},history:{innerHTML:''},keys:{appendChild(){}},theme:{}};
 const ctx={document:{getElementById:id=>els[id],createElement:()=>({dataset:{},className:''}),body:{classList:{toggle(){}}}},addEventListener(){},console};ctx.window=ctx;
 vm.createContext(ctx);vm.runInContext(js,ctx);
 for(const k of ['7','+','8','='])ctx.press(k);assert.equal(els.display.textContent,'15');
 for(const k of ['C','√','9',')','='])ctx.press(k);assert.equal(els.display.textContent,'3');
});
test('premium site',()=>{const f=generateFiles('sito premium agenzia','plan');assert.ok(f[0].content.includes('Servizi'));assert.ok(f[2].content.includes('onsubmit'))});
test('nexus game + unreal package',()=>{
 const f=generateFiles('gioco Nexus Unreal Blender MetaHuman','plan');const names=f.map(x=>x.name);
 assert.ok(f.find(x=>x.name==='app.js').content.includes('keys.w'));assert.ok(f.find(x=>x.name==='index.html').content.includes('id="chat"'));
 for(const n of ['unreal/NexusAurelia.uproject','blender/build_nexus.py','metahuman/README.md','substance/materials.json','houdini/build_effects.py'])assert.ok(names.includes(n),n);
 assert.ok(unrealFiles().length>=9);
});
test('UI originale foto padrone + selftest',()=>{
 const ui=fs.readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
 for(const s of ['CODEX','LIVE DEV SYNCED','WORKSPACE','>Chat<','>Code<','Live Preview','Run/Deploy','Code Diff','Chiedi a Codex','Applica Modifiche','Preview Fullscreen','Esegui Test','>Deploy<','requestFullscreen','/api/selftest','/api/codex','/api/health'])assert.ok(ui.includes(s),s);
 const st=selfTest();assert.equal(st.ok,true,JSON.stringify(st.tests));assert.ok(st.tests.length>=7);
});
test('GTA prompt -> open-world originale professionale',()=>{
 const f=generateFiles('crea GTA 6 professionale','API OK reali: Nemotron');
 const names=f.map(x=>x.name),js=f.find(x=>x.name==='app.js').content,html=f.find(x=>x.name==='index.html').content;
 assert.ok(html.includes('NEON HARBOR'));assert.ok(!html.includes('GTA'));
 for(const s of ['minimap','toggleCar','missions','addWanted','makePerson','hair','shoes','animatePerson','hqAgents','streetLights','audioBtn','dayT','ACESFilmicToneMapping'])assert.ok(js.includes(s),s);
 for(const n of ['unreal/NexusAurelia.uproject','blender/build_nexus.py','metahuman/README.md','substance/materials.json','houdini/build_effects.py'])assert.ok(names.includes(n),n);
 assert.ok(f.find(x=>x.name==='README.md').content.includes('NON e GTA'));
 for(const x of ['fallback2D',"typeof THREE==='undefined'",'toneMappingExposure=1.38','cdn.jsdelivr.net','unpkg.com'])assert.ok(js.includes(x)||html.includes(x),x);
 assert.ok(f.find(x=>x.name==='style.css').content.includes('linear-gradient(#8ec9e8'));
 const ui=fs.readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
 assert.ok(ui.includes('Tutte le API (26)')&&!ui.includes('/18'));
});
