const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
new Function(src);
new Function('assert',src.split('const $=')[0]+String.raw`
const p=find('けーしー'),q=find('バリヤード');
assert.equal(p.i,63);
const chansey=find('ラッキー'),blissey=find('ハピナス');
assert.equal(rivals(chansey,50)[0],blissey);
assert(!pool(chansey,50).includes(blissey));
assert(!rivals(chansey,50,[blissey]).includes(blissey));
assert.deepEqual(rivals(p,50).slice(0,3).map(x=>x.i),[64,65,122]);
assert.deepEqual(rivals(find('イーブイ'),50).slice(0,5).map(x=>x.i),[134,135,136,196,197]);
assert(!rivals(find('ハクリュー'),54).includes(find('カイリュー')));
assert.equal(rivals(find('ハクリュー'),55)[0],find('カイリュー'));
const shell=find('シェルダー'),water=pool(shell,50).filter(v=>v.type===shell.type);
assert.deepEqual(rivals(shell,50,[],'dex','all').slice(0,4).map(x=>x.i),[91,1,2,3]);
const practical=[...unique(shell,water,50,4,'usage')];
assert.deepEqual(practical.slice(0,2),[['selfdestruct'],['explosion']]);
assert.equal(practical.length,72);
function byEvidence(a,b){
 const missing=x=>x.filter(m=>!popularity(m)).length;
 const group=missing(a)-missing(b)||a.length-b.length;
 if(group)return group;
 for(let i=0;i<a.length;i++){const diff=usageOrder(a[i],b[i]);if(diff)return diff}
 return 0
}
const expected=[...unique(shell,water,50,4)].map(a=>a.sort(usageOrder)).sort(byEvidence);
assert.deepEqual(practical,expected);
assert.equal(strongest([]),'');
for(const x of P){
 const moves=x.m.filter(regular);
 if(moves.length)assert.equal(M[strongest(moves)][2],Math.max(...moves.map(m=>M[m][2])));
}

function canonical(sets){return sets.map(a=>a.slice().sort().join(',')).sort()}
assert.deepEqual(canonical(practical),canonical([...unique(shell,water,50,4)]));
for(const [id,l] of [[63,50],[90,55],[120,50],[133,50],[25,55]]){
 const x=find(String(id)),r=pool(x,l,[],true,false);
 assert.deepEqual(canonical([...unique(x,r,l,4,'usage')]),canonical([...unique(x,r,l,4)]))
}
const dual=find('フシギダネ');
const scopes=typeScopes(dual,pool(dual,50));
assert.deepEqual(scopes.map(g=>g.members.length),[6,48,7,7,10,18]);
const group=scopes[1].members;
assert.equal(typeScopes(dual,pool(dual,50,[group[0]]))[1].members.length,47);
for(const a of unique(dual,group,50,4,'usage')){
 assert(legal(dual,a,50)&&!group.some(q=>legal(q,a,50)));
 for(const m of a)assert(group.some(q=>legal(q,a.filter(t=>t!==m),50)))
}
for(const [id,before,after] of [[2,0,23],[64,63,57]]){
 const x=P[id-1];
 for(const flag of [false,true]){
  const R=moveScopes(x,pool(x,50),pool(x,50,[],false),flag)[0].members;
  assert.equal([...unique(x,R,50,4,'usage')].length,flag?after:before)
 }
}
assert.equal(P.length,251);
assert.equal(P.filter(x=>x.l<=55).length,246);
assert.deepEqual(pool(p,50,[],false).filter(x=>superior(p,x,50)).map(x=>x.i),[64,65]);
assert.deepEqual(p.m.filter(m=>!q.set.has(m)).sort(),['raindance','triattack']);
assert.equal(legal(p,['encore','triattack'],55),false);
assert.equal(legal(find('カイリュー'),['surf'],50),false);
assert.equal(P.filter(x=>x.anc.includes(133)).length,5);
const S=pool(p,50).filter(x=>x.type===p.type);
assert.equal(rank(p,S)[0],q);
assert.deepEqual([...unique(p,S,50,4)].map(b=>b.sort().join()).sort(),['encore,raindance','raindance,thief','thief,triattack']);
assert.equal(stats(find('ピカチュウ'),50,true)[3],202);
assert.equal(stats(find('ガラガラ'),50,true)[1],262);
assert.equal(stats(find('メタモン'),50,true)[2],148);
assert.deepEqual(damage(p,find('ドククラゲ'),'psychic',50,50,false),{min:97,max:114,hp:186,ko:2,fast:2});
assert.equal(damage(q,find('ドククラゲ'),'psychic',50,50,false).ko,3);
assert.equal(Object.values(sightings).reduce((a,b)=>a+b,0),600);
assert.equal(Object.keys(types).length,17);
assert.equal(sex(chansey),'メスのみ');
assert.equal(sex(find(132)),'性別不明');
assert.equal(sex(find(128)),'オスのみ');
assert.match(sexAttack(find(1),50),/メス 86（個体値1）/);
assert.equal(superior(find(14),find(15),50),false);
assert(superiority(find(14),find(15),50,'strict'));
assert(!superiority(find(14),{...find(15),i:132},50,'effective'));
assert.deepEqual(substituteSet(find(71),['moonlight','gigadrain'],50),['synthesis','gigadrain']);
assert.equal(substituteSet(find(71),['moonlight','synthesis'],50),null);
assert.equal(fixedHits(find(94),'Fighting',50,50),Infinity);
assert.equal(fixedHits(chansey,'Ghost',50,50),Infinity);
assert.equal(fixedHits(chansey,'Fighting',50,50),7);
assert.equal(seedGain(find(1),find(1),50,50),0);
assert.equal(seedGain(find(1),chansey,50,50),44);
assert.equal(splitHP(50,201,200),125);
assert.equal(splitHP(50,356,160),160);
assert.equal(bulk(find(94),'Normal',50),Infinity);
assert(eff(find(90),'Fire')<eff(find(31),'Fire'));
assert(bulk(find(90),'Fire',50)<bulk(find(31),'Fire',50));
assert.equal(damage(find(6),find(90),'flamethrower',50,50,false).ko,3);
assert.equal(damage(find(6),find(31),'flamethrower',50,50,false).ko,4);
assert.equal(offense(find(143),50).Normal.m,'selfdestruct');
assert(!limits[offense(find(143),50,false,true).Normal.m]);
for(const group of roles)for(const m of group.ids)assert(M[m]);
for(let l=50;l<=55;l++){
 const quag=find('ヌオー');
 assert.deepEqual(rivals(quag,l).slice(0,5).map(x=>x.i),[184,9,62,199,222]);
 assert.equal(rivals(quag,l,[],'similar','all')[0].i,194);
 assert.equal(rivals(quag,l,[find(184)])[0].i,9);
 assert(!rivals(quag,l,[],'similar','only').includes(find(194)));
}
assert.equal(rivals(p,50,[],'similar','only')[0].i,65);
assert(!isFinal(find('ハクリュー')));
assert(isFinal(find('ヤミカラス')));
assert.equal(rivals(shell,50,[],'dex')[1].i,3);
let checked=0,sets=0;
for(const x of P){
 assert.equal(P[x.i-1],x);
 assert.equal(find(x.n),x);
 assert(!x.m.some(m=>['fissure','horndrill','guillotine'].includes(m)||!M[m][0]));
 for(const l of [50,51,52,53,54,55]){
  if(x.l>l)continue;
  const R=pool(x,l);
  const all=pool(x,l,[],false),on=moveScopes(x,R,all,true);
  const finals=moveScopes(x,R,all,false,true);
  const preferred=rivals(x,l,[],'dex');
  const family=all.filter(v=>v.anc.includes(x.i)),rest=all.filter(v=>!family.includes(v));
  assert.deepEqual(preferred,[...family,...rest.filter(isFinal),...rest.filter(v=>!isFinal(v))]);
  assert.deepEqual(rivals(x,l,[],'dex','only'),preferred.filter(isFinal));
  for(const [i,g] of moveScopes(x,R,all,false).entries()){
   assert.deepEqual(finals[i].members,g.members.filter(isFinal));
   assert.equal(g.id,on[i].id);
   assert.deepEqual(on[i].members,g.members.filter(v=>!x.anc.includes(v.i)));
  }
  const [exact,shared,...parts]=typeScopes(x,R);
  assert.deepEqual(exact.members,R.filter(q=>q.type===x.type));
  assert.deepEqual(shared.members,R.filter(q=>x.t.some(t=>q.t.includes(t))));
  assert.deepEqual([exact,...parts].flatMap(g=>g.members.map(q=>q.i)).sort((a,b)=>a-b),shared.members.map(q=>q.i));
  assert.equal(new Set(shared.members).size,shared.members.length);
  assert(R.every(v=>v.l<=l&&!v.anc.includes(x.i)));
  for(const [a,h] of x.r)if(a.every(m=>x.set.has(m))&&h>l)assert(!legal(x,a,l));
  for(const v of R.filter(v=>superior(x,v,l)))assert(covers(x,v,l));
  assert([-1,0,2,4,8,12,16].includes(femaleDV[x.i]));
  const [hp,atk,def,spa,spd,spe]=stats(x,l);
  assert.deepEqual(profile(x,l),[atk,spa,spe,hp*def,hp*spd]);
  for(const t of Object.keys(types))assert(bulk(x,t,l)>0);
  for(const v of R.filter(v=>superiority(x,v,l,'effective'))){
   assert(covers(x,v,l)&&v.type===x.type&&femaleDV[v.i]===femaleDV[x.i]);
   const other=profile(v,l);
   assert(profile(x,l).every((n,i)=>n<=other[i]));
   assert.equal(superiority(x,v,l,'strict'),profile(x,l).every((n,i)=>n<other[i]));
  }
  checked++;
  if(l!==Math.max(x.l,50))continue;
  const same=R.filter(v=>v.type===x.type),U=same.length?same:R;
  let n=0;
  for(const a of unique(x,U,l,4,"usage")){
   assert(legal(x,a,l)&&!U.some(v=>legal(v,a,l)));
   for(const m of a)assert(U.some(v=>legal(v,a.filter(t=>t!==m),l)));
   sets++;if(++n===21)break
  }
  for(const m of x.m.filter(regular)){
   const d=damage(x,q,m,l,50,true);
   assert(d.min>=0&&d.max>=d.min)
  }
 }
}
console.log('PASS',checked,'species-level cases,',sets,'minimal sets')
`)(assert)
