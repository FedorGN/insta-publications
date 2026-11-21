import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const layout = process.argv[2] || 'essay';
const base = process.env.FIELDNOTES_URL || 'http://localhost:5173';
const browser = await chromium.launch({ headless: true });
try {
 const page = await browser.newPage({ viewport:{width:1600,height:1600},deviceScaleFactor:1 });
 await page.goto(base,{waitUntil:'networkidle'});
 await page.locator(`[data-template="${layout}"]`).click();
 await page.evaluate(async()=>{
  const el=document.querySelector('#artboard');
  const image=document.querySelector('#photoBg');
  const textNodes=[...el.querySelectorAll('.hero-title,.subtitle,.meta-row,.composition-marker,.summit-marker,.top-composition-marker')];
  await Promise.all(textNodes.map(node=>{
   const style=getComputedStyle(node);
   return document.fonts.load(`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,node.textContent||' ');
  }));
  await document.fonts.ready;
  if(!image.complete)await new Promise((resolve,reject)=>{
   image.addEventListener('load',resolve,{once:true});
   image.addEventListener('error',()=>reject(new Error('The background photo did not load.')),{once:true});
  });
  if(!image.naturalWidth)throw new Error('The background photo did not load.');
  if(image.decode)await image.decode();
  el.style.transform='none';
  el.style.width='1080px';
  el.style.height='1350px';
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 });
 await mkdir('output',{recursive:true});
 const out=resolve(`output/fieldnotes-${layout}.png`);
 await page.locator('#artboard').screenshot({path:out,animations:'disabled'});
 console.log(out);
} finally { await browser.close(); }
