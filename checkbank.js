// Bank guard: run before every push. Frozen stages must resolve, no duplicate questions, no question used twice.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const vc=new VirtualConsole();
const w=new JSDOM(fs.readFileSync(process.argv[2]||'index.html','utf8'),{runScripts:'dangerously',url:'https://x.test/',virtualConsole:vc}).window;
setTimeout(()=>{const r=w.eval(`(()=>{
 const bad=SCHEDULE.slice(0,FROZEN.length).filter(d=>d.round.some(q=>!q)||!d.rider).length;
 const all=[...TEXT,...MAPQS].map(q=>norm(q.q));const dupQ=all.filter((q,i)=>all.indexOf(q)!==i);
 const seen=SCHEDULE.flatMap(d=>d.round.map(q=>q.q));const twice=seen.filter((q,i)=>seen.indexOf(q)!==i);
 const thin=TEXT.filter(q=>q.a.length<3).map(q=>q.q);
 const openEnded=[...TEXT,...MAPQS].filter(q=>/since \d{4}|onwards|to date|so far/i.test(q.q)).map(q=>q.q);
 return {stages:SCHEDULE.length,frozen:FROZEN.length,unresolved:bad,duplicateQuestions:dupQ,usedTwice:twice,underThreeAnswers:thin,openEndedDates:openEnded}})()`);
 console.log(JSON.stringify(r));process.exit(r.unresolved||r.duplicateQuestions.length||r.usedTwice.length||r.underThreeAnswers.length||r.openEndedDates.length?1:0)},200);
