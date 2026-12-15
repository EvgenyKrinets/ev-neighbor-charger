const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {test}=require('node:test');
const source=fs.readFileSync(require('node:path').join(__dirname,'../custom_components/ev_neighbor_charger/panel.js'),'utf8');
function setup(){
 let Panel;const timeouts=new Map();const preferences=new Map();let id=0;
 const ctx={CustomEvent:class{constructor(type,options){this.type=type;Object.assign(this,options);}},HTMLElement:class{},document:{visibilityState:'visible',addEventListener(){},removeEventListener(){}},window:{addEventListener(){},removeEventListener(){},localStorage:{getItem:k=>preferences.get(k),setItem:(k,v)=>preferences.set(k,v)}},setTimeout:(f)=>{timeouts.set(++id,f);return id;},clearTimeout:i=>timeouts.delete(i),setInterval:()=>1,clearInterval(){},customElements:{get:()=>false,define:(n,c)=>Panel=c}};
 vm.runInNewContext(source,ctx);
 const p=new Panel();p.isConnected=true;p._hass={language:'ru',states:{},connection:{}};
 const nodes={'#live':{},'#message':{}};p.querySelector=k=>nodes[k]||null;p._render=()=>p._renderStats();
 const history=vm.runInNewContext("({evCalendar,evPeriod,evHistoryRows,evHistoryBuckets,evHistoryCsv})",ctx);
 return {p,nodes,timeouts,history};
}
const reading=(power=1234)=>({power_w:power,energy_kwh:12,active:{start:'now',start_kwh:10,rate:.65,name:'Neighbor'},owner:'Neighbor',busy:true,entities:{energy:'sensor.energy',power:'sensor.power'}});
test('server readings override stale frontend cache, and null energy is not zero',()=>{
 const {p,nodes}=setup();p._hass.states={'sensor.power':{state:'0',attributes:{}},'sensor.energy':{state:'10',attributes:{}}};
 p._accept(reading());assert.match(nodes['#live'].innerHTML.replace(/<[^>]*>/g,''),/1234 W/);assert.match(nodes['#live'].innerHTML.replace(/<[^>]*>/g,''),/2.000 kWh/);
 p._accept({...reading(),energy_kwh:null});assert.match(nodes['#live'].innerHTML.replace(/<[^>]*>/g,''),/— kWh/);
});
test('late poll cannot roll back a pushed reading',async()=>{
 const {p,nodes}=setup();let resolve;
 p._hass.connection.sendMessagePromise=()=>new Promise(r=>resolve=r);
 const pending=p._refresh();p._pushRevision=1;p._accept(reading(9000));resolve(reading(10));await pending;
 assert.match(nodes['#live'].innerHTML.replace(/<[^>]*>/g,''),/9000 W/);
});
test('a stalled request times out and allows another poll',async()=>{
 const {p,timeouts}=setup();p._hass.connection.sendMessagePromise=()=>new Promise(()=>{});
 const pending=p._refresh();for(const timeout of [...timeouts.values()])timeout();await pending;
 assert.equal(p._loading,null);p._hass.connection.sendMessagePromise=async()=>reading(2200);await p._refresh();assert.equal(p._data.power_w,2200);
});
test('reconnect discards old pending response and fetches new data',async()=>{
 const {p}=setup();let resolve;p._hass.connection.sendMessagePromise=()=>new Promise(r=>resolve=r);
 const old=p._refresh();p._resetConnection();p._hass.connection.sendMessagePromise=async()=>reading(7000);await p._refresh();resolve(reading(0));await old;assert.equal(p._data.power_w,7000);
});
test('push subscription updates immediately and unsubscribes on close',async()=>{
 const {p}=setup();let push,removed=0;p._hass.connection.subscribeMessage=async cb=>{push=cb;return ()=>{removed++;};};
 await p._subscribe();push(reading(3300));assert.equal(p._data.power_w,3300);
 p.isConnected=false;p.disconnectedCallback();await Promise.resolve();assert.equal(removed,1);
 push(reading(1));assert.equal(p._data.power_w,3300);
});

test('start button is hidden during charging and owner is prominent',()=>{
 const {p}=setup();delete p._render;p.querySelector=()=>({});p._data=reading();p._render();
 assert.doesNotMatch(p.innerHTML,/id="start"/);assert.match(p.innerHTML,/class="owner-name">Neighbor/);
 p._data={...reading(),busy:false,active:null,can_start:true};p._render();assert.match(p.innerHTML,/id="start"/);
 p._starting=true;p._render();assert.doesNotMatch(p.innerHTML,/id="start"/);
});

test('saved email hides form; settings can reopen it without SMTP test button',()=>{
 const {p}=setup();delete p._render;p.querySelector=()=>({});p._data={...reading(),can_start:true,profile:{email:'user@example.com'}};p._render();
 assert.doesNotMatch(p.innerHTML,/id="email"/);assert.doesNotMatch(p.innerHTML,/id="test-email"/);assert.match(p.innerHTML,/id="profile-settings"/);
 p._editingEmail=true;p._render();assert.match(p.innerHTML,/id="email"/);
});
test('settings gear reveals or locates email field when no email is saved',()=>{
 const {p}=setup();p._data={...reading(),can_start:true,profile:{}};
 let scrolled=0,focused=0,renders=0;
 p.querySelector=k=>k==='#email'?{scrollIntoView(){scrolled++;},focus(){focused++;}}:null;
 p._render=()=>{renders++;};
 p._openEmailSettings();
 assert.equal(p._editingEmail,true);assert.equal(renders,1);
 assert.equal(scrolled,1);assert.equal(focused,1);
});
test('successful save hides form immediately even while polling is busy',async()=>{
 const {p}=setup();p._data={...reading(),profile:{}};p._editingEmail=true;p._loading={};
 p.querySelector=k=>k==='#email'?{value:'user@example.com'}:null;
 p._hass.connection.sendMessagePromise=async()=>({saved:true});await p._save();assert.equal(p._editingEmail,false);assert.equal(p._data.profile.email,'user@example.com');
});
test('phase updates appear even when only live readings change',()=>{
 const {p,nodes}=setup();nodes['#charge-status']={};
 p._accept({...reading(0),charge_phase:'preparing'});assert.equal(nodes['#charge-status'].textContent,'Подготовка к зарядке');
 p._accept({...reading(5000),charge_phase:'charging'});assert.equal(nodes['#charge-status'].textContent,'Идёт зарядка');
 p._accept({...reading(0),charge_phase:'finishing'});assert.equal(nodes['#charge-status'].textContent,'Окончание зарядки');
 p._accept({...reading(5000),charge_phase:'charging'});assert.equal(nodes['#charge-status'].textContent,'Идёт зарядка');
});

test('menu is admin only and email icon is @',()=>{
 const {p}=setup();delete p._render;p.querySelector=()=>({});p._data={...reading(),is_admin:true,can_start:true};p._render();
 assert.match(p.innerHTML,/id="ha-menu"/);assert.match(p.innerHTML,/>@<\/button>/);
 p._data.is_admin=false;p._render();assert.doesNotMatch(p.innerHTML,/id="ha-menu"/);
});

test('desktop menu requests open while narrow screen preserves toggle',()=>{
 const {p}=setup();p._data={is_admin:true};const events=[];p.dispatchEvent=e=>events.push(e);
 p.narrow=false;p._toggleMenu();assert.equal(events[0].type,'hass-toggle-menu');assert.equal(events[0].detail.open,true);assert.equal(events[0].composed,true);
 p.narrow=true;p._toggleMenu();assert.equal(events[1].detail,undefined);
 p._data.is_admin=false;p._toggleMenu();assert.equal(events.length,2);
});

test('scheduled state shows reservation and owner controls only to owner/admin',()=>{
 const {p}=setup();delete p._render;p.querySelector=()=>({});
 p._data={...reading(),active:null,charge_phase:'scheduled',reservation:{user_id:'one',name:'Neighbor',start_at:'2026-10-19T20:00:00Z'},can_manage_reservation:true};p._render();
 assert.match(p.innerHTML,/Зарядка запланирована/);assert.match(p.innerHTML,/id="start-now"/);assert.match(p.innerHTML,/id="cancel-schedule"/);assert.doesNotMatch(p.innerHTML,/id="start"/);
 p._data.can_manage_reservation=false;p._render();assert.doesNotMatch(p.innerHTML,/id="start-now"|id="edit-schedule"|id="cancel-schedule"/);
});
test('schedule sends UTC timestamp, rejects past time, and cancel needs no date',async()=>{
 const {p}=setup();const sent=[];p._refresh=async()=>{};p._hass.connection.sendMessagePromise=async msg=>sent.push(msg);
 p._scheduleDraft='2000-01-01T10:00';await p._scheduleAction();assert.equal(sent.length,0);
 p._scheduleDraft='2099-01-01T10:00';await p._scheduleAction();assert.equal(sent[0].type,'ev_neighbor_charger/schedule');assert.equal(sent[0].start_at,new Date(p._scheduleDraft).toISOString());
 p._scheduleDraft='';await p._scheduleAction(true);assert.equal(sent[1].type,'ev_neighbor_charger/cancel_schedule');
});

test('integration gear is administrator-only and navigates to integration settings',()=>{
 const {p}=setup();delete p._render;p.querySelector=()=>({});
 p._data={...reading(),is_admin:true,config_entry_id:'entry123',can_start:true};p._render();
 assert.match(p.innerHTML,/id="integration-settings"/);
 assert.match(p.innerHTML,/Настройки интеграции/);
 let url='';p._hass.navigate=u=>{url=u;};
 p._openIntegrationSettings();assert.equal(url,'/config/integrations/integration/ev_neighbor_charger');
 p._data.is_admin=false;p._render();
 assert.doesNotMatch(p.innerHTML,/id="integration-settings"/);
 p._openIntegrationSettings();assert.equal(url,'/config/integrations/integration/ev_neighbor_charger');
});
test('external charging label is live and start is unavailable',()=>{
 const {p}=setup();delete p._render;p.querySelector=()=>({});
 p._data={...reading(),active:null,owner:null,busy:true,external_control:true,charge_phase:'external'};
 p._render();assert.match(p.innerHTML,/Используется другим приложением/);
 assert.doesNotMatch(p.innerHTML,/id="start"/);
});

function session(user_id,start,end,energy_kwh,cost,reading={}){
 return {user_id,name:user_id,start,end,energy_kwh,cost,...reading};
}
const millis=Date.parse;

test('calendar ranges and both DST transitions use Home Assistant time',()=>{
 const {history:{evCalendar,evPeriod}}=setup();
 const jerusalem=evCalendar('Asia/Jerusalem');
 const spring=evPeriod('day',millis('2026-03-27T12:00Z'),jerusalem);
 const fall=evPeriod('day',millis('2026-10-25T12:00Z'),jerusalem);
 assert.equal((spring[1]-spring[0])/3600000,23);
 assert.equal(jerusalem.candidates('2026-03-27T02:30').length,0);
 assert.equal((fall[1]-fall[0])/3600000,25);
 assert.deepEqual(Array.from(jerusalem.candidates('2026-10-25T01:30')),[
  millis('2026-10-24T22:30Z'),millis('2026-10-24T23:30Z')
 ]);
 assert.equal(evPeriod('week',millis('2026-02-01T22:30Z'),jerusalem)[0],millis('2026-01-26T22:00Z'));
 assert.equal(evPeriod('month',millis('2026-02-01T22:30Z'),jerusalem)[0],millis('2026-01-31T22:00Z'));
 assert.equal(evPeriod('year',millis('2025-12-31T22:30Z'),jerusalem)[0],millis('2025-12-31T22:00Z'));
});

test('half-open boundaries omit touching sessions and measure both edges of a midnight crossing',()=>{
 const {history:{evCalendar,evHistoryRows,evHistoryBuckets,evHistoryCsv}}=setup();
 const range=['2026-10-01T20:30Z','2026-10-01T22:00Z'].map(millis);
 const both=session('Anna','2026-10-01T20:00Z','2026-10-01T23:00Z',9,6.30,{rate:0.7});
 const before=session('Anna','2026-10-01T20:00Z','2026-10-01T20:30Z',90,63);
 const after=session('Anna','2026-10-01T22:00Z','2026-10-01T23:00Z',90,63);
 const rows=evHistoryRows([both,before,after],null,{},range,range[1]);
 assert.equal(rows.length,1);
 assert.equal(rows[0].seconds,5400);
 assert.equal(rows[0].milliKwh,4500);
 assert.equal(rows[0].cents,315);
 assert.equal(rows[0].estimated,true);
 const chart=evHistoryBuckets(rows,range,evCalendar('Asia/Jerusalem'));
 assert.equal(chart.group,'day');
 assert.deepEqual(Array.from(chart.buckets,b=>b.milliKwh),[1500,3000]);
 assert.ok(chart.buckets.every(b=>b.estimated));
 const csv=evHistoryCsv(rows,true,'Asia/Jerusalem');
 assert.match(csv,/"Anna","5400","4.500","3.15","completed","≈"/);
 assert.match(csv,/"2026-10-01T20:00:00.000Z","2026-10-01T23:00:00.000Z"/);
 assert.doesNotMatch(evHistoryCsv(rows,false,'Asia/Jerusalem'),/"user"|Anna/);
});

test('meter readings take precedence over elapsed time, and full history retains stored prices',()=>{
 const {history:{evHistoryRows}}=setup();
 const row=session('Anna','2026-10-01T10:00Z','2026-10-01T14:00Z',10,6.49,{rate:0.65,start_kwh:20});
 const samples={ [row.start]:[['2026-10-01T11:00Z',22],['2026-10-01T12:00Z',29]] };
 const exact=evHistoryRows([row],null,samples,['2026-10-01T11:00Z','2026-10-01T12:00Z'].map(millis))[0];
 assert.equal(exact.milliKwh,7000);
 assert.equal(exact.cents,455);
 assert.equal(exact.estimated,false);
 const interpolation=evHistoryRows([row],null,samples,['2026-10-01T11:30Z','2026-10-01T12:00Z'].map(millis))[0];
 assert.equal(interpolation.milliKwh,3500);
 assert.equal(interpolation.estimated,true);
 const full=evHistoryRows([row],null,samples,[millis(row.start),millis(row.end)])[0];
 assert.equal(full.cents,649);
 assert.equal(full.estimated,false);
});

test('active session includes elapsed duration but stops allocating energy at the latest reading',()=>{
 const {history:{evHistoryRows,evHistoryCsv}}=setup();
 const active={user_id:'Anna',name:'Anna',start:'2026-10-01T20:00Z',start_kwh:10,rate:0.65,
  last_meter_reading:['2026-10-01T21:00Z',19]};
 const range=['2026-10-01T20:30Z','2026-10-01T22:00Z'].map(millis);
 const now=millis('2026-10-01T21:30Z');
 const [row]=evHistoryRows([],active,{},range,now);
 assert.equal(row.running,true);
 assert.equal(row.seconds,3600);
 assert.equal(row.milliKwh,4500);
 assert.equal(row.estimated,true);
 assert.match(evHistoryCsv([row],false,'UTC'),/"2026-10-01T20:00:00.000Z","","3600","4.500","2.92","active","≈"/);
 const [afterReading]=evHistoryRows([],active,{},[millis('2026-10-01T21:05Z'),range[1]],now);
 assert.equal(afterReading.milliKwh,0);
 assert.equal(afterReading.seconds,1500);
});

test('chart preserves totals across adjacent periods and exposes the repeated hour',()=>{
 const {history:{evCalendar,evHistoryRows,evHistoryBuckets,evPeriod}}=setup();
 const calendar=evCalendar('Asia/Jerusalem');
 const range=evPeriod('day',millis('2026-10-25T12:00Z'),calendar);
 const row=session('Anna','2026-10-24T22:00Z','2026-10-25T00:00Z',0.001,0.01);
 const split=millis('2026-10-24T23:00Z');
 const [first]=evHistoryRows([row],null,{},[range[0],split]);
 const [second]=evHistoryRows([row],null,{},[split,range[1]]);
 assert.equal(first.milliKwh+second.milliKwh,1);
 assert.equal(first.cents+second.cents,1);
 const chart=evHistoryBuckets(evHistoryRows([row],null,{},range),range,calendar);
 assert.equal(chart.group,'hour');
 assert.equal(chart.buckets.length,25);
 assert.equal(chart.buckets.filter(bucket=>calendar.wall(bucket.time).slice(11,16)==='01:00').length,2);
 assert.equal(chart.buckets.reduce((sum,bucket)=>sum+bucket.milliKwh,0),1);
});

test('admin filters by exact user in list and export, regular users have no selector or name column',()=>{
 const {p,nodes}=setup();
 Object.assign(nodes,{'#history-results':{},'#history-rows':{},'#history-totals':{},'#history-export':{}});
 p._historyRange=()=>['2026-10-01T00:00Z','2026-10-02T00:00Z'].map(millis);
 p._historyCalendar();
 p._data={is_admin:true,sessions:[
  session('anna-id','2026-10-01T10:00Z','2026-10-01T11:00Z',5,3,{name:'Same name'}),
  session('other-id','2026-10-01T11:00Z','2026-10-01T12:00Z',100,63,{name:'Same name'})
 ]};
 p._historyUser='anna-id';
 p._renderHistory();
 assert.equal(p._historyResults().rows.length,1);
 assert.match(nodes['#history-totals'].innerHTML,/5.000 kWh/);
 let exported;
 p._downloadHistory=(rows,admin)=>{exported={rows,admin};};
 nodes['#history-export'].onclick();
 assert.equal(exported.rows[0].session.user_id,'anna-id');
 assert.equal(exported.admin,true);
 p._data={is_admin:false,sessions:[p._data.sessions[0]]};
 p._renderHistory();
 assert.doesNotMatch(p._historyControls(),/history-user/);
 assert.doesNotMatch(nodes['#history-rows'].innerHTML,/Same name/);
 nodes['#history-export'].onclick();
 assert.equal(exported.admin,false);
 p._data.sessions=[];
 p._renderHistory();
 assert.match(nodes['#history-rows'].innerHTML,/За этот период зарядок нет/);
 assert.match(p._historyControls(),/Свой период/);
});

test('the selected custom period is restored separately for each HA account',()=>{
 const {p}=setup();
 p._hass.config={time_zone:'Asia/Jerusalem'};
 p._hass.user={id:'one'};
 p._loadHistoryPreference();
 p._historyPeriod='custom';
 p._historyCustom=[{wall:'2026-10-25T01:30',fold:0},{wall:'2026-10-25T01:30',fold:1}];
 p._saveHistoryPreference();
 p._hass.user={id:'two'};
 p._loadHistoryPreference();
 assert.equal(p._historyPeriod,'week');
 p._hass.user={id:'one'};
 p._loadHistoryPreference();
 assert.equal(p._historyPeriod,'custom');
 const [start,end]=p._historyRange();
 assert.equal(end-start,3600000);
});

test('year chart groups by calendar month and active history refreshes against new readings',()=>{
 const {p,history:{evHistoryBuckets}}=setup();
 p._hass.config={time_zone:'Asia/Jerusalem'};
 p._historyPeriod='year';
 const now=millis('2026-10-06T10:00Z');
 p._data={sessions:[session('Anna','2026-01-01T01:00Z','2026-01-01T02:00Z',6,4)],
  active:{user_id:'Anna',start:'2026-10-06T09:00Z',start_kwh:21,rate:0.65,
   last_meter_reading:['2026-10-06T09:30Z',22]},
  energy_updated:'2026-10-06T09:59Z',energy_kwh:24};
 const {rows,range}=p._historyResults(now);
 const chart=evHistoryBuckets(rows,range,p._historyCalendar());
 assert.equal(chart.group,'month');
 assert.equal(chart.buckets.length,12);
 assert.equal(chart.buckets[0].milliKwh,6000);
 assert.equal(chart.buckets[9].milliKwh,3000);
 assert.equal(rows[0].milliKwh,3000);
 p._data.energy_kwh=null;
 assert.equal(p._historyResults(now).rows[0].milliKwh,1000);
});

test('selecting a day shows the recorded cost next to energy and separates currencies',()=>{
 const {p,nodes,history}=setup();
 const range=['2026-12-01','2027-01-01'].map(Date.parse);
 const session={start:'2026-12-07T00:00Z',end:'2026-12-07T03:00Z',energy_kwh:19.21,cost:10.37};
 const rows=history.evHistoryRows([session,{...session,start:'2026-12-07T04:00Z',
  end:'2026-12-07T05:00Z',currency:'EUR',energy_kwh:1,cost:0.40}],null,{},range,range[1]);
 p._data={currency:'USD'}; p._hass.language='en';p._hass.config={time_zone:'UTC'};
 p._historyResults=()=>({rows,range,meter:{state:'ready'}});
 p._historyCalendar=()=>history.evCalendar('UTC');p._historyZone='UTC';
 for(const key of ['results','chart','totals'])nodes['#history-'+key]={};
 p._renderHistory();
 const chart=nodes['#history-chart'];
 chart.onclick({target:{closest:()=>({dataset:{time:String(Date.parse('2026-12-07'))}})}});
 assert.match(chart.innerHTML,/Dec 7 · 20.210 kWh · €0.40 · ₪10.37/);
 assert.match(nodes['#history-totals'].innerHTML,/€0.40 · ₪10.37/);
 assert.match(history.evHistoryCsv(rows,false,'UTC'),/"currency"[\s\S]*"EUR"[\s\S]*"ILS"/);
});
test('a cross-midnight bill splits without gaining cents',()=>{
 const {evHistoryRows,evHistoryBuckets,evCalendar}=setup().history;
 const range=['2026-12-07','2026-12-09'].map(Date.parse);
 const rows=evHistoryRows([{start:'2026-12-07T23:00Z',end:'2026-12-08T01:00Z',
  energy_kwh:2,cost:1.01,currency:'USD'}],null,{},range,range[1]);
 const parts=evHistoryBuckets(rows,range,evCalendar('UTC')).buckets;
 assert.deepEqual(Array.from(parts,b=>b.costs.get('USD')),[51,50]);
});
test('live cost follows active currency and legacy sessions remain ILS',()=>{
 const {p,nodes}=setup();const r=reading();r.currency='EUR';p._accept(r);
 assert.match(nodes['#live'].innerHTML,/₪1.30/);
 p._accept({...r,active:{...r.active,currency:'USD'}});
 assert.match(nodes['#live'].innerHTML,/\$1.30/);
});
