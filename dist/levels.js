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
 ['连接两条命令','用管道 <code>|</code> 连接筛选和计数命令，算出 <code>pets.txt</code> 里有几行包含 <code>cat</code>。','左边用 grep 找到猫，右边用 wc -l 统计行数。','grep cat pets.txt | wc -l',r=>r.cmd==='wc'&&r.trace.some(t=>t.cmd==='grep')&&r.out==='2']
]
if(typeof module!=='undefined')module.exports=levels
