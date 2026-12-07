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
 const viewport = await page.evaluate(async()=>{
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
  // Place the artboard at the page origin, outside the editor's clipped preview.
  document.body.append(el);
  document.querySelector('.app-shell').style.display='none';
  el.style.transform='none';
  return { width: el.clientWidth, height: el.clientHeight };
 });
 await page.setViewportSize(viewport);
 await mkdir('output',{recursive:true});
 const out=resolve(`output/fieldnotes-${layout}.png`);
 await page.locator('#artboard').screenshot({path:out,animations:'disabled',scale:'css'});
 console.log(out);
} finally { await browser.close(); }
