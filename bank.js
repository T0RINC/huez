const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const vc=new VirtualConsole();
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{runScripts:'dangerously',url:'https://x.test/',virtualConsole:vc}).window;
setTimeout(()=>{
const rows=w.eval(`(()=>{const out=[];SCHEDULE.forEach((d,n)=>{(n>=4?[...d.round.filter(q=>!q.map),...d.round.filter(q=>q.map)]:d.round).forEach(q=>{
const type=q.map?(q.countries?'Map: any country':'Map: place'):(q.sponsor?'Sponsor':'Prompt');
const ans=q.a?q.a.slice().sort((x,y)=>x.p-y.p).map(a=>a.n+(a.s?' †':'')+' ('+a.p+')').join('; '):q.countries?Object.entries(q.countries).map(([c,p])=>c+' ('+p+')').join('; '):q.name;
const al=q.a?q.a.filter(a=>a.al&&a.al.length).map(a=>a.n+': '+a.al.join(', ')).join(' | '):(q.ll?q.ll.join(', '):'');
out.push([n+1,type,q.map?MAPNAME[q.map]:'',q.q,ans,al])});
out.push([n+1,'Mystery rider','',d.rider.name,d.rider.clues.join(' / '),d.rider.al.join(', ')])});return out})()`);
fs.writeFileSync('bank.json',JSON.stringify(rows));console.log(rows.length);process.exit(0)},200);
