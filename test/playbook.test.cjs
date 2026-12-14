const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
const data=require('../data');
test('7H Classroom playbook articles are published with their cover images',()=>{
 const pb=data.articles.filter(a=>a.slug.startsWith('7h-playbook-'));assert.equal(pb.length,14);
 for(const a of pb){assert.equal(a.category,'Industry Insights');assert.ok(fs.existsSync(a.img),a.img);assert.ok(!Number.isNaN(Date.parse(a.date)),a.slug);assert.match(a.body,/0747 774 545/);assert.match(a.body,/0768 261 003/);}
});
test('home page offers the free sample and Mobile Money purchase, never the full book',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/id="playbook"/);assert.match(html,/downloads\/7H-Artist-Playbook-free-sample\.pdf/);assert.ok(fs.existsSync('downloads/7H-Artist-Playbook-free-sample.pdf'));
 assert.match(html,/tel:0747774545/);assert.match(html,/tel:0768261003/);
 assert.ok(!/Edition-1\.pdf/.test(html));assert.ok(!fs.existsSync('downloads/7H-Artist-Playbook-Edition-1.pdf'));
});
