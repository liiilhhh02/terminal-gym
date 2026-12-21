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
 '.yyyyyyyyyy/.ywwyyyyyyy/yyyyyyyyyyyy/y.yy.yyyy.yy/y.yyyyyyy.yy/.yyyyyyyyyy/...yyyyyy/.....oo/.....yy/....yyyy/...oooooo'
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
const save=()=>{try{localStorage.setItem('gym1',JSON.stringify(state))}catch{}}
let shell,won,ghost='',cursor=0,draft='',historyList=[]
const t=(zh,en)=>state.lang==='en'?en:zh
const copy=i=>t(levels,englishLevels)[i]
const isZ=()=>state.mode==='zsh'
const commands=()=>gymCatalog.available(state.mode,state.aliases)
function button(text,fn){
 const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b
}
function rail(){
 $('levels').replaceChildren(...levels.map((_,i)=>{
  const [name]=copy(i)
  const b=button('',()=>start(i));b.title=(i+1)+' · '+name;b.setAttribute('aria-label',b.title)
  b.classList.toggle('done',state.done.includes(i));b.classList.toggle('active',state.level===i)
  b.append(icon(i));return b
 }))
 $('progress').textContent=state.done.length+' / '+levels.length
}
function start(i){
 state.level=i;save();rail();shell=createShell();won=false
 renderTask(i)
 $('extra').replaceChildren();$('log').replaceChildren();$('success').hidden=true
 cursor=historyList.length;fill('');promptLine()
}
function renderTask(i){
 const [title,desc]=copy(i)
 $('badge').replaceChildren(icon(i));$('title').textContent=title;$('desc').innerHTML=desc
 $('number').textContent=t('挑战 ','Challenge ')+String(i+1).padStart(2,'0')+' / '+levels.length
}
function translate(){
 document.documentElement.lang=t('zh-CN','en')
 document.title='Terminal Gym · '+t('命令行入门','Command line basics')
 for(const [id,pair] of Object.entries(labels)){
  const el=$(id)
  if(el.querySelector('kbd'))el.lastChild.textContent=' '+t(...pair)
  else el.textContent=t(...pair)
 }
 input.setAttribute('aria-label',t('输入命令','Shell command'))
 $('close').setAttribute('aria-label',t('关闭','Close'))
}
$('lang').onclick=()=>{
 state.lang=t('en','zh')
 save();translate();rail();renderTask(state.level)
 if($('extra').querySelector('button')){$('extra').replaceChildren();$('answer').click()}
 else if($('extra').textContent)$('extra').textContent=copy(state.level)[2]
 if(won)showSuccess()
 $('choices').replaceChildren()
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
 if(v&&isZ()&&state.suggest){
  const keys=commands()
  const match=[...historyList].reverse().concat(keys).find(h=>h.startsWith(v)&&h!==v&&keys.includes(h.split(/\s+/)[0]))
  if(match)ghost=match.slice(v.length)
 }
 const end=v.indexOf(first)+first.length
 $('paint').replaceChildren(span(v.slice(0,end),isZ()&&state.colors?(commands().includes(first)?'good':'bad'):''),v.slice(end),span(ghost,'ghost'))
 $('paint').style.left=-input.scrollLeft+'px'
}
input.placeholder=' '
function fill(v){input.value=v;$('choices').replaceChildren();input.focus();input.setSelectionRange(v.length,v.length);paint()}
input.oninput=()=>{cursor=historyList.length;$('choices').replaceChildren();paint()}
input.onscroll=paint
function log(text,cls=''){
 $('log').append(span(text+'\n',cls));$('log').scrollTop=$('log').scrollHeight
}
function showSuccess(){
   let next=(state.level+1)%levels.length
   if(state.level===levels.length-1&&state.done.length<levels.length)next=levels.findIndex((_,i)=>!state.done.includes(i))
   const go=button(state.done.length===levels.length&&next===0?t('从头练习','Start over'):t('下一关','Next'),()=>start(next));go.id='next'
   $('success').replaceChildren(state.done.length===levels.length?t('✓ 全部完成！ ','✓ All done! '):t('✓ 挑战成功！ ','✓ Challenge complete! '),go)
   $('success').hidden=false;go.focus()
}
function run(){
 const line=input.value.trim()
 if(!line){input.focus();return}
 historyList.push(line);cursor=historyList.length;fill('')
 log($('prompt').textContent+' '+line,'good')
 if(/^help(?:\s|$)/.test(line))return guide(line.slice(4).trim())
 if(line==='clear')return $('log').replaceChildren()
 if(line==='history')return log(historyList.map((l,i)=>i+1+'  '+l).join('\n'))
 if(['bash','zsh'].includes(line))return change(line)
 try{
  const r=shell.run(line,isZ()&&state.aliases,state.mode,state.lang)
  promptLine()
  if(r.out)log(r.out)
  if(!won&&levels[state.level][4](r)){
   won=true
   if(!state.done.includes(state.level))state.done.push(state.level)
   save();rail()
   showSuccess()
  }else if(!won&&state.level===0&&['echo','print'].includes(r.cmd))log(t('目标输出是 hello world，注意大小写和中间的空格。','Print hello world in lowercase with a space between the words.'),'ghost')
 }catch(e){log(e.message,'bad')}
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();run()}
function complete(){
 const pos=input.selectionStart,front=input.value.slice(0,pos),tail=input.value.slice(pos)
 const list=shell.complete(front,commands()),base=front.replace(/[^\s|]*$/,'')
 const choose=s=>{fill(base+s+tail);input.setSelectionRange(base.length+s.length,base.length+s.length)}
 if(list.length===1)return choose(list[0])
 $('choices').replaceChildren(...list.map(s=>button(s,()=>choose(s))))
 if(!list.length)$('choices').textContent=t('没有匹配项，试试 help。','No matches. Try help.')
 input.focus()
}
function recall(d){
 if(cursor===historyList.length)draft=input.value
 cursor=Math.max(0,Math.min(historyList.length,cursor+d))
 fill(historyList[cursor]??draft)
}
input.onkeydown=e=>{
 if(e.isComposing)return
 const k=e.key
 if(k==='Tab'&&!e.shiftKey){e.preventDefault();complete()}
 if(k==='ArrowRight'&&ghost&&input.selectionStart===input.value.length){e.preventDefault();fill(input.value+ghost)}
 if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();recall(k==='ArrowUp'?-1:1)}
 if(e.ctrlKey&&['a','e','l','u'].includes(k)){
  e.preventDefault()
  if(k==='l')$('clear').click()
  else if(k==='u')fill('')
  else{const pos=k==='a'?0:input.value.length;input.setSelectionRange(pos,pos)}
 }
 if(k==='Escape')$('choices').replaceChildren()
}
function change(mode){state.mode=mode;save();promptLine();fill(input.value)}
for(const m of ['zsh','bash'])$(m).onclick=()=>change(m)
$('screen').onclick=e=>{if(e.target.tagName!=='BUTTON'&&!getSelection().toString())input.focus()}
$('tab').onclick=complete;$('accept').onclick=()=>fill(input.value+ghost)
$('prev').onclick=()=>recall(-1);$('enter').onclick=run
$('reset').onclick=()=>start(state.level)
$('clear').onclick=()=>{$('log').replaceChildren();input.focus()}
$('hint').onclick=()=>{const el=$('extra');el.textContent=el.textContent===copy(state.level)[2]?'':copy(state.level)[2];input.focus()}
$('answer').onclick=()=>{
 const el=$('extra'),answer=levels[state.level][3]
 if(el.querySelector('button'))el.replaceChildren()
 else el.replaceChildren(t('初始目录下的解法　','From home: '),button(answer+t('　[填入]',' [Insert]'),()=>fill(answer)))
 input.focus()
}
function pop(name){$('heading').textContent=name;$('body').replaceChildren();dialog.showModal()}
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
translate()
start(state.level)
