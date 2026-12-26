'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');
const target = process.argv[2] || path.join(__dirname,'..','LXPhotoKith.html');
const html = fs.existsSync(target) ? fs.readFileSync(target,'utf8') : '';
const core = html.match(/<script id="engine">([\s\S]*?)<\/script>/)?.[1];
const api = core && vm.runInNewContext(core + '\n({scan, effect, protect, indexFiles, previewSize})');
const item = (path, content) => ({path, file:new Blob([content])});
const inspect = async entries => {
  assert.ok(api,'The standalone file must provide a testable comparison engine');
  return api.scan(entries);
};
const plain = value => JSON.parse(JSON.stringify(value));

test('identical bytes across names only, same size and changed tail rejected',async()=>{
  const bytes=new Uint8Array(2**20+7), other=bytes.slice();
  other[other.length-1]=2;
  const r=await inspect([item('A/img.jpg',bytes),item('B/img.jpg',other),item('C/New.PNG',bytes),
    item('D/new.jpg',other),item('A/photo.jpg',''), item('B/empty.png','')]);
  assert.deepEqual(plain(r.groups),[[0,2],[1,3]]);
  assert.deepEqual(plain(r.errors.map(e=>e.id)),[4,5]);
});
test('no read for unique sizes, bounded chunks and unreadable candidates',async()=>{
  let max=0,unique=0;
  const big={size:4*1024*1024+1,slice(a,b){max=Math.max(max,b-a);return new Blob([new Uint8Array(b-a)])}};
  const r=await inspect([{path:'A/file.ARW',file:big},{path:'B/file.nef',file:big},
    {path:'C/one.jpg',file:{size:3,slice(){unique++;throw Error()}}},
    {path:'Y/bad.jpg',file:{size:big.size,slice(){throw Error()}}}]);
  assert.equal(unique,0);
  assert.ok(max>0 && max<=1024*1024);
  assert.deepEqual(plain(r.groups),[[0,1]]);
  assert.equal(r.errors[0].id,3);
});
test('20 independent sets, one-sided attachments and unrelated names',async()=>{
  const entries=[];
  for(let i=0;i<20;i++){
    for(const loc of ['A','B']) entries.push(item(loc+'/img'+i+'.JPG','equal'+i));
    entries.push(item('A/img'+i+(i%2?'.xmp':'.jpg.XMP'),'note'),item('B/img'+i+'.json','note'));
  }
  entries.push(item('C/img1.xmp','other'),item('B/img1.JPG.bak','copy'),item('A/img0.CR3','raw'));
  const r=await inspect(entries);
  assert.equal(r.groups.length,20);
  const index=api.indexFiles(entries);
  for(let i=0;i<20;i++){
    const id=i*4;
    assert.deepEqual(plain(index[id].links),[id+2]);
    assert.ok(index[id+1].links.includes(id+3));
  }
  assert.equal(index[5].links.length,2);
});
test('directory impact distinguishes same folder and pending groups',async()=>{
  const entries=['A/sea.png','A/sea2.png','B/sub/sea.jpg','B/sub/sea.jpg.xmp'].map(x=>item(x,'same'));
  const {groups:[group]}=await inspect(entries);
  const index=api.indexFiles(entries);
  assert.deepEqual(plain(api.effect(index,group,null).lost),[]);
  assert.deepEqual(plain(api.effect(index,group,0).lost),['B/sub']);
  assert.deepEqual(plain(api.effect(index,group,0).links),[3]);
  assert.deepEqual(plain(api.effect(index,group,2).lost),['A']);
});
test('formula prefixes and embedded quotes are guarded in CSV',()=>{
  assert.ok(api);
  for(const risk of ['=1',' \t@command','-10','+SUM(A1)','\n=2','＝3']) assert.ok(api.protect(risk).startsWith('"\''));
  assert.equal(api.protect('花,"sky"'),'"花,""sky"""');
});
test('oversized or unrecognized previews fail closed',()=>{
  assert.ok(api);
  assert.equal(api.previewSize(new Uint8Array(20)),null);
  const h=new Uint8Array([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,4,0,0,0,3,0]);
  assert.deepEqual(plain(api.previewSize(h)),[1024,768]);
  h[16]=127;
  assert.equal(api.previewSize(h),null);
});

test('a difference outside every sample must be read before deciding',async()=>{
  const a=new Uint8Array(2000000), b=a.slice();
  b[1250000]=7;
  const result=await inspect([item('A/scene.jpg',a),item('B/scene.jpg',b),item('C/open.dng',a)]);
  assert.deepEqual(plain(result.groups),[[0,2]]);
});
test('a representative that disappears mid-scan does not suppress valid copies',async()=>{
  let calls=0;
  const entries=['A','B','C','D'].map(root=>item(root+'/file.png','same'));
  entries[0].file={size:4,slice(){if(++calls===3)throw Error('gone');return new Blob(['same'])}};
  const result=await inspect(entries);
  assert.deepEqual(plain(result.groups),[[1,2,3]]);
  assert.deepEqual(plain(result.errors),[{id:0,code:'unreadable'}]);
});
test('the intentional sample collision Aa / BB does not group distinct bytes',async()=>{
  const result=await inspect([item('A/1.jpg','Aa'),item('B/1.jpg','BB'),item('C/2.jpg','BB')]);
  assert.deepEqual(plain(result.groups),[[1,2]]);
});
