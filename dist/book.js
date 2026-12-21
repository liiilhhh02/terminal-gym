// Bilingual descriptions, runnable examples, and one observable goal per command.
const commandBook={
 ls:{
  name:['列出目录内容','List directory contents'],
  intro:['直接输入 ls 查看当前目录。给出路径可以查看其他目录，不会改变你的位置。','Run ls to see your current directory. Pass a path to look inside another folder without moving there.'],
  syntax:'ls [-al] [PATH]',
  examples:[['ls -a','包括以点开头的隐藏文件。','Include hidden names beginning with a dot.'],['ls -l notes','查看 notes 中文件的类型、权限和大小。','Inspect file type, permissions and size inside notes.']],
  goal:['列出主目录的详细信息，同时显示隐藏文件 .secret。','Show a long listing of your home directory including .secret.'],
  answer:'ls -la ~',lesson:6
 },
 cd:{
  name:['切换目录','Change directory'],
  intro:['cd 改变后续命令的起点。~ 代表主目录，.. 指向上一级。切换成功时通常没有文字输出，注意提示符里的路径。','cd changes where the next command starts. The tilde means home and .. means the parent. Watch the prompt change even when there is no output.'],
  syntax:'cd [PATH | -]',
  examples:[['cd ~/notes && pwd','进入笔记目录，用 pwd 确认位置。','Enter notes and print your new location.'],['cd ~ && pwd','从任意位置回到主目录。','Return home from any directory.']],
  goal:['进入 notes 后用 cd - 切回原来的主目录。','Enter notes, then switch back home using cd -.'],
  answer:'cd ~/notes && cd -',lesson:4
 },
 cat:{
  name:['查看和合并文本文件','Read and combine files'],
  intro:['cat 按给出的顺序把文件内容写到终端。路径指向目录时，先用 ls 查看里面的文件名。','cat prints files in the order you supply them. If a path points to a folder, use ls to see the file names inside.'],
  syntax:'cat [FILE ...]',
  examples:[['cat hello.txt','读一条问候语。','Read a greeting.'],['cat notes/todo.txt hello.txt','把两个文件依次输出，不改动原件。','Print two files in sequence without changing either.']],
  goal:['先显示问候语，再显示待办清单。用一条 cat 命令完成。','Use one cat command to print the greeting before the to-do list.'],
  answer:'cat hello.txt notes/todo.txt',lesson:5
 },
 find:{
  name:['按文件名和类型查找','Find files by name and type'],
  intro:['find 从指定目录开始逐层查找。用引号包住通配符，让 find 收到完整的匹配模式。','find walks a directory and its subdirectories. Quote the wildcard so the shell passes the pattern to find unchanged.'],
  syntax:'find PATH [-name PATTERN | -type f|d]',
  examples:[['find . -name "*.txt"','从当前位置查找所有文本文件。','Find text files below the current directory.'],['find . -type d','只显示目录，包括起点本身。','List only directories, including the starting directory.']],
  goal:['从主目录查找名字以 todo 开头的文件，只输出那一个路径。','Search from home for names beginning with todo. Show just that path.'],
  answer:'find . -name "todo*"',lesson:12
 },
 grep:{
  name:['筛选包含关键词的行','Filter lines by keyword'],
  intro:['grep 逐行检查输入。这里使用普通文字匹配，-i 忽略大小写，-v 反选，-n 标记行号，-c 只计数。','grep checks one line at a time. This simulator matches literal text. Use -i to ignore case, -v to invert, -n for line numbers and -c for a count.'],
  syntax:'grep [-ivnc] TEXT [FILE]',
  examples:[['grep -n cat pets.txt','看看猫出现在名单的哪几行。','Locate the cats by line number.'],['grep -i luna pets.txt','用小写名字匹配 Luna。','Match Luna with a lowercase query.']],
  goal:['筛掉所有包含 cat 的行，只显示狗和鸟的记录。','Exclude every line with cat, leaving the dog and bird records.'],
  answer:'grep -v cat pets.txt',lesson:9
 },
 head:{
  name:['读取文件开头','Read the first lines'],
  intro:['head 默认输出前十行。查看大文件格式时，用 -n 限制输出，先读一条记录。','head prints ten lines by default. Use -n to inspect just one record before processing a large file.'],
  syntax:'head -n COUNT [FILE]',
  examples:[['head -n 1 pets.txt','只看第一只动物。','Read the first animal record.'],['sort pets.txt | head -n 2','先按字母排序，再看开头两行。','Sort first, then take the first two lines.']],
  goal:['按原顺序输出 pets.txt 的前三行。','Print the first three lines of pets.txt in their original order.'],
  answer:'head -n 3 pets.txt',lesson:13
 },
 tail:{
  name:['查看末尾的记录','Read the last lines'],
  intro:['按时间追加的日志里，新记录通常在末尾。tail -n 指定要保留的行数。这里使用静态文件，不模拟持续跟踪。','Logs often append the latest records at the end. Use tail -n to choose how many to keep. The practice files are static and do not support live following.'],
  syntax:'tail -n COUNT [FILE]',
  examples:[['tail -n 1 notes/todo.txt','找出最后一项待办。','Read the final task.'],['grep cat pets.txt | tail -n 1','取匹配结果的最后一行。','Get the last matching line.']],
  goal:['输出 pets.txt 最后两条记录，保留原来的顺序。','Print the final two records of pets.txt in their original order.'],
  answer:'tail -n 2 pets.txt',lesson:14
 },
 wc:{
  name:['统计行数和单词数','Count lines and words'],
  intro:['wc -l 统计换行符，-w 统计单词，-c 统计字节。这里的示例文件每行都以换行符结尾。','wc -l counts newline characters, -w counts words and -c counts bytes. Each sample record ends in a newline.'],
  syntax:'wc [-lwmc] [FILE]',
  examples:[['wc -l pets.txt','直接读文件会附带文件名。','With a file argument, the output includes its name.'],['cat pets.txt | wc -w','读取管道时只显示数字。','Count words from a pipe to print the number alone.']],
  goal:['通过管道统计 notes/todo.txt 的行数，只输出数字。','Pipe notes/todo.txt into wc to print only its line count.'],
  answer:'cat notes/todo.txt | wc -l',lesson:10
 },
 sort:{
  name:['排序并去重','Sort and deduplicate lines'],
  intro:['sort 默认按文本排序。-n 把开头的数字按数值比较，-r 反向排列，-u 只保留一份相同的行。','sort compares text by default. Use -n for numeric order, -r to reverse it and -u to keep a single copy of identical lines.'],
  syntax:'sort [-nru] [FILE]',
  examples:[['sort pets.txt','按文字排列动物记录。','Order the animal records as text.'],['seq 8 12 | sort -n','让 10 排在 9 后面。','Place 10 after 9 by sorting numerically.']],
  goal:['用 seq 8 12 生成数字，再用 sort 从大到小排列。','Generate 8 through 12 with seq, then sort the numbers from largest to smallest.'],
  answer:'seq 8 12 | sort -nr',lesson:17
 },
 cut:{
  name:['提取指定列','Extract a delimited field'],
  intro:['cut 的列号从 1 开始。-d 指定单个分隔符，-f 选择列。多个连续空格会被当作多个分隔符。','Field numbers start at 1. Set a single delimiter with -d and a field with -f. Repeated spaces count as separate delimiters.'],
  syntax:'cut -d CHAR -f NUMBER [FILE]',
  examples:[['cut -d " " -f 1 pets.txt','用空格分隔，取出动物种类。','Split on spaces to extract species.'],['echo red:green:blue | cut -d : -f 2','把冒号当作分隔符。','Use a colon as the delimiter.']],
  goal:['提取 pets.txt 的第二列，按原顺序显示四个名字。','Extract the second field of pets.txt and keep the four names in order.'],
  answer:'cut -d " " -f 2 pets.txt',lesson:16
 },
 awk:{
  name:['按字段读取文本','Read text by field'],
  intro:['默认按连续空白分列。$1 是第一列，$0 是整行，$NF 是最后一列。这里支持单字段 print 和单字符分隔符 -F。','By default, runs of whitespace separate fields. $1 is the first field, $0 the whole line and $NF the last field. This lab supports single-field print and a one-character -F delimiter.'],
  syntax:"awk [-F CHAR] '{print $N}' [FILE]",
  examples:[["awk '{print $NF}' pets.txt",'用最后一列读取名字。','Read names from the last field.'],["echo red:blue | awk -F: '{print $2}'",'把冒号设为分隔符，提取第二列。','Select the second colon-separated field.']],
  goal:['用 awk 提取 pets.txt 的第一列，保留重复项。','Use awk to print the first field of pets.txt, including repeats.'],
  answer:"awk '{print $1}' pets.txt",lesson:16
 },
 sed:{
  name:['替换文字与选取行','Replace text and select lines'],
  intro:['s/旧词/新词/ 默认替换每行第一次匹配。末尾加 g 替换该行全部匹配。这里支持普通文本替换和按行号打印，原文件保持不变。','s/old/new/ replaces the first match on each line. Add g for every match on that line. This lab supports literal replacements and line-number selection without modifying the source file.'],
  syntax:"sed 's/OLD/NEW/g' [FILE]",
  examples:[["echo 'cat cat' | sed 's/cat/dog/g'",'观察同一行的两个单词如何一起改变。','Replace both words on the same line.'],["sed -n '2,3p' pets.txt",'关闭默认输出，只打印第 2 至 3 行。','Suppress automatic printing and select lines 2 through 3.']],
  goal:['把 pets.txt 中的 cat 改为 kitten 并显示全部四行，不写回原文件。','Replace cat with kitten in pets.txt and print all four lines without changing the file.'],
  answer:"sed 's/cat/kitten/g' pets.txt",lesson:9
 }
}
if(typeof module!=='undefined')module.exports=commandBook
