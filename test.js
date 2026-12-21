const assert=require('node:assert/strict')
const {createShell}=require('./dist/shell')
const levels=require('./dist/levels')
function solve(shell,answer,mode,lang){
 let result
 for(const line of answer.split('\n'))result=shell.run(line,false,mode,lang)
 return result
}
for(const [i,[title,,,answer,check]] of levels.entries()){
 const s=createShell(i)
 assert(!check(s.run('whoami')),title)
 assert(check(solve(s,answer)),title)
 console.log('✓',title)
}
const s=createShell()
assert(levels[0][4](s.run('echo "hello world"')))
assert(levels[9][4](s.run('cat pets.txt | grep "cat" | wc -l')))
assert.deepEqual(s.complete('cd n',[]),['notes/'])
assert.deepEqual(s.complete('cat notes/t',[]),['notes/todo.txt '])
assert.deepEqual(s.complete('e',['echo','ls']),['echo '])
assert.throws(()=>s.run('cd xyz'))
assert.throws(()=>s.run('la'))
assert.throws(()=>s.run('cat |'))
assert.throws(()=>s.run('echo "'))
assert(s.run('la',true).out.includes('.secret'))
assert.equal(s.run('echo $SHELL',false,'bash').out,'/bin/bash')
s.run('cd notes')
assert(levels[4][4](s.run('cat todo.txt')))
s.run('..',true)
assert.equal(s.run('pwd').out,'/home/guest')
assert.equal(s.run('echo "x|y"').out,'x|y')
console.log('✓ shell')
const vm=require('node:vm')
const read=name=>require('node:fs').readFileSync('dist/'+name+'.js','utf8')
const englishLevels=vm.runInNewContext(read("locale")+"\n;englishLevels")
assert.equal(englishLevels.length,levels.length)
for(const [i,level] of levels.entries()){
 assert(englishLevels[i].every(s=>s.length&&!/[一-龥]/.test(s)))
 assert(level[4](solve(createShell(i),level[3],'bash','en')))
}
assert.throws(()=>s.run('oops',false,'bash','en'),/Unknown command/)
assert.throws(()=>s.run('oops'),/未识别命令/)
console.log('✓ English and Chinese')

const {available,searchCatalog,catalog}=require('./dist/catalog')
for(const mode of ['zsh','bash']){
 const keys=available(mode,true)
 assert.deepEqual(searchCatalog('',keys),[])
 assert.equal(searchCatalog('复制',keys)[0],'cp')
 assert.equal(searchCatalog('rename',keys)[0],'mv')
 assert.equal(searchCatalog('ls',keys)[0],'ls')
 assert.equal(keys.includes('la'),mode==='zsh')
 assert.equal(keys.includes('print'),mode==='zsh')
 assert.equal(keys.includes('shopt'),mode==='bash')
 for(const k of Object.keys(catalog)){
  const shell=createShell()
  const run=line=>shell.run(line,true,mode,'en').out
  if(!keys.includes(k)){
   assert.throws(()=>run(k))
   assert.throws(()=>run('tldr '+k))
   continue
  }
  const page=run('tldr '+k)
  assert(page.includes(catalog[k][1]))
  assert(shell.run('tldr '+k,true,mode,'zh').out.includes(catalog[k][0]))
  for(const example of catalog[k].slice(2)){
   assert(page.includes(example))
   if(!['history','clear','help','bash','zsh'].includes(k))run(example)
  }
 }
 console.log('✓',mode,keys.length,'entries')
}
assert(!available('zsh',false).includes('la'))
const sh=createShell()
assert.deepEqual(sh.complete('tldr whenc',available('zsh',true)),['whence '])
assert.deepEqual(sh.complete('tldr whenc',available('bash',true)),[])
const run=line=>sh.run(line).out
assert.equal(run('cut -d " " -f 1 pets.txt | sort | uniq -c | grep cat').trim(),'2 cat')
assert.equal(run('find . -name "*.txt" | wc -l'),'3')
assert.equal(run('seq 1 12 | sort -nr | head -n 2'),'12\n11')
assert.equal(run('grep -i LUNA pets.txt'),'cat Luna')
assert.equal(run('echo hi | tr a-z A-Z'),'HI')
run('mkdir demo')
run('cp hello.txt demo')
run('mv demo/hello.txt demo/copy')
assert.equal(run('cat demo/copy'),'Hello, guest!')
assert.throws(()=>run('rmdir demo'))
run('rm demo/copy')
run('rmdir demo')
assert.throws(()=>run('rm notes'))
assert.equal(run('cat hello.txt'),'Hello, guest!')
console.log('✓ files, filters and pipelines')
const term=createShell()
const line=x=>term.run(x).out
assert.equal(line('echo first > tmp && echo second >> tmp; cat tmp'),'first\nsecond')
assert.equal(line('echo "a; b && c > d"'),'a; b && c > d')
assert.equal(line('echo *.txt'),'hello.txt pets.txt')
assert.equal(line('echo "*.txt"'),'*.txt')
assert.equal(line('ls *.txt'),'hello.txt\npets.txt')
assert.equal(line('cd notes && cd -'),'/home/guest')
line('cd missing && touch skipped; touch present')
assert(!line('ls').includes('skipped'))
assert(line('ls').includes('present'))
assert(line('man ls').includes('-a'))
assert.equal(line('cat pets.txt | grep cat > cats && wc -l cats'),'2 cats')
assert.throws(()=>line('echo bad > notes'))
console.log('✓ v0.2')
