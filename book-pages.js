const book=require('./dist/book')
const {createShell}=require('./dist/shell')
const assert=require('node:assert/strict')
const check=require('./dist/lab')
const index={section:'commands',slug:'',title:['Linux 命令百科与在线练习','Linux command reference and interactive practice'],intro:['按命令名或用途搜索。每个词条都有可运行的示例和一道小练习。','Search by command or task. Each page includes runnable examples and a short exercise.']}
const entries=Object.entries(book).map(([slug,data])=>({...data,slug,section:'commands',title:['Linux '+slug+' 命令：'+data.name[0],slug+' command: '+data.name[1]]}))
function content({g,en,text,esc,prefix,head,swap,lang}){
 const listing=!g.slug,back=listing?'../':'../../'
 const link=(row)=>'<a data-key="'+row.slug+'" href="'+(listing?'':'../')+row.slug+'/"><b>'+row.slug+'</b> '+esc(row.name[en])+'</a>'
 const path=prefix+'lab.js?v=0.6'
 const html=['<!doctype html>','<html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',head,
 '</head><body><main class="tutorial book" data-cmd="'+g.slug+'"><header><a href="'+back+'">Terminal Gym</a>',
 listing?'':'<a href="../">'+text('命令百科','Commands')+'</a>',swap+'</header>',
 '<h1>'+esc(g.title[en])+'</h1><p>'+esc(g.intro[en])+'</p>']
 if(listing){
  const label=text('搜索命令或用途，例如「统计」','Search by command or task, e.g. count')
  html.push('<input id="filter" type="search" aria-label="'+label+'" placeholder="'+label+'">','<section class="booklinks">'+entries.map(link).join('')+'</section><p id="empty" hidden>'+text('未找到匹配项','No matches')+'</p>')
 }else{
  const shell=createShell()
  const solution=shell.run(g.answer)
  assert(check(g.slug,solution),g.slug)
  html.push('<code class="syntax">'+esc(g.syntax)+'</code><section class="examples">')
  for(const example of g.examples){
   const [line]=example,r=createShell().run(line)
   assert(!r.failed&&r.out,line)
   html.push('<div><p>'+esc(example[en+1])+'</p><button data-example="'+esc(line)+'">'+text('填入','Insert')+'</button><pre><b>$ '+esc(line)+'</b>\n'+esc(r.out)+'</pre></div>')
  }
  html.push('</section><section class="lab"><div class="bar"><strong>'+text('练一练','Try it')+'</strong><span class="spacer"></span><select id="mode" aria-label="Shell"><option>zsh</option><option>bash</option></select><button id="again">'+text('重置','Reset')+'</button></div>',
  '<p>'+esc(g.goal[en])+'</p><div id="output" role="log"></div>',
  '<form id="trial"><b id="where">~ %</b><input id="line" aria-label="'+text('输入命令','Shell command')+'" placeholder="'+text('输入命令','Type a command')+'" autocomplete="off" spellcheck="false" autocapitalize="none" maxlength="300"><button id="run">'+text('运行','Run')+'</button></form>',
  '<div id="feedback" role="status"></div><details><summary>'+text('参考解法','One solution')+'</summary><code>'+esc(g.answer)+'</code></details></section>',
  '<p class="labnote">'+text('独立模拟终端，刷新即重置。Tab 补全，↑ ↓ 查看历史。','Temporary shell. Refresh to reset. Tab completes, ↑ ↓ recall commands.')+'</p>',
  '<a class="practice" href="../../#lesson-'+g.lesson+'">'+text('进入相关关卡 · '+g.lesson,'Related lesson · '+g.lesson)+'</a>',
  '<nav>'+entries.filter(row=>row!==g&&Math.abs(entries.indexOf(row)-entries.indexOf(g))<=2).map(link).join('')+'</nav>',
  ...['catalog','shell','book'].map(s=>'<script src="'+prefix+s+'.js?v=0.6"></script>'))
 }
 if(listing)html.push('<script src="'+prefix+'book.js?v=0.6"></script>')
 html.push('<footer><small id="version">v0.6</small></footer></main><script src="'+path+'"></script></body></html>')
 return html.join('\n')
}
module.exports={pages:[index,...entries],content}
