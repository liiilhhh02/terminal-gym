if(typeof module!=="undefined"){var labData=require("./book"), labShell=require("./shell")}
// Each reference page owns a disposable workspace. Never run a URL or an
// example on the user's behalf. Grade the observable result, not the spelling.
function checkExercise(name,r){
 if(r.failed||!r.trace.some(step=>step.cmd===name))return false
 const sample=typeof module!=="undefined"?labShell.createShell().run(labData[name].answer):createShell().run(commandBook[name].answer)
 const args=r.trace.find(step=>step.cmd===name).args
 switch(name){
  case 'ls':return r.out.split('\n').some(l=>l.startsWith('-rw')&&l.endsWith(' .secret'))
  case 'cd':return args[0]==='-'&&r.trace[0].p==='/home/guest/notes/-'&&r.cwd==="/home/guest"&&r.out===r.cwd
  case 'find':return r.out.split('\n').length===1&&r.out.replace(/^(~|\/home\/guest|\.)\//,'')==='notes/todo.txt'
  case 'wc':return r.trace.length>1&&r.trace.some(s=>s.args.some(a=>a.endsWith('todo.txt')))&&r.out===sample.out
  case 'sed':return r.fs.get("/home/guest/pets.txt")===sample.fs.get("/home/guest/pets.txt")&&r.out===sample.out
  default:return r.out===sample.out
 }
}
if(typeof module!=='undefined')module.exports=checkExercise
else{
 const el=id=>document.getElementById(id)
 const lang=document.documentElement.lang==='en'?'en':'zh'
 const t=(zh,en)=>lang==='en'?en:zh
 const name=document.querySelector('main').dataset.cmd
 if(!name){
  const search=el('filter')
  search.oninput=()=>{
   const q=search.value.trim().toLowerCase()
   let count=0
   for(const a of document.querySelectorAll('[data-key]')){
    const key=a.dataset.key
    a.hidden=![key,...commandBook[key].name,...commandBook[key].intro].join(' ').toLowerCase().includes(q)
    if(!a.hidden)count++
   }
   el('empty').hidden=count>0
  }
  search.oninput()
 }else{
  const field=el('line'),log=el('output'),status=el('feedback'),mode=el('mode')
  let shell=createShell(),items=[],pos=0,draft='',cycle=null
  const keys=()=>gymCatalog.available(mode.value,true).filter(k=>!['nano','help'].includes(k))
  function fill(s){field.value=s;field.focus();field.setSelectionRange(s.length,s.length);cycle=null}
  function prompt(){el('where').textContent=shell.cwd.replace(/^\/home\/guest(?=\/|$)/,'~')+(mode.value==='zsh'?' %':' $')}
  function write(s,kind=''){
   const row=document.createElement('div');row.textContent=s;row.className=kind;log.append(row)
   while(log.children.length>60)log.firstChild.remove()
   log.scrollTop=log.scrollHeight
  }
  for(const b of document.querySelectorAll('[data-example]')){
   b.onclick=()=>{fill(b.dataset.example);field.scrollIntoView({block:'nearest'})}
  }
  mode.onchange=()=>{cycle=null;prompt()}
  el('again').onclick=()=>{
   shell=createShell();items=[];pos=0;draft=''
   log.replaceChildren();status.textContent='';prompt();fill('')
  }
  field.oninput=()=>{cycle=null;pos=items.length}
  field.onkeydown=e=>{
   if(e.isComposing)return
   if(e.key==='Tab'&&(!e.shiftKey||cycle)){
    e.preventDefault()
    if(!cycle){
     const prefix=field.value.slice(0,field.selectionStart)
     const matches=shell.complete(prefix,keys())
     if(!matches.length)return
     cycle={matches,index:-1,base:prefix.replace(/[^\s|]*$/,''),tail:field.value.slice(field.selectionEnd)}
    }
    const c=cycle
    c.index=(c.index+(e.shiftKey?-1:1)+c.matches.length)%c.matches.length
    const prefix=c.base+c.matches[c.index]
    field.value=prefix+c.tail;field.setSelectionRange(prefix.length,prefix.length)
    if(c.matches.length===1)cycle=null
    return
   }
   cycle=null
   if(e.key==='ArrowUp'||e.key==='ArrowDown'){
    e.preventDefault()
    if(pos===items.length)draft=field.value
    pos=Math.max(0,Math.min(items.length,pos+(e.key==='ArrowUp'?-1:1)))
    fill(items[pos]??draft)
   }
   if(e.ctrlKey&&e.key==='c'&&field.selectionStart===field.selectionEnd){e.preventDefault();fill('')}
  }
  el('trial').onsubmit=e=>{
   e.preventDefault()
   const line=field.value.trim()
   if(!line)return
   write(el('where').textContent+' '+line,'good')
   items.push(line);pos=items.length;draft='';fill('');status.textContent=''
   if(line==='clear'){log.replaceChildren();return}
   if(line==='history'){write(items.join('\n'));return}
   if(['bash','zsh'].includes(line)){mode.value=line;prompt();return}
   try{
    const result=shell.run(line,mode.value==='zsh',mode.value,lang)
    if(result.out)write(result.out)
    if(checkExercise(name,result)){
     status.className='good'
     status.textContent=t('✓ 练习完成','✓ Exercise complete')
    }else if(result.trace.some(x=>x.cmd===name)&&!commandBook[name].examples.some(x=>x[0]===line)){
     status.className='ghost'
     status.textContent=t('还没达到目标。对照练习要求，检查参数和输出。','Check the arguments and output against the exercise goal.')
    }
   }catch(err){write(err.message,'bad');if(err.tip)write(err.tip)}
   prompt()
  }
  prompt()
 }
}
