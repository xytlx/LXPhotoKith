'use strict';
// Run against the shipped file with Playwright provided separately.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const target=path.resolve(process.argv[2] || path.join(__dirname,'..','LXPhotoKith.html'));
const channel=process.argv[3] || 'msedge';
const url=pathToFileURL(target).href;
const out=process.argv[4];
const check=async()=>{
  assert.ok(fs.existsSync(target),'Missing offline application');
  const browser=await chromium.launch({channel});
  try{
    const context=await browser.newContext({locale:'zh-CN',offline:true,viewport:{width:1440,height:900}});
    const page=await context.newPage(), errors=[], network=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url())) network.push(r.url())});
    const el=s=>page.locator(s), click=s=>el(s).click(), lang=()=>el('html').getAttribute('lang');
    const shot=async name=>{if(out) await page.screenshot({path:path.join(out,name+'.png'),fullPage:true})};
    const ready=async()=>{await el('[data-set]').first().waitFor();await el('#mainPhoto').waitFor()};
    const load=async list=>page.evaluate(async list=>{
      const dt=new DataTransfer();
      for(const [path,body] of list){
        const f=new File([body],path.split('/').pop());
        Object.defineProperty(f,'webkitRelativePath',{value:path});
        dt.items.add(f);
      }
      const picker=document.querySelector('#picker');
      picker.files=dt.files;
      picker.dispatchEvent(new Event('change',{bubbles:true}));
    },list);
    await page.goto(url); await ready();
    assert.equal(await lang(),'en');
    assert.ok(await el('.review').evaluate(e=>e.scrollHeight<=e.clientHeight),'Sample controls must fit the inspector');
    for(const [width,height] of [[1366,768],[1024,768],[680,430],[1440,900]]){
      await page.setViewportSize({width,height});
      assert.ok(await el('#mainPhoto').evaluate(e=>e.clientWidth>160),'Preview missing at '+width);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    await page.waitForFunction(()=>document.querySelectorAll('.mini img').length===6);
    await shot('en');
    for(const factor of [1.25,1.5,2]){
      await page.evaluate(n=>document.body.style.zoom=n,factor);
      assert.ok(await el('#mainPhoto').evaluate(e=>e.clientWidth>120),'Preview at CSS zoom '+factor);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow with zoom '+factor);
    }
    await page.evaluate(()=>document.body.style.zoom=1);
    await click('#zh'); await ready();assert.equal(await lang(),'zh-CN');
    await shot('zh');
    await click('#nextPending');
    assert.match(await el('.meta b').innerText(),/Blue_Ridge/);
    await click('#prev');await click('#clearChoice');
    assert.equal(await el('.choice[aria-pressed=true]').count(),0);
    await click('#undo');assert.equal(await el('.choice[aria-pressed=true]').count(),1);
    await page.reload();await ready();assert.equal(await lang(),'zh-CN');
    await click('#en');
    await click('#zoom');await page.keyboard.press('Escape');
    await click('#find');await el('#search').fill('nonesuch');await el('#showAll').waitFor();
    assert.equal(await el('#undo').count(),1,'Undo must remain available when filtering leaves no matches');
    await click('#showAll');
    await click('#help'); await page.keyboard.press('Escape');
    assert.equal(await el('dialog[open]').count(),0);
    const base=[],extra=[];
    for(let i=0;i<20;i++){
      base.push(['A/旅行/'+i+'.JPG','P'+i],['A/旅行/'+i+'.xmp','XMP']);
      extra.push(['=B/'+i+'.jpg','P'+i]);
    }
    await load(base);
    await el('#empty').waitFor();
    await load(extra);
    await el('[data-keep]').first().waitFor();
    assert.match(await el('#workspace').innerText(),/0\.xmp/i);
    assert.equal(await el('[data-keep][aria-pressed=true]').count(),0);
    await el('[data-keep]').last().focus(); await page.keyboard.press('Enter');
    await click('#zh');
    assert.equal(await el('[data-keep][aria-pressed=true]').count(),1);
    assert.match(await el('#impact').innerText(),/A\/旅行/);
    await click('#export');
    assert.equal(await el('#lossSummary').count(),1,'Export needs the folder summary');
    assert.match(await el('#lossSummary').innerText(),/A\/旅行/);
    assert.match(await el('#lossSummary').innerText(),/1 张/);
    await shot('export-zh');
    const download=page.waitForEvent('download');
    await click('#save');
    const csv=fs.readFileSync(await (await download).path(),'utf8');
    assert.ok(csv.includes('0.xmp')&&csv.includes("'=B/")&&csv.includes('19.xmp')&&csv.includes('保留'));
    await click('#undo');
    assert.equal(await el('[data-keep][aria-pressed=true]').count(),0);
    await click('#en');
    await load([['C/<svg onload=alert(1)>.JPG','P0'],['C/<svg onload=alert(1)>.xmp','note']]);
    await page.waitForFunction(()=>!running);
    assert.equal(await el('.choice svg[onload]').count(),0);
    assert.match(await el('.review').innerText(),/<svg onload/);
    await page.setViewportSize({width:680,height:430});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await page.evaluate(()=>localStorage.setItem('lxphotokith.lang','invalid'));
    await page.reload();await ready();assert.equal(await lang(),'en');
    await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}}));
    await page.reload();await ready();await click('#zh');assert.equal(await lang(),'zh-CN');
    assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
    console.log(channel,browser.version(),'PASS offline sample, keyboard, 20 sets, export, languages, storage, undo and narrow viewport');
  }finally{await browser.close()}
};
check().catch(e=>{console.error(e);process.exitCode=1});
