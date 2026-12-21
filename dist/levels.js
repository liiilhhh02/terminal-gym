const levelsData=typeof module!=='undefined'?require('./shell'):{roster,night}
const levels=[
 ['你好，终端！','在终端里输出一行文字 <code>hello world</code>。<br>试试 <code>echo</code> 命令，在它后面加一个空格，再写上想说的话。','echo 的意思是「回声」。文字可以用双引号包起来。','echo hello world',r=>r.out==='hello world'],
 ['我在哪里？','显示当前所在目录的完整路径。','print working directory 的三个首字母就是命令。','pwd',r=>r.cmd==='pwd'],
 ['看看有什么','列出主目录 <code>~</code> 里的文件和文件夹。','ls 是 list 的缩写，默认列出当前目录。','ls',r=>r.cmd==='ls'&&r.out.includes('pets.txt')],
 ['进入笔记目录','切换到主目录下的 <code>notes</code> 文件夹。','cd 后跟文件夹名。输入 cd n 后按 Tab。','cd notes',r=>r.cmd==='cd'&&r.cwd==='/home/guest'+'/notes'],
 ['阅读待办清单','从主目录出发，读出 <code>notes/todo.txt</code> 的全部内容。','cat 可以显示文本文件。也可以先 cd notes 再读取。','cat notes/todo.txt',r=>r.out==='read\nwalk\ncode'&&r.trace.some(t=>t.cmd==='cat')],
 ['寻找隐藏文件','列出主目录中的所有文件，包括以点开头的隐藏文件。','给 ls 加上表示 all 的选项。','ls -a',r=>r.cmd==='ls'&&r.out.split('\n').includes('.secret')],
 ['创建文件夹','在主目录新建一个叫 <code>studio</code> 的文件夹。','make directory 可以简写成 mkdir。','mkdir studio',r=>r.fs.get('/home/guest'+'/studio')===null],
 ['第一份文档','在主目录创建一个空文件 <code>diary.txt</code>。','touch 遇到不存在的文件时会创建它。','touch diary.txt',r=>r.fs.get('/home/guest'+'/diary.txt')===''],
 ['找出所有猫','从 <code>pets.txt</code> 中筛选出包含 <code>cat</code> 的行。','grep 后依次写关键词和文件名。','grep cat pets.txt',r=>r.out==='cat Luna\ncat Milo'&&r.trace.some(t=>t.cmd==='grep')],
 ['连接两条命令','用管道 <code>|</code> 连接筛选和计数命令，算出 <code>pets.txt</code> 里有几行包含 <code>cat</code>。','左边用 grep 找到猫，右边用 wc -l 统计行数。','grep cat pets.txt | wc -l',r=>r.cmd==='wc'&&r.trace.some(t=>t.cmd==='grep')&&r.out==='2'],
 ['接班','救助站交班了。用 <code>tree</code> 看看 <code>shelter</code> 里有哪些记录。','tree 后面可以直接写目录名。','tree shelter',r=>r.cmd==='tree'&&r.out.includes('arrivals.txt')&&r.out.includes('night.log')],
 ['找交班日志','从主目录开始，用 <code>find</code> 找到所有以 <code>.log</code> 结尾的文件。','用 -name 指定文件名，星号可以匹配任意一段文字。','find ~ -name "*.log"',r=>r.cmd==='find'&&r.out.endsWith('shelter/night.log')&&!r.out.includes('\n')],
 ['最早到站','只显示 <code>shelter/arrivals.txt</code> 的前两行，看看谁先到了。','head -n 后面写行数。','head -n 2 shelter/arrivals.txt',r=>r.out==='cat Luna\ndog Max'&&r.trace.some(x=>x.cmd==='head')],
 ['几点关门？','只显示 <code>shelter/night.log</code> 的最后一行。','tail 和 head 相反，从文件末尾读。','tail -n 1 shelter/night.log',r=>r.out==='21:00 CLOSE'&&r.trace.some(x=>x.cmd==='tail')],
 ['谁吃过晚饭？','从 <code>shelter/night.log</code> 中筛出所有含 <code>FEED</code> 的记录。','用 grep 搜索 FEED。','grep FEED shelter/night.log',r=>r.out==='19:00 FEED Luna\n20:00 FEED Max'&&r.trace.some(x=>x.cmd==='grep')],
 ['制作名牌','从 <code>shelter/arrivals.txt</code> 提取第二列，只保留名字，顺序不变。','用 cut，-d " " 表示用空格分列，-f 2 取第二列。','cut -d " " -f 2 shelter/arrivals.txt',r=>r.out==='Luna\nMax\nMilo\nSky\nPip'&&r.trace.some(x=>x.cmd==='cut')],
 ['分配房间','从 <code>shelter/arrivals.txt</code> 提取第一列，按字母排序，每种动物只显示一次。','把 cut 的结果传给 sort -u，或先 sort 再 uniq。','cut -d " " -f 1 shelter/arrivals.txt | sort -u',r=>r.out==='bird\ncat\ndog'&&r.trace.some(x=>x.cmd==='cut')],
 ['备份登记表','把 <code>shelter/arrivals.txt</code> 复制到主目录，命名为 <code>backup.txt</code>。保留原件。','cp 后先写源路径，再写新路径。','cp shelter/arrivals.txt backup.txt',r=>r.fs.get('/home/guest/backup.txt')===levelsData.roster&&r.fs.get('/home/guest/shelter/arrivals.txt')===levelsData.roster],
 ['整理交班日志','在主目录新建 <code>archive</code> 文件夹，再将 <code>shelter/night.log</code> 移入其中。','分两次运行，先 mkdir，再 mv。','mkdir archive\nmv shelter/night.log archive/',r=>r.fs.get('/home/guest/archive/night.log')===levelsData.night&&!r.fs.has('/home/guest/shelter/night.log')],
 ['夜班交接','在主目录新建 <code>handoff</code> 文件夹，复制 <code>shelter/arrivals.txt</code> 和 <code>archive/night.log</code> 进去，保留原件。最后用 <code>ls</code> 核对新目录。','依次用 mkdir、两次 cp 和 ls。每次回车执行一条。','mkdir handoff\ncp shelter/arrivals.txt handoff/\ncp archive/night.log handoff/\nls handoff',r=>r.cmd==='ls'&&r.trace.at(-1).directory==='/home/guest/handoff'&&['shelter','handoff'].every(d=>r.fs.get('/home/guest/'+d+'/arrivals.txt')===levelsData.roster)&&['archive','handoff'].every(d=>r.fs.get('/home/guest/'+d+'/night.log')===levelsData.night)]
]
if(typeof module!=='undefined')module.exports=levels
