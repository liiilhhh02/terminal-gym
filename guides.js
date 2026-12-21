// [Chinese, English]. Each example is run in a fresh lesson by the build.
module.exports=[
 {
  slug:'linux-files',lesson:5,
  name:['ls、cd 和 cat','ls, cd and cat'],
  title:['Linux 文件与目录入门：用 pwd、ls、cd 和 cat 读取文件','Linux files and directories: read a file with pwd, ls, cd and cat'],
  intro:['拿到路径 notes/todo.txt，怎样查看里面的待办清单？在第 5 关里，先确认自己在哪个目录，再试两种读文件的办法。','You have a path, notes/todo.txt. How do you read the list inside? In lesson 5, check your working directory, then try two ways to reach the file.'],
  steps:[
   [['先确认位置','Find your starting point'],['pwd 显示当前目录的完整路径。终端提示符里的 ~ 代表你的主目录，在这里就是 /home/guest。','pwd prints the full path of the current directory. The ~ in the prompt stands for your home directory, /home/guest in this exercise.'],['pwd']],
   [['看看目录里有什么','Look inside a directory'],['ls 后面接目录名，可以在原地查看它的内容。输入 ls n 再按 Tab，试试路径补全。','Pass a directory to ls to list its contents without moving into it. Type ls n and press Tab to complete the path.'],['ls notes']],
   [['直接读取相对路径','Read a relative path'],['斜杠分隔目录名和文件名。从主目录运行下面这条命令，cat 就会把三行待办事项打印出来。','The slash separates the directory and file names. From your home directory, cat prints all three tasks.'],['cat notes/todo.txt']],
   [['先切换目录再读','Change directories first'],['cd 会改变当前目录。进入 notes 后，直接使用 todo.txt 即可。用 cd .. 回到上一级，或用 cd ~ 回家。','After cd changes the working directory to notes, the shorter name todo.txt works. Use cd .. to go up one level or cd ~ to go home.'],['cd notes','cat todo.txt']]
  ],
  note:['遇到 “Is a directory” 时，检查 cat 后面写的是不是目录名。例如 cat notes 会报错，先用 ls notes 确认文件名。','If cat reports “Is a directory”, check whether you gave it a folder name. For example, replace cat notes with ls notes to find the file first.']
 },
 {
  slug:'grep-pipes',lesson:10,
  name:['grep 与管道','grep and pipes'],
  title:['Linux 管道练习：用 grep 筛选，再用 wc -l 统计行数','Linux pipes: filter with grep and count lines with wc -l'],
  intro:['一份宠物名单中有几只猫？在第 10 关，用 grep 找出符合条件的行，再用管道把结果交给 wc 计数。','How many cats are on the roster? In lesson 10, use grep to select matching lines, then pass its output to wc through a pipe.'],
  steps:[
   [['先看一行代表什么','Check what one line represents'],['这份文件每行记录一只动物。第一列是种类，第二列是名字，所以统计猫的记录行数就能得到答案。','Each line represents one animal. The first field is the species and the second is a name. Counting matching rows gives the number of cats.'],['cat pets.txt']],
   [['用 grep 保留匹配行','Keep the matching lines'],['grep 的第一个参数是要找的文字，第二个是文件名。这里 cat 是要找的词。在这份数据里，只有两行含有它。','The first argument is the text to find. The second is the file name. Here cat is the search term. Only two lines in this file contain it.'],['grep cat pets.txt']],
   [['用 | 连接两条命令','Connect commands with |'],['管道把左边的输出交给右边作为输入。wc -l 的最后一个字符是小写字母 L。它只会收到 grep 选出的两行。','The pipe sends the output on its left to the command on its right. The flag in wc -l ends in a lowercase L. Only the two matching lines reach wc.'],['grep cat pets.txt | wc -l']],
   [['换个关键词试试','Change the search term'],['把 cat 换成 dog，管道右侧不用改。运行之前，先对照名单预测一下结果。','Replace cat with dog and leave the right-hand side unchanged. Predict the result from the original list before running it.'],['grep dog pets.txt | wc -l']]
  ],
  note:['如果得到 4，检查有没有把 pets.txt 又写在 wc -l 后面。指定文件后，wc 会读取整份文件。','If you get 4, look for an extra pets.txt after wc -l. Giving wc a file name makes it read the whole file instead of the filtered input.']
 },
 {
  slug:'shell-redirection',lesson:29,
  name:['重定向 > 和 >>','Redirect with > and >>'],
  title:['Shell 重定向：> 覆盖与 >> 追加有什么区别？','Shell redirection: overwrite with > or append with >>?'],
  intro:['在小镇邮局第 29 关，你需要给投递单追加一行 DELIVERED，同时保留原来的地址。先在练习副本上观察两种写法的区别。','In lesson 29 at the town post office, add DELIVERED to a slip without losing the address. Try both operators on a practice file first.'],
  steps:[
   [['用 > 写入练习文件','Write a practice file with >'],['echo 把文字输出到终端。加上 > 和路径，输出就写进文件。文件不存在时会创建，已经存在时会覆盖原内容。','echo usually prints to the terminal. Add > and a path to send the text to a file. This creates a missing file or overwrites an existing one.'],['echo Mina pier-7 > practice.txt','cat practice.txt']],
   [['用 >> 保留地址','Keep the address with >>'],['>> 把新内容写到文件末尾。这里 echo 每次输出都会换行，所以再次读取时可以看到两行。','The >> operator writes at the end. Each echo adds a newline, so the file now contains two lines.'],['echo DELIVERED >> practice.txt','cat practice.txt']],
   [['少一个符号会怎样？','What happens with one fewer symbol?'],['在练习文件上改用单个 >。再次读取时，签收状态还在，地址已经被覆盖。','Use a single > on the practice file. The status remains, but the address is gone.'],['echo DELIVERED > practice.txt','cat practice.txt']],
   [['完成第 29 关','Finish lesson 29'],['先读投递单，确认只有地址。再追加一次签收状态。重复运行追加命令会多写一行。','Read the slip first and check that it contains only the address. Append the status once. Repeating the command adds another line.'],['cat mailbox/route.txt','echo DELIVERED >> mailbox/route.txt','cat mailbox/route.txt']]
  ],
  note:['如果误覆盖了模拟投递单，可以重置本关，或用 echo Mina pier-7 > mailbox/route.txt 恢复初始地址后再练习。','If you overwrite the simulated slip, reset the lesson or restore the address with echo Mina pier-7 > mailbox/route.txt before trying again.']
 }
]
