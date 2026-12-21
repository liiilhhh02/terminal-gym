// Build with Node.js 18+. No runtime requests or third-party dependencies.
const fs=require('node:fs'),assert=require('node:assert/strict')
const {createShell}=require('./dist/shell')
const levels=require('./dist/levels')
const bookPages=require('./book-pages')
const guides=require('./guides')
const {englishLevels,labels}=require('node:vm').runInNewContext(fs.readFileSync('dist/locale.js','utf8')+'\n;({englishLevels,labels})')
const root='https://liiilhhh02.github.io/terminal-gym/'
const repo='https://github.com/liiilhhh02/terminal-gym'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const template=fs.readFileSync('home.template.html','utf8')
const pages=[],info={}
const home={
 title:['Linux 命令行在线练习：Bash 和 Zsh 入门','Practice Linux commands online in Bash and Zsh'],
 intro:['在浏览器里练习 Linux 命令，无需安装或注册。通过 30 个中英文关卡学习文件操作、管道和重定向，也可在 Playground 自由试用 Bash 与 Zsh 模拟终端。','Learn Linux commands in a browser with 30 hands-on challenges. Practice files, pipes and redirection in a simulated Bash or Zsh shell. No setup or account needed.']
}
function pathOf(g,en){return (en?'en/':'')+(g===home?'':g.section==='commands'?'commands/'+(g.slug?g.slug+'/':''):'guides/'+g.slug+'/')}
function build(g,en){
 const main=g===home,local=pathOf(g,en),lang=en?'en':'zh-CN'
 const prefix='../'.repeat(local.split('/').length-1)||'./'
 const url=root+local,alt=root+pathOf(g,1-en)
 const text=(cn,eng)=>en?eng:cn
 const title=g.title[en]+' | Terminal Gym'
 const desc=g.intro[en]
 const schema=main?{'@type':'WebApplication',name:'Terminal Gym',applicationCategory:'EducationalApplication',operatingSystem:'Any',isAccessibleForFree:true,softwareVersion:'0.6'}:{'@type':'LearningResource',name:g.title[en],learningResourceType:'Tutorial',isAccessibleForFree:true}
 Object.assign(schema,{'@context':'https://schema.org',description:desc,url,inLanguage:lang})
 const head=[
 '<title>'+esc(title)+'</title>',
 '<meta name="description" content="'+esc(desc)+'">',
 '<link rel="canonical" href="'+url+'">',
 ...['zh-CN','en','x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+root+pathOf(g,l==='en')+'">'),
 '<meta property="og:type" content="website">',
 '<meta property="og:site_name" content="Terminal Gym">',
 '<meta property="og:title" content="'+esc(title)+'">',
 '<meta property="og:description" content="'+esc(desc)+'">',
 '<meta property="og:url" content="'+url+'">',
 '<meta property="og:locale" content="'+text('zh_CN','en_US')+'">',
 '<script type="application/ld+json">'+JSON.stringify(schema)+'</script>',
 '<link rel="icon" href="'+prefix+'terminal.svg" type="image/svg+xml">',
 '<link rel="stylesheet" href="'+prefix+'style.css?v=0.6">'
 ].join('\n')
 const links=guides.filter(item=>item!==g).map(item=>'<a href="'+(main?'guides/':'../')+item.slug+'/">'+esc(item.name[en])+'</a>').join('')
 const swap='<a id="lang" lang="'+text('en','zh-CN')+'" hreflang="'+text('en','zh-CN')+'" href="'+prefix+pathOf(g,1-en)+'">'+text('English','中文')+'</a>'
 let html
 if(main){
  const [first,description]=(en?englishLevels:levels)[0]
  const reading='<section id="reading"><h2>'+esc(g.title[en])+'</h2><p>'+esc(desc)+'</p><nav>'+links+'</nav></section>'
  info[lang]={commands:bookPages.pages.slice(1).map(g=>g.slug),title,desc,schema,reading}
  const values={HEAD:head,SWITCH:swap,READING:reading,PREFIX:prefix,LANG:lang,COUNT:text('挑战 ','Challenge ')+'01 / '+levels.length,FIRST:first,DESC:description}
  html=template.replace(/{{(\w+)}}/g,(_,key)=>values[key])
  if(en){
   for(const [key,[zh,english]] of Object.entries(labels)){
    if(key==='lang')continue
    html=html.replace(new RegExp('id="'+key+'"([^<]*>|[^>]*>.*?)([^<]*)</(button|span|a)>'),m=>m.replace(zh,english))
   }
   html=html.replace('输入命令','Shell command').replace('aria-label="关闭"','aria-label="Close"')
  }
  if(en)assert(!/[一-龥]/.test(html.replace('中文','')),'Untranslated English UI')
 }else if(g.section==="commands"){
  html=bookPages.content({g,en,text,esc,prefix,head,swap,lang})
 }else{
  const shell=createShell(g.lesson-1)
  let passed=false
  const steps=g.steps.map(([heading,body,lines])=>{
   const output=lines.map(line=>{
    const result=shell.run(line,false,'zsh',en?'en':'zh')
    assert(!result.failed,line)
    if(levels[g.lesson-1][4](result))passed=true
    return '<b>$ '+esc(line)+'</b>'+(result.out?'\n'+esc(result.out):'')
   }).join('\n')
   return '<h2>'+esc(heading[en])+'</h2><p>'+esc(body[en])+'</p><pre><code>'+output+'</code></pre>'
  }).join('\n')
  assert(passed,g.slug)
  const cta='<a class="practice" href="../../#lesson-'+g.lesson+'">'+text('进入第 '+g.lesson+' 关练习','Practice in lesson '+g.lesson)+'</a>'
  html=['<!doctype html>','<html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',head,
   '</head><body><main class="tutorial"><header><a href="../../">Terminal Gym</a>'+swap+'</header>',
   '<h1>'+esc(g.title[en])+'</h1><p>'+esc(desc)+'</p>',cta,steps,
   '<aside>'+esc(g.note[en])+'</aside>',cta,
   '<nav>'+links+'<a href="../../commands/">'+text('命令百科','Commands')+'</a><a href="'+repo+'">GitHub</a></nav></main></body></html>'].join('\n')
 }
 fs.mkdirSync('dist/'+local,{recursive:true})
 fs.writeFileSync('dist/'+local+'index.html',html)
 pages.push({url,alt,html,local})
}
for(const page of [home,...guides,...bookPages.pages])for(const en of [0,1])build(page,en)
fs.writeFileSync('dist/page-info.js','const pageInfo='+JSON.stringify(info,null,2)+'\n')
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+p.url+'</loc></url>').join('\n')+'\n</urlset>\n')
const urls=new Set(pages.map(p=>p.url))
assert.equal(urls.size,pages.length)
for(const {html,url,alt} of pages){
 assert(html.includes('rel="canonical" href="'+url+'"'))
 assert(pages.some(p=>p.url===alt&&p.alt===url))
 assert(!html.includes('{{'))
 for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const dest=new URL(href,url)
  if(!dest.href.startsWith(root))continue
  const path=dest.pathname.slice(new URL(root).pathname.length)
  assert(fs.existsSync('dist/'+path+(path===''||path.endsWith('/')?'index.html':'')),href)
 }
}
console.log('✓',pages.length,'static pages, sitemap, internal links and tutorial commands')
