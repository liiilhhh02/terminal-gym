const englishLevels=[
 ['Hello, terminal!','Print <code>hello world</code> on one line.<br>Try <code>echo</code>, a space, then the words you want to print.','You can put double quotes around the text.'],
 ['Where am I?','Show the full path of your current directory.','Use the initials of “print working directory”.'],
 ['Look around','List the files and folders in your home directory <code>~</code>.','The command ls lists the current directory by default.'],
 ['Open your notes','Move into the <code>notes</code> folder in your home directory.','Type cd n and press Tab to complete the folder name.'],
 ['Read your to-do list','Starting from home, display all of <code>notes/todo.txt</code>.','Use cat to read a file. You can also run cd notes first.'],
 ['Find hidden files','List everything in your home directory, including files starting with a dot.','Add the option for “all” to ls.'],
 ['Create a folder','Make a directory called <code>studio</code> in your home directory.','The short form of “make directory” is mkdir.'],
 ['Your first file','Create an empty file called <code>diary.txt</code> in your home directory.','The touch command creates a file if it does not exist.'],
 ['Find the cats','Show the lines in <code>pets.txt</code> that contain <code>cat</code>.','Use grep followed by the search term and file name.'],
 ['Connect two commands','Use a pipe <code>|</code> to count the lines containing <code>cat</code> in <code>pets.txt</code>.','Filter with grep on the left, then count with wc -l on the right.']
]
const englishDocs={
 echo:'Print text',pwd:'Show the current directory',ls:'List files, including hidden ones with -a',
 cd:'Change directory, use .. to move up',cat:'Display a file',mkdir:'Make a directory',
 touch:'Create an empty file',grep:'Find lines containing text',wc:'Count lines with -l',sort:'Sort lines',
 whoami:'Show your username',history:'Show session history',clear:'Clear the screen',help:'Open command guide',
 zsh:'Switch to zsh',bash:'Switch to bash'
}
const labels={
 guide:['命令手册','Commands'],prefs:['插件设置','Plugins'],lang:['English','中文'],
 hint:['提示','Hint'],answer:['查看解法','Solution'],clear:['清屏','Clear'],reset:['重置本关','Reset'],
 run:['运行 ↵','Run ↵'],local:['本地模拟终端','Local shell simulator'],
 tab:['补全','Complete'],accept:['接受建议','Accept suggestion'],prev:['历史命令','History'],enter:['运行','Run']
}
const plugins={suggest:'zsh-autosuggestions',colors:'zsh-syntax-highlighting',aliases:'common-aliases'}
