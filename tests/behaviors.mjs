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
 },
'average-pace-calculator':async(p,c)=>{
 await c.getByRole('spinbutton',{name:'Distance (km)'}).fill('25');await c.getByRole('spinbutton',{name:'Distance (km)'}).press('Tab');await c.getByRole('spinbutton',{name:'Elapsed time (minutes)'}).fill('90');await c.getByRole('spinbutton',{name:'Elapsed time (minutes)'}).press('Tab');assert.deepEqual(await c.evaluate(e=>e.value),{distanceKm:25,minutes:90,paceMinutesPerKm:3.6,speedKmh:16.6667})
 },
 'distance-progress-ring':async(p,c)=>{
 await c.getByRole('spinbutton',{name:'Distance target (km)'}).fill('80');await c.getByRole('spinbutton',{name:'Distance target (km)'}).press('Tab');assert.deepEqual(await c.evaluate(e=>e.value),{target:80,completed:20,percent:25});await c.getByRole('button',{name:'Mark goal complete'}).click();assert.equal(await c.evaluate(e=>e.value.percent),100);await c.getByRole('button',{name:'Reset 20 / 50'}).click();assert.equal(await c.evaluate(e=>e.value.percent),40)
 },
 'ride-mode-tabs':async(p,c)=>{
 await c.getByRole('tab',{name:'Commute'}).press('ArrowRight');assert.equal(await c.evaluate(e=>e.value),'road');await c.getByRole('tab',{name:'Road'}).press('End');assert.equal(await c.evaluate(e=>e.value),'gravel');assert.ok(await c.getByRole('tabpanel',{name:'Gravel'}).isVisible())
 },
'trip-odometer':async(p,c)=>{
  await c.getByRole('button',{name:'Record distance'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{lifetime:1205,trip:5});await c.getByRole('button',{name:'Clear trip only'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{lifetime:1205,trip:0});await c.getByRole('button',{name:'Undo last entry'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{lifetime:1205,trip:5})
 },
 'trip-reset-dialog':async(p,c)=>{
 await c.getByRole('button',{name:'Reset trip…'}).click();await c.getByRole('button',{name:'Cancel'}).click();assert.equal(await c.evaluate(e=>e.value),84.5);await c.getByRole('button',{name:'Reset trip…'}).click();await c.getByRole('button',{name:'Confirm reset'}).click();assert.equal(await c.evaluate(e=>e.value),0);await c.getByRole('button',{name:'Undo reset'}).click();assert.equal(await c.evaluate(e=>e.value),84.5)
 },
 'digital-speed-stepper':async(p,c)=>{
 await c.getByRole('combobox',{name:'Increment size'}).selectOption('10');await c.getByRole('button',{name:'Increase speed'}).click();assert.equal(await c.evaluate(e=>e.value),30);await c.getByRole('spinbutton',{name:'Displayed speed (km/h)'}).fill('119');await c.getByRole('spinbutton').press('Tab');await c.getByRole('button',{name:'Increase speed'}).click();assert.equal(await c.evaluate(e=>e.value),120);assert.ok(await c.getByRole('button',{name:'Increase speed'}).isDisabled())
 },
'ride-goal-range':async(p,c)=>{
 await c.getByRole('slider',{name:'Minimum distance (km)'}).press('End');assert.deepEqual(await c.evaluate(e=>e.value),{min:75,max:80,span:5});await c.getByRole('slider',{name:'Maximum distance (km)'}).press('Home');await c.getByRole('button',{name:'Shift +10 km'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{min:85,max:90,span:5})
 },
 'cadence-interval-selection':async(p,c)=>{
 await c.getByRole('slider',{name:'Lower cadence marker (RPM)'}).press('End');assert.deepEqual(await c.evaluate(e=>e.value),{lower:85,upper:90});await c.getByRole('slider',{name:'Upper cadence marker (RPM)'}).press('Home');await c.getByRole('button',{name:'Reset 70–90'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{lower:70,upper:90})
 },
 'effort-label-picker':async(p,c)=>{
 await c.getByRole('radio',{name:'Steady'}).check();assert.equal(await c.evaluate(e=>e.value),'steady');await c.getByRole('button',{name:'Clear label'}).click();assert.equal(await c.evaluate(e=>e.value),'unset')
 },
'heart-rate-display-preference':async(p,c)=>{
 await c.getByRole('radio',{name:'Hide reading'}).check();assert.deepEqual(await c.evaluate(e=>e.value),{bpm:82,mode:'hidden'});await c.getByRole('radio',{name:'Number and unit'}).check();assert.deepEqual(await c.evaluate(e=>e.value),{bpm:82,mode:'with-unit'})
 },
 'route-unit-selector':async(p,c)=>{
 await c.getByRole('combobox',{name:'Display unit'}).selectOption('km');assert.deepEqual(await c.evaluate(e=>e.value),{metres:16093.44,unit:'km'});assert.equal(await c.locator('output').textContent(),'16.093 km');await c.getByRole('combobox',{name:'Display unit'}).selectOption('mi');assert.equal(await c.locator('output').textContent(),'10 mi')
 },
 'clock-format-switch':async(p,c)=>{
 await c.getByRole('switch',{name:'24-hour format'}).uncheck();assert.deepEqual(await c.evaluate(e=>e.value),{minutes:810,format:'12'});assert.equal(await c.locator('output').textContent(),'1:30 PM');await c.getByLabel('Example local time').fill('00:00');await c.getByLabel('Example local time').press('Tab');assert.equal(await c.locator('output').textContent(),'12:00 AM')
 },
'display-brightness-dial':async(p,c)=>{
 await c.getByRole('button',{name:'Dim',exact:true}).click();assert.equal(await c.evaluate(e=>e.value),25);await c.getByRole('slider',{name:'Brightness (%)'}).press('End');assert.equal(await c.evaluate(e=>e.value),100);await c.getByRole('slider',{name:'Brightness (%)'}).press('Home');assert.equal(await c.evaluate(e=>e.value),10)
 },
 'display-contrast-meter':async(p,c)=>{
 await c.getByLabel('Text',{exact:true}).fill('#000000');await c.getByLabel('Background',{exact:true}).fill('#ffffff');assert.equal(await c.locator('output').textContent(),'21.00:1');await c.getByRole('button',{name:'Swap colors'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{foreground:'#ffffff',background:'#000000'});assert.equal(await c.locator('output').textContent(),'21.00:1')
 },
 'ride-screen-carousel':async(p,c)=>{
 await c.getByRole('button',{name:'Previous screen'}).click();assert.equal(await c.evaluate(e=>e.value),'interval');await c.getByRole('button',{name:'Next screen'}).click();assert.equal(await c.evaluate(e=>e.value),'speed');await c.getByRole('button',{name:'Route',exact:true}).click();await c.getByRole('button',{name:'Route',exact:true}).press('ArrowRight');assert.equal(await c.evaluate(e=>e.value),'interval')
 },
'metric-visibility-tray':async(p,c)=>{
 await c.getByRole('checkbox',{name:'Cadence'}).check();assert.deepEqual(await c.evaluate(e=>e.value),['speed','distance','cadence']);await c.getByRole('button',{name:'Hide all'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[]);await c.getByRole('button',{name:'Show all'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['speed','distance','cadence'])
 },
 'metric-order-editor':async(p,c)=>{
 await c.getByRole('button',{name:'Move Cadence up'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['Speed','Cadence','Distance']);await c.getByRole('button',{name:'Move Cadence up'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['Cadence','Speed','Distance']);await c.getByRole('button',{name:'Undo reorder'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['Speed','Cadence','Distance'])
 },
 'handlebar-display-layout':async(p,c)=>{
 await c.getByRole('radio',{name:'Left'}).check();await c.getByRole('checkbox',{name:'Show accessory bracket'}).check();assert.deepEqual(await c.evaluate(e=>e.value),{position:'left',accessory:true});await c.getByRole('radio',{name:'Right'}).check();assert.deepEqual(await c.evaluate(e=>e.value),{position:'right',accessory:true})
 },
'quick-action-strip':async(p,c)=>{
 await c.getByRole('button',{name:'Mark',exact:true}).click();await c.getByRole('button',{name:'Screen',exact:true}).click();await c.getByRole('button',{name:'Mute',exact:true}).click();assert.deepEqual(await c.evaluate(e=>e.value),{markers:1,screen:'route',muted:true});await c.getByRole('button',{name:'Undo action'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{markers:1,screen:'route',muted:false})
 },
 'ride-alert-queue':async(p,c)=>{
 await c.getByRole('button',{name:'Dismiss Route note available'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['review','saved']);await c.getByRole('button',{name:'Undo dismissal'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['note','review','saved'])
 },
 'cockpit-settings-review':async(p,c)=>{
 await c.getByRole('combobox',{name:'Distance display'}).selectOption('mi');assert.deepEqual(await c.evaluate(e=>e.value),{units:'km',format:'24',sound:false});await c.getByRole('button',{name:'Review changes'}).click();await c.getByRole('button',{name:'Cancel',exact:true}).click();assert.equal((await c.evaluate(e=>e.value)).units,'km');await c.getByRole('button',{name:'Review changes'}).click();await c.getByRole('button',{name:'Apply changes'}).click();assert.equal((await c.evaluate(e=>e.value)).units,'mi');await c.getByRole('button',{name:'Undo applied changes'}).click();assert.equal((await c.evaluate(e=>e.value)).units,'km')
 },
'chainring-count':async(p,c)=>{
 await c.getByRole('radio',{name:'3 rings'}).check();assert.equal(await c.evaluate(e=>e.value),3);await c.getByRole('radio',{name:'1 ring',exact:true}).check();assert.equal(await c.evaluate(e=>e.value),1)
 },
 'cassette-tooth-picker':async(p,c)=>{
 await c.getByRole('button',{name:'Larger cog'}).click();assert.equal(await c.evaluate(e=>e.value),19);await c.getByRole('combobox',{name:'Tooth count'}).selectOption('36');assert.ok(await c.getByRole('button',{name:'Larger cog'}).isDisabled());await c.getByRole('button',{name:'Smaller cog'}).click();assert.equal(await c.evaluate(e=>e.value),32)
 },
 'gear-development-calculator':async(p,c)=>{
 assert.equal(await c.locator('output').textContent(),'3.15 m/rev');await c.getByRole('spinbutton',{name:'Front teeth'}).fill('56');await c.getByRole('spinbutton',{name:'Front teeth'}).press('Tab');assert.equal(await c.locator('output').textContent(),'4.20 m/rev');await c.getByRole('spinbutton',{name:'Wheel circumference (m)'}).fill('2');await c.getByRole('spinbutton',{name:'Wheel circumference (m)'}).press('Tab');assert.equal(await c.locator('output').textContent(),'4.00 m/rev')
 },
'gear-ratio-comparison':async(p,c)=>{
 assert.equal(await c.locator('output').textContent(),'A higher by 0.500');await c.getByRole('button',{name:'Swap pairs'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{a:{front:36,rear:24},b:{front:42,rear:21}});assert.equal(await c.locator('output').textContent(),'B higher by 0.500')
 },
 'gear-range-chart':async(p,c)=>{
 await c.getByRole('combobox',{name:'Smallest rear'}).selectOption('36');assert.deepEqual(await c.evaluate(e=>e.value),{front:42,min:36,max:36});assert.equal(await c.locator('.bar').count(),1);await c.getByRole('combobox',{name:'Largest rear'}).selectOption('11');assert.deepEqual(await c.evaluate(e=>e.value),{front:42,min:11,max:11})
 },
 'gear-pair-matrix':async(p,c)=>{
 await c.getByRole('button',{name:'48 front, 12 rear'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{front:48,rear:12});assert.equal(await c.locator('output').textContent(),'48 / 12 = 4.000');await c.getByRole('button',{name:'32 front, 28 rear'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{front:32,rear:28})
 },
'gear-jump-comparison':async(p,c)=>{
 assert.equal(await c.locator('output').textContent(),'-10.53%');await c.getByRole('button',{name:'Reverse comparison'}).click();assert.equal(await c.locator('output').textContent(),'+11.76%');await c.getByRole('combobox',{name:'To rear teeth'}).selectOption('19');assert.equal(await c.locator('output').textContent(),'0.00%')
 },
 'cadence-speed-calculator':async(p,c)=>{
 assert.equal(await c.locator('output').textContent(),'20.16 km/h');await c.getByRole('slider',{name:'Example cadence (RPM)'}).press('Home');assert.equal(await c.locator('output').textContent(),'0.00 km/h');await c.getByRole('slider',{name:'Example cadence (RPM)'}).press('End');assert.equal(await c.locator('output').textContent(),'37.80 km/h')
 },
 'chainring-inventory':async(p,c)=>{
 await c.getByRole('button',{name:'Add one ring'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{teeth:32,quantity:1},{teeth:42,quantity:3}]);await c.getByRole('button',{name:'Remove one 32T ring'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{teeth:42,quantity:3}]);await c.getByRole('button',{name:'Undo inventory change'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{teeth:32,quantity:1},{teeth:42,quantity:3}])
 },
'cassette-inventory':async(p,c)=>{
 for(let i=0;i<4;i++)await c.getByRole('button',{name:'Allocate Road sample'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{road:4,gravel:0,commute:0});assert.ok(await c.getByRole('button',{name:'Allocate Road sample'}).isDisabled());await c.getByRole('button',{name:'Release Road sample'}).click();assert.equal((await c.evaluate(e=>e.value)).road,3);await c.getByRole('button',{name:'Release all'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{road:0,gravel:0,commute:0})
 },
 'ratio-bookmark':async(p,c)=>{
 await c.getByRole('button',{name:'Bookmark 32 / 28'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['32-28','42-21']);await c.getByRole('button',{name:'Bookmark 42 / 21'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['32-28']);await c.getByRole('button',{name:'Undo bookmark change'}).click();assert.deepEqual(await c.evaluate(e=>e.value),['32-28','42-21'])
 },
 'transmission-configuration':async(p,c)=>{
 await c.getByRole('combobox',{name:'Front ring count'}).selectOption('3');await c.getByRole('combobox',{name:'Rear cog count'}).selectOption('12');await c.getByRole('checkbox',{name:'Exploded preview'}).check();assert.deepEqual(await c.evaluate(e=>e.value),{frontRings:3,rearCogs:12,view:'exploded'});assert.equal(await c.locator('output').textContent(),'36 theoretical pairs');await c.getByRole('checkbox',{name:'Exploded preview'}).uncheck();assert.equal((await c.evaluate(e=>e.value)).view,'assembled')
 },
'front-ring-stepper':async(p,c)=>{
 await c.getByRole('button',{name:'Increase front teeth'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{teeth:44,step:2});await c.getByRole('radio',{name:'Single tooth'}).check();await c.getByRole('button',{name:'Decrease front teeth'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{teeth:43,step:1})
 },
 'rear-cog-stepper':async(p,c)=>{
 await c.getByRole('slider',{name:'Catalog position'}).press('Home');assert.deepEqual(await c.evaluate(e=>e.value),{teeth:11,skipSmall:false});await c.getByRole('checkbox',{name:'Filter out sizes below 16T'}).check();assert.deepEqual(await c.evaluate(e=>e.value),{teeth:16,skipSmall:true});await c.getByRole('button',{name:'Next size'}).click();assert.equal((await c.evaluate(e=>e.value)).teeth,18)
 },
 'gear-sequence-editor':async(p,c)=>{
 await c.getByRole('combobox',{name:'Slot 1'}).selectOption('21');assert.deepEqual(await c.evaluate(e=>e.value),[21,16,12,28]);await c.getByRole('button',{name:'Sort smallest first'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[12,16,21,28]);await c.getByRole('button',{name:'Undo sequence'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[21,16,12,28])
 },
'gear-preset-select':async(p,c)=>{
 await c.getByRole('radio',{name:'Sample C · 48/16'}).check();assert.equal(await c.evaluate(e=>e.value),'c');assert.equal(await c.locator('output').textContent(),'48 / 16 = 3.000');await c.getByRole('radio',{name:'Sample A · 32/28'}).check();assert.equal(await c.evaluate(e=>e.value),'a')
 },
 'gear-preset-name':async(p,c)=>{
 await c.getByRole('textbox',{name:'Draft name'}).fill('  City  sample  ');assert.equal(await c.evaluate(e=>e.value),'Weekend sample');await c.getByRole('button',{name:'Save name'}).click();assert.equal(await c.evaluate(e=>e.value),'City sample');await c.getByRole('textbox',{name:'Draft name'}).fill('');assert.ok(await c.getByRole('button',{name:'Save name'}).isDisabled());await c.getByRole('button',{name:'Discard draft'}).click();await c.getByRole('button',{name:'Undo saved name'}).click();assert.equal(await c.evaluate(e=>e.value),'Weekend sample')
 },
 'gear-preset-review':async(p,c)=>{
 await c.getByRole('spinbutton',{name:'Draft front teeth'}).fill('48');assert.deepEqual(await c.evaluate(e=>e.value),{front:42,rear:21});await c.getByRole('button',{name:'Review pair'}).click();await c.getByRole('button',{name:'Cancel',exact:true}).click();assert.deepEqual(await c.evaluate(e=>e.value),{front:42,rear:21});await c.getByRole('button',{name:'Review pair'}).click();await c.getByRole('button',{name:'Apply pair'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{front:48,rear:21});await c.getByRole('button',{name:'Undo applied pair'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{front:42,rear:21})
 },
'gear-ratio-export':async(p,c)=>{
 assert.equal(await c.locator('pre').textContent(),'front,rear,ratio\n32,28,1.142857\n42,21,2\n48,16,3\n');await c.getByRole('combobox',{name:'File format'}).selectOption('json');await c.getByRole('checkbox',{name:'Include calculated ratio column'}).uncheck();const expected=await c.locator('pre').textContent();assert.deepEqual(JSON.parse(expected),[{front:32,rear:28},{front:42,rear:21},{front:48,rear:16}]);const d=p.waitForEvent('download');await c.getByRole('button',{name:'Download file'}).click();const file=await d;assert.equal(file.suggestedFilename(),'freewheel-ratios.json');assert.equal(await (await import('node:fs/promises')).readFile(await file.path(),'utf8'),expected)
 },
 'crank-length-metadata':async(p,c)=>{
 await c.getByRole('radio',{name:'Inches'}).check();assert.deepEqual(await c.evaluate(e=>e.value),{mm:170,unit:'in'});assert.equal(await c.locator('output').textContent(),'6.693 in');await c.getByRole('radio',{name:'Millimetres'}).check();assert.equal(await c.locator('output').textContent(),'170 mm')
 },
 'pedal-type-picker':async(p,c)=>{
 await c.getByRole('radio',{name:'Clipless'}).check();assert.equal(await c.evaluate(e=>e.value),'clipless');await c.getByRole('radio',{name:'Folding'}).check();assert.equal(await c.evaluate(e=>e.value),'folding')
 },
'drivetrain-label':async(p,c)=>{
 await c.getByRole('combobox',{name:'Inventory status'}).selectOption('reserved');await c.getByRole('combobox',{name:'Finish'}).selectOption('blue');assert.deepEqual(await c.evaluate(e=>e.value),{finish:'blue',status:'reserved',includeFinish:true});await c.getByRole('checkbox',{name:'Include finish in label'}).uncheck();assert.equal(await c.locator('output').textContent(),'reserved')
 },
 'drive-type-toggle':async(p,c)=>{
 await c.getByRole('radio',{name:'Belt drive'}).check();assert.equal(await c.evaluate(e=>e.value),'belt');await c.getByRole('radio',{name:'Chain drive'}).check();assert.equal(await c.evaluate(e=>e.value),'chain')
 },
 'sprocket-photo-compare':async(p,c)=>{
 await c.getByRole('slider',{name:'Left image coverage (%)'}).press('Home');assert.deepEqual(await c.evaluate(e=>e.value),{split:0,swapped:false});await c.getByRole('button',{name:'Swap images'}).click();await c.getByRole('slider',{name:'Left image coverage (%)'}).press('End');assert.deepEqual(await c.evaluate(e=>e.value),{split:100,swapped:true})
 },
'gear-assembly-tabs':async(p,c)=>{
 await c.getByRole('tab',{name:'Front ring'}).press('ArrowRight');assert.equal(await c.evaluate(e=>e.value),'rear');await c.getByRole('tab',{name:'Rear cassette'}).press('End');assert.equal(await c.evaluate(e=>e.value),'chain');assert.ok(await c.getByRole('tabpanel',{name:'Chain'}).isVisible())
 },
 'chain-wear-record':async(p,c)=>{
 await c.getByRole('button',{name:'Record observation'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{date:'2026-06-01',reading:0.5}]);await c.getByRole('spinbutton',{name:'User-entered reading (%)'}).fill('0.75');await c.getByRole('button',{name:'Record observation'}).click();assert.equal((await c.evaluate(e=>e.value)).length,2);await c.getByRole('button',{name:'Undo record'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{date:'2026-06-01',reading:0.5}])
 },
 'chain-length-record':async(p,c)=>{
 await c.getByRole('spinbutton',{name:'Recorded number of links'}).fill('120');await c.getByRole('spinbutton',{name:'Recorded number of links'}).press('Tab');await c.getByRole('combobox',{name:'Record label'}).selectOption('counted');assert.deepEqual(await c.evaluate(e=>e.value),{links:120,note:'counted'})
 },
'lubrication-log':async(p,c)=>{
 await c.getByRole('button',{name:'Add log entry'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{date:'2026-06-01',label:'Recorded'}]);await c.getByRole('textbox',{name:'Entry label'}).fill('Example note');await c.getByRole('button',{name:'Add log entry'}).click();assert.equal((await c.evaluate(e=>e.value)).length,2);await c.getByRole('button',{name:'Undo log entry'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{date:'2026-06-01',label:'Recorded'}])
 },
 'drivetrain-service-history':async(p,c)=>{
 await c.getByRole('combobox',{name:'Filter'}).selectOption('inspection');assert.equal(await c.locator('li').count(),2);await c.getByRole('combobox',{name:'Order'}).selectOption('oldest');await c.getByRole('button',{name:'2026-04-12 · Example observation'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{filter:'inspection',sort:'oldest',selected:'A-01'});await c.getByRole('combobox',{name:'Filter'}).selectOption('note');assert.equal((await c.evaluate(e=>e.value)).selected,null)
 },
 'gear-notes-annotation':async(p,c)=>{
 await c.getByRole('textbox',{name:'Draft note'}).fill('Example detail');await c.getByRole('button',{name:'Annotate top'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{point:'top',text:''});await c.getByRole('button',{name:'Save annotation'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{point:'top',text:'Example detail'});await c.getByRole('button',{name:'Clear annotation'}).click();await c.getByRole('button',{name:'Undo annotation'}).click();assert.equal((await c.evaluate(e=>e.value)).text,'Example detail')
 },
'wheel-diameter-selector':async(p,c)=>{
 await c.getByRole('radio',{name:'406 mm'}).check();assert.equal(await c.evaluate(e=>e.value),406);await c.getByRole('radio',{name:'622 mm'}).check();assert.equal(await c.evaluate(e=>e.value),622)
 },
 'tire-width-metadata':async(p,c)=>{
 await c.getByRole('spinbutton',{name:'Recorded width (mm)'}).fill('40');await c.getByRole('spinbutton',{name:'Recorded width (mm)'}).press('Tab');await c.getByRole('combobox',{name:'Value source'}).selectOption('measured');assert.deepEqual(await c.evaluate(e=>e.value),{mm:40,source:'measured'})
 },
 'wheel-circumference-calculator':async(p,c)=>{
 assert.equal(await c.locator('output').textContent(),'2199.11 mm');await c.getByRole('combobox',{name:'Display unit'}).selectOption('m');assert.equal(await c.locator('output').textContent(),'2.199 m');await c.getByRole('spinbutton',{name:'Example outer diameter (mm)'}).fill('1000');await c.getByRole('spinbutton',{name:'Example outer diameter (mm)'}).press('Tab');assert.equal(await c.locator('output').textContent(),'3.142 m')
 },
'wheel-rotation-counter':async(p,c)=>{
 await c.getByRole('button',{name:'Add rotation'}).click();await c.getByRole('button',{name:'Add rotation'}).click();assert.equal(await c.evaluate(e=>e.value),2);await c.getByRole('button',{name:'Remove rotation'}).click();assert.equal(await c.evaluate(e=>e.value),1);await c.getByRole('button',{name:'Undo count'}).click();assert.equal(await c.evaluate(e=>e.value),2)
 },
 'wheel-rollover-preview':async(p,c)=>{
 await c.getByRole('slider',{name:'Simulated wheel turns'}).press('End');assert.deepEqual(await c.evaluate(e=>e.value),{rotations:4,circumference:2.1});assert.equal(await c.locator('output').textContent(),'8.40 m');await c.getByRole('slider',{name:'Simulated wheel turns'}).press('Home');assert.equal(await c.locator('output').textContent(),'0.00 m')
 },
 'rim-material-picker':async(p,c)=>{
 await c.getByRole('radio',{name:'Carbon composite'}).check();assert.equal(await c.evaluate(e=>e.value),'carbon');await c.getByRole('radio',{name:'Steel'}).check();assert.equal(await c.evaluate(e=>e.value),'steel')
 },
'wheel-finish-swatches':async(p,c)=>{
 await c.getByRole('radio',{name:'Cobalt enamel'}).check();assert.equal(await c.evaluate(e=>e.value),'blue');await c.getByRole('radio',{name:'Satin black'}).check();assert.equal(await c.evaluate(e=>e.value),'black')
 },
 'hub-type-selector':async(p,c)=>{
 await c.getByRole('button',{name:'Rear freehub'}).click();assert.equal(await c.evaluate(e=>e.value),'freehub');await c.getByRole('button',{name:'Dynamo-style hub'}).click();assert.equal(await c.evaluate(e=>e.value),'dynamo')
 },
 'spoke-count-stepper':async(p,c)=>{
 await c.getByRole('button',{name:'Next count'}).click();assert.equal(await c.evaluate(e=>e.value),36);assert.equal(await c.locator('.lines i').count(),36);await c.getByRole('combobox',{name:'Catalog spoke count'}).selectOption('16');assert.equal(await c.locator('.lines i').count(),16);assert.ok(await c.getByRole('button',{name:'Previous count'}).isDisabled())
 },
'spoke-pattern-preview':async(p,c)=>{
 await c.getByRole('radio',{name:'Clockwise fan',exact:true}).check();await c.getByRole('combobox',{name:'Graphic line count'}).selectOption('32');assert.deepEqual(await c.evaluate(e=>e.value),{pattern:'clockwise',count:32});assert.equal(await c.locator('svg line').count(),32);await c.getByRole('radio',{name:'Radial graphic'}).check();assert.equal((await c.evaluate(e=>e.value)).pattern,'radial')
 },
 'rim-depth-comparison':async(p,c)=>{
 assert.equal(await c.locator('output').textContent(),'B greater by 20 mm');await c.getByRole('button',{name:'Swap depths'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{a:45,b:25});assert.equal(await c.locator('output').textContent(),'A greater by 20 mm')
 },
 'tire-label-editor':async(p,c)=>{
 await c.getByRole('textbox',{name:'Draft model name'}).fill('Example label');await c.getByRole('spinbutton',{name:'Draft width (mm)'}).fill('40');assert.deepEqual(await c.evaluate(e=>e.value),{name:'Sample tire',width:32});await c.getByRole('button',{name:'Save label'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{name:'Example label',width:40});await c.getByRole('button',{name:'Undo saved label'}).click();assert.deepEqual(await c.evaluate(e=>e.value),{name:'Sample tire',width:32})
 },
'tire-photo-attachment':async(p,c)=>{
 const buffer=await (await import('node:fs/promises')).readFile('tire-photo-attachment/art/photo.webp');await c.getByLabel('Photo file (PNG, JPEG, WebP)').setInputFiles({name:'sample.webp',mimeType:'image/webp',buffer});await p.waitForFunction(()=>document.querySelector('freewheel-tire-photo-attachment').value?.name==='sample.webp');assert.deepEqual(await c.evaluate(e=>e.value),{name:'sample.webp',size:buffer.length,type:'image/webp'});assert.equal(await p.locator('form').evaluate(f=>new FormData(f).get('tire-photo-attachment').name),'sample.webp');await c.getByRole('button',{name:'Remove photo'}).click();assert.equal(await c.evaluate(e=>e.value),null)
 },
 'tire-pressure-unit-converter':async(p,c)=>{
 await c.getByRole('combobox',{name:'Display unit'}).selectOption('bar');assert.equal(await c.locator('output').textContent(),'2 bar');await c.getByRole('combobox',{name:'Display unit'}).selectOption('psi');assert.equal(await c.locator('output').textContent(),'29.008 psi');assert.deepEqual(await c.evaluate(e=>e.value),{kPa:200,unit:'psi'})
 },
 'pressure-reading-logger':async(p,c)=>{
 await c.getByRole('button',{name:'Record value'}).click();await c.getByRole('combobox',{name:'Record position'}).selectOption('rear');await c.getByRole('spinbutton',{name:'Example recorded kPa'}).fill('220');await c.getByRole('button',{name:'Record value'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{kPa:200,position:'front'},{kPa:220,position:'rear'}]);await c.getByRole('button',{name:'Undo reading'}).click();assert.deepEqual(await c.evaluate(e=>e.value),[{kPa:200,position:'front'}])
 }
};
