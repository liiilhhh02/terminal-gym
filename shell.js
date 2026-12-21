const letter='To Mina: The last ferry leaves at sunset.\n'
const roster='cat Luna\ndog Max\ncat Milo\nbird Sky\ndog Pip\n'
const night='18:00 OPEN\n19:00 FEED Luna\n20:00 FEED Max\n21:00 CLOSE\n'
const home='/home/guest'
const {available,shortHelp,manual}=typeof module!=='undefined'?require('./catalog'):gymCatalog
function createShell(level=0,snapshot=null){
 const fs=new Map([['/',null],['/home',null],[home,null],[home+'/notes',null],[home+'/notes/todo.txt','read\nwalk\ncode\n'],[home+'/hello.txt','Hello, guest!\n'],[home+'/.secret','Keep going!\n'],[home+'/pets.txt','cat Luna\ndog Max\ncat Milo\nbird Sky\n']])
 if(level>=10&&level<20){
  fs.set(home+'/shelter',null)
  fs.set(home+'/shelter/arrivals.txt',roster)
  if(level===19){
   fs.set(home+'/archive',null)
   fs.set(home+'/archive/night.log',night)
  }else fs.set(home+'/shelter/night.log',night)
 }
 // Standalone starting points for skips and resets. A saved workspace
 // supersedes these defaults during continuous play.
 if(level>=20){
  for(const d of ['post','post/pier-7','post/pier-7/box-3'])fs.set(home+'/'+d,null)
  fs.set(home+'/post/letter.txt',letter)
  fs.set(home+'/post/routes.txt','Kai hill-5\nMina pier-7\nLin mill-2\n')
  fs.set(home+'/post/pier-7/.instructions','Leave letter.txt in box-3.\n')
  if(level>=21)fs.set(home+'/mailbox',null)
  if(level>=22)fs.set(home+(level>=28?'/post/pier-7/box-3':'/mailbox')+'/letter.txt',letter)
  if(level>=25)fs.set(home+'/mailbox/route.txt','Mina pier-7\n'+(level>=29?'DELIVERED\n':''))
 }
 const stack=[]
 let cwd=home,previous
 if(snapshot){
  const saved=new Map(snapshot.entries)
  if(saved.get('/')!==null||saved.get(home)!==null||saved.get(snapshot.cwd)!==null||
    [...saved].some(([k,v])=>typeof k!=='string'||!k.startsWith('/')||
      (v!==null&&typeof v!=='string')||k!=='/'&&saved.get(k.slice(0,k.lastIndexOf('/'))||'/')!==null))
   throw Error('Invalid workspace')
  fs.clear()
  for(const [name,value] of saved)fs.set(name,value)
  cwd=snapshot.cwd
  previous=snapshot.previous
  stack.push(...snapshot.stack.filter(d=>fs.get(d)===null))
 }
 function snapshotOf(next=false){
  return {entries:[...fs],cwd:next?home:cwd,previous:next?undefined:previous,stack:next?[]:[...stack]}
 }
 function path(p='.'){
  if(p==='~'||p.startsWith('~/'))p=home+p.slice(1)
  const parts=[]
  for(const name of (p.startsWith('/')?p:cwd+'/'+p).split('/')){
   if(name==='..')parts.pop()
   else if(name && name!=='.')parts.push(name)
  }
  return '/'+parts.join('/')
 }
 function names(d){
  const start=d==='/'?'/':d+'/'
  return [...fs.keys()].filter(k=>k!==d&&k.startsWith(start)&&!k.slice(start.length).includes('/')).map(k=>k.slice(start.length)).sort()
 }
 function complete(line,commands){
  const words=line.split(/[|;&>]/).pop().trimStart().split(/\s+/),word=words.pop()
  if(!words.length||words.length===1&&['tldr','man','help','type','whence'].includes(words[0]))return commands.filter(c=>c.startsWith(word)).map(c=>c+' ')
  const prefix=word.slice(0,word.lastIndexOf('/')+1),dir=path(prefix||'.')
  return names(dir).filter(n=>n.startsWith(word.slice(prefix.length))&&(!n.startsWith('.')||word.slice(prefix.length).startsWith('.')))
   .filter(n=>words[0]!=='cd'||fs.get(path(prefix+n))===null)
   .map(n=>prefix+n+(fs.get(path(prefix+n))===null?'/':' '))
 }
 function wildcard(name,pattern){
      // Wildcards are matched literally except * and ?, with no regex evaluation.
      let i=0,j=0,star=-1,mark=0
      while(i<name.length){
       if(pattern[j]==='*'){star=j++;mark=i}
       else if(pattern[j]==='?'||pattern[j]===name[i]){i++;j++}
       else if(star>=0){i=++mark;j=star+1}
       else return false
      }
      return !pattern.slice(j).replaceAll('*','')
     }
 // Only the teaching grammar below is interpreted. Never execute host code.
 function parse(line,msg){
  const groups=[]
  let group={op:';',stages:[[]]},word='',quote='',started=false,quoted=false,redirect=''
  function flush(){
   if(!started)return
   if(redirect){group.target={name:word,append:redirect==='>>'};redirect=''}
   else group.stages.at(-1).push({word,quoted})
   word='';started=false;quoted=false
  }
  function syntax(){throw Error(msg('请检查管道、连接符和输出文件名。','Check pipes, separators and the output file name.'))}
  function finish(){
   flush()
   if(redirect||group.stages.some(s=>!s.length))syntax()
   groups.push(group)
  }
  for(let i=0;i<line.length;i++){
   const c=line[i]
   if(quote){if(c===quote)quote='';else word+=c;continue}
   if(c==='"'||c==="'"){quote=c;quoted=true;started=true;continue}
   if(/\s/.test(c)){flush();continue}
   if(!'|;&>'.includes(c)){word+=c;started=true;continue}
   flush()
   if(redirect)syntax()
   if(c==='>'){
    if(group.target)syntax()
    redirect='>'
    if(line[i+1]==='>'){redirect='>>';i++}
   }else if(c==='|'){
    if(group.target)syntax()
    group.stages.push([])
   }else{
    if(c==='&'&&line[++i]!=='&')syntax()
    finish()
    group={op:c,stages:[[]]}
   }
  }
  if(quote)throw Error(msg('引号还没有闭合。','Unclosed quote.'))
  if(started||group.stages.length>1||group.stages[0].length||redirect||group.op==='&'||!groups.length)finish()
  return groups
 }
 function expand({word,quoted},mode,msg){
  if(quoted||!/[?*]/.test(word))return [word]
  const base=word.slice(0,word.lastIndexOf('/')+1),pattern=word.slice(base.length)
  const hits=names(path(base||'.')).filter(n=>(!n.startsWith('.')||pattern.startsWith('.'))&&wildcard(n,pattern))
  if(!hits.length&&mode==='zsh')throw Error(msg('没有匹配的文件：','No matches found: ')+word)
  return hits.length?hits.map(n=>base+n):[word]
 }
 function run(line,aliases=false,mode='zsh',lang='zh'){
  const msg=(zh,en)=>lang==='en'?en:zh
  const groups=parse(line,msg),outputs=[]
  let last,failed=false
  for(const {op,stages,target} of groups){
   if(op==='&'&&failed)continue
   try{
    const dest=target&&path(target.name)
    if(target&&(!target.name||target.name.endsWith('/')||fs.get(dest)===null||fs.get(path(dest+'/..'))!==null))
     throw Error(msg('无法写入文件：','Cannot write file: ')+target.name)
    const expanded=stages.map(stage=>stage.flatMap(token=>expand(token,mode,msg)))
    last=execute(expanded,aliases,mode,lang,msg)
    failed=last.failed
    if(target){
     const content=(target.append?fs.get(dest)||'':'')+last.raw
     if(content.length>100000)throw Error(msg('文件过大。','File too large.'))
     fs.set(dest,content)
     last.out=''
     last.redirect=dest
    }
    if(last.out)outputs.push(last.out)
   }catch(error){
    if(groups.length===1)throw error
    failed=true
    outputs.push(error.message)
    last={cmd:'',trace:[],cwd,fs,failed:true}
   }
  }
  return {...last,out:outputs.join('\n')}
 }
 function problem(message,tip,action){
  throw Object.assign(new Error(message),{tip,action})
 }
 function pathError(cmd,name,msg){
  const value=fs.get(path(name))
  if(value===null)problem(cmd+': '+name+': Is a directory',
   msg('这是目录。先列出目录里的文件，再读取具体文件。','This is a directory. List its contents, then read a file inside it.'),'ls '+name)
  if(value!==undefined)problem(cmd+': '+name+': Not a directory',
   msg('这是文件。cd 只能进入目录，cat 可以查看文件。','This is a file. Use cd for directories and cat to read files.'),'cat '+name)
  const dir=path(name+'/..')
  problem(cmd+': '+name+': No such file or directory',
   msg('当前目录是 '+cwd+'。检查大小写，也可以按 Tab 补全路径。','You are in '+cwd+'. Check capitalization or use Tab to complete the path.'),
   fs.get(dir)===null?'ls -a '+dir:'pwd')
 }
 function execute(stages,aliases,mode,lang,msg){
  const keys=available(mode,aliases)
  const vars={HOME:home,USER:'guest',SHELL:'/bin/'+mode,PWD:cwd}
  let out,cmd,args
  const trace=[]
  for(const stage of stages){
   ;[cmd,...args]=stage
   if(!keys.includes(cmd)){
    const likely=keys.find(k=>k.length>1&&cmd.length===k.length&&[...k].filter((c,i)=>cmd[i]!==c).length===1)
    problem(msg('未识别命令：','Unknown command: ')+cmd,
     likely?msg('是不是想输入 ','Did you mean ')+likely+'?':msg('按 Ctrl+K 搜索可用命令。','Press Ctrl+K to search commands.'),
     likely?[likely,...args].join(' '):'help '+cmd)
   }
   const usage=()=>{throw Error(shortHelp(cmd,lang))}
   if(aliases&&cmd==='la'){cmd='ls';args.unshift('-a')}
   if(aliases&&cmd==='..'){cmd='cd';args.unshift('..')}
   const p=path(args[0]||'.')
   trace.push({cmd,args,p})
   const read=f=>{
    if(f===undefined){if(out===undefined)throw Error(msg('请指定文件名，或通过 | 传入内容。','Specify a file or pipe in text with |.'));return out}
    const data=fs.get(path(f))
    if(typeof data!=='string')pathError(cmd,f,msg)
    return data
   }
   const lines=s=>s?s.replace(/\n$/,'').split('\n'):[]
   const join=a=>a.length?a.join('\n')+'\n':''
   if(['cd','touch','mkdir','cp','mv','rm','rmdir','pushd','popd'].includes(cmd)&&stages.length>1)throw Error(msg('请单独运行目录或文件操作。','Run file and directory changes separately.'))
   if(['pwd','whoami'].includes(cmd)&&args.length)throw Error(msg(cmd+' 无需参数。',cmd+' takes no arguments.'))
   if(['cd','touch','mkdir'].includes(cmd)&&args.length>1)throw Error(msg('这里一次只支持一个路径。','Use one path at a time.'))
   switch(cmd){
    case 'man':{
     if(args.length!==1||!keys.includes(args[0]))usage()
     out=manual(args[0],lang,mode);break
    }
    case 'tldr':{
     if(args.length>1)usage()
     if(!args.length){out=shortHelp('tldr',lang);break}
     if(!keys.includes(args[0]))throw Error(msg('当前终端没有这条命令：','Unavailable in this shell: ')+args[0])
     out=shortHelp(args[0],lang);break
    }
    case 'pushd':case 'popd':case 'dirs':{
     if(cmd==='pushd'){
      if(args.length!==1||fs.get(p)!==null)usage()
      stack.push(cwd);cwd=p
     }else if(cmd==='popd'){
      if(!stack.length)throw Error(msg('目录栈为空。','Directory stack is empty.'))
      cwd=stack.pop()
     }
     out=[cwd,...stack.slice().reverse()].join(' ');break
    }
    case 'cp':case 'mv':{
     if(args.length!==2||typeof fs.get(p)!=='string'||!args[1])usage()
     let dest=path(args[1])
     if(fs.get(dest)===null)dest=path(dest+'/'+p.split('/').pop())
     else if(args[1].endsWith('/'))usage()
     if(fs.get(path(dest+'/..'))!==null||fs.get(dest)===null||dest===p)usage()
     fs.set(dest,fs.get(p))
     if(cmd==='mv')fs.delete(p)
     out='';break
    }
    case 'rmdir':case 'rm':
     if(args.length!==1||!fs.has(p))usage()
     if(cmd==='rm'?fs.get(p)===null:fs.get(p)!==null||names(p).length||[cwd,home,'/',...stack].includes(p))
      throw Error(msg('rm 只删除文件，rmdir 只删除未使用的空目录。','Use rm for files and rmdir for unused empty directories.'))
     fs.delete(p);out='';break
    case 'tree':case 'find':{
     const opts=[...args],root=opts[0]&&!opts[0].startsWith('-')?opts.shift():'.'
     const dir=path(root)
     if(fs.get(dir)!==null||opts.length&&(cmd==='tree'||opts.length!==2||
       !['-name','-type'].includes(opts[0])||opts[0]==='-type'&&!['d','f'].includes(opts[1])))usage()
     const matches=(name,isDir)=>{
      if(!opts.length)return true
      if(opts[0]==='-type')return opts[1]===(isDir?'d':'f')
      const pattern=opts[1]
      return wildcard(name,pattern)
     }
     const rows=[]
     function walk(d,label,prefix){
      const entries=names(d).filter(n=>cmd==='find'||!n.startsWith('.'))
      entries.forEach((n,i)=>{
       const child=path(d+'/'+n),folder=fs.get(child)===null,last=i===entries.length-1
       const next=label.replace(/\/$/,'')+'/'+n
       if(cmd==='tree')rows.push(prefix+(last?'└── ':'├── ')+n)
       else if(matches(n,folder))rows.push(next)
       if(folder)walk(child,next,prefix+(last?'    ':'│   '))
      })
     }
     const label=root.replace(/^~(?=\/|$)/,home)
     if(matches(dir.split('/').pop(),true))rows.push(label)
     walk(dir,label,'');out=join(rows);break
    }
    case 'head':case 'tail':{
     const options=[...args]
     let n=10
     if(options[0]==='-n'){options.shift();n=Number(options.shift())}
     else if(/^-\d+$/.test(options[0]))n=Number(options.shift().slice(1))
     if(!Number.isInteger(n)||n<0||options.length>1)usage()
     const rows=lines(read(options[0]))
     out=join(cmd==='head'?rows.slice(0,n):n?rows.slice(-n):[]);break
    }
    case 'awk':{
     // Whitelisted field selection only. No evaluation of user programs.
     const a=[...args]
     let sep=null
     if(a[0]?.startsWith('-F')){
      sep=a.shift().slice(2)||a.shift()
      if(sep?.length!==1)usage()
     }
     const match=/^\s*\{\s*print\s+\$(\d+|NF)\s*\}\s*$/.exec(a.shift()||'')
     if(!match||a.length>1)usage()
     out=join(lines(read(a[0])).map(l=>{
      const fields=sep===null?l.trim().split(/\s+/):l.split(sep)
      if(match[1]==='0')return l
      return fields[match[1]==='NF'?fields.length-1:Number(match[1])-1]||''
     }))
     break
    }
    case 'sed':{
     const a=[...args]
     if(a[0]==='-n'){
      const m=/^([1-9]\d*)(?:,([1-9]\d*))?p$/.exec(a[1]||'')
      if(!m||a.length>3)usage()
      const start=Number(m[1]),end=Number(m[2]||m[1])
      out=join(lines(read(a[2])).slice(start-1,Math.max(start,end)))
     }else{
      const m=/^s\/([^/]+)\/([^/]*)\/(g?)$/.exec(a[0]||'')
      if(!m||a.length>2)usage()
      out=join(lines(read(a[1])).map(l=>m[3]?l.replaceAll(m[1],()=>m[2]):l.replace(m[1],()=>m[2])))
     }
     break
    }
    case 'cut':{
     let sep='\t',field
     const a=[...args]
     while(a[0]?.startsWith('-')){
      const flag=a.shift(),value=flag.slice(2)||a.shift()
      if(flag[1]==='d')sep=value
      else if(flag[1]==='f')field=Number(value)
      else usage()
     }
     if(sep?.length!==1||!Number.isInteger(field)||field<1||a.length>1)usage()
     out=join(lines(read(a[0])).map(l=>l.includes(sep)?l.split(sep)[field-1]||'':l));break
    }
    case 'uniq':{
     const count=args[0]==='-c',rows=[]
     if(args.length>Number(count)+1)usage()
     for(const l of lines(read(args[Number(count)]))){
      if(rows.at(-1)?.text===l)rows.at(-1).n++
      else rows.push({text:l,n:1})
     }
     out=join(rows.map(r=>(count?String(r.n).padStart(7)+' ':'')+r.text));break
    }
    case 'tr':{
     if(args.length!==2||!args[0]||!args[1])usage()
     const expand=s=>s==='a-z'?'abcdefghijklmnopqrstuvwxyz':s==='A-Z'?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':s
     const [from,to]=args.map(expand)
     out=Array.from(read(),c=>from.includes(c)?to[Math.min(from.indexOf(c),to.length-1)]:c).join('');break
    }
    case 'rev':out=join(lines(read(args[0])).map(l=>[...l].reverse().join('')));break
    case 'dirname':case 'basename':case 'realpath':{
     if(args.length!==1)usage()
     const name=args[0].replace(/^~(?=\/|$)/,home).replace(/\/+$/,'')||'/'
     out=cmd==='realpath'?p:cmd==='basename'?name.split('/').pop()||'/':name.includes('/')?name.slice(0,name.lastIndexOf('/'))||'/':'.'
     break
    }
    case 'date':{
     const d=new Date()
     if(args.length&&args[0]!=='+%F')usage()
     out=args.length?[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-'):d.toString()
     break
    }
    case 'env':case 'printenv':
     if(cmd==='env'&&args.length)usage()
     out=join(args.length?args.filter(k=>Object.hasOwn(vars,k)).map(k=>vars[k]):Object.entries(vars).map(([k,v])=>k+'='+v));break
    case 'hostname':out='gym';break
    case 'alias':out=keys.includes('la')?"alias la='ls -a'\nalias ..='cd ..'":'';break
    case 'type':case 'whence':{
     if(!args.length||args.some(k=>!keys.includes(k)))usage()
     out=join(args.map(k=>{
      if(k==='la'||k==='..')return k+' = '+(k==='la'?'ls -a':'cd ..')
      const builtin='cd pwd echo print whence shopt compgen setopt pushd popd dirs history alias help type'.split(' ').includes(k)
      return cmd==='whence'?(builtin?k:'/usr/bin/'+k):k+' is '+(builtin?'a shell builtin':'/usr/bin/'+k)
     }));break
    }
    case 'seq':{
     const start=args.length===1?1:Number(args[0]),end=Number(args.at(-1))
     if(args.length>2||![start,end].every(Number.isSafeInteger)||end-start>999)usage()
     out=join(Array.from({length:Math.max(0,end-start+1)},(_,i)=>start+i));break
    }
    case 'compgen':
     if(args[0]!=='-c'||args.length>2)usage()
     out=join(keys.filter(k=>k.startsWith(args[1]||'')));break
    case 'shopt':if(args.length)usage();out='cmdhist   on\ndotglob   off';break
    case 'setopt':if(args.length)usage();out='interactive\nmonitor';break
    case 'pwd':out=cwd+'\n';break
    case 'whoami':out='guest\n';break
    case 'print':case 'echo':out=args.map(a=>a.startsWith('$')&&Object.hasOwn(vars,a.slice(1))?vars[a.slice(1)]:a).join(' ')+'\n';break
    case 'ls':{
     const flags=args.filter(a=>a.startsWith('-')).join('').replaceAll('-','')
     if(/[^al1]/.test(flags))usage()
     const all=flags.includes('a'),params=args.filter(a=>!a.startsWith('-'))
     if(params.length>1){
      if(params.some(n=>!fs.has(path(n))))usage()
      out=join(params);break
     }
     const d=path(params[0])
     trace.at(-1).directory=d
     if(!fs.has(d))pathError(cmd,params[0]||'.',msg)
     const folder=fs.get(d)===null
     const entries=folder?[...(all?['.','..']:[]),...names(d).filter(n=>all||!n.startsWith('.'))]:params
     out=join(entries.map(n=>{
      if(!flags.includes('l'))return n
      const data=fs.get(folder?path(d+'/'+n):d)
      return (data===null?'drwxr-xr-x':'-rw-r--r--')+'  1 guest guest  '+new TextEncoder().encode(data||'').length+'  '+n
     }))
     break
    }
    case 'cd':{
     const back=args[0]==='-'
     const d=back?previous:args.length?p:home
     if(!d)problem('cd: OLDPWD not set',msg('先进入一个目录，再用 cd - 返回。','Visit another directory before returning.'),'cd ~')
     if(fs.get(d)!==null)pathError(cmd,back?d:args[0],msg)
     previous=cwd;cwd=d;out=back?cwd:'';break
    }
    case 'mkdir':case 'touch':
     if(!args[0]||args[0].startsWith('-'))throw Error(msg('请提供名称。','Please supply a name.'))
     if(fs.get(path(p+'/..'))!==null)throw Error(msg('上级目录不存在。','Parent directory does not exist.'))
     if(fs.has(p)&&cmd==='mkdir')throw Error(msg('该名称已存在。','That name is already in use.'))
     if(!fs.has(p))fs.set(p,cmd==='mkdir'?null:'')
     out='';break
    case 'cat':out=args.length?args.map(read).join(''):read();break
    case 'grep':{
     const a=[...args]
     const flags=a[0]?.startsWith('-')?a.shift().slice(1):''
     if(/[^ivnc]/.test(flags)||!a.length||a.length>2)usage()
     const norm=x=>flags.includes('i')?x.toLowerCase():x
     const matches=[]
     lines(read(a[1])).forEach((l,i)=>{
      if(norm(l).includes(norm(a[0]))!==flags.includes('v'))matches.push((flags.includes('n')?i+1+':':'')+l)
     })
     out=flags.includes('c')?String(matches.length):join(matches);break
    }
    case 'sort':{
     const a=[...args],flags=a[0]?.startsWith('-')?a.shift().slice(1):''
     if(a.length>1||/[^rnu]/.test(flags))usage()
     let rows=lines(read(a[0])).sort(flags.includes('n')?(a,b)=>Number(a)-Number(b):undefined)
     if(flags.includes('r'))rows.reverse()
     out=join(flags.includes('u')?[...new Set(rows)]:rows);break
    }
    case 'wc':{
     const a=[...args],flags=a[0]?.startsWith('-')?a.shift().slice(1):'lwc'
     if(a.length>1||/[^lwcm]/.test(flags))usage()
     const data=read(a[0])
     const counts={l:lines(data).length,w:data.match(/\S+/g)?.length||0,c:new TextEncoder().encode(data).length,m:[...data].length}
     out=Object.keys(counts).filter(k=>flags.includes(k)).map(k=>counts[k]).concat(a).join(' ')+'\n';break
    }
    default:throw Error(msg('未识别命令「'+cmd+'」。输入 help 查看支持的命令。','Unknown command: '+cmd+'. Type help to see supported commands.'))
   }
   if(out&&!out.endsWith('\n'))out+='\n'
   if(out.length>50000)throw Error(msg('输出过长，请减少参数。','Output too long. Use fewer arguments.'))
  }
  return {cmd,raw:out,failed:cmd==='grep'&&!out,out:out.replace(/\n$/,''),trace,cwd,fs}
 }
 function file(name,content){
  const dest=path(name)
  if(!name||name.endsWith('/')||fs.get(dest)===null||fs.get(path(dest+'/..'))!==null)return null
  if(content!==undefined)fs.set(dest,content)
  return fs.get(dest)||''
 }
 return {run,complete,file,snapshot:snapshotOf,isDir:n=>fs.get(path(n))===null,get cwd(){return cwd}}
}
if(typeof module!=='undefined')module.exports={createShell,home,roster,night,letter}
