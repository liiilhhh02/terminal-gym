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
 ['Connect two commands','Use a pipe <code>|</code> to count the lines containing <code>cat</code> in <code>pets.txt</code>.','Filter with grep on the left, then count with wc -l on the right.'],
 ['Start your shift','Use <code>tree</code> to see the records in <code>shelter</code>.','Give tree a directory name.'],
 ['Find the log','Starting at home, use <code>find</code> to locate files ending in <code>.log</code>.','Use -name with a quoted pattern. An asterisk matches any sequence of characters.'],
 ['First arrivals','Show only the first two lines of <code>shelter/arrivals.txt</code>.','Use head -n followed by the line count.'],
 ['Closing time','Show only the last line of <code>shelter/night.log</code>.','Use tail -n to read from the end.'],
 ['Dinner check','Show every line containing <code>FEED</code> in <code>shelter/night.log</code>.','Search for FEED with grep.'],
 ['Make name tags','Extract the second column of <code>shelter/arrivals.txt</code> in arrival order.','Use cut with -d " " to split on spaces and -f 2 for the second field.'],
 ['Assign rooms','Take the first column of <code>shelter/arrivals.txt</code>. List each species once in alphabetical order.','Pipe cut into sort -u, or sort followed by uniq.'],
 ['Back up the roster','Copy <code>shelter/arrivals.txt</code> to <code>backup.txt</code> in your home directory. Keep the original.','Give cp the source path, then the destination.'],
 ['Archive the log','Create <code>archive</code> in your home directory and move <code>shelter/night.log</code> into it.','Run mkdir first, then mv.'],
 ['Hand over the keys','Create <code>handoff</code> at home. Copy <code>shelter/arrivals.txt</code> and <code>archive/night.log</code> into it, keeping the originals. Finish by checking the new folder with <code>ls</code>.','Run mkdir, cp twice, then ls. Press Enter after each command.'],
 ['Opening time','Start your first delivery shift. Create <code>mailbox</code> in your home directory.','Use mkdir to make the directory.'],
 ['Collect the letter','Copy <code>post/letter.txt</code> into <code>mailbox</code>. Leave the original at the counter.','The second argument to cp can be a directory.'],
 ['A rain-soaked address','The address is smudged. Read <code>mailbox/letter.txt</code> to identify the recipient.','Read the copy with cat.'],
 ['Look up the address','Find the line for <code>Mina</code> in <code>post/routes.txt</code>.','Use grep with a name and a file path.'],
 ['Write a delivery slip','Save just the line for Mina in <code>mailbox/route.txt</code>.','Redirect the output of grep with >.'],
 ['Down at the pier','List everything in <code>post/pier-7</code> to find the hidden instructions.','Use ls -a to include dotfiles.'],
 ['Read the instructions','Read <code>post/pier-7/.instructions</code>.','Use cat and keep the leading dot.'],
 ['Box three','Move <code>mailbox/letter.txt</code> into <code>post/pier-7/box-3/</code>.','Move the letter with mv. Do not leave a copy in your bag.'],
 ['Signed and delivered','Append <code>DELIVERED</code> on a new line in <code>mailbox/route.txt</code>. Keep the original address.','Use >> to append. If you overwrote the address, restore Mina pier-7 first.'],
 ['The last ferry','Copy the signed slip to <code>post/receipt.txt</code>. Read that copy to confirm delivery before the ferry leaves.','Connect cp and cat with && to run the second command only if the first succeeds.']
]
const labels={
 guide:['搜索命令','Search'],prefs:['插件设置','Plugins'],lang:['English','中文'],
 hint:['提示','Hint'],answer:['查看解法','Solution'],clear:['清屏','Clear'],reset:['重置本关','Reset'],
 run:['运行 ↵','Run ↵'],local:['本地模拟终端','Local shell simulator'],
 tab:['补全 / 轮选','Complete / cycle'],accept:['接受建议','Accept suggestion'],prev:['历史命令','History'],enter:['运行','Run']
}
const plugins={suggest:'zsh-autosuggestions',colors:'zsh-syntax-highlighting',aliases:'common-aliases'}
