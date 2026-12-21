const home='/home/guest'
const docs={
 echo:'输出文字',pwd:'显示当前目录',ls:'列出文件，-a 包含隐藏文件',cd:'切换目录，.. 表示上一级',cat:'查看文件内容',mkdir:'创建目录',touch:'创建空文件',grep:'筛选含关键词的行',wc:'统计内容，-l 统计行数',sort:'按行排序',whoami:'显示用户名',history:'显示本次会话历史',clear:'清屏',help:'查看命令手册',zsh:'切换到 zsh',bash:'切换到 bash'
}
function createShell(){
 const fs=new Map([['/',null],['/home',null],[home,null],[home+'/notes',null],[home+'/notes/todo.txt','read\nwalk\ncode\n'],[home+'/hello.txt','Hello, guest!\n'],[home+'/.secret','Keep going!\n'],[home+'/pets.txt','cat Luna\ndog Max\ncat Milo\nbird Sky\n']])
 let cwd=home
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
  const words=line.split('|').pop().trimStart().split(/\s+/),word=words.pop()
  if(!words.length)return commands.filter(c=>c.startsWith(word)).map(c=>c+' ')
  const prefix=word.slice(0,word.lastIndexOf('/')+1),dir=path(prefix||'.')
  return names(dir).filter(n=>n.startsWith(word.slice(prefix.length))&&(!n.startsWith('.')||word.slice(prefix.length).startsWith('.')))
   .filter(n=>words[0]!=='cd'||fs.get(path(prefix+n))===null)
   .map(n=>prefix+n+(fs.get(path(prefix+n))===null?'/':' '))
 }
 function run(line,aliases=false,mode='zsh',lang='zh'){
  const msg=(zh,en)=>lang==='en'?en:zh
  // Only unquoted pipes separate stages. No JS or system shell is evaluated.
  const stages=[[]]
  let word='',quote='',started=false
  function flush(){if(started)stages.at(-1).push(word);word='';started=false}
  for(const ch of line){
   if(quote){if(ch===quote)quote='';else word+=ch}
   else if(ch==="'"||ch==='"'){quote=ch;started=true}
   else if(ch==='|'){flush();stages.push([])}
   else if(/\s/.test(ch))flush()
   else{word+=ch;started=true}
  }
  flush()
  if(quote)throw Error(msg('引号还没有闭合。','Unclosed quote.'))
  if(stages.some(s=>!s.length))throw Error(msg('管道两侧都需要命令。','A pipe needs a command on both sides.'))
  let out,cmd,args
  const trace=[]
  for(const stage of stages){
   ;[cmd,...args]=stage
   if(aliases&&cmd==='la'){cmd='ls';args.unshift('-a')}
   if(aliases&&cmd==='..'){cmd='cd';args.unshift('..')}
   const p=path(args[0]||'.')
   trace.push({cmd,args,p})
   const read=f=>{
    if(f===undefined){if(out===undefined)throw Error(msg('请指定文件名，或通过 | 传入内容。','Specify a file or pipe in text with |.'));return out}
    const data=fs.get(path(f))
    if(typeof data!=='string')throw Error(msg(f+' 不是可读文件，试试 ls。',f+' is not a readable file. Try ls.'))
    return data
   }
   const lines=s=>s?s.replace(/\n$/,'').split('\n'):[]
   const join=a=>a.length?a.join('\n')+'\n':''
   if(['cd','touch','mkdir'].includes(cmd)&&stages.length>1)throw Error(msg('请单独运行目录或文件操作。','Run file and directory changes separately.'))
   if(['pwd','whoami'].includes(cmd)&&args.length)throw Error(msg(cmd+' 无需参数。',cmd+' takes no arguments.'))
   if(['cd','touch','mkdir','sort'].includes(cmd)&&args.length>1)throw Error(msg('这里一次只支持一个路径。','Use one path at a time.'))
   switch(cmd){
    case 'pwd':out=cwd+'\n';break
    case 'whoami':out='guest\n';break
    case 'echo':out=args.map(a=>a==='$SHELL'?'/bin/'+mode:a).join(' ')+'\n';break
    case 'ls':{
     const all=args.includes('-a'),params=args.filter(a=>a!=='-a')
     if(params.length>1)throw Error(msg('示例：ls -a notes','Example: ls -a notes'))
     const d=path(params[0])
     if(!fs.has(d))throw Error(msg('找不到路径。可使用 ls 或 ls -a。','Path not found. Try ls or ls -a.'))
     out=fs.get(d)===null?join([...(all?['.','..']:[]),...names(d).filter(n=>all||!n.startsWith('.'))]):params[0]+'\n'
     break
    }
    case 'cd':{
     const d=args.length?p:home
     if(fs.get(d)!==null)throw Error(msg('找不到目录，输入 ls 查看可用路径。','Directory not found. Use ls to see available paths.'))
     cwd=d;out='';break
    }
    case 'mkdir':case 'touch':
     if(!args[0]||args[0].startsWith('-'))throw Error(msg('请提供名称。','Please supply a name.'))
     if(fs.get(path(p+'/..'))!==null)throw Error(msg('上级目录不存在。','Parent directory does not exist.'))
     if(fs.has(p)&&cmd==='mkdir')throw Error(msg('该名称已存在。','That name is already in use.'))
     if(!fs.has(p))fs.set(p,cmd==='mkdir'?null:'')
     out='';break
    case 'cat':out=args.length?args.map(read).join(''):read();break
    case 'grep':
     if(args.length<1||args.length>2)throw Error(msg('示例：grep cat pets.txt','Example: grep cat pets.txt'))
     out=join(lines(read(args[1])).filter(l=>l.includes(args[0])));break
    case 'sort':out=join(lines(read(args[0])).sort());break
    case 'wc':{
     if(args[0]!=='-l'||args.length>2)throw Error(msg('当前支持 wc -l 统计行数。','Use wc -l to count lines.'))
     out=String(lines(read(args[1])).length)+(args[1]?' '+args[1]:'')+'\n';break
    }
    default:throw Error(msg('未识别命令「'+cmd+'」。输入 help 查看支持的命令。','Unknown command: '+cmd+'. Type help to see supported commands.'))
   }
   if(out.length>50000)throw Error(msg('输出过长，请减少参数。','Output too long. Use fewer arguments.'))
  }
  return {cmd,out:out.replace(/\n$/,''),trace,cwd,fs}
 }
 return {run,complete,get cwd(){return cwd}}
}
if(typeof module!=='undefined')module.exports={createShell,home}
