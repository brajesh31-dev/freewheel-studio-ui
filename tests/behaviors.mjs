import assert from 'node:assert/strict';
export const behaviors={
 'cadence-gauge':async(p,c)=>{
  await c.getByRole('slider',{name:'Cadence (RPM)'}).press('End');assert.equal(await c.evaluate(e=>e.value),150);assert.ok(await c.getByRole('button',{name:'+5 RPM'}).isDisabled());
  await c.getByRole('button',{name:'−5 RPM'}).click();assert.equal(await c.evaluate(e=>e.value),145);await c.getByRole('button',{name:'Reset 75'}).click();assert.equal(await c.evaluate(e=>e.value),75)
 },
 'gear-ratio-selector':async(p,c)=>{
  await c.getByRole('combobox',{name:'Front chainring teeth'}).selectOption('50');await c.getByRole('combobox',{name:'Rear sprocket teeth'}).selectOption('24');assert.deepEqual(await c.evaluate(e=>e.value),{front:50,rear:24,ratio:2.0833});
  await c.getByRole('button',{name:'Reset 42 / 21'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{front:42,rear:21,ratio:2})
 },
 'workshop-nav':async(p,c)=>{
  let menu=c.getByRole('button',{name:'Menu',exact:true});if(await menu.isVisible())await menu.click();
  await c.getByRole('button',{name:'Parts shelf'}).click();assert.equal(await c.evaluate(e=>e.value),'parts');if(await menu.isVisible()){assert.equal(await menu.getAttribute('aria-expanded'),'false');await menu.click()}assert.equal(await c.getByRole('button',{name:'Parts shelf'}).getAttribute('aria-current'),'page');
  if(await menu.isVisible()){await menu.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false')}
 },
'speed-display-converter':async(p,c)=>{
  await c.getByRole('combobox',{name:'Display unit'}).selectOption('mph');assert.equal(await c.evaluate(e=>e.value.kmh),24);await c.getByRole('spinbutton',{name:'Speed in selected unit'}).fill('10');await c.getByRole('spinbutton').press('Tab');assert.ok(Math.abs(await c.evaluate(e=>e.value.kmh)-16.09344)<1e-8);await c.getByRole('combobox',{name:'Display unit'}).selectOption('ms');assert.ok(Math.abs(await c.evaluate(e=>e.value.kmh)-16.09344)<1e-8);await c.getByRole('button',{name:'Reset 24 km/h'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{kmh:24,unit:'kmh'});
 },
 'ride-distance-dial':async(p,c)=>{
  await c.getByRole('slider',{name:'Ride distance (km)'}).press('End');assert.equal(await c.evaluate(e=>e.value),200);assert.ok(await c.getByRole('button',{name:'+5 km'}).isDisabled());await c.getByRole('button',{name:'−5 km'}).click();assert.equal(await c.evaluate(e=>e.value),195);await c.getByRole('button',{name:'Reset 25 km'}).click();assert.equal(await c.evaluate(e=>e.value),25)
 },
 'elapsed-ride-clock':async(p,c)=>{
 await c.getByRole('button',{name:'Start clock'}).click();await p.waitForFunction(()=>document.querySelector('freewheel-elapsed-ride-clock').value.elapsedMs>100);await c.getByRole('button',{name:'Mark split'}).click();assert.ok(await c.evaluate(e=>e.value.splitMs)>100);await c.getByRole('button',{name:'Pause'}).click();let v=await c.evaluate(e=>e.value);assert.ok(v.elapsedMs>=v.splitMs);await c.getByRole('button',{name:'Reset clock'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{elapsedMs:0,splitMs:null})
 },
'ride-timer-split':async(p,c)=>{
  await c.getByRole('spinbutton',{name:'First interval (seconds)'}).fill('5');await c.getByRole('spinbutton',{name:'First interval (seconds)'}).press('Tab');await c.getByRole('spinbutton',{name:'Second interval (seconds)'}).fill('8');await c.getByRole('spinbutton',{name:'Second interval (seconds)'}).press('Tab');assert.deepEqual(await c.evaluate(e=>e.value),{first:5,second:8});await c.getByRole('button',{name:'Start intervals'}).click();await p.waitForFunction(()=>document.querySelector('freewheel-ride-timer-split').remaining<4.9);await c.getByRole('button',{name:'Skip to next'}).click();assert.equal(await c.evaluate(e=>e.interval),1);await c.getByRole('button',{name:'Pause'}).click();assert.ok(await c.evaluate(e=>e.remaining)<=8)
 },
 'lap-counter':async(p,c)=>{
  await c.getByRole('button',{name:'Record lap'}).click();await c.getByRole('button',{name:'Record lap'}).click();assert.equal(await c.evaluate(e=>e.value),2);await c.getByRole('button',{name:'Remove lap'}).click();assert.equal(await c.evaluate(e=>e.value),1);await c.getByRole('button',{name:'Undo change'}).click();assert.equal(await c.evaluate(e=>e.value),2)
 },
 'lap-timing-review':async(p,c)=>{
 await c.getByRole('spinbutton',{name:'New lap time (s)'}).fill('58');await c.getByRole('button',{name:'Add time'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{times:[62,59.5,61,58],best:58,average:60.125});await c.getByRole('button',{name:'Remove last'}).click();assert.deepEqual(await c.evaluate(e=>e.value.times),[62,59.5,61])
 }
};
