// Post-build gate. Use --report-only for a baseline, --strict to reject warnings too.
import { gzipSync } from 'node:zlib';
import { createServer } from 'node:http';
import { readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';
async function loadChromium() {
  const override = process.env.PLAYWRIGHT_MODULE;
  if (override) return (await import(override)).chromium;
  for (const name of ['playwright',
    '/home/franz/.local/share/agent-tools/node_modules/playwright/index.mjs']) {
    try { return (await import(name)).chromium; }
    catch (error) { if (error.code!=='ERR_MODULE_NOT_FOUND') throw error; }
  }
  throw Error('Install playwright and Chromium or set PLAYWRIGHT_MODULE to the Playwright module path.');
}
const chromium=await loadChromium();

const { values: args } = parseArgs({ options: {
  json: { type: 'string' }, md: { type: 'string' },
  strict: { type: 'boolean' }, 'report-only': { type: 'boolean' },
}});
if (args.strict && args['report-only']) throw Error('Choose either --strict or --report-only');
const dist = resolve(import.meta.dirname, '../dist');
const routes = ['en', 'es', 'pt'].flatMap(lang =>
  ['', 'science/', 'projects/', 'hackathon/', 'funding/', 'participate/', 'about/'].map(p => '/' + lang + '/' + p));
routes.push('/404.html');
const mobile = [[390,844], [360,800], [320,568], [430,932], [485,800]];
const desktop = [[1366,768], [1280,800], [1440,900]];
const mime = { html:'text/html; charset=utf-8', css:'text/css', js:'text/javascript',
  json:'application/json', svg:'image/svg+xml', webp:'image/webp', avif:'image/avif',
  jpg:'image/jpeg', jpeg:'image/jpeg', png:'image/png', gif:'image/gif', woff2:'font/woff2',
  woff:'font/woff', ico:'image/x-icon', pdf:'application/pdf', mp4:'video/mp4' };

function fileFor(path) {
  try {
    let file = resolve(dist, '.' + decodeURIComponent(path));
    if (file !== dist && !file.startsWith(dist + sep)) return;
    if (statSync(file).isDirectory()) file = resolve(file, 'index.html');
    if (statSync(file).isFile()) return file;
  } catch { return; }
}
const server = createServer((req, res) => {
  const file = fileFor(new URL(req.url, 'http://localhost').pathname);
  if (!file) return res.writeHead(404, {'Content-Type': mime.html}).end(readFileSync(resolve(dist,'404.html')));
  const ext = extname(file).slice(1);
  const body = readFileSync(file);
  const compress = ['html','css','js','svg','json'].includes(ext);
  if (compress) res.setHeader('Content-Encoding','gzip');
  res.writeHead(200, {'Content-Type': mime[ext] || 'application/octet-stream'});
  res.end(compress ? gzipSync(body) : body);
});

const checks = [], assets = [], targets = [], pages = new Map();
let current;
function record(check, status, detail = '', context = current) {
  checks.push({ ...context, check, status, detail });
}
const test = (name, ok, detail) => record(name, ok ? 'pass' : 'fail', detail);

// This function runs in Chromium. Keep selectors unique even for repeated cards.
function installMetrics() {
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const visible = el => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && r.right > 0 && r.bottom + scrollY > 0 &&
      el.checkVisibility({opacityProperty:true, visibilityProperty:true}) &&
      !el.closest('[inert]') && getComputedStyle(el).clipPath !== 'inset(50%)';
  };
  function selector(el) {
    const parts = [];
    while (el && el !== document.body) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      const name = el.localName + [...el.classList].filter(c => c !== 'is-near').map(c => '.' + CSS.escape(c)).join('');
      parts.unshift(name);
      if (document.querySelectorAll(parts.join(' > ')).length === 1) break;
      parts[0] += ':nth-child(' + ([...el.parentElement.children].indexOf(el)+1) + ')';
      el = el.parentElement;
    }
    return parts.join(' > ');
  }
  const controls = 'a[href],button,summary,[role="button"],input,select';
  function surface(el) {
    if (el.matches('input') && el.closest('label')) return el.closest('label');
    if (el.matches('a.card-link') && getComputedStyle(el,'::after').position === 'absolute')
      return el.closest('[data-card]') || el;
    if (el.matches('summary')) return el.closest('[data-card="toggle"]') || el;
    return el;
  }
  function touch(root) {
    const items = all(controls,root).filter(el => visible(surface(el)) && !el.matches(':disabled,[aria-disabled=true]')).map(el => {
      const target = surface(el);
      const r = target.getBoundingClientRect();
      const pseudo = getComputedStyle(target,'::before');
      const style = getComputedStyle(target);
      // Negative absolute insets start at the padding edge, inside the border.
      const outset = side => pseudo.position==='absolute' && pseudo.content!=='none' &&
        pseudo.pointerEvents!=='none' && style.position!=='static'
        ? Math.max(0, -parseFloat(pseudo[side.toLowerCase()]) - parseFloat(style['border'+side+'Width'])) || 0 : 0;
      const left = r.left-outset('Left'), top = r.top-outset('Top');
      const right = r.right+outset('Right'), bottom = r.bottom+outset('Bottom');
      return { selector:selector(el), label:(el.innerText || el.ariaLabel || el.value || '').trim().replace(/\s+/g,' ').slice(0,55),
        primary: !el.matches('a') || !el.closest('p,figcaption,.hero-media-credit,.citation-list') ||
          el.matches('.person-source,.cell-website a,.footer-links a') || el.matches('header a,nav a,.btn,.card-link,.text-link,.hero-event,.hero-text-link,.funding-banner-link,[data-lightbox],[data-card],[data-lang-choice],[role=button],dialog a'),
        minimum:el.matches('.btn:not(.btn--ghost)') ? 48 : 44,
        target, left, top, right, bottom, rawWidth:r.width, rawHeight:r.height,
        width:right-left, height:bottom-top };
    });
    return items.map(({target,...box},i) => {
      // Cover links and summaries deliberately delegate to their enclosing card.
      const overlaps = items.slice(i+1).filter(b=>box.primary && b.primary &&
        !target.contains(b.target) && !b.target.contains(target) &&
        Math.min(box.right,b.right)-Math.max(box.left,b.left) > .2 &&
        Math.min(box.bottom,b.bottom)-Math.max(box.top,b.top) > .2).map(b=>b.selector);
      return {...box,overlaps};
    });
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d',{willReadFrequently:true});
  const colors = new Map();
  function rgb(css) {
    if (!colors.has(css)) {
      ctx.clearRect(0,0,1,1);
      ctx.fillStyle = css;
      ctx.fillRect(0,0,1,1);
      const [r,g,b,a] = ctx.getImageData(0,0,1,1).data;
      colors.set(css,[r,g,b,a/255]);
    }
    return colors.get(css);
  }
  const blend = (fg,bg,a=fg[3]) => bg.slice(0,3).map((v,i) => v*(1-a)+fg[i]*a);
  function luminance(c) {
    const [r,g,b] = c.map(x => x <= 10.31475 ? x/3294.6 : ((x/255+.055)/1.055)**2.4);
    return .2126*r+.7152*g+.0722*b;
  }
  function contrast(root) {
    const findings = [], edges = [], counts = {text:0, edge:0, complex:0};
    function measure(el, kind, color, min) {
      // Composite each translucent layer twice, with and without the foreground.
      let fg = rgb(color), bg = [0,0,0,0];
      if (!fg[3]) return;
      const over = (top,base) => {
        const alpha = top[3]+base[3]*(1-top[3]);
        return alpha ? [...blend(top,base,top[3]/alpha),alpha] : [...base];
      };
      for (let p=el; p; p=p.parentElement) {
        const cs = getComputedStyle(p);
        if (cs.backgroundImage !== 'none' && bg[3]<1 && !(p===el && kind==='edge')) {
          counts.complex++; return;
        }
        // The highlighter paints behind the text on a negative-z pseudo-element.
        let base = rgb(cs.backgroundColor);
        if (kind==='text' && p.matches('.marker:not([data-marker=pending])')) {
          const marker = getComputedStyle(p,'::before');
          if (marker.content!=='none') base = over(rgb(marker.backgroundColor),base);
        }
        fg = over(fg,base);
        if (kind!=='edge' || p!==el) bg = over(bg,base);
        fg[3] *= Number(cs.opacity);
        bg[3] *= Number(cs.opacity);
      }
      const white = [255,255,255];
      const front = blend(fg,white), back = blend(bg,white);
      const [lo,hi] = [luminance(front),luminance(back)].sort((a,b)=>a-b);
      const ratio = (hi+.05)/(lo+.05);
      counts[kind]++;
      if (kind==='edge' || ratio < min) {
        const sample = {kind, selector:selector(el), fg:front.map(Math.round),
          bg:back.map(Math.round), ratio:+ratio.toFixed(4), min};
        if (kind==='edge') edges.push(sample);
        else findings.push(sample);
        return sample;
      }
    }
    for (const el of all('*',root)) {
      if (!(el instanceof HTMLElement) || !visible(el) || el.closest(':disabled,[aria-disabled=true]')) continue;
      const cs = getComputedStyle(el);
      if ([...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())) {
        const large = parseFloat(cs.fontSize) >= (Number(cs.fontWeight)>=700 ? 18.667 : 24);
        measure(el,'text',cs.color,large ? 3 : 4.5);
      }
      if (el.matches(controls+',label:has(input),[data-card],.lang')) {
        const borders = new Set();
        if (el.matches('.lang') && parseFloat(cs.outlineWidth)) borders.add(cs.outlineColor);
        for (const side of ['Top','Right','Bottom','Left']) {
          if (parseFloat(cs['border'+side+'Width'])) borders.add(cs['border'+side+'Color']);
        }
        // Cards, image frames, separators and text-link underlines are decorative.
        const control = el.matches('button,input,select,.btn,label:has(input),.lang,.mobile-nav a,.hero-event');
        const samples = [...borders].map(color=>measure(el,'edge',color,3)).filter(Boolean);
        for (const sample of samples) sample.role = control ? 'border' : 'decorative';
        if (control && rgb(cs.backgroundColor)[3]) {
          const fill = measure(el,'edge',cs.backgroundColor,3);
          if (fill) { fill.role='fill'; samples.push(fill); }
        }
        // A contrasting solid fill can define the boundary even with a quiet stroke.
        if (control && samples.length && samples.every(sample=>sample.ratio<3))
          findings.push(...samples);
      }
    }
    return {counts,findings,edges};
  }
  const focus = el => {
    const cs=getComputedStyle(el);
    return [cs.outlineStyle!=='none' && parseFloat(cs.outlineWidth)>0 && rgb(cs.outlineColor)[3] ? cs.outline : '',
      cs.boxShadow==='none' ? '' : cs.boxShadow,
      ...['Top','Right','Bottom','Left'].map(s=>parseFloat(cs['border'+s+'Width']) ? cs['border'+s+'Color'] : '')];
  };
  const before = new Map(), visited = new WeakSet();
  window.metrics = { visible,selector,touch,contrast,
    startFocus() { for (const el of all('*')) before.set(el,focus(el)); },
    focusStop() {
      const el = document.activeElement;
      if (!el || el===document.body) return null;
      if (visited.has(el)) return { repeated:true };
      visited.add(el);
      const indicated = [el,surface(el),el.closest('label,[data-card]')].some(p =>
        p && visible(p) && focus(p).some((v,i)=>v && v!==before.get(p)?.[i]));
      return {selector:selector(el),indicated};
    },
    overflow() {
      const width = document.documentElement.scrollWidth;
      return {width, culprits:width<=innerWidth ? [] : all('body *').filter(el =>
        visible(el) && el.getBoundingClientRect().right>innerWidth).map(el =>
        ({selector:selector(el),right:el.getBoundingClientRect().right}))};
    },
  };
}

async function inspectControls(root, state, withContrast = true) {
  if ([360,390].includes(current.width)) {
    const boxes = await root.evaluate(el=>window.metrics.touch(el));
    const {width:viewportWidth,height:viewportHeight,...context}=current;
    for (const box of boxes) {
      targets.push({...context,viewportWidth,viewportHeight,state,...box});
      if (box.primary) {
        const size = Math.min(box.width,box.height);
        record('touch',size<box.minimum?'fail':size<48?'warn':'pass',{state,...box});
        test('overlap',!box.overlaps.length,{state,selector:box.selector,overlaps:box.overlaps});
      }
    }
  }
  if (!withContrast) return;
  const {counts,findings,edges} = await root.evaluate(el=>window.metrics.contrast(el));
  for (const kind of ['text','edge']) {
    const failures = findings.filter(f=>f.kind===kind);
    record(kind, failures.length?'fail':'pass',{state, measured:counts[kind], samples:kind==='edge'?edges:undefined, failures});
  }
  if (counts.complex) record('complex background','warn',{state,unmeasured:counts.complex});
}

async function images(root) {
  return root.evaluate(async el => {
    const imgs = [...el.querySelectorAll('img')].filter(window.metrics.visible);
    await Promise.all(imgs.map(async img=>{
      img.loading='eager';
      await img.decode().catch(()=>{});
    }));
    return imgs.map(el=>{
      const r = el.getBoundingClientRect();
      return {selector:window.metrics.selector(el), src:el.currentSrc || el.src,
        width:r.width,height:r.height,naturalWidth:el.naturalWidth,naturalHeight:el.naturalHeight,
        loaded:el.complete && el.naturalWidth>0,
        alt:!!el.alt.trim() || el.getAttribute('alt')===''};
    });
  });
}
// currentSrc identifies the file. naturalWidth already accounts for srcset density.
const dimensions = new Map();
function encodedSize(file) {
  if (dimensions.has(file)) return dimensions.get(file);
  const b = readFileSync(file);
  function read() {
    if (b.toString('ascii',1,4)==='PNG') return [b.readUInt32BE(16),b.readUInt32BE(20)];
    if (b.toString('ascii',8,12)==='WEBP') {
      switch (b.toString('ascii',12,16)) {
        case 'VP8 ': return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
        case 'VP8L': return [1+(b.readUInt32LE(21)&16383),1+((b.readUInt32LE(21)>>14)&16383)];
        case 'VP8X': return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
      }
    }
    if (b.toString('ascii',4,8)==='ftyp') {
      const i=b.indexOf('ispe');
      if (i>=0) return [b.readUInt32BE(i+8),b.readUInt32BE(i+12)];
    }
    if (b.readUInt16BE(0)===0xffd8) {
      for (let i=2; i+8<b.length && b[i]===255; i+=2+b.readUInt16BE(i+2)) {
        const marker=b[i+1];
        if (marker>=0xc0 && marker<=0xcf && ![0xc4,0xc8,0xcc].includes(marker))
          return [b.readUInt16BE(i+7),b.readUInt16BE(i+5)];
      }
    }
    throw Error('Unknown image header: '+file);
  }
  const size=read();
  dimensions.set(file,size);
  return size;
}
function auditImages(list, origin, weight, download=false) {
  for (const img of list) {
    img.src = img.src.replace(origin,'');
    const file = fileFor(img.src.split(/[?#]/)[0]);
    img.bytes = file ? statSync(file).size : 0;
    if (file) [img.encodedWidth,img.encodedHeight]=encodedSize(file);
    test('image',!!file && img.loaded && img.alt,img);
    if (weight) {
      const oversized = img.encodedWidth>2.5*img.width && img.bytes>60*1024;
      test(download?'lightbox download':'image weight',
        img.bytes<=400*1024 && (download || (!oversized && img.bytes<=200*1024)),{...img,oversized});
      if (oversized || img.bytes>200*1024)
        record('large image','warn',{...img,oversized,download});
    }
  }
}
async function bandwidth(page) {
  // Snapshot the cold load before the audit forces lazy images to decode.
  await page.waitForLoadState('networkidle', {timeout:10000});
  const resources = await page.evaluate(()=>performance.getEntries()
    .filter(r=>['navigation','resource'].includes(r.entryType) && r.name.startsWith(location.origin+'/'))
    .map(r=>({path:new URL(r.name).pathname, bytes:r.encodedBodySize, raw:r.decodedBodySize,
      prefetch:r.entryType==='resource' && (new URL(r.name).pathname.endsWith('/') ||
        [...document.querySelectorAll('link[rel=prefetch]')].some(link=>link.href===r.name))})));
  const sum = list=>list.reduce((n,r)=>n+r.bytes,0);
  const initial = resources.filter(r=>!r.prefetch);
  const bytes=sum(initial), idle=sum(resources.filter(r=>r.prefetch));
  const code=sum(initial.filter(r=>/\.(js|css|html)$|\/$/.test(r.path)));
  assets.push({dpr:1,...current,bytes,idle,code,resources});
  test('page weight',bytes>0 && bytes<=800*1024,{bytes,idle,files:initial.length});
  test('code weight',code>0 && code<=90*1024,{code});
  test('idle language prefetch',idle===0,{idle});
}
async function focusTest(page) {
  await page.evaluate(()=>window.metrics.startFocus());
  let stops = 0;
  const limit = await page.locator('a,button,input,select,summary,[tabindex],textarea').count()+2;
  for (let i=0;i<limit;i++) {
    await page.keyboard.press('Tab');
    const stop = await page.evaluate(()=>window.metrics.focusStop());
    if (!stop) continue; // Chromium may briefly leave the document when tabbing.
    if (stop.repeated) break;
    stops++;
    test('focus',stop.indicated,stop.selector);
  }
  // Traversal wraps to the skip link. Restore the unfocused page before resizing.
  await page.evaluate(()=>document.activeElement?.blur());
  test('tab traversal',stops>0,stops);
}

async function interact(page, menuOnly=false) {
  const ranges = new Map();
  const heights = el=>[el.getBoundingClientRect().height, document.documentElement.scrollHeight];
  async function change(name, root, action, stable=false) {
    try {
      const before = await root.evaluate(heights);
      const ok = await action();
      const after = await root.evaluate(heights);
      const container = after[0]-before[0], documentDelta = after[1]-before[1];
      const diagram = /^(assembly|fission) /.test(name);
      if (diagram) {
        const range = ranges.get(root) ?? [before[0],before[0]];
        range[0]=Math.min(range[0],after[0]);
        range[1]=Math.max(range[1],after[0]);
        ranges.set(root,range);
        test('diagram spread',range[1]-range[0]<=.2,{name,spread:range[1]-range[0]});
      }
      test('interaction',ok && !(stable && (Math.abs(container)>(diagram ? .2 : 1) || Math.abs(documentDelta)>1)),
        {name,container,documentDelta,before,after});
    } catch (e) { record('interaction','fail',{name,error:e.message.slice(0,500)}); }
  }
  const menu=page.locator('[data-menu-toggle]'), nav=page.locator('[data-mobile-nav]');
  if (current.width<500) {
    await change('menu open',page.locator('header.site-header'),async()=>{
      await menu.click();
      await inspectControls(nav,'menu',!menuOnly);
      return await nav.isVisible() && await menu.getAttribute('aria-expanded')==='true';
    });
    await change('menu Escape',page.locator('header.site-header'),async()=>{
      await page.keyboard.press('Escape');
      return await nav.isHidden() && await menu.getAttribute('aria-expanded')==='false';
    });
  }
  if (menuOnly) {
    for (const root of await page.locator('[data-copy-email]').all()) {
      await root.locator('.email-copy-button').click();
      const toast=root.locator('[data-email-toast]');
      await toast.waitFor({state:'visible'});
      await inspectControls(toast,'copy',false);
      await root.locator('[data-email-dismiss]').click();
    }
    for (const details of await page.locator('details:has(.disclosure-body)').all()) {
      if (await details.evaluate(el=>el.open)) continue;
      await details.locator(':scope > summary').click();
      await inspectControls(details.locator(':scope > .disclosure-body'),'details',false);
      await details.locator(':scope > summary').click();
    }
    const link = page.locator('a[data-lightbox]').first();
    if (await link.count()) {
      await link.click();
      const dialog = page.locator('[data-lightbox-dialog]');
      await dialog.locator('img').evaluate(el=>el.decode());
      await inspectControls(dialog,'lightbox',false);
      await page.keyboard.press('Escape');
      await dialog.waitFor({state:'hidden'});
    }
    return;
  }
  for (const mode of ['dark','light']) {
    await change('theme '+mode,page.locator('header.site-header'),async()=>{
      await page.locator('[data-mode-toggle]').click();
      return page.evaluate(m=>document.documentElement.dataset.mode===m && localStorage.getItem('caligo-mode')===m,mode);
    },true);
  }
  async function fission(root, selector='[data-fission]') {
    for (const fig of await root.locator(selector).all()) {
      for (const mode of ['mono','holo','mono','replay']) {
        await change('fission '+mode,fig,async()=>{
          const expected=mode==='replay'?'holo':mode;
          const previous=await fig.locator('[data-result]').innerText();
          await fig.locator(mode==='replay'?'[data-replay]':'label:has(input[value='+mode+'])').click();
          return await fig.getAttribute('data-mode')===expected &&
            await fig.locator('input[value='+expected+']').isChecked() &&
            previous!==await fig.locator('[data-result]').innerText();
        },true);
      }
    }
  }
  for (const diagram of await page.locator('[data-tier-diagram][data-kind=reference]').all()) {
    if (current.width<=430) {
      // Confirm the measured pseudo-element actually receives taps outside the pill.
      const replay = diagram.locator('[data-replay]');
      await replay.evaluate(el=>el.scrollIntoView({block:'center'}));
      const hits = await replay.evaluate(el=>{
        const r=el.getBoundingClientRect();
        return [-21.5,21.5].map(dy=>el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2+dy)));
      });
      test('replay hit area',hits.every(Boolean),hits);
    }
    const steps=await diagram.locator('button[data-step]').all();
    test('assembly steps',steps.length===4,steps.length);
    if (steps.length!==4) continue;
    const captions=await diagram.locator('.tier-results > span').allTextContents();
    const count={en:'21 chromosomes',es:'21 cromosomas',pt:'21 cromossomos'}[current.route.split('/')[1]];
    async function atStep(i) {
      const caption=await diagram.locator('[data-result]').textContent();
      return await steps[i].getAttribute('aria-pressed')==='true' &&
        await diagram.locator('[data-step][aria-pressed=true]').count()===1 &&
        await diagram.getAttribute('data-stage')===['reads','overlap','join',null][i] &&
        caption.trim()!=='' && caption===captions[i===3 ? 4 : i] &&
        await diagram.locator('[data-count]').textContent()===(i===3 ? count : '');
    }
    for (const i of [0,1,2,3,0]) {
      await change('assembly step '+(i+1),diagram,async()=>{
        const before=await diagram.locator('[data-result]').textContent();
        await steps[i].click();
        return await atStep(i) && before!==await diagram.locator('[data-result]').textContent();
      },true);
    }
    await change('assembly replay',diagram,async()=>{
      await diagram.locator('[data-replay]').click();
      return atStep(3);
    },true);
  }
  await fission(page.locator('body'), '[data-fission]:not(details [data-fission])');
  for (const [i,details] of (await page.locator('details').all()).entries()) {
    const initial=await details.evaluate(el=>el.open);
    for (const open of [!initial,initial]) {
      await change('details '+i+' '+(open?'open':'close'),details,async()=>{
        await details.locator(':scope > summary').click();
        if (open) {
          const body=details.locator(':scope > .disclosure-body');
          if (await body.count()) {
            auditImages(await images(body),new URL(page.url()).origin,current.width===390);
            await inspectControls(body,'details '+i);
            await fission(body);
          }
        }
        return details.evaluate((el,want)=>el.open===want,open);
      });
    }
  }
  for (const root of await page.locator('[data-copy-email]').all()) {
    await change('copy email',root,async()=>{
      await root.locator('.email-copy-button').click();
      const toast=root.locator('[data-email-toast]');
      await toast.waitFor({state:'visible'});
      await inspectControls(toast,'copy');
      const ok=await toast.getAttribute('data-result')==='success' &&
        await root.evaluate(async el=>await navigator.clipboard.readText()===el.dataset.email);
      await root.locator('[data-email-dismiss]').click();
      return ok && await toast.isHidden();
    },true);
  }
  const dialog=page.locator('[data-lightbox-dialog]');
  for (const [i,link] of (await page.locator('a[data-lightbox]').all()).entries()) {
    for (const close of ['Escape','button']) {
      await change('lightbox '+i+' open for '+close,dialog,async()=>{
        await link.click();
        await dialog.waitFor({state:'visible'});
        const loaded=await dialog.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth>0;});
        if (close==='Escape') {
          await inspectControls(dialog,'lightbox '+i);
          auditImages(await images(dialog),new URL(page.url()).origin,current.width===390,true);
        }
        return loaded && await page.evaluate(()=>getComputedStyle(document.documentElement).overflowY==='hidden');
      });
      await change('lightbox '+i+' '+close,dialog,async()=>{
        if (close==='Escape') await page.keyboard.press('Escape');
        else await dialog.locator('[data-lightbox-close]').click();
        await page.waitForFunction(()=>!document.documentElement.classList.contains('lightbox-open'));
        return await dialog.isHidden() && await page.evaluate(()=>getComputedStyle(document.documentElement).overflowY!=='hidden');
      });
    }
  }
}

function watch(page) {
  page.setDefaultTimeout(2000);
  page.on('pageerror',e=>record('pageerror','fail',e.message));
  page.on('console',m=>{
    if (m.type()==='error') record('console','fail',m.text()+' '+m.location().url);
  });
}
async function redirects(browser,origin) {
  for (const [locale,saved,expected] of [['en'],['es'],['pt'],['fr',null,'en'],['es','pt','pt']]) {
    current={route:'/',locale,saved};
    const page=await browser.newPage({locale});
    watch(page);
    try {
      if (saved) await page.addInitScript(lang=>localStorage.setItem('caligo-lang',lang),saved);
      const dest='/'+(expected||locale)+'/?audit=1#main';
      await page.goto(origin+'/?audit=1#main',{waitUntil:'commit'});
      await page.waitForURL(origin+dest);
      test('redirect',true,{locale,saved,dest});
    } catch { record('redirect','fail',{locale,saved,url:page.url()}); }
    finally { await page.close(); }
  }
}

async function routerCheck(browser,origin) {
  current={route:'/en/science/'};
  const page=await browser.newPage({reducedMotion:'reduce'});
  watch(page);
  try {
    await page.goto(origin+current.route);
    const cdp=await page.context().newCDPSession(page);
    async function listeners(expression) {
      const {result}=await cdp.send('Runtime.evaluate',{expression});
      const {listeners}=await cdp.send('DOMDebugger.getEventListeners',{objectId:result.objectId,depth:0});
      return type=>listeners.filter(l=>l.type===type).length;
    }
    let baseline;
    for (let i=0;i<8;i++) {
      const route=i%2 ? '/en/science/' : '/en/projects/';
      const loaded=await page.evaluate(path=>new Promise(resolve=>{
        const timer=setTimeout(()=>resolve(false),5000);
        document.addEventListener('astro:page-load',()=>{clearTimeout(timer);resolve(true);},{once:true});
        document.querySelector('.primary-nav a[href="'+path+'"]')?.click();
      }),route);
      if (!loaded) {
        record('router listeners','fail',{route,hop:i,reason:'navigation timeout'});
        break;
      }
      if (!i) continue;
      const doc=await listeners('document'), win=await listeners('window');
      const counts={keydown:doc('keydown'),resize:win('resize'),pageLoad:doc('astro:page-load')};
      baseline ??= counts;
      test('router listeners',page.url()===origin+route && JSON.stringify(counts)===JSON.stringify(baseline),
        {route,hop:i-1,counts});
    }
  } finally { await page.close(); }
}

function links(origin) {
  for (const [route,data] of pages) {
    current={route};
    for (const href of data.links) {
      try {
        const url=new URL(href,origin+route);
        if (![origin,'https://caligogenomics.com'].includes(url.origin)) continue;
        const file=fileFor(url.pathname);
        const fragment=decodeURIComponent(url.hash.slice(1));
        const dest=url.pathname.replace(/index\.html$/,'').replace(/([^/])$/,'$1/');
        const ids=pages.get(url.pathname)?.ids || pages.get(dest)?.ids;
        test('link',!!file,href);
        if (fragment) test('fragment',!!ids?.includes(fragment),href);
      } catch { record('link','fail',href); }
    }
  }
}

async function runPage(browser,origin,route,theme,sizes) {
  const [width,height]=sizes[0];
  const page=await browser.newPage({viewport:{width,height},hasTouch:sizes===mobile,
    colorScheme:theme, reducedMotion:'reduce',locale:'en-US', permissions:['clipboard-read','clipboard-write']});
  current={route,theme,width,height};
  watch(page);
  const start=checks.length;
  try {
    await page.addInitScript(mode=>localStorage.setItem('caligo-mode',mode),theme);
    const response=await page.goto(origin+route,{timeout:15000});
    test('route',response.ok() && page.url()===origin+route,response.status());
    await page.addStyleTag({content:'*, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important }'});
    await page.evaluate(installMetrics);
    if (!pages.has(route)) {
      pages.set(route,await page.evaluate(()=>({
        ids:[...document.querySelectorAll('[id]')].map(el=>el.id),
        links:[...document.querySelectorAll('a[href],area[href]')].map(el=>el.getAttribute('href')),
      })));
    }
    for (const [w,h] of sizes) {
      current={route,theme,width:w,height:h};
      await page.setViewportSize({width:w,height:h});
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });
      if (w===390) await bandwidth(page);
      const list=await images(page.locator('body'));
      auditImages(list,origin,w===390);
      if (w===390) {
        const asset=assets.at(-1);
        const initial=new Set(asset.resources.map(r=>r.path));
        asset.lazy=[...new Map(list.filter(i=>!initial.has(i.src)).map(i=>[i.src,i.bytes]))]
          .map(([path,bytes])=>({path,bytes}));
      }
      const overflow=await page.evaluate(()=>window.metrics.overflow());
      test('overflow',overflow.width<=w,overflow);
      const info=await page.evaluate(()=>({lang:document.documentElement.lang,mode:document.documentElement.dataset.mode,
        headings:document.querySelectorAll('h1').length,dashes:document.body.innerText.split('\u2014').length-1}));
      test('theme',info.mode===theme,info.mode);
      test('lang',info.lang===(route==='/404.html'?'en':route.slice(1,3)),info.lang);
      test('h1',info.headings===1,info.headings);
      test('em dash',!info.dashes,info.dashes);
      if ([320,430].includes(w) && theme==='light' && route.endsWith('/science/'))
        await interact(page);
      if (w===390 || w===1366 || w===360) {
        await inspectControls(page.locator('body'),'initial',w!==360);
        if (w===390) {
          const gutter=await page.evaluate(()=>{
            const brand=document.querySelector('header .brand')?.getBoundingClientRect();
            const container=document.querySelector('main .container, main .container-wide, footer .container');
            const cRect=container?.getBoundingClientRect();
            const contentLeft=cRect ? cRect.left + parseFloat(getComputedStyle(container).paddingLeft) : null;
            return brand && contentLeft!==null ? {brandLeft:brand.left,contentLeft,delta:Math.abs(brand.left-contentLeft)} : null;
          });
          if (gutter) test('header gutter',gutter.delta<=1,gutter);
        }
        if (w===1366) {
          const navWidths=await page.evaluate(()=>[...document.querySelectorAll('.primary-nav a')]
            .filter(window.metrics.visible)
            .map(a=>({label:a.textContent.trim(),width:a.getBoundingClientRect().width})));
          for (const item of navWidths) test('desktop nav width',item.width>=44,item);
        }
        if (route.startsWith('/en/') && w!==360) await focusTest(page);
        if (theme==='light') await interact(page,w===360 && !route.endsWith('/science/'));
      }
    }
    if (!checks.slice(start).some(c=>['console','pageerror'].includes(c.check)))
      record('runtime','pass','No console or page errors',{route,theme,width:sizes.map(s=>s[0]).join(',')});
  } catch (e) { record('execution','fail',e.message); }
  finally { await page.close(); }
}

const statuses=['pass','warn','fail'];
const tally = rows=>Object.fromEntries(statuses.map(s=>[s,rows.filter(r=>r.status===s).length]));
function markdown(totals) {
  const lines=['# Site quality', '',
    'Counts are assertions, including repeated checks across viewports and themes. Contrast counts one assertion per state and kind. The tables list each failing element. JSON includes every measurement.',
    '', 'At 390 px Chromium measures gzip-encoded response bodies before forced lazy loading. Limits are 800 KiB initial, 90 KiB code and 400 KiB per image. Inline images over 200 KiB or above 2.5 times rendered width and 60 KiB fail. Explicit lightbox downloads at these thresholds warn.',
    '', 'Standalone targets require 44 px in both dimensions and primary buttons require 48 px. Secondary targets under 48 px warn. Focus uses Tab on English routes. Contrast uses composited solid backgrounds at 390 and 1366 px. Complex backgrounds need manual review. Interaction deltas are signed CSS pixels with reduced motion. Diagram height spread must stay within 0.2 px. Other stable controls allow 1 px. Opening a disclosure or dialog intentionally changes height. Initial checks use both themes. Expanded controls are exercised in light mode.',''];
  function table(title,headers,rows) {
    lines.push('## '+title,'',headers.join(' | '),headers.map(()=>'---').join(' | '));
    for (const row of rows) lines.push(row.map(x=>String(x??'').replaceAll('|','\\|').replaceAll('\n',' ')).join(' | '));
    lines.push('');
  }
  const groups=Object.groupBy(checks,c=>c.check);
  table('Assertions',['Check',...statuses],Object.entries({...groups,Total:checks}).map(([k,v])=>[k,...Object.values(k==='Total'?totals:tally(v))]));
  table('Route coverage',['Route','Widths × themes',...statuses],['/',...routes].map(r=>{
    const rows=checks.filter(c=>c.route===r);
    return [r,rows.filter(c=>c.check==='overflow').length,...Object.values(tally(rows))];
  }));
  table('Page weight at 390 px (bytes)',['Route','Mode','DPR','Initial','Code','Idle','Additional lazy images'],assets.map(a=>[a.route,a.theme,a.dpr,a.bytes,a.code,a.idle,a.lazy?.reduce((n,i)=>n+i.bytes,0)]));
  table('On-demand originals',['Route','Path','Bytes'],groups['lightbox download']?.map(c=>[c.route,c.detail.src,c.detail.bytes]) ?? []);
  const where=c=>[c.route,c.theme,c.width,c.status];
  const head=['Route','Mode','Width','Result'];
  for (const [name,rows] of Object.entries(groups)) {
    const bad=rows.filter(c=>c.status!=='pass');
    if (name==='interaction') table('Interaction heights',[...head,'Action','Container Δ','Document Δ','Error'],
      rows.map(c=>[...where(c),c.detail.name,c.detail.container,c.detail.documentDelta,c.detail.error]));
    else if (bad.length && ['edge','text'].includes(name)) table(name+' contrast',[...head,'State','Selector','FG RGB','BG RGB','Ratio','Min'],
      bad.flatMap(c=>c.detail.failures.map(f=>[...where(c),c.detail.state,f.selector,f.fg,f.bg,f.ratio,f.min])));
    else if (name==='touch') table('Touch gaps',[...head,'State','Selector','Label','Height'],
      bad.map(c=>[...where(c),c.detail.state,c.detail.selector,c.detail.label,c.detail.height]));
    else if (bad.length) table(name,[...head,'Details'],bad.map(c=>[...where(c),JSON.stringify(c.detail)]));
  }
  return lines.join('\n');
}
function save(path,data) {
  mkdirSync(dirname(path),{recursive:true});
  writeFileSync(path,data+'\n');
}
let browser;
try {
  if (!fileFor('/404.html')) throw Error('Run pnpm build first');
  await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
  const origin='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({headless:true});
  await redirects(browser,origin);
  await routerCheck(browser,origin);
  current={route:'/en/',theme:'light',width:390,height:844,dpr:3};
  const phone=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,
    hasTouch:true,colorScheme:'light',reducedMotion:'reduce'});
  try {
    await phone.goto(origin+current.route);
    await bandwidth(phone);
  } finally { await phone.close(); }
  for (const route of routes) {
    console.log(route);
    for (const theme of ['light','dark']) for (const sizes of [mobile,desktop])
      await runPage(browser,origin,route,theme,sizes);
  }
  links(origin);
} finally {
  try { await browser?.close(); } finally { server.close(); server.closeAllConnections(); }
}
const totals=tally(checks);
console.log(totals);
if (args.json) save(args.json,JSON.stringify({totals,checks,assets,targets},null,2));
if (args.md) save(args.md,markdown(totals));
if (!args['report-only'] && (totals.fail || (args.strict && totals.warn))) process.exitCode=1;
