import test from 'node:test';
import assert from 'node:assert/strict';
import {categories,filterProjects,matchesTech,safeUrl,slugOk,contactErrors} from '../src/lib/content.js';
const p=[{title:'College OS',stack:['React','JWT'],featured:true},{title:'Tracker',stack:['Python'],featured:false}];
test('filters query, tech aliases and featured together',()=>{assert.deepEqual(filterProjects(p,'college','React.js',true),[p[0]]);assert.equal(filterProjects(p,'tracker','Python',true).length,0);assert.ok(matchesTech(p[0],'JWT authentication'));});
test('reject unsafe urls and slugs',()=>{assert.equal(safeUrl('javascript:alert(1)'),null);assert.equal(safeUrl('https://example.com'),'https://example.com/');assert.ok(slugOk('college-os'));assert.ok(!slugOk('../admin'));});
test('contact validation accepts valid and rejects short or invalid input',()=>{assert.deepEqual(contactErrors({name:'Shivank',email:'user@example.com',subject:'Hello',message:'A valid message.'}),{});assert.equal(Object.keys(contactErrors({name:'',email:'bad',subject:'',message:''})).length,4);});
test('technology categories are deduplicated and sorted for accessible filter choices',()=>{assert.deepEqual(categories([{stack:['React','Python']},{stack:['Python','JavaScript']}]),['JavaScript','Python','React']);});
