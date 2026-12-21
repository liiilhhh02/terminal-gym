const assert=require('node:assert/strict')
const {createShell}=require('./dist/shell')
const book=require('./dist/book')
const check=require('./dist/lab')
for(const mode of ['bash','zsh'])for(const lang of ['zh','en']){
 const run=line=>createShell().run(line,mode==='zsh',mode,lang)
 for(const [name,data] of Object.entries(book)){
  assert(check(name,run(data.answer)),name)
  assert(!check(name,run('whoami')))
  for(const [line] of data.examples){
   const result=run(line)
   assert(!result.failed&&result.out,line)
   assert(!check(name,result),line)
  }
 }
 assert(check('awk',run("cat pets.txt | awk '{ print $1 }'")))
 assert(check('grep',run('cat pets.txt | grep -v cat')))
 assert(!check('wc',run('seq 1 3 | wc -l')))
 assert(!check('cd',run('cd ~ && cd -')))
 assert.throws(()=>run("awk '{print $1,$2}' pets.txt"))
 assert.throws(()=>run("sed -i 's/cat/dog/' pets.txt"))
 assert.equal(run("sed -n '2,3p' pets.txt").out,'dog Max\ncat Milo')
 assert.equal(run("echo red:blue | awk -F: '{print $2}'").out,'blue')
}
console.log('✓ bilingual exercises and examples in Bash and Zsh')
