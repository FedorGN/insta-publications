const photos = {
  essay:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=90',
  trail:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400&q=90',
  book:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1400&q=90',
  quote:'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1400&q=90',
  split:'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1400&q=90',
  statement:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400&q=90',
  summit:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=90',
  expedition:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=90'
};
const samples={
  essay:{title:'Somewhere,\nfar from noise.',subtitle:'On learning to be still in places that make you feel small.',meta:'FRENCH ALPS · 45°55′N',number:'VOL. 01 — 2026'},
  trail:{title:'The long way\nis the good way.',subtitle:'18 kilometres · 1,420 m elevation · a reminder to keep moving.',meta:'DOLOMITES, ITALY',number:'TRAIL 023 — 2026'},
  book:{title:'The stories\nwe carry.',subtitle:'Jack London’s The Star Rover — a luminous meditation on freedom, resilience, and the reach of the human spirit.',meta:'JACK LONDON · THE STAR ROVER',number:'BOOK NOTES / 004'},
  quote:{title:'There is beauty\nin taking\nthe slower road.',subtitle:'A small note to remember what matters.',meta:'NOTES TO SELF',number:'ISSUE 012'},
  split:{title:'Into the\nopen air.',subtitle:'Notes from a place measured in horizons, weather, and time.',meta:'NORTHERN RIDGE · 58°35′N',number:'FIELD JOURNAL — 2026'},
  statement:{title:'Stay curious.',subtitle:'The places that change us rarely announce themselves at first.',meta:'NOTES FROM THE ROAD',number:'VOL. 02 — 2026'},
  summit:{title:'Earn the view.',subtitle:'One last climb. One wide-open horizon. All worth the effort.',meta:'HIGH CAMP · 3,840 M',number:'SUMMIT LOG / 007',summitLabel:'07  /  SUMMIT LOG'},
  expedition:{title:'Beyond the\nlast switchback.',subtitle:'A field record of rough weather, steady legs, and the long route home.',meta:'NORTH FORK · 46°51′N',number:'EXPEDITION 008 · 2026'}
};
const $=s=>document.querySelector(s);
const fields=['title','subtitle','meta','number'];
let current='essay'; let bgOverrides={};
const photoFraming={};
const subtitleSizes={essay:35,trail:35,book:35,quote:35,split:35,statement:35,summit:35,expedition:35};
const titleSizes={essay:87,trail:72,book:74,quote:82,split:72,statement:78,summit:88,expedition:96};
const metaSizes={essay:22,trail:22,book:22,quote:22,split:22,statement:22,summit:22,expedition:22};
const compositionMarkers={essay:'01  /  PHOTO ESSAY',trail:'02  /  TRAIL LOG',book:'03  /  BOOK NOTES',quote:'04  /  QUIET QUOTE',split:'05  /  FIELD SPREAD',statement:'06  /  FRAMED STATEMENT',expedition:'08  /  EXPEDITION INDEX'};
const headlineFonts={
  barlow:"'Barlow Condensed',Impact,sans-serif",
  oswald:"'Oswald','Arial Narrow',sans-serif"
};

const artboard=$('#artboard');
function getPhotoFraming(){return photoFraming[current]||(photoFraming[current]={zoom:1,x:0,y:0});}
function syncPhotoControls(){const framing=getPhotoFraming();$('#photoZoomInput').value=framing.zoom;$('#photoZoomValue').value=Math.round(framing.zoom*100)+'%';}
function applyPhotoFraming(){
 const image=$('#photoBg');
 const framing=getPhotoFraming();
 const zoom=Number(framing.zoom)||1;
 let maxX=0,maxY=0;
 if(image.naturalWidth&&image.naturalHeight){
   const coverScale=Math.max(1080/image.naturalWidth,1350/image.naturalHeight);
   maxX=Math.max(0,(image.naturalWidth*coverScale*zoom-1080)/2);
   maxY=Math.max(0,(image.naturalHeight*coverScale*zoom-1350)/2);
 }
 framing.x=Math.max(-maxX,Math.min(maxX,framing.x));
 framing.y=Math.max(-maxY,Math.min(maxY,framing.y));
 image.style.transform=`translate3d(${framing.x}px,${framing.y}px,0) scale(${zoom})`;
 syncPhotoControls();
}
function setHeadlineFont(){ document.documentElement.style.setProperty('--font-headline',headlineFonts[$('#fontInput').value]||headlineFonts.barlow); updatePreview(); }
$('#fontInput').addEventListener('change',setHeadlineFont);
function fitExpeditionLayout(){
 const layout=artboard.querySelector('.layout-block');
 const content=artboard.querySelector('.expedition-content');
 if(current!=='expedition'){content.style.removeProperty('--expedition-fit');return;}
 content.style.setProperty('--expedition-fit','1');
 const layoutStyle=getComputedStyle(layout);
 const insetTop=parseFloat(layoutStyle.top)||0;
 const insetBottom=parseFloat(layoutStyle.bottom)||0;
 const marker=$('#compositionMarkerPreview');
 const markerHeight=marker.hidden?0:marker.offsetHeight;
 const markerGap=parseFloat(layoutStyle.getPropertyValue('--expedition-marker-gap'))||0;
 const available=artboard.clientHeight-insetTop-insetBottom-markerHeight-markerGap;
 const style=getComputedStyle(content);
 const children=[...content.children].filter(child=>!child.hidden&&getComputedStyle(child).display!=='none');
 const gap=parseFloat(style.rowGap)||0;
 const contentHeight=children.reduce((height,child)=>{
   const childStyle=getComputedStyle(child);
   return height+child.offsetHeight+(parseFloat(childStyle.marginTop)||0)+(parseFloat(childStyle.marginBottom)||0);
 },gap*Math.max(0,children.length-1));
 const scale=contentHeight>available?available/contentHeight:1;
 content.style.setProperty('--expedition-fit',String(scale));
}
function updatePreview(){
 const compositionMarker=$('#compositionMarkerInput').value.trim();
 $('#compositionMarkerPreview').textContent=compositionMarker;
 const markerAtTop=['essay','trail','book'].includes(current);
 const topMarker=$('#topCompositionMarker');
 topMarker.textContent=compositionMarker;
 topMarker.hidden=!markerAtTop||!compositionMarker;
 $('#compositionMarkerPreview').hidden=!compositionMarkers[current]||!compositionMarker||markerAtTop;
 $('#compositionMarkerField').hidden=!compositionMarkers[current];
 $('#compositionMarkerSizeField').hidden=false;
 const compositionMarkerSize=Number($('#compositionMarkerSizeInput').value);
 if(Number.isFinite(compositionMarkerSize)&&compositionMarkerSize>=8&&compositionMarkerSize<=32){
   $('#compositionMarkerPreview').style.fontSize=compositionMarkerSize+'px';
   topMarker.style.fontSize=compositionMarkerSize+'px';
   $('#summitMarkerPreview').style.fontSize=compositionMarkerSize+'px';
 }
 const summitLabel=$('#summitLabelInput').value.trim();
 $('#summitMarkerPreview').textContent=summitLabel;
 $('#summitMarkerPreview').hidden=current!=='summit'||!summitLabel;
 $('#summitLabelField').hidden=current!=='summit';
 $('#titlePreview').textContent=$('#titleInput').value;
 const titleSize=Number($('#titleSizeInput').value);
 if(Number.isFinite(titleSize)&&titleSize>=24&&titleSize<=180) $('#titlePreview').style.fontSize=titleSize+'px';
 const subtitle=$('#subtitlePreview');
 subtitle.textContent=$('#subtitleInput').value;
 const subtitleSize=Number($('#subtitleSizeInput').value);
 if(Number.isFinite(subtitleSize)&&subtitleSize>=12&&subtitleSize<=64) subtitle.style.fontSize=subtitleSize+'px';
 $('#metaPreview').textContent=$('#metaInput').value;
 $('#editionPreview').textContent=$('#numberInput').value;
 const metaRow=$('#metaRow');
 const metaSize=Number($('#metaSizeInput').value);
 if(Number.isFinite(metaSize)&&metaSize>=10&&metaSize<=48) metaRow.style.fontSize=metaSize+'px';
 metaRow.hidden=!$('#metaLineToggle').checked;
 metaRow.style.display=metaRow.hidden?'none':'';
 let url=bgOverrides[current]||photos[current];
 const gradientToggle=$('#backgroundGradientToggle');
 const gradientEnabled=gradientToggle ? gradientToggle.checked : true;
 $('#artboard').classList.toggle('gradient-disabled',!gradientEnabled);
 const photoBg=$('#photoBg');
 if(photoBg.src!==new URL(url,document.baseURI).href){photoBg.src=url;}
 applyPhotoFraming();
 const textShadowToggle=$('#textShadowToggle');
 const textShadowEnabled=textShadowToggle ? textShadowToggle.checked : false;
 $('#artboard').classList.toggle('text-shadow-enabled',textShadowEnabled);
 $('#artboard').classList.toggle('title-accent-hidden',!$('#titleAccentToggle').checked);
 fitExpeditionLayout();
}
function setTemplate(name){current=name;artboard.className='artboard template-'+name;document.querySelectorAll('[data-template]').forEach(b=>b.classList.toggle('active',b.dataset.template===name));const s=samples[name];fields.forEach(f=>$('#'+f+'Input').value=s[f]);$('#compositionMarkerInput').value=compositionMarkers[name]||'';$('#summitLabelInput').value=s.summitLabel||'';$('#titleSizeInput').value=titleSizes[name];$('#subtitleSizeInput').value=subtitleSizes[name];$('#metaSizeInput').value=metaSizes[name];$('#photoUrlInput').value='';updatePreview();}
document.querySelectorAll('[data-template]').forEach(b=>b.addEventListener('click',()=>setTemplate(b.dataset.template)));
fields.forEach(f=>$('#'+f+'Input').addEventListener('input',updatePreview));
$('#compositionMarkerInput').addEventListener('input',updatePreview);
$('#compositionMarkerSizeInput').addEventListener('input',updatePreview);
$('#summitLabelInput').addEventListener('input',updatePreview);
$('#subtitleSizeInput').addEventListener('input',updatePreview);
$('#titleSizeInput').addEventListener('input',updatePreview);
$('#metaSizeInput').addEventListener('input',updatePreview);
$('#metaLineToggle').addEventListener('change',updatePreview);
$('#textShadowToggle').addEventListener('change',updatePreview);
$('#titleAccentToggle').addEventListener('change',updatePreview);
$('#backgroundGradientToggle').addEventListener('change',updatePreview);
$('#photoZoomInput').addEventListener('input',e=>{getPhotoFraming().zoom=Number(e.target.value);applyPhotoFraming();});
$('#resetPhotoPositionBtn').addEventListener('click',()=>{photoFraming[current]={zoom:1,x:0,y:0};applyPhotoFraming();});
$('#photoInput').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;bgOverrides[current]=URL.createObjectURL(file);photoFraming[current]={zoom:1,x:0,y:0};updatePreview();});
$('#photoUrlInput').addEventListener('change',e=>{if(e.target.value.trim()){bgOverrides[current]=e.target.value.trim();photoFraming[current]={zoom:1,x:0,y:0};updatePreview();}});
$('#resetBtn').addEventListener('click',()=>{delete bgOverrides[current];photoFraming[current]={zoom:1,x:0,y:0};setTemplate(current);});
let photoDrag=null;
artboard.addEventListener('pointerdown',e=>{if(e.button!==0)return;photoDrag={pointerId:e.pointerId,x:e.clientX,y:e.clientY};artboard.classList.add('is-dragging');artboard.setPointerCapture(e.pointerId);e.preventDefault();});
artboard.addEventListener('pointermove',e=>{if(!photoDrag||photoDrag.pointerId!==e.pointerId)return;const rect=artboard.getBoundingClientRect();const scale=rect.width/1080;const framing=getPhotoFraming();framing.x+=(e.clientX-photoDrag.x)/scale;framing.y+=(e.clientY-photoDrag.y)/scale;photoDrag.x=e.clientX;photoDrag.y=e.clientY;applyPhotoFraming();});
function stopPhotoDrag(e){if(!photoDrag||photoDrag.pointerId!==e.pointerId)return;photoDrag=null;artboard.classList.remove('is-dragging');if(artboard.hasPointerCapture(e.pointerId))artboard.releasePointerCapture(e.pointerId);}
artboard.addEventListener('pointerup',stopPhotoDrag);artboard.addEventListener('pointercancel',stopPhotoDrag);
$('#photoBg').addEventListener('load',applyPhotoFraming);
function scale(){const rect=$('.artboard-scale').getBoundingClientRect();artboard.style.setProperty('--preview-scale',rect.width/1080);fitExpeditionLayout();}
window.addEventListener('resize',scale);if('ResizeObserver' in window)new ResizeObserver(scale).observe($('.artboard-scale'));
// Export uses html-to-image loaded on demand. Remote photos must allow CORS.
function loadHtmlToImage(){
 const sources=[
   'https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js',
   'https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.min.js'
 ];
 return sources.reduce((attempt,src)=>attempt.catch(()=>new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=src;
   script.onload=()=>window.htmlToImage?resolve():reject(new Error(`The export library loaded from ${src} but did not initialize.`));
   script.onerror=()=>reject(new Error(`Could not load the export library from ${src}. Check your internet connection and open the editor through its local web server rather than a file:// URL.`));
   document.head.appendChild(script);
 })),Promise.reject()).catch(error=>{throw new Error(`Could not load the PNG export library. ${error.message}`);});
}
function describeExportError(error){
 if(error instanceof Event){
   const target=error.target;
   if(target instanceof HTMLImageElement){
     const source=target.currentSrc||target.src;
     if(source===location.href&&location.protocol==='file:')return 'The browser could not render the preview from a file:// page. Start the editor with npm run dev and open its localhost address before exporting.';
     return `The browser could not read an image while rendering${source?` (${source})`:''}. The photo host may block canvas export; upload the image from your device or use a same-origin image.`;
   }
   if(target instanceof HTMLScriptElement)return `The export library failed to load from ${target.src}. Check your internet connection.`;
   return `The browser reported a ${error.type||'resource'} loading error${target?.tagName?` on ${target.tagName.toLowerCase()}`:''}. Try uploading a local photo and exporting again.`;
 }
 if(error instanceof Error)return error.message;
 if(typeof error==='string')return error;
 try{return JSON.stringify(error)||'Unknown export error';}catch{return 'Unknown export error';}
}
async function inlineGoogleFontStylesheets(){
 const links=[...document.querySelectorAll('link[rel="stylesheet"][href^="https://fonts.googleapis.com/"]')];
 await Promise.all(links.map(async link=>{
   const response=await fetch(link.href,{mode:'cors'});
   if(!response.ok)throw new Error(`Could not load the typeface stylesheet (${response.status}).`);
   const style=document.createElement('style');
   style.dataset.exportFonts='true';
   style.textContent=await response.text();
   link.replaceWith(style);
 }));
}
async function waitForArtboardAssets(){
 const textNodes=[...artboard.querySelectorAll('.hero-title,.subtitle,.meta-row,.composition-marker,.summit-marker,.top-composition-marker')];
 await Promise.all(textNodes.map(node=>{
   const style=getComputedStyle(node);
   return document.fonts.load(`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,node.textContent||' ');
 }));
 await document.fonts.ready;
 const image=$('#photoBg');
 if(!image.complete)await new Promise((resolve,reject)=>{
   image.addEventListener('load',resolve,{once:true});
   image.addEventListener('error',()=>reject(new Error('The background photo did not finish loading.')), {once:true});
 });
 if(!image.naturalWidth)throw new Error('The background photo did not load successfully.');
 if(image.decode)await image.decode();
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
}
$('#exportBtn').addEventListener('click',async()=>{
 const btn=$('#exportBtn');const label=btn.textContent;btn.textContent='Rendering…';btn.disabled=true;
 const oldTransform=artboard.style.transform;
 const oldWidth=artboard.style.width;
 const oldHeight=artboard.style.height;
 try{
   await inlineGoogleFontStylesheets();
   if(!window.htmlToImage)await loadHtmlToImage();
  await waitForArtboardAssets();
   artboard.style.transform='none';
  artboard.style.width='1080px';
  artboard.style.height='1350px';
  const fontEmbedCSS=await window.htmlToImage.getFontEmbedCSS(artboard);
  const data=await window.htmlToImage.toPng(artboard,{pixelRatio:1,width:1080,height:1350,skipAutoScale:true,fontEmbedCSS});
   const a=document.createElement('a');a.href=data;a.download=`fieldnotes-${current}.png`;a.click();
 }catch(e){
   const reason=describeExportError(e);
   alert(`PNG export failed. ${reason}\n\nIf this is a remote-photo CORS error, upload the photo from your device and try again. For offline use, run the included Playwright exporter.`);
 }finally{artboard.style.transform=oldTransform;artboard.style.width=oldWidth;artboard.style.height=oldHeight;btn.disabled=false;btn.textContent=label;}
});
setHeadlineFont();setTemplate('essay');scale();
