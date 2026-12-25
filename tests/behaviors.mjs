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
  await c.getByRole('button',{name:'Parts shelf'}).click();assert.equal(await c.evaluate(e=>e.value),'parts');assert.equal(await c.getByRole('button',{name:'Parts shelf'}).getAttribute('aria-current'),'page');
  if(await menu.isVisible()){await menu.click();await menu.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false')}
 }
};
