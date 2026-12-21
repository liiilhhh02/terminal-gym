const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
class El{
 constructor(){this.style={};this.children=[];this.classList={toggle(){}};this.lastChild={};this.value=''}
 replaceChildren(...c){this.children=c;this.textContent=''}
 append(...c){this.children.push(...c)}
 removeAttribute(k){delete this[k]}
 setAttribute(k,v){this[k]=v}
 setSelectionRange(pos){this.selectionStart=this.selectionEnd=pos}
 getContext(){return {fillRect(){}}}
 querySelector(x){return this.children.find(e=>typeof e==='object')}
 scrollIntoView(){} showModal(){} focus(){} close(){} click(){this.onclick()}
}
const els={},el=id=>els[id]??=new El()
const ctx={TextEncoder,assert,console,document:{addEventListener(){},documentElement:{},createElement:()=>new El(),getElementById:el,querySelector:el},localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}}
vm.runInNewContext(['catalog','shell','levels','locale','app'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8')).join('\n')+`
const press=(key,shiftKey=false)=>input.onkeydown({key,shiftKey,preventDefault(){}})
for(const mode of ['bash','zsh']){
 change(mode)
 fill('cat ')
 for(const item of ['hello.txt ','notes/','pets.txt ','hello.txt ']){
  press('Tab')
  assert.equal(input.value,'cat '+item)
  assert.equal($('choices').children.filter(b=>b['aria-selected']==='true').length,1)
 }
 press('Tab',true);assert.equal(input.value,'cat pets.txt ')
 press('Escape');assert.equal(input.value,'cat ')
 press('Tab');press('Tab');press('/')
 assert.equal(input.value,'cat notes/todo.txt ')
 fill('cat  | wc -l');input.setSelectionRange(4,4);press('Tab')
 assert.equal(input.value,'cat hello.txt | wc -l')
 press('Escape')
 assert.equal(input.value,'cat  | wc -l')
}
$('prefs').click()
assert.equal($('heading').textContent,'zsh 插件设置')
assert.equal($('body').children[0],'仅在 zsh 模式下生效')
assert.equal($('body').children.length,4)
$('bash').click();assert($('prefs').hidden)
fill('cd notes');run();fill('cat t');$('lang').click()
assert(shell.cwd.endsWith('/notes'));assert.equal(input.value,'cat t')
complete();assert.equal(input.value,'cat todo.txt ')
$('zsh').click();assert(!$('prefs').hidden)
for(let i=0;i<levels.length;i++){
 start(i);$('hint').click();assert.equal($('extra').textContent,englishLevels[i][2])
 $('answer').click();for(const b of $('extra').children.slice(1)){b.click();run()}assert(won)
 $('lang').click();assert.equal($('title').textContent,levels[i][0]);$('lang').click()
}
assert.equal(state.done.length,30)
guide()
const [field,results]=$('body').children
assert.equal(results.children.length,0)
field.value='复制';field.oninput()
assert.equal(results.children.length,3)
results.children[1].click()
assert.equal(input.value,'cp ~/hello.txt ~/copy.txt')
run()
fill('cat copy.txt');run()
assert($('log').children.at(-1).textContent.includes('Hello, guest!'))
fill('tldr grep');run()
assert($('log').children.at(-1).textContent.includes('grep -i'))
change('bash');guide('whence')
assert.equal($('body').children[1].children.length,0)
change('zsh');guide('whence')
assert($('body').children[1].children.length>0)
const prior=shell;togglePlay();assert(playing);fill('touch sandbox.txt');run();assert(shell.run('ls').out.includes('sandbox.txt'));togglePlay();assert.equal(shell,prior);assert(!shell.run('ls').out.includes('sandbox.txt'));togglePlay();assert(shell.run('ls').out.includes('sandbox.txt'));togglePlay()
workspaces.clear();start(29);assert(won);assert(shell.file('post/receipt.txt').includes('DELIVERED'));assert(restore('play').run('ls').out.includes('sandbox.txt'));start(29,true);assert(!won);assert.equal(shell.file('post/receipt.txt'),'');assert(restore('play').run('ls').out.includes('sandbox.txt'))
console.log('UI logic OK')
`,ctx)
