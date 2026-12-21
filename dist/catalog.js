const gymCatalog=(()=>{
// Each example runs against the starting filesystem. Search, completion and
// tldr all read the same catalog. Scope is checked again on execution.
const catalog = {
  nano:['编辑文本文件','Edit a text file','nano diary.txt'],
  echo:['输出文字或变量','Print text or a variable','echo hello world','echo $SHELL'],
  pwd:['显示当前目录的路径','Show the current directory','pwd'],
  ls:['列出文件和目录，-a 显示隐藏文件','List files, including hidden files with -a','ls','ls -a ~','ls -l ~/notes'],
  cd:['切换目录','Change directory','cd ~/notes','cd ..','cd ~'],
  cat:['查看或合并文件内容','Read or concatenate files','cat ~/hello.txt','cat ~/hello.txt ~/pets.txt'],
  mkdir:['创建文件夹','Create a directory','mkdir studio'],
  touch:['创建空文件','Create an empty file','touch diary.txt'],
  awk:['按列提取字段','Print a field from each row',"awk '{print $2}' pets.txt","awk '{print $NF}' pets.txt"],
  sed:['替换文字或选取行','Replace text or select lines',"sed 's/cat/feline/g' pets.txt","sed -n '1,2p' pets.txt"],
  grep:['搜索包含关键词的行','Search for matching lines','grep cat ~/pets.txt','grep -i luna ~/pets.txt','grep -v cat ~/pets.txt'],
  wc:['统计行数、单词数和字节数','Count lines, words and bytes','wc -l ~/pets.txt','cat ~/pets.txt | wc -w'],
  sort:['按行排序','Sort lines','sort ~/pets.txt','sort -r ~/pets.txt'],
  whoami:['显示用户名','Show the username','whoami'],
  history:['查看命令历史','Show command history','history'],
  clear:['清屏','Clear the terminal','clear'],
  help:['搜索命令','Search commands','help','help file'],
  man:['打开命令手册','Read the command manual','man ls','man grep'],
  tldr:['查看命令用法和示例','Look up command examples','tldr ls','tldr grep'],
  bash:['切换到 Bash','Switch to Bash','bash'],
  zsh:['切换到 zsh','Switch to zsh','zsh'],
  cp:['复制文件','Copy a file','cp ~/hello.txt ~/copy.txt','cp ~/pets.txt ~/notes/'],
  mv:['移动文件或重命名','Move or rename a file','mv ~/hello.txt ~/greeting.txt','mv ~/pets.txt ~/notes/'],
  rm:['删除文件','Remove a file','rm ~/hello.txt'],
  rmdir:['删除空目录','Remove an empty directory','mkdir demo','rmdir demo'],
  find:['按文件名查找文件或目录','Find files and directories by name','find ~','find ~ -name "*.txt"','find ~ -type d'],
  tree:['显示目录树','Show a directory tree','tree ~','tree ~/notes'],
  head:['查看开头几行','Read the first lines','head -n 2 ~/pets.txt','ls | head -n 1'],
  tail:['查看末尾几行','Read the last lines','tail -n 2 ~/pets.txt','ls | tail -n 1'],
  cut:['按分隔符提取一列','Select a field using a delimiter','cut -d " " -f 2 ~/pets.txt'],
  uniq:['去除相邻重复行','Remove adjacent duplicate lines','cut -d " " -f 1 ~/pets.txt | sort | uniq','cut -d " " -f 1 ~/pets.txt | sort | uniq -c'],
  tr:['替换字符或转换大小写','Translate characters or change case','echo hello | tr a-z A-Z','echo hello | tr e a'],
  rev:['反转每一行的字符','Reverse characters on each line','echo hello | rev','rev ~/pets.txt'],
  basename:['显示路径末尾的文件名','Extract a file name from a path','basename ~/notes/todo.txt'],
  dirname:['显示父目录路径','Extract a parent directory','dirname ~/notes/todo.txt'],
  realpath:['显示文件的绝对路径','Resolve an absolute path','realpath ~/notes/../pets.txt'],
  date:['查看本地日期和时间','Show local date and time','date','date +%F'],
  env:['查看环境变量','List environment variables','env','env | grep HOME'],
  printenv:['读取环境变量','Read environment variables','printenv SHELL','printenv PWD'],
  hostname:['显示主机名','Show the host name','hostname'],
  type:['查看命令类型或别名','Identify a command or alias','type cd','type ls'],
  alias:['查看已启用的别名','Show active aliases','alias'],
  seq:['生成连续整数','Generate a sequence of numbers','seq 5','seq 3 7'],
  pushd:['进入目录并保存原路径','Push a directory onto the stack','pushd ~/notes'],
  popd:['回到上次保存的目录','Return to the saved directory','pushd ~/notes','popd'],
  dirs:['查看目录栈','List the directory stack','dirs'],
  print:['输出文字','Print text','print hello','print $PWD'],
  whence:['查询命令来源','Locate a command','whence ls','whence cd'],
  setopt:['查看模拟的选项','Show simulated shell options','setopt'],
  shopt:['查看模拟的选项','Show simulated shell options','shopt'],
  compgen:['按前缀查找可用命令','Find commands by prefix','compgen -c pr','compgen -c c'],
  la:['列出隐藏文件','Include hidden files','la','la ~/notes'],
  '..':['返回上级目录','Go up one directory','..']
}
const scopes={print:'zsh',whence:'zsh',setopt:'zsh',shopt:'bash',compgen:'bash',la:'alias','..':'alias'}
function available(mode,aliases){
  return Object.keys(catalog).filter(k=>!scopes[k]||scopes[k]===mode||
    (scopes[k]==='alias'&&mode==='zsh'&&aliases))
}
function searchCatalog(query,keys){
  const q=query.trim().toLowerCase()
  if(!q)return []
  const rank=k=>k===q?0:k.startsWith(q)?1:k.includes(q)?2:3
  return keys.filter(k=>rank(k)<3||catalog[k].slice(0,2).some(s=>s.toLowerCase().includes(q)))
    .sort((a,b)=>rank(a)-rank(b)||a.localeCompare(b))
}
const notes={
 'ls -a ~':['包括隐藏文件','Include hidden files'],
 'ls -l ~/notes':['显示文件详情','Show file details'],
 'cd ..':['返回上级目录','Go up one directory'],
 'cd ~':['回到主目录','Return home'],
 'grep -i luna ~/pets.txt':['忽略大小写','Ignore case'],
 'grep -v cat ~/pets.txt':['排除包含 cat 的行','Exclude lines containing cat'],
 'wc -l ~/pets.txt':['统计行数','Count lines'],
 'cat ~/pets.txt | wc -w':['统计单词数','Count words'],
 'sort -r ~/pets.txt':['倒序排列','Reverse the order'],
 'find ~ -name "*.txt"':['匹配文件名','Match names ending in .txt'],
 'find ~ -type d':['只找目录','Find directories only'],
 'mkdir demo':['先建一个空目录','First create an empty directory'],
 'rmdir demo':['删除这个空目录','Remove that directory'],
 'pushd ~/notes':['保存当前路径并进入 notes','Save the current path and enter notes'],
 'popd':['返回保存的路径','Return to the saved path'],
 'cut -d " " -f 2 ~/pets.txt':['按空格分隔，取第二列','Split on spaces and take the second field'],
 'echo hello | tr a-z A-Z':['转换为大写','Convert to uppercase'],
 'echo hello | tr e a':['把 e 换成 a','Replace e with a']
}
function shortHelp(k,lang){
  const [zh,en,...examples]=catalog[k]
  return [k+'  '+(lang==='en'?en:zh),'',...examples.map(s=>(notes[s]?'  '+notes[s][lang==='en'?1:0]+'\n':'')+'  $ '+s)].join('\n')
}
function manual(k,lang,mode){
 const zh=lang!=='en'
 const options={
  ls:'-a  '+(zh?'包括隐藏文件':'include hidden files')+'\n-l  '+(zh?'显示详情':'long format'),
  grep:'-i  '+(zh?'忽略大小写':'ignore case')+'\n-v  '+(zh?'反向匹配':'invert match')+'\n-n  '+(zh?'显示行号':'line numbers')+'\n-c  '+(zh?'统计行数':'count matches'),
  cd:zh?'~  主目录    ..  上级目录    -  上次所在目录':'~  home    ..  parent    -  previous directory',
  echo:zh?'>  覆盖文件    >>  追加一行':'>  overwrite    >>  append',
  sort:'-n  numeric    -r  reverse    -u  unique',
  wc:'-l  lines    -w  words    -c  bytes    -m  characters'
 }
 const [cn,en,...samples]=catalog[k]
 return [k.toUpperCase()+' · '+mode,zh?cn:en,options[k],zh?'用法示例':'EXAMPLES',...samples.map(s=>'  '+s)].filter(Boolean).join('\n')
}
return {catalog,available,searchCatalog,shortHelp,manual}
})()
if(typeof module!=="undefined")module.exports=gymCatalog
