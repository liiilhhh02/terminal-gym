const $=id=>document.getElementById(id)
const input=$('cmd'),dialog=document.querySelector('dialog')
// Hand-drawn 12-pixel badges
const sprites=[
 '...y.y/...y.y.y/.y.y.y.y.y/.y.y.y.y.y/.yyyyyyyyy/.yyyyyyyyy.. /..yyyyyyyy.y/..yyyyyyyyyy/...yyyyyyyy/...yyyyyyy/....ooooo',
 '....rrrr/...rwwrrr/..rrr..rrr/..rr....rr/..rr....rr/..rrr..rrr/...rrrrrr/....rrrr/.....rr/.....rr/....bbbb',
 '/.yyyy/yywwyyyyyyy/yyyyyyyyyyyy/oooooooooooo/oyyyyyyyyyyo/oyyyyyyyyyyo/oyyyyyyyyyyo/oyyyyyyyyyyo/oooooooooooo',
 '/..bbbbbbbbb/.bcccccccbb/.bcwwccccbb/.bcccccccbb/.bcccccccbb/.bcccccycbb/.bcccccccbb/.bcccccccbb/.bcccccccbb/bbbbbbbbbbbb',
 '.wwwwwwww/.wwwwwwwbb/.wwwwwwwbbb/.wwwwwwwwww/.wbbbbbbbww/.wwwwwwwwww/.wbbbbbbbww/.wwwwwwwwww/.wbbbbbwwww/.wwwwwwwwww/.bbbbbbbbbb',
 '/...pppppp/..ppwwpppp/.ppwwpppppp/.pppppppppp/.pp..pp..pp/.pp..pp..pp/.pppppppppp/.pppppppppp/.ppp.pp.ppp/.pp......pp',
 '/.oooo/oyyyyyyyyyy/oyyyyyyyyyyo/oooooooooooo/oyyyyyygggyo/oyyyyyygggyo/oyyyyggggggg/oyyyyggggggg/ooooooogggo/.......ggg',
 '.........rr/........rwr/.......bbr/......yyb/.....yoy/....yoy/...yoy/..yoy/.wwy/.w/ggggggggggg',
 '...cccc/...cwwcc/.cc....cc/.cw....cc/.cc....cc/.cc....cc/..cc..cc/....cccrr/........rr/.........rr/..........rr',
 '.yyyyyyyyyy/.ywwyyyyyyy/yyyyyyyyyyyy/y.yy.yyyy.yy/y.yyyyyyy.yy/.yyyyyyyyyy/...yyyyyy/.....oo/.....yy/....yyyy/...oooooo',
 '....rrr/...rrrrr/..rrrrrrr/.rrrrrrrrr/rrrrrrrrrrr/.wwwwwwwww/.wwwwywwww/.wwbbbbbww/.wwwwywwww/.wwwyyywww/.wwwyyywww',
 '...yyy/..yyyyy/.yy...yy/.yy...yy/.yy...yy/.yy...yyyyyy/.yyyyyyyyyyy/..yyyyyyyyyy/.......yy.yy/.......yy.yy',
 '.gggggggggg/.gggggggggg/.gg......gg/.gg..gg..gg/.gg.gggg.gg/.gg..gg..gg/.gg..gg..gg/.gg..gg..gg/.gggggggggg/.gggggggggg',
 '.bbbbbbbbbb/.bbbbbbbbbb/.bb..bb..bb/.bb..bb..bb/.bb..bb..bb/.bb.bbbb.bb/.bb..bb..bb/.bb......bb/.bbbbbbbbbb/.bbbbbbbbbb',
 '/...oo..oo/...oo..oo/.oo......oo/.oo..oo..oo/....oooo/...oooooo/..oooooooo/..oooooooo/...oo..oo',
 '/.wwwwwwwwww/.wggggggggw/.wwwwwwwwww/.wggggggggw/.wwwwwwwwww/.wggggggggw/.wwwwwwwwww/.wggggggggw/.wwwwwwwwww',
 '/..cc...pp/..cc...pp/.cccc..pp/cccccc.pp/..cc...pp/..cc.pppppp/..cc..pppp/..cc...pp/..cc...pp',
 '..wwwwwww/..wbbbbbw/..wwwwwww/..wbbbwwwwww/..wwwwwggggw/..wbbbwwwwww/..wwwwwggggw/.....wwwwwww/.....wgggggw/.....wwwwwww',
 '/.ooooo/oyyyyyyyyyyy/oyyyyyyyyyyo/oooooooooooo/oyyyyyyyyyyo/oyybbbbbbbyo/oyybbbbbbbyo/oyyyyyyyyyyo/oooooooooooo',
 '/..rrr..rrr/.rrrrrrrrrr/rrrrrrrrrrrr/rrrwwwwwwrrr/rrrwrwwrwrrr/.rrwwwwwwrr/..rrrrrrrr/...rrrrrr/....rrrr/.....rr',
 '.....rrr/.....rrr/.....r/..bbbbbbbbb/.bccccccbbc/.bwwwwwcbbc/.bccccccbbc/.bbbbbbbbbb/.....oo/.....oo/.....oo',
 '/.yyyyyyyyyy/yooyyyyyyooy/yyyooyyooyyy/yyyyyooyyyyy/yyyyyyyyyyyy/yyyyyyyyyyyy/oooooooooooo',
 '....cc/...cccc/...cccc/..cccccc/.ccwwcccc/.ccwccccc/.cccccccc/..bbbbbb/...bbbb',
 '/..gggggg/..gwwwwg/..gggggg/..gwwwwg/..gggggg/....oo/....oo/....oo/....oo/..oooooo',
 '/.wwwwwwww/.wbbbbbwwrr/.wwwwwwrrr/.wbbbbyyy/.wwwwyyyw/.wbboywww/.wwowwwww/.wwwwwwww',
 '.....r/....rrr/...yyyyy/...ywwwy/...yyyyy/....rrr/....www/...rrrrr/...wwwww/..rrrrrrr/cccccccccccc',
 '...yyyyy/..yooyyyy/.yo...oyy/.yo...oyy/..yyyyyy/....yy/....yy/....yyyy/....yy/....yyyy',
 '/.rrrrrrrrrr/.rwwwwwwwwr/.rrrrrrrrrr/.rrrrrrrrrr/.rrrwwwrrrr/.rrrrrwrrrr/.rrrwwwrrrr/.rrrrrwrrrr/.rrrwwwrrrr/.rrrrrrrrrr',
 '....ggg/...ggggg/...ggggg/....ggg/....ggg/..ggggggg/.ggggggggg/.ooooooooo//.ggggggggg',
 '.....y/.....yyy/.....y/....www/...wwwww/..wwwwwww/.bbbbbbbbb/rrrrrrrrrrrr/.oooooooooo/..oooooooo/cccccccccccc'
]
function icon(i){
 const c=document.createElement('canvas');c.width=c.height=12
 const ctx=c.getContext('2d')
 sprites[i].split('/').forEach((row,y)=>[...row].forEach((v,x)=>{
  const color=({y:'#ffda5a',o:'#f59942',r:'#ff737b',w:'#f5fcff',b:'#679ce6',c:'#5ee7eb',g:'#76ea91',p:'#b49aff'})[v]
  if(color){ctx.fillStyle=color;ctx.fillRect(x,y,1,1)}
 }))
 return c
}
let state={lang:"zh",level:0,done:[],mode:'zsh',suggest:true,colors:true,aliases:true}
try{Object.assign(state,JSON.parse(localStorage.getItem('gym1')))}catch{}
// Explicit language URLs take priority over an earlier visit.
const hosted=typeof location!=='undefined'&&/^https?:$/.test(location.protocol)
if(hosted){
 state.lang=document.documentElement.lang==='en'?'en':'zh'
 // Keep assets anchored to the original URL when switching languages in place.
 for(const link of document.querySelectorAll('link[rel="stylesheet"],link[rel="icon"]'))link.href=link.href
}
const save=()=>{try{localStorage.setItem('gym1',JSON.stringify(state))}catch{}}
let shell,won,ghost='',cursor=0,draft='',historyList=[]
const t=(zh,en)=>state.lang==='en'?en:zh
const copy=i=>t(levels,englishLevels)[i]
const isZ=()=>state.mode==='zsh'
const commands=()=>gymCatalog.available(state.mode,state.aliases)
function button(text,fn){
 const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b
}
let playing=false,lessonShell,sandbox,lessonWon=false
const histories=[historyList,[]]
// Each lesson owns its checkpoint. Only a first visit inherits a finished
// predecessor from the same chapter. No history or draft goes into storage.
const workspaces=new Map()
function restore(key){
 if(workspaces.has(key))return workspaces.get(key)
 try{
  const data=JSON.parse(localStorage.getItem('gym.workspace.'+key))
  if(data)return Object.assign(createShell(key,data),{solved:!!data.solved})
 }catch{}
 return null
}
function persist(){
 const key=playing?'play':state.level
 shell.solved=won
 workspaces.set(key,shell)
 try{
  localStorage.setItem('gym.workspace.'+key,JSON.stringify({...shell.snapshot(),solved:won}))
  $('storage').hidden=true
 }catch{
  $('storage').hidden=false
  $('storage').textContent=t('本次改动仅在当前页面保留','Changes kept in this tab only')
 }
}
function openLesson(i){
 const saved=restore(i)
 if(saved)return saved
 const prior=i%10!==0&&state.done.includes(i-1)&&restore(i-1)
 return createShell(i,prior?.solved?prior.snapshot(true):null)
}
function togglePlay(){
 dismiss()
 if(!playing){
  lessonShell=shell;lessonWon=won
  sandbox??=restore('play')||createShell()
  shell=sandbox;won=false
 }else{
  shell=lessonShell;won=lessonWon
 }
 playing=!playing;state.playing=playing;save()
 historyList=histories[Number(playing)]
 cursor=historyList.length;draft=''
 $('log').replaceChildren()
 syncView();rail();promptLine();fill('')
}
function syncView(){
 $('lesson').hidden=playing
 $('rail').hidden=playing
 $('success').hidden=playing||!won
 $('terminal').classList.toggle('free',playing)
 $('reset').textContent=playing?t('重置沙盒','Reset sandbox'):t(...labels.reset)
 if(playing)log(t('自由练习 · 输入 help 搜索命令，nano 文件名 编辑文本。','Playground · Try help or nano filename to edit text.'),'ghost')
}
const chapters=[['入门','Basics'],['救助站值班','Shelter shift'],['小镇邮局','Town post']]
function rail(){
 const chapter=Math.floor(state.level/10)
 $('chapters').replaceChildren(...chapters.map((names,index)=>{
  const b=button(t(...names),()=>{
   if(playing)togglePlay()
   if(index===chapter)return
   const first=index*10
   const next=levels.slice(first,first+10).findIndex((_,n)=>!state.done.includes(first+n))
   start(first+Math.max(next,0))
  })
  b.setAttribute('aria-pressed',String(!playing&&index===chapter))
  return b
 }))
 const play=button('Playground',togglePlay)
 play.setAttribute('aria-pressed',String(playing))
 play.id='play'
 $('chapters').append(play)
 $('levels').replaceChildren(...levels.slice(chapter*10,chapter*10+10).map((_,n)=>{
  const i=chapter*10+n
  const [name]=copy(i)
  const b=button('',()=>start(i));b.title=(i+1)+' · '+name;b.setAttribute('aria-label',b.title)
  b.classList.toggle('done',state.done.includes(i));b.classList.toggle('active',state.level===i)
  b.append(icon(i));return b
 }))
 $('progress').textContent=state.done.length+' / '+levels.length
}
function start(i,reset=false){
 state.level=i;save();rail();shell=reset?createShell(i):openLesson(i);won=!!shell.solved
 persist()
 renderTask(i)
 $('extra').replaceChildren();$('log').replaceChildren();$('success').hidden=true
 cursor=historyList.length;fill('');promptLine()
 if(won){showSuccess();input.focus()}
}
function renderTask(i){
 const [title,desc]=copy(i)
 $('badge').replaceChildren(icon(i));$('title').textContent=title;$('desc').innerHTML=desc
 $('number').textContent=t('挑战 ','Challenge ')+String(i+1).padStart(2,'0')+' / '+levels.length
}
function translate(){
 document.documentElement.lang=t('zh-CN','en')
 if(typeof pageInfo!=='undefined'){
  const info=pageInfo[document.documentElement.lang]
  document.title=info.title
  const meta=(key,value)=>{document.querySelector(key).content=value}
  meta('meta[name="description"]',info.desc)
  meta('meta[property="og:title"]',info.title)
  meta('meta[property="og:description"]',info.desc)
  meta('meta[property="og:locale"]',t('zh_CN','en_US'))
  meta('meta[property="og:url"]',info.schema.url)
  document.querySelector('link[rel="canonical"]').href=info.schema.url
  document.querySelector('script[type="application/ld+json"]').textContent=JSON.stringify(info.schema)
  $('lang').lang=$('lang').hreflang=t('en','zh-CN')
  $('lang').href=t('en/','../')
  $('reading').outerHTML=info.reading
 }
 for(const [id,pair] of Object.entries(labels)){
  const el=$(id)
  if(el.querySelector('kbd'))el.lastChild.textContent=' '+t(...pair)
  else el.textContent=t(...pair)
 }
 input.setAttribute('aria-label',t('输入命令','Shell command'))
 $('close').setAttribute('aria-label',t('关闭','Close'))
}
$('lang').onclick=event=>{
 if(event?.metaKey||event?.ctrlKey||event?.shiftKey||event?.altKey)return
 event?.preventDefault()
 if(hosted)history.replaceState(null,'',$('lang').href)
 state.lang=t('en','zh')
 save();translate();rail();renderTask(state.level);syncView()
 if($('extra').querySelector('button')){$('extra').replaceChildren();$('answer').click()}
 else if($('extra').textContent)$('extra').textContent=copy(state.level)[2]
 if(won)showSuccess()
 dismiss()
 input.focus()
}
function promptLine(){
 const dir=shell.cwd.replace(/^\/home\/guest(?=\/|$)/,'~')
 $('prompt').textContent=isZ()?'➜ '+dir:'guest@gym:'+dir+'$'
 for(const mode of ['zsh','bash'])$(mode).classList.toggle('active',state.mode===mode)
 $('prefs').hidden=!isZ()
 $('accept').hidden=!isZ()||!state.suggest
}
function span(text,cls){const s=document.createElement('span');s.textContent=text;s.className=cls;return s}
function paint(){
 const v=input.value,first=v.trimStart().split(/\s/)[0]
 ghost=''
 if(!menu&&v&&isZ()&&state.suggest){
  const keys=commands()
  const match=[...historyList].reverse().concat(keys).find(h=>h.startsWith(v)&&h!==v&&keys.includes(h.split(/\s+/)[0]))
  if(match)ghost=match.slice(v.length)
 }
 const end=v.indexOf(first)+first.length
 $('paint').replaceChildren(span(v.slice(0,end),isZ()&&state.colors?(commands().includes(first)?'good':'bad'):''),v.slice(end),span(ghost,'ghost'))
 $('paint').style.left=-input.scrollLeft+'px'
}
input.placeholder=' '
function fill(v){input.value=v;dismiss();input.focus();input.setSelectionRange(v.length,v.length);paint()}
input.oninput=()=>{cursor=historyList.length;dismiss();paint()}
input.onscroll=paint
function log(text,cls=''){
 $('log').append(span(text+'\n',cls));$('log').scrollTop=$('log').scrollHeight
}
function reportError(error,line){
 log(error.message,'bad')
 const [cmd,arg]=line.split(/\s+/)
 const action=error.action||''
 const explanation=error.tip||(
  /quote|引号/i.test(error.message)?t('左右引号需要成对。用引号把含空格的文字包起来。','Close the quote using the same character that opened it.'):
  !commands().includes(cmd)?t('检查命令拼写，或按 Ctrl+K 按用途搜索。','Check the spelling or use Ctrl+K to search by task.'):
  cmd==='mkdir'&&arg?t('同名目录可能已存在。先用 ls 检查，再决定是否需要创建。','Check with ls before creating another directory.'):
  t('用 man 查看当前模拟终端支持的参数。','Use man to see supported arguments in this simulator.'))
 const details=document.createElement('details'),summary=document.createElement('summary')
 summary.textContent=t('为什么？','Why?')
 details.append(summary,explanation)
 const suggestion=action||(commands().includes(cmd)?'man '+cmd:'help '+cmd)
 details.append(button(suggestion,()=>fill(suggestion)))
 $('log').append(details)
 $('log').scrollTop=$('log').scrollHeight
}
function showSuccess(){
   let next=(state.level+1)%levels.length
   if(state.level===levels.length-1&&state.done.length<levels.length)next=levels.findIndex((_,i)=>!state.done.includes(i))
   const go=button(state.done.length===levels.length&&next===0?t('回到第一关','First lesson'):t('下一关','Next'),()=>start(next));go.id='next'
   $('success').replaceChildren(state.done.length===levels.length?t('✓ 全部完成！ ','✓ All done! '):t('✓ 挑战成功！ ','✓ Challenge complete! '),go)
   $('success').hidden=false;go.focus()
}
function run(){
 const line=input.value.trim()
 if(!line){input.focus();return}
 historyList.push(line);cursor=historyList.length;fill('')
 log($('prompt').textContent+' '+line,'good')
 if(/^help(?:\s|$)/.test(line))return guide(line.slice(4).trim())
 if(/^nano(?:\s|$)/.test(line))return editor(line.slice(4).trim())
 if(line==='clear')return $('log').replaceChildren()
 if(line==='history')return log(historyList.map((l,i)=>i+1+'  '+l).join('\n'))
 if(['bash','zsh'].includes(line))return change(line)
 try{
  const r=shell.run(line,isZ()&&state.aliases,state.mode,state.lang)
  promptLine()
  if(r.failed&&r.out)log(r.out,'bad')
  else if(r.out&&r.cmd==='ls'&&!r.trace.at(-1).args.some(a=>a.startsWith('-')&&a.includes('l'))){
   const base=r.trace.at(-1).directory
   for(const name of r.out.split('\n'))log(name,shell.isDir(base?base+'/'+name:name)?'directory':'')
  }else if(r.out)log(r.out)
  if(!playing&&!won&&!r.failed&&levels[state.level][4](r)){
   won=true
   if(!state.done.includes(state.level))state.done.push(state.level)
   save();rail()
   showSuccess()
  }else if(!playing&&!won&&state.level===0&&['echo','print'].includes(r.cmd))log(t('目标输出是 hello world，注意大小写和中间的空格。','Print hello world in lowercase with a space between the words.'),'ghost')
 }catch(e){promptLine();reportError(e,line)}finally{persist()}
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();run()}
// Keep the original prefix and suffix until the user edits or accepts a match.
let menu=null
function dismiss(){
 menu=null
 $('choices').replaceChildren()
 input.removeAttribute('aria-activedescendant')
 input.setAttribute('aria-expanded','false')
}
function preview(index){
 const m=menu
 m.index=(index+m.items.length)%m.items.length
 const item=m.items[m.index]
 const value=m.base+item
 input.value=value+m.tail
 input.focus()
 input.setSelectionRange(value.length,value.length)
 m.nodes.forEach((node,i)=>node.setAttribute('aria-selected',String(i===m.index)))
 const selected=m.nodes[m.index]
 input.setAttribute('aria-activedescendant',selected.id)
 selected.scrollIntoView({block:'nearest'})
 paint()
}
function complete(step=1){
 if(menu)return preview(menu.index+step)
 const pos=input.selectionStart,front=input.value.slice(0,pos)
 const tail=input.value.slice(input.selectionEnd)
 const items=shell.complete(front,commands()).map(s=>/^\s/.test(tail)?s.trimEnd():s)
 const base=front.replace(/[^\s|]*$/,'')
 if(items.length===1){
  const prefix=base+items[0]
  fill(prefix+tail)
  input.setSelectionRange(prefix.length,prefix.length)
  return
 }
 if(!items.length){
  $('choices').textContent=t('没有匹配项，试试 help。','No matches. Try help.')
  input.focus()
  return
 }
 const nodes=items.map((s,i)=>{
  const b=button(s,()=>{preview(i);dismiss();paint()})
  b.id='choice-'+i
  b.tabIndex=-1
  b.setAttribute('role','option')
  return b
 })
 menu={items,nodes,base,tail,original:input.value,pos,end:input.selectionEnd}
 $('choices').replaceChildren(...nodes)
 input.setAttribute('aria-expanded','true')
 preview(step<0?items.length-1:0)
}
input.onclick=()=>{if(menu){dismiss();paint()}}
function recall(d){
 if(cursor===historyList.length)draft=input.value
 cursor=Math.max(0,Math.min(historyList.length,cursor+d))
 fill(historyList[cursor]??draft)
}
input.onkeydown=e=>{
 if(e.isComposing)return
 const k=e.key
 if(e.ctrlKey&&k==='c'&&input.selectionStart===input.selectionEnd&&!String(getSelection())){
  e.preventDefault();log($('prompt').textContent+' '+input.value+'^C','ghost')
  cursor=historyList.length;draft='';fill('');return
 }
 if(e.ctrlKey&&k==='r'){e.preventDefault();historySearch();return}
 if(k==='Tab'&&(!e.shiftKey||menu)){
  e.preventDefault();complete(e.shiftKey?-1:1);return
 }
 if(menu&&k==='Escape'){
  e.preventDefault()
  const {original,pos,end}=menu
  fill(original);input.setSelectionRange(pos,end);return
 }
 if(menu&&k==='/'&&input.value[input.selectionStart-1]==='/'){
  e.preventDefault();dismiss();complete();return
 }
 if(menu&&['ArrowLeft','ArrowRight','Home','End',' '].includes(k)){
  if(k==='ArrowRight'||(k===' '&&input.value[input.selectionStart-1]===' '))e.preventDefault()
  dismiss();paint();return
 }
 if(k==='ArrowRight'&&ghost&&input.selectionStart===input.value.length){e.preventDefault();fill(input.value+ghost)}
 if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();recall(k==='ArrowUp'?-1:1)}
 if(e.ctrlKey&&['a','e','l','u'].includes(k)){
  e.preventDefault()
  if(k==='l')$('clear').click()
  else if(k==='u')fill('')
  else{const pos=k==='a'?0:input.value.length;input.setSelectionRange(pos,pos)}
 }
 if(k==='Escape')dismiss()
}
function change(mode){state.mode=mode;save();promptLine();fill(input.value)}
for(const m of ['zsh','bash'])$(m).onclick=()=>change(m)
$('screen').onclick=e=>{if(!e.target.closest('button,details')&&!getSelection().toString())input.focus()}
$('tab').onclick=()=>complete();$('accept').onclick=()=>fill(input.value+ghost)
$('prev').onclick=()=>recall(-1);$('enter').onclick=run
$('reset').onclick=()=>{
 if(!playing){
  if(confirm(t('恢复本关初始文件？其他关卡和通关记录会保留。','Restore this lesson’s original files? Other lessons and progress will stay intact.')))start(state.level,true)
  return
 }
 if(!confirm(t('清空 Playground 中的文件改动和命令历史？','Discard all Playground changes and history?')))return
 sandbox=shell=createShell();persist()
 historyList.length=0;cursor=0;draft=''
 $('log').replaceChildren();syncView();promptLine();fill('')
}
$('clear').onclick=()=>{$('log').replaceChildren();input.focus()}
$('hint').onclick=()=>{const el=$('extra');el.textContent=el.textContent===copy(state.level)[2]?'':copy(state.level)[2];input.focus()}
$('answer').onclick=()=>{
 const el=$('extra'),answer=levels[state.level][3]
 if(el.querySelector('button'))el.replaceChildren()
 else el.replaceChildren(t('初始目录下的解法　','From home: '),...answer.split('\n').map(line=>button(line+t('　[填入]',' [Insert]'),()=>fill(line))))
 input.focus()
}
function pop(name){$('heading').textContent=name;$('body').replaceChildren();dialog.showModal()}
function editor(name){
 if(!name)return log(t('用法：nano 文件名','Usage: nano filename'),'ghost')
 const data=shell.file(name)
 if(data===null)return log(t('请指定文件路径，先确认上级目录存在。','Use a file path with an existing parent directory.'),'bad')
 pop('nano · '+name)
 const area=document.createElement('textarea')
 area.value=data;area.spellcheck=false;area.maxLength=50000
 area.setAttribute('aria-label',name)
 const saveFile=()=>{
  const text=area.value
  shell.file(name,text&&!text.endsWith('\n')?text+'\n':text)
  persist();dialog.close();log(t('已保存 ','Saved ')+name,'good')
 }
 area.onkeydown=e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==='s'){e.preventDefault();saveFile()}
 }
 $('body').append(area,button(t('保存并退出','Save and close'),saveFile))
 area.focus()
}
function historySearch(){
 pop(t('搜索历史','Search history'))
 const field=document.createElement('input'),results=document.createElement('div')
 field.type='search';field.value=input.value
 field.placeholder=t('输入关键词','Filter history')
 field.setAttribute('aria-label',field.placeholder)
 results.id='matches'
 $('body').append(field,results)
 let index=0,rows=[]
 function select(n){
  if(!rows.length)return
  index=(n+rows.length)%rows.length
  rows.forEach((b,i)=>b.classList.toggle('selected',i===index))
  rows[index].scrollIntoView({block:'nearest'})
 }
 field.oninput=()=>{
  rows=[...new Set(historyList.slice().reverse())].filter(s=>s.includes(field.value)).map(s=>button(s,()=>{dialog.close();fill(s)}))
  results.replaceChildren(...rows)
  if(!rows.length)results.textContent=t('没有匹配的历史命令','No matching history')
  select(0)
 }
 field.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Enter'){e.preventDefault();rows[index]?.click()}
  if((e.ctrlKey&&e.key==='r')||['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();select(index+(e.key==='ArrowUp'?-1:1))
  }
 }
 field.oninput();field.focus()
}
function guide(initial=''){
 pop(state.mode+' / '+t('搜索命令','Search commands'))
 const field=document.createElement('input'),results=document.createElement('div')
 field.type='search'
 field.placeholder=t('输入命令或用途，例如 grep、复制','Command or task, e.g. grep, copy')
 field.setAttribute('aria-label',field.placeholder)
 field.autocomplete='off'
 field.spellcheck=false
 field.value=initial
 results.id='matches'
 results.setAttribute('aria-live','polite')
 $('body').append(field,results)
 let selected=0,items=[]
 function insert(text){dialog.close();fill(text)}
 function highlight(index){
  if(!items.length)return
  selected=(index+items.length)%items.length
  items.forEach((el,i)=>el.classList.toggle('selected',selected===i))
  items[selected].scrollIntoView({block:'nearest'})
 }
 function update(){
  const q=field.value.trim(),matches=gymCatalog.searchCatalog(q,commands())
  results.replaceChildren()
  items=[]
  if(!q)return
  if(!matches.length){
   results.textContent=t('没有匹配的命令','No matching command')
   return
  }
  for(const k of matches){
   const [zh,en,...examples]=gymCatalog.catalog[k]
   const row=button('',()=>insert(k+' '))
   row.append(span(k,'good'),span(t(zh,en),''))
   items.push(row)
   results.append(row)
   if(k===q.toLowerCase()||matches.length===1){
    if(typeof pageInfo!=='undefined'&&pageInfo[document.documentElement.lang]?.commands?.includes(k)){
     const link=document.createElement('a')
     link.href='commands/'+k+'/'
     link.target='_blank'
     link.rel='noopener'
     link.textContent=t('打开 '+k+' 练习 ↗','Practice '+k+' ↗')
     results.append(link)
    }
    for(const example of examples){
     const b=button('$ '+example,()=>insert(example))
     b.className='sample'
     items.push(b)
     results.append(b)
    }
   }
  }
  highlight(0)
 }
 field.oninput=update
 field.onkeydown=e=>{
  if(e.isComposing)return
  if(['ArrowDown','ArrowUp','Enter'].includes(e.key)){
   e.preventDefault()
   if(e.key==='Enter')items[selected]?.click()
   else highlight(selected+(e.key==='ArrowDown'?1:-1))
  }
 }
 update();field.focus()
}
$('guide').onclick=()=>guide()
document.addEventListener('keydown',e=>{
 if(!dialog.open&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault();guide()
 }
})
$('prefs').onclick=()=>{
 if(!isZ())return
 pop(t('zsh 插件设置','zsh plugin settings'))
 $('body').append(t('仅在 zsh 模式下生效','Only active in zsh mode'))
 for(const [key,label] of Object.entries(plugins)){
  const l=document.createElement('label'),box=document.createElement('input')
  box.type='checkbox';box.checked=state[key];box.onchange=()=>{state[key]=box.checked;save();promptLine();paint()}
  l.append(box,' '+label);$('body').append(l)
 }
}
$('close').onclick=()=>dialog.close();dialog.onclose=()=>input.focus()
function openLinkedLesson(){
 if(typeof location==='undefined')return false
 const match=/^#lesson-([1-9]\d*)$/.exec(location.hash)
 if(!match||Number(match[1])>levels.length)return false
 if(playing)togglePlay()
 state.playing=false
 start(Number(match[1])-1)
 if(hosted)history.replaceState(null,'',location.pathname+location.search)
 return true
}
translate()
if(!openLinkedLesson()){
 start(state.level)
 if(state.playing)togglePlay()
}
if(hosted)window.addEventListener('hashchange',openLinkedLesson)
