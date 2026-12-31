const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async () => {
 const browser = await chromium.launch({executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true});
 try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  const results = await page.evaluate(() => {
   const run = (code,input) => { let output=''; try {const rc=JSCPP.run(code,input,{stdio:{write(s){output+=s;}},maxTimeout:3500});return {rc,output};} catch(e){return {error:e.message};} };
   const inputs=['2026 17\n','3661\n','','','','5\n88 92 75 100 60\n'];
   return LESSONS.map((l,i)=>({id:l.id,sections:l.sections.length,expected:l.lab.expected,starter:run(l.lab.starter,l.lab.stdin),solution:run(l.lab.solution,l.lab.stdin),exercise:run(l.exercise.solution,inputs[i])}));
  });
  assert.equal(results.length,6);
  for(const r of results){for(const kind of ['starter','solution','exercise']) {assert.equal(r[kind].error,undefined,`${r.id} ${kind}: ${r[kind].error}`);assert.equal(r[kind].rc,0,`${r.id} ${kind}`);} assert.equal(r.starter.output.trim(),r.expected.trim(),`${r.id} expected`);}
  assert(results[0].exercise.output.includes('2009'));
  assert(results[1].exercise.output.includes('1 小时 1 分 1 秒'));
  assert.equal(results[2].exercise.output.trim().split('\n').length,30);
  assert.equal(results[3].exercise.output.trim(),'2 3 5 7 11 13 17 19 23 29');
  assert.equal(results[4].exercise.output.trim(),'5 4 3 2 1');
  assert(results[5].exercise.output.includes('及格人数: 5'));
  console.log('PASS: all six lab starters, solutions and exercise answers run offline; expected outputs match');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
