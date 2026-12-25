// Post-build gate. Use --report-only for a baseline, --strict to reject warnings too.
import { createServer } from 'node:http';
import { readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from '/home/franz/.local/share/agent-tools/node_modules/playwright/index.mjs';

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
  res.writeHead(200, {'Content-Type': mime[extname(file).slice(1)] || 'application/octet-stream'});
  res.end(readFileSync(file));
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
    return all(controls,root).filter(el => visible(surface(el)) && !el.matches(':disabled,[aria-disabled=true]')).map(el => {
      const r = surface(el).getBoundingClientRect();
      return { selector:selector(el), label:(el.innerText || el.ariaLabel || el.value || '').trim().replace(/\s+/g,' ').slice(0,55),
        primary: !el.matches('a') || el.matches('header a,nav a,.btn,.card-link,.text-link,.hero-event,.hero-text-link,.funding-banner-link,[data-lightbox],[data-card],[data-lang-choice],[role=button],dialog a'),
        width:r.width, height:r.height };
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
    const findings = [], counts = {text:0, edge:0, complex:0};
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
      if (ratio < min) findings.push({kind, selector:selector(el), fg:front.map(Math.round),
        bg:back.map(Math.round), ratio:+ratio.toFixed(4), min});
    }
    for (const el of all('*',root)) {
      if (!(el instanceof HTMLElement) || !visible(el) || el.closest(':disabled,[aria-disabled=true]')) continue;
      const cs = getComputedStyle(el);
      if ([...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())) {
        const large = parseFloat(cs.fontSize) >= (Number(cs.fontWeight)>=700 ? 18.667 : 24);
        measure(el,'text',cs.color,large ? 3 : 4.5);
      }
      if (el.matches(controls+',label:has(input),[data-card]')) {
        const borders = new Set();
        for (const side of ['Top','Right','Bottom','Left']) {
          if (parseFloat(cs['border'+side+'Width'])) borders.add(cs['border'+side+'Color']);
        }
        for (const color of borders) measure(el,'edge',color,3);
        if (!borders.size && el.matches('button,input,select,.btn') && rgb(cs.backgroundColor)[3])
          measure(el,'edge',cs.backgroundColor,3);
      }
    }
    return {counts,findings};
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
    for (const box of boxes) {
      targets.push({...current,state,...box});
      if (box.primary) record('touch',box.height<44?'fail':box.height<48?'warn':'pass',{state,...box});
    }
  }
  if (!withContrast) return;
  const {counts,findings} = await root.evaluate(el=>window.metrics.contrast(el));
  for (const kind of ['text','edge']) {
    const failures = findings.filter(f=>f.kind===kind);
    record(kind, failures.length?'fail':'pass',{state, measured:counts[kind], failures});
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
        alt:!!el.alt.trim() || (el.getAttribute('alt')==='' && el.matches('[aria-hidden=true],[role=presentation]'))};
    });
  });
}
function auditImages(list, origin, weight) {
  for (const img of list) {
    img.src = img.src.replace(origin,'');
    const file = fileFor(img.src.split(/[?#]/)[0]);
    img.bytes = file ? statSync(file).size : 0;
    test('image',img.loaded && img.alt,img);
    if (weight) {
      const oversized = img.naturalWidth>2.5*img.width && img.bytes>60*1024;
      test('image weight',!oversized && img.bytes<=200*1024,{...img,oversized});
    }
  }
}
async function bandwidth(page, list) {
  // Include idle language prefetches in the same snapshot as eager images.
  await page.waitForLoadState('networkidle', {timeout:10000});
  const paths = await page.evaluate(()=>[location.href,...performance.getEntriesByType('resource').map(r=>r.name)]
    .filter(url=>url.startsWith(location.origin+'/')).map(url=>new URL(url).pathname));
  const resources = [...new Set([...paths,...list.map(i=>i.src.split(/[?#]/)[0])])].sort().map(path=>{
    const file=fileFor(path);
    return {path,bytes:file ? statSync(file).size : 0};
  });
  const bytes=resources.reduce((n,r)=>n+r.bytes,0);
  assets.push({...current,bytes,resources});
  test('page weight',bytes<=800*1024,{bytes,files:resources.length});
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
  test('tab traversal',stops>0,stops);
}

async function interact(page, menuOnly=false) {
  const heights = el=>[el.getBoundingClientRect().height, document.documentElement.scrollHeight];
  async function change(name, root, action, stable=false) {
    try {
      const before = await root.evaluate(heights);
      const ok = await action();
      const after = await root.evaluate(heights);
      const container = after[0]-before[0], documentDelta = after[1]-before[1];
      test('interaction',ok && !(stable && (Math.abs(container)>1 || Math.abs(documentDelta)>1)),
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
    const steps=await diagram.locator('[data-step]').all();
    for (const [i,step] of steps.entries()) {
      await change('assembly step '+(i+1),diagram,async()=>{
        await step.click();
        return await step.getAttribute('aria-pressed')==='true' &&
          await diagram.locator('[aria-pressed=true]').count()===1 &&
          !!(await diagram.locator('[data-result]').innerText()).trim();
      },true);
    }
    await change('assembly replay',diagram,async()=>{
      await diagram.locator('[data-replay]').click();
      return await steps.at(-1).getAttribute('aria-pressed')==='true';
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
          auditImages(await images(dialog),new URL(page.url()).origin,current.width===390);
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
      const list=await images(page.locator('body'));
      auditImages(list,origin,w===390);
      if (w===390) await bandwidth(page,list);
      const overflow=await page.evaluate(()=>window.metrics.overflow());
      test('overflow',overflow.width<=w,overflow);
      const info=await page.evaluate(()=>({lang:document.documentElement.lang,mode:document.documentElement.dataset.mode,
        headings:document.querySelectorAll('h1').length,dashes:document.body.innerText.split('\u2014').length-1}));
      test('theme',info.mode===theme,info.mode);
      test('lang',info.lang===(route==='/404.html'?'en':route.slice(1,3)),info.lang);
      test('h1',info.headings===1,info.headings);
      test('em dash',!info.dashes,info.dashes);
      if (w===390 || w===1366 || w===360) {
        await inspectControls(page.locator('body'),'initial',w!==360);
        if (route.startsWith('/en/') && w!==360) await focusTest(page);
        if (theme==='light') await interact(page,w===360);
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
    '', 'Mobile weights count unique local resources on disk at 390 px, including visible lazy images forced to load. Limits are 800 KiB per page and 200 KiB per image. Images over 60 KiB also fail above 2.5 times rendered width.',
    '', 'Touch heights below 44 px fail and 44 to under 48 px warn. Focus uses Tab on English routes. Contrast uses composited solid backgrounds at 390 and 1366 px. Complex backgrounds need manual review. Interaction deltas are signed CSS pixels with reduced motion. Stable controls fail above 1 px. Opening a disclosure or dialog intentionally changes height. Initial checks use both themes. Expanded controls are exercised in light mode.',''];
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
  table('Page weight',['Route','Mode','Bytes','Files','Result'],assets.map(a=>[a.route,a.theme,a.bytes,a.resources.length,a.bytes>819200?'fail':'pass']));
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
