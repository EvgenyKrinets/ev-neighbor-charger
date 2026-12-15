const EV_TEXT = {
 en: ['EV charging','Available','Charging','Charger occupied','Start charging','Energy','Cost','Power','History','Start','End','User','Total','Email reports','Email','Save','Saved','Configure SMTP in integration options to enable emails.','No sessions yet','Loading…','Refresh failed','Charging failed','Report language','Low power automatic shutoff','Switch turned off','Completed','Duration (min)','Email delivery failed; retry pending'],
 ru: ['EV зарядка','Свободно','Идёт зарядка','Зарядка занята','Начать зарядку','Энергия','Стоимость','Мощность','История','Начало','Окончание','Пользователь','Всего','Отчёты по почте','Электронная почта','Сохранить','Сохранено','Настройте SMTP в параметрах интеграции для отправки писем.','Зарядок пока нет','Загрузка…','Ошибка обновления','Ошибка запуска','Язык отчётов','Автоотключение: низкая мощность','Выключатель отключён','Завершено','Длительность (мин)','Ошибка отправки почты; ожидается повтор'],
 he: ['טעינת רכב','פנוי','טעינה פעילה','המטען תפוס','התחלת טעינה','אנרגיה','עלות','הספק','היסטוריה','התחלה','סיום','משתמש','סך הכול','דוחות בדוא״ל','דוא״ל','שמירה','נשמר','יש להגדיר SMTP בהגדרות האינטגרציה לשליחת הודעות.','אין עדיין טעינות','טוען…','עדכון נכשל','התחלת טעינה נכשלה','שפת הדוחות','כיבוי אוטומטי עקב הספק נמוך','המתג כובה','הושלם','משך (דקות)','שליחת דוא״ל נכשלה; ניסיון חוזר ממתין']
};
const EV_EXTRA = {
 ru: {scheduled:'Зарядка запланирована',schedule:'Запланировать зарядку',when:'Дата и время запуска',confirm:'Сохранить время',cancel:'Отменить бронь',edit:'Изменить время',now:'Начать сейчас',close:'Закрыть',future:'Выбери дату и время в будущем',local:'Время на этом устройстве',preparing:'Подготовка к зарядке',finishing:'Окончание зарядки',unavailable:'Мощность недоступна',menu:'Меню Home Assistant',period:'Период',all:'Всё время',day:'Сегодня',week:'Последние 7 дней',month:'Текущий месяц',year:'Текущий год',name:'Поиск по имени',external:'Используется другим приложением',integrationSettings:'Настройки интеграции'},
 en: {scheduled:'Charging scheduled',schedule:'Schedule charging',when:'Start date and time',confirm:'Save time',cancel:'Cancel reservation',edit:'Change time',now:'Start now',close:'Close',future:'Choose a future date and time',local:'Time on this device',preparing:'Preparing to charge',finishing:'Finishing charging',unavailable:'Power unavailable',menu:'Home Assistant menu',period:'Period',all:'All time',day:'Today',week:'Last 7 days',month:'This month',year:'This year',name:'Search by name',external:'In use by another application',integrationSettings:'Integration settings'},
 he: {scheduled:'טעינה מתוזמנת',schedule:'תזמון טעינה',when:'תאריך ושעת התחלה',confirm:'שמירת השעה',cancel:'ביטול הזמנה',edit:'שינוי השעה',now:'התחלה עכשיו',close:'סגירה',future:'יש לבחור תאריך ושעה בעתיד',local:'השעה במכשיר זה',preparing:'הכנה לטעינה',finishing:'סיום טעינה',unavailable:'ההספק אינו זמין',menu:'תפריט Home Assistant',period:'תקופה',all:'כל הזמן',day:'היום',week:'7 הימים האחרונים',month:'החודש הנוכחי',year:'השנה הנוכחית',name:'חיפוש לפי שם',external:'בשימוש על ידי יישום אחר',integrationSettings:'הגדרות האינטגרציה'}
};
const EV_HISTORY = {
 en: {day:'Today',week:'7 days',month:'Month',year:'Year',custom:'Custom period',end:'End',apply:'Apply',invalid:'End must be after start.',missing:'Enter a start and an end.',gap:'This time does not exist in the Home Assistant time zone. Choose another time.',offset:'UTC offset',export:'Download CSV',empty:'No charging sessions in this period.',duration:'Charging time',sessions:'Sessions',chart:'Energy over time',estimate:'≈ Estimated from elapsed time between available meter readings or from the session total.',until:'until',minutes:'min',loading:'Loading meter readings…',retry:'Retry',failed:'Could not load meter readings.',partial:'Values within the selected period.'},
 ru: {day:'Сегодня',week:'7 дней',month:'Месяц',year:'Год',custom:'Свой период',end:'Конец',apply:'Применить',invalid:'Конец должен быть позже начала.',missing:'Укажите начало и конец периода.',gap:'Такого времени нет в часовом поясе Home Assistant. Выберите другое время.',offset:'Смещение UTC',export:'Скачать CSV',empty:'За этот период зарядок нет.',duration:'Время зарядки',sessions:'Сессии',chart:'Энергия по времени',estimate:'≈ Оценка по времени между доступными показаниями счётчика или по итогу сессии.',until:'до',minutes:'мин',loading:'Загрузка показаний счётчика…',retry:'Повторить',failed:'Не удалось загрузить показания счётчика.',partial:'Значения внутри выбранного периода.'},
 he: {day:'היום',week:'7 ימים',month:'חודש',year:'שנה',custom:'תקופה מותאמת',end:'סיום',apply:'החלה',invalid:'מועד הסיום חייב להיות מאוחר ממועד ההתחלה.',missing:'יש להזין מועד התחלה ומועד סיום.',gap:'השעה הזו אינה קיימת באזור הזמן של Home Assistant. יש לבחור שעה אחרת.',offset:'היסט UTC',export:'הורדת CSV',empty:'אין טעינות בתקופה זו.',duration:'זמן טעינה',sessions:'טעינות',chart:'אנרגיה לאורך זמן',estimate:'≈ הערכה לפי הזמן בין קריאות המונה הזמינות או לפי סך האנרגיה בטעינה.',until:'עד',minutes:'דק׳',loading:'קריאות המונה נטענות…',retry:'ניסיון חוזר',failed:'טעינת קריאות המונה נכשלה.',partial:'הערכים מתייחסים לתקופה שנבחרה.'}
};
const EV_HOUR = 3600000;
const EV_DAY = 24 * EV_HOUR;

// Use UTC as a calendar arithmetic space, then resolve wall times in HA's zone.
function evCalendar(zone) {
 const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit',
  hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'
 });
 const wall = time => clock.format(time).replace(' ', 'T');
 const candidates = text => {
  const local = Date.parse(text + 'Z');
  if (!Number.isFinite(local)) return [];
  const offsets = new Set([-36, 0, 36].map(hours => {
   const probe = local + hours * EV_HOUR;
   return Date.parse(wall(probe) + 'Z') - probe;
  }));
  const expected = text.length === 16 ? text + ':00' : text;
  return [...offsets].map(offset => local - offset)
   .filter(time => wall(time) === expected).sort((a, b) => a - b);
 };
 const midnight = day => {
  const local = Date.parse(day + 'T00:00Z');
  // A zone may skip midnight or an entire calendar day when changing offset.
  for (let minute = 0; minute <= 1440; minute++) {
   const text = new Date(local + minute * 60000).toISOString().slice(0, 16);
   const [time] = candidates(text);
   if (time !== undefined) return time;
  }
  return NaN;
 };
 return {wall, candidates, midnight};
}

function evPeriod(period, now, calendar) {
 const day = calendar.wall(now).slice(0, 10);
 const local = new Date(day + 'T00:00Z');
 const next = days => new Date(local.getTime() + days * EV_DAY).toISOString().slice(0, 10);
 const year = day.slice(0, 4);
 const month = day.slice(0, 7);
 if (period === 'year') return [calendar.midnight(year + '-01-01'), calendar.midnight((+year + 1) + '-01-01')];
 if (period === 'month') {
  local.setUTCDate(1);
  local.setUTCMonth(local.getUTCMonth() + 1);
  return [calendar.midnight(month + '-01'), calendar.midnight(next(0))];
 }
 return [calendar.midnight(next(period === 'week' ? -6 : 0)), calendar.midnight(next(1))];
}

function evSessionCurve(session, samples, start, end, energy, active) {
 const first = session.start_kwh;
 const points = [[start, 0]];
 if (Number.isFinite(first)) {
  for (const [stamp, value] of samples) {
   const time = Date.parse(stamp);
   if (time <= points.at(-1)[0] || time >= end || !Number.isFinite(value)) continue;
   points.push([time, Math.max(points.at(-1)[1], Math.min(energy, value - first))]);
  }
 }
 points.push([end, energy]);
 return time => {
  if (time >= end) return {value:energy, estimated:false};
  if (time <= start) return {value:0, estimated:false};
  let low = 0, high = points.length - 1;
  while (high - low > 1) {
   const middle = Math.floor((low + high) / 2);
   if (points[middle][0] <= time) low = middle;
   else high = middle;
  }
  const [leftTime, left] = points[low], [rightTime, right] = points[high];
  return {
   value:left + (right - left) * (time - leftTime) / (rightTime - leftTime),
   estimated:time !== leftTime && (left !== right || (!active && points.length === 2))
  };
 };
}

function evHistoryRows(sessions, active, readings, range, now) {
 const rows = [];
 for (const session of active ? [...sessions, active] : sessions) {
  const running = session === active;
  const start = Date.parse(session.start);
  const end = running ? now : Date.parse(session.end);
  const from = Math.max(start, range[0]), to = Math.min(end, range[1]);
  if (!(from < to)) continue;

  const complete = from === start && to === end;
  const samples = (running ? session.meter_samples : readings[session.start]) ?? [];
  const missingEndReading = !running && !complete && session.end_kwh === null && samples.length > 0;
  const latest = running ? session.last_meter_reading : missingEndReading ? samples.at(-1) : null;
  const meterEnd = latest ? Math.min(end, Date.parse(latest[0])) : end;
  const useLatest = running || missingEndReading;
  const energy = useLatest ? (latest ? Math.max(0, latest[1] - session.start_kwh) : 0) : (session.energy_kwh ?? 0);
  const cost = useLatest ? energy * (session.rate ?? 0) : (session.cost ?? 0);
  const curve = evSessionCurve(session, samples, start, meterEnd, energy, running);
  const left = curve(from), right = curve(to);
  // A constant session tariff prices partial usage. When a legacy row lacks
  // the tariff, infer it from the recorded bill and its recorded energy.
  const rate = samples.length && session.rate != null ? session.rate : (energy ? cost / energy : 0);
  const cumulativeCost = value => Math.round((value >= energy ? cost : Math.min(cost, value * rate)) * 100);
  rows.push({session, running, cumulativeCost, start, end, from, to, curve,
   seconds:Math.round((to - from) / 1000),
   milliKwh:Math.round(right.value * 1000) - Math.round(left.value * 1000),
   cents:complete ? Math.round(cost * 100) : cumulativeCost(right.value) - cumulativeCost(left.value),
   estimated:left.estimated || right.estimated || (missingEndReading && to > meterEnd)
  });
 }
 return rows.sort((a,b) => b.start - a.start);
}

function evCurrency(code) {
 return /^[A-Z]{3}$/.test(code) ? code : 'ILS';
}
function evMoney(cents, code) {
 const currency = evCurrency(code);
 const prefix = {ILS:'₪', USD:'$', EUR:'€', GBP:'£'}[currency] || currency+' ';
 return prefix+(cents/100).toFixed(2);
}
function evAddCost(costs, session, cents) {
 const code = evCurrency(session.currency);
 costs.set(code, (costs.get(code) ?? 0)+cents);
}
function evCostText(costs, fallback) {
 return costs.size ? Array.from(costs, ([code,cents])=>evMoney(cents,code)).join(' · ') : evMoney(0,fallback);
}

function evHistoryBuckets(rows, range, calendar) {
 const first = calendar.wall(range[0]).slice(0, 10);
 const last = calendar.wall(range[1] - 1).slice(0, 10);
 const days = (Date.parse(last) - Date.parse(first)) / EV_DAY + 1;
 const group = days === 1 ? 'hour' : days <= 31 ? 'day' : 'month';
 const buckets = new Map();
 if (!rows.length) return {group, buckets:[]};
 if (group === 'hour') {
  for (let hour = 0; hour < 24; hour++) {
   for (const time of calendar.candidates(first + 'T' + String(hour).padStart(2,'0') + ':00')) {
    buckets.set(time, {time, milliKwh:0, costs:new Map(), estimated:false});
   }
  }
 } else if (group === 'day') {
  for (let day = Date.parse(first); day <= Date.parse(last); day += EV_DAY) {
   const time = calendar.midnight(new Date(day).toISOString().slice(0,10));
   buckets.set(time, {time, milliKwh:0, costs:new Map(), estimated:false});
  }
 }
 // Fix chart proportions to the same rounded per-row values exported to CSV.
 const hours = [...buckets.keys()].sort((a,b) => a-b);
 for (const row of rows) {
  let cursor = row.from, assigned = 0;
  const base = row.curve(row.from).value;
  const portion = row.curve(row.to).value - base;
  while (cursor < row.to) {
   const day = calendar.wall(cursor).slice(0, 10);
   let time, next;
   if (group === 'hour') {
    time = hours.findLast(start => start <= cursor) ?? range[0];
    next = hours.find(start => start > cursor) ?? range[1];
   } else {
    const date = new Date((group === 'month' ? day.slice(0,7) + '-01' : day) + 'T00:00Z');
    time = calendar.midnight(date.toISOString().slice(0,10));
    if (group === 'month') date.setUTCMonth(date.getUTCMonth() + 1);
    else date.setUTCDate(date.getUTCDate() + 1);
    next = calendar.midnight(date.toISOString().slice(0,10));
   }
   const end = Math.min(next, row.to);
   const left = row.curve(cursor), right = row.curve(end);
   const cumulative = end === row.to ? row.milliKwh : (portion ? Math.round((right.value - base) / portion * row.milliKwh) : 0);
   if (!buckets.has(time)) buckets.set(time, {time, milliKwh:0, costs:new Map(), estimated:false});
   const bucket = buckets.get(time);
   bucket.milliKwh += cumulative - assigned;
   // Subtract rounded cumulative readings so adjacent days reconcile to the bill.
   const cents = cursor === row.from && end === row.to ? row.cents :
    row.cumulativeCost(right.value) - row.cumulativeCost(left.value);
   evAddCost(bucket.costs, row.session, cents);
   bucket.estimated ||= row.estimated || left.estimated || right.estimated;
   assigned = cumulative;
   cursor = end;
  }
 }
 if (group === 'month') {
  // Fill ordinary yearly ranges, keeping multi-year charts compact.
  const month = new Date(first.slice(0,7) + '-01T00:00Z');
  const difference = (Number(last.slice(0,4)) - month.getUTCFullYear()) * 12 + Number(last.slice(5,7)) - month.getUTCMonth();
  for (let index = 0; difference <= 36 && index <= difference; index++) {
   const time = calendar.midnight(month.toISOString().slice(0,10));
   if (!buckets.has(time)) buckets.set(time, {time, milliKwh:0, costs:new Map(), estimated:false});
   month.setUTCMonth(month.getUTCMonth() + 1);
  }
 }
 return {group, buckets:[...buckets.values()].sort((a,b) => a.time-b.time)
  .filter((bucket, index, all) => bucket.time < range[1] && (all[index+1]?.time ?? range[1]) > range[0])};
}

function evHistoryCsv(rows, admin, zone) {
 const header = ['start','end',...(admin ? ['user'] : []),'duration_seconds','energy_kwh','cost','status','estimate','interval_start','interval_end','time_zone','currency'];
 const quote = value => '"' + String(value).replaceAll('"','""') + '"';
 const safeName = name => /^\s*[=+\-@\t\r\n]/.test(name) ? "'" + name : name;
 const date = time => new Date(time).toISOString();
 const lines = rows.map(row => [
  date(row.start), row.running ? '' : date(row.end),
  ...(admin ? [safeName(row.session.name ?? '')] : []),
  row.seconds, (row.milliKwh/1000).toFixed(3), (row.cents/100).toFixed(2),
  row.running ? 'active' : 'completed', row.estimated ? '≈' : '', date(row.from), date(row.to), zone, evCurrency(row.session.currency)
 ]);
 return '\uFEFF' + [header, ...lines].map(row => row.map(quote).join(',')).join('\r\n') + '\r\n';
}

class EVNeighborChargerPanel extends HTMLElement {
 set hass(hass) {
  const previous=this._hass; this._hass=hass;
  if(!this.isConnected)return;
  if(previous?.user?.id!==hass.user?.id){
   this._data=null;this._historyMeter=null;this._loadHistoryPreference();this._render();
  }
  if(previous?.connection!==hass.connection||previous?.user?.id!==hass.user?.id){this._resetConnection();this._refresh();}
  this._subscribe();
 }
 set panel(panel){this._panel=panel;}
 connectedCallback(){
  this._resume=()=>{if(document.visibilityState!=='hidden'){this._resetConnection();this._subscribe();this._refresh();}};
  document.addEventListener('visibilitychange',this._resume);
  window.addEventListener('pageshow',this._resume);
  window.addEventListener('online',this._resume);
  this._subscribe();this._refresh();
  this._timer=setInterval(()=>{this._subscribe();this._refresh();},2000);
 }
 disconnectedCallback(){
  clearInterval(this._timer);this._resetConnection();
  document.removeEventListener('visibilitychange',this._resume);
  window.removeEventListener('pageshow',this._resume);
  window.removeEventListener('online',this._resume);
 }
 _resetConnection(){
  this._requestGeneration=(this._requestGeneration||0)+1;
  this._loading=null;this._subscribing=null;
  const unsub=this._unsubscribe;this._unsubscribe=null;
  if(unsub)Promise.resolve().then(unsub).catch(()=>{});
 }
 _language(){const l=(this._lang||this._hass?.language||'en').split('-')[0];return EV_TEXT[l]?l:'en';}
 async _subscribe(){
  const connection=this._hass?.connection;
  if(!connection||!this.isConnected||this._unsubscribe||this._subscribing)return;
  const generation=this._requestGeneration||0,token={};this._subscribing=token;
  // A stalled subscription must not prevent retries forever.
  const timeout=setTimeout(()=>{if(this._subscribing===token)this._subscribing=null;},10000);
  try{
   const unsub=await connection.subscribeMessage(d=>{
    if(this._subscribing!==token&&this._subscriptionToken!==token)return;
    if(!this.isConnected||generation!==(this._requestGeneration||0))return;
    if(d.reload){this._resetConnection();return;}
    this._pushRevision=(this._pushRevision||0)+1;this._accept(d);
   },{type:'ev_neighbor_charger/subscribe'});
   if(!this.isConnected||generation!==(this._requestGeneration||0)||this._subscribing!==token){await unsub();return;}
   this._subscriptionToken=token;this._unsubscribe=unsub;
  }catch(e){/* Polling remains available while the integration reconnects. */}
  finally{clearTimeout(timeout);if(this._subscribing===token)this._subscribing=null;}
 }
 _accept(d){
  if(!this._data&&!this._lang&&d.profile?.language)this._lang=d.profile.language;
  const structural=x=>JSON.stringify([x?.reservation,x?.can_manage_reservation,x?.schedule_error,x?.active?.start,x?.owner,x?.active?.name,x?.busy,x?.external_control,x?.charge_phase,x?.sessions,x?.profile,x?.email_enabled,x?.mail_error,x?.can_start,x?.is_admin,x?.version]);
  const changed=structural(d)!==structural(this._data);
  this._data=d;this._error='';
  if(changed||!this.querySelector('#live'))this._render();
  else{
   this._renderStats();
   const day=this._historyCalendar().wall(Date.now()).slice(0,10);
   if(d.active||day!==this._renderedHistoryDay||this._historyZone!==this._renderedHistoryZone)this._renderHistory();
  }
  this._showMessage();
 }
 async _refresh(){
  if(!this._hass?.connection||this._loading||!this.isConnected)return;
  const token={};this._loading=token;
  const generation=this._requestGeneration||0,revision=this._pushRevision||0;
  let timeout;
  try{
   const d=await Promise.race([
    this._hass.connection.sendMessagePromise({type:'ev_neighbor_charger/get'}),
    new Promise((_,reject)=>{timeout=setTimeout(()=>reject(new Error(EV_TEXT[this._language()][20])),10000);})
   ]);
   if(!this.isConnected||generation!==(this._requestGeneration||0))return;
   // An older poll response must not overwrite a newer pushed reading.
   if(revision===(this._pushRevision||0))this._accept(d);
  }catch(e){
   if(this.isConnected&&generation===(this._requestGeneration||0)&&revision===(this._pushRevision||0)){
    if(e.code==='unauthorized'||e.code==='not_loaded'){
     this._data=null;this._historyMeter=null;this._render();
    }
    this._error=e.message||EV_TEXT[this._language()][20];this._showMessage();
   }
  }finally{clearTimeout(timeout);if(this._loading===token)this._loading=null;}
 }
 async _start(){
  if(this._starting)return;
  this._editingSchedule=false;this._starting=true;this._render();
  try{await this._hass.connection.sendMessagePromise({type:'ev_neighbor_charger/start'});await this._refresh();}
  catch(e){this._error=e.message||EV_TEXT[this._language()][21];}
  finally{this._starting=false;this._render();this._showMessage();}
 }
 _openSchedule(){
  this._editingSchedule=true;
  const date=new Date(this._data?.reservation?.start_at||Date.now()+3600000);
  this._scheduleDraft=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16);
  this._render();
 }
 async _scheduleAction(cancel=false){
  if(this._schedulePending)return;
  const x=EV_EXTRA[this._language()];
  const date=new Date(this._scheduleDraft);
  if(!cancel&&(!Number.isFinite(date.getTime())||date<=new Date())){this._error=x.future;this._showMessage();return;}
  this._schedulePending=true;
  try{
   await this._hass.connection.sendMessagePromise(cancel?{type:'ev_neighbor_charger/cancel_schedule'}:{type:'ev_neighbor_charger/schedule',start_at:date.toISOString()});
   this._editingSchedule=false;
   this._error='';await this._refresh();
  }catch(e){this._error=e.message||String(e);}
  finally{this._schedulePending=false;this._render();this._showMessage();}
 }
 async _save(){
  const email=this.querySelector('#email').value.trim(),language=this._language();
  try{
   await this._hass.connection.sendMessagePromise({type:'ev_neighbor_charger/profile',email,language});
   // Update immediately even if a background refresh is already pending.
   this._data={...this._data,profile:{email,language}};
   this._editingEmail=false;this._draft=null;this._error='';this._render();
  }catch(e){this._error=e.message;this._showMessage();}
 }
 _showMessage(){const node=this.querySelector('#message');if(node)node.textContent=this._error||'';}
 _openEmailSettings(){
  this._editingEmail=true;
  this._render();
  const email=this.querySelector('#email');
  if(email){
   email.scrollIntoView?.({behavior:'smooth',block:'center'});
   email.focus?.({preventScroll:true});
  }
 }
 _statusText(){
  const d=this._data,t=EV_TEXT[this._language()],x=EV_EXTRA[this._language()];
  if(!d)return t[19];
  if(this._starting)return x.preparing;
  if(d.external_control)return x.external;
  if(!d.busy)return t[1];
  return x[d.charge_phase]||(d.charge_phase==='charging'?t[2]:(d.active?t[2]:t[3]));
 }
 _openIntegrationSettings(){
  if(!this._data?.is_admin || !this._data.config_entry_id)return;
  // Home Assistant integration detail page provides the Configure action.
  const url='/config/integrations/integration/ev_neighbor_charger';
  if(this._hass?.navigate)this._hass.navigate(url);
  else window.location.assign(url);
 }
 _toggleMenu(){
  const narrow=this.narrow??window.matchMedia?.('(max-width: 870px)').matches??false;
  if(this._data?.is_admin)this.dispatchEvent(new CustomEvent('hass-toggle-menu',{bubbles:true,composed:true,detail:narrow?undefined:{open:true}}));
 }
 _historyCalendar(){
  const zone=this._hass?.config?.time_zone || 'UTC';
  if(this._historyZone!==zone){
   this._historyZone=zone;
   this._calendar=evCalendar(zone);
  }
  return this._calendar;
 }
 _loadHistoryPreference(){
  const user=this._hass?.user?.id;
  const key=user ? 'ev-neighbor-charger:history:'+user : null;
  if(this._historyKey===key)return;
  this._historyKey=key;
  let preference;
  try{if(key)preference=JSON.parse(window.localStorage.getItem(key));}catch{}
  const period=preference?.period;
  this._historyPeriod=['day','week','month','year','custom'].includes(period)?period:'week';
  this._historyCustom=Array.isArray(preference?.custom)&&preference.custom.length===2&&
   preference.custom.every(value=>typeof value?.wall==='string'&&[0,1].includes(value.fold))?preference.custom:null;
  if(this._historyPeriod==='custom'&&!this._historyCustom)this._historyPeriod='week';
  this._historyDraft=this._historyCustom?.map(value=>({...value}));
  this._historyEditing=this._historyPeriod==='custom';
  this._historyUser=preference?.user||'';
  this._historyError='';
  this._historyMeter=null;
 }
 _saveHistoryPreference(){
  try{
   if(this._historyKey)window.localStorage.setItem(this._historyKey,JSON.stringify({
    period:this._historyPeriod,custom:this._historyCustom,user:this._data?.is_admin?this._historyUser:''
   }));
  }catch{}
 }
 _historyRange(now=Date.now()){
  const calendar=this._historyCalendar();
  if(this._historyPeriod==='custom'){
   const custom=this._historyCustom?.map(({wall,fold})=>calendar.candidates(wall)[fold]);
   if(custom?.[0]<custom?.[1])return custom;
  }
  return evPeriod(this._historyPeriod,now,calendar);
 }
 _historyUsers(){
  const users=new Map();
  if(!this._data?.is_admin)return users;
  for(const session of [this._data.active,...(this._data.sessions||[])]){
   if(session?.user_id && !users.has(session.user_id))users.set(session.user_id,session.name||session.user_id);
  }
  return users;
 }
 _historyControls(){
  const lang=this._language(), t=EV_TEXT[lang], h=EV_HISTORY[lang], esc=v=>this._esc(v);
  const users=this._historyUsers();
  const pick=['day','week','month','year','custom'].map(period=>{
   const selected=period==='custom'?this._historyEditing:!this._historyEditing&&period===this._historyPeriod;
   return `<button type="button" data-period="${period}" aria-pressed="${Boolean(selected)}">${h[period]}</button>`;
  }).join('');
  const inputs=this._historyEditing ? `<form id="history-custom" novalidate>
   ${[t[9],h.end].map((label,index)=>`<div><label for="history-date-${index}">${label}</label>
    <input type="datetime-local" id="history-date-${index}" value="${esc(this._historyDraft?.[index]?.wall)}" dir="ltr" required>
    <div id="history-offset-${index}"></div></div>`).join('')}
   <button type="submit">${h.apply}</button>
  </form>` : '';
  return `<div class="history-presets" id="history-presets" role="group" aria-label="${EV_EXTRA[lang].period}">${pick}</div>
   ${inputs}<p id="history-error" role="alert">${esc(h[this._historyError]||'')}</p>
   ${this._data?.is_admin?`<label class="history-user">${t[11]}
    <select id="history-user"><option value="">${lang==='ru'?'Все пользователи':lang==='he'?'כל המשתמשים':'All users'}</option>
    ${[...users].sort((a,b)=>a[1].localeCompare(b[1],lang)).map(([id,name])=>
     `<option value="${esc(id)}" ${id===this._historyUser?'selected':''}>${esc(name)}</option>`).join('')}
    </select></label>`:''}`;
 }
 _renderHistoryOffsets(index){
  const node=this.querySelector('#history-offset-'+index);
  if(!node)return;
  const draft=this._historyDraft?.[index];
  const candidates=draft?.wall ? this._historyCalendar().candidates(draft.wall) : [];
  node.innerHTML=candidates.length>1?`<label>${EV_HISTORY[this._language()].offset}
   <select id="history-fold-${index}" dir="ltr">${candidates.map((time,fold)=>{
    const offset=new Intl.DateTimeFormat('en',{timeZone:this._historyZone,timeZoneName:'longOffset'}).formatToParts(time)
     .find(part=>part.type==='timeZoneName').value.replace('GMT','UTC');
    return `<option value="${fold}" ${fold===draft.fold?'selected':''}>${this._esc(offset)}</option>`;
   }).join('')}</select></label>`:'';
  const select=this.querySelector('#history-fold-'+index);
  if(select)select.onchange=event=>{draft.fold=Number(event.target.value);};
 }
 _wireHistoryControls(){
  const controls=this.querySelector('#history-controls');
  if(!controls)return;
  const presets=this.querySelector('#history-presets');
  if(presets)presets.onclick=event=>{
   const period=event.target.dataset?.period;
   if(!period)return;
   this._historyError='';
   this._historyEditing=period==='custom';
   if(this._historyEditing){
    const calendar=this._historyCalendar();
    this._historyDraft=(this._historyCustom||this._historyRange().map(time=>({wall:calendar.wall(time).slice(0,16),fold:0})))
     .map(value=>({...value}));
   }else{
    this._historyPeriod=period;
    this._saveHistoryPreference();
   }
   controls.innerHTML=this._historyControls();
   this._wireHistoryControls();
   controls.querySelector?.(`[data-period="${period}"]`)?.focus();
   this._renderHistory();
  };
  const form=this.querySelector('#history-custom');
  if(form)form.onsubmit=event=>{
   event.preventDefault();
   const draft=this._historyDraft;
   const times=draft.map(({wall,fold})=>this._historyCalendar().candidates(wall)[fold]);
   this._historyError=draft.some(item=>!item.wall)?'missing':times.some(time=>time===undefined)?'gap':times[1]<=times[0]?'invalid':'';
   this.querySelector('#history-error').textContent=EV_HISTORY[this._language()][this._historyError]||'';
   if(this._historyError)return;
   this._historyCustom=draft.map(value=>({...value}));
   this._historyPeriod='custom';
   this._saveHistoryPreference();
   this._renderHistory();
  };
  for(const index of [0,1]){
   const input=this.querySelector('#history-date-'+index);
   if(!input || !this._historyDraft)continue;
   input.oninput=event=>{
    this._historyDraft[index]={wall:event.target.value,fold:0};
    this.querySelector('#history-error').textContent='';
    this._historyError='';
    this._renderHistoryOffsets(index);
   };
   this._renderHistoryOffsets(index);
  }
  const user=this.querySelector('#history-user');
  if(user)user.onchange=event=>{
   this._historyUser=event.target.value;
   this._saveHistoryPreference();
   this._renderHistory();
  };
 }
 _requestHistoryMeter(range,sessions){
  const matching=sessions.filter(s=>s.has_meter_samples && Date.parse(s.start)<range[1] && Date.parse(s.end)>range[0]);
  const key=JSON.stringify([range,...matching.map(s=>s.start)]);
  if(this._historyMeter?.key===key)return this._historyMeter;
  const request={key,data:{},state:matching.length?'pending':'ready'};
  this._historyMeter=request;
  if(matching.length){
   const [start,end]=range.map(time=>new Date(time).toISOString());
   let timeout;
   Promise.race([
    this._hass.connection.sendMessagePromise({type:'ev_neighbor_charger/history_meter',start,end}),
    new Promise((_,reject)=>{timeout=setTimeout(reject,10000);})
   ]).then(data=>{
    if(this._historyMeter!==request)return;
    request.data=data;
    request.state='ready';
    this._renderHistory();
   }).catch(()=>{
    if(this._historyMeter!==request)return;
    request.state='failed';
    this._renderHistory();
   }).finally(()=>clearTimeout(timeout));
  }
  return request;
 }
 _historyResults(now=Date.now()){
  const data=this._data||{};
  const range=this._historyRange(now);
  const users=this._historyUsers();
  const user=data.is_admin&&users.has(this._historyUser)?this._historyUser:null;
  const sessions=data.sessions||[];
  let active=data.active;
  if(active&&Number.isFinite(data.energy_kwh)&&Date.parse(data.energy_updated)>Date.parse(active.start)
    && (!active.last_meter_reading||Date.parse(data.energy_updated)>Date.parse(active.last_meter_reading[0]))){
   active={...active,last_meter_reading:[data.energy_updated,data.energy_kwh]};
  }
  const meter=this._requestHistoryMeter(range,sessions);
  const rows=evHistoryRows(sessions.filter(s=>!user||s.user_id===user),
   active&&(!user||active.user_id===user)?active:null,meter.data,range,now);
  return {range,rows,meter};
 }
 _renderHistory(){
  const results=this.querySelector('#history-results');
  if(!results || !this._data)return;
  const now=Date.now();
  const {range,rows,meter}=this._historyResults(now);
  this._renderedHistoryDay=this._historyCalendar().wall(now).slice(0,10);
  this._renderedHistoryZone=this._historyZone;
  const lang=this._language(), t=EV_TEXT[lang], h=EV_HISTORY[lang], esc=v=>this._esc(v);
  const zone=this._historyZone;
  const date=new Intl.DateTimeFormat(lang,{timeZone:zone,dateStyle:'medium',timeStyle:'short'});
  const dateText=value=>esc(date.format(value));
  const offset=new Intl.DateTimeFormat('en',{timeZone:zone,timeZoneName:'longOffset'});
  const offsetText=value=>esc(offset.formatToParts(value).find(part=>part.type==='timeZoneName').value.replace('GMT','UTC'));
  const totals=rows.reduce((a,row)=>({
   seconds:a.seconds+row.seconds,milliKwh:a.milliKwh+row.milliKwh,estimated:a.estimated||row.estimated
  }),{seconds:0,milliKwh:0,estimated:false});
  const kwh=value=>(value/1000).toFixed(3)+' kWh';
  const costs=new Map();
  for(const row of rows)evAddCost(costs,row.session,row.cents);
  const costText=map=>evCostText(map,this._data.currency);
  const minutes=seconds=>(seconds/60).toFixed(1)+' '+h.minutes;
  const mark=estimated=>estimated?'≈ ':'';
  const admin=Boolean(this._data.is_admin);
  const update=(selector,html)=>{
   const node=this.querySelector(selector);
   if(node&&node._evHtml!==html){node.innerHTML=html;node._evHtml=html;}
  };
  update('#history-range',`<bdi>${dateText(range[0])} ${offsetText(range[0])}</bdi> ${h.until}
   <bdi>${dateText(range[1])} ${offsetText(range[1])}</bdi> <bdi class="history-zone">(${esc(zone)})</bdi>`);
  const exportButton=this.querySelector('#history-export');
  if(exportButton){
   exportButton.disabled=meter.state!=='ready';
   exportButton.onclick=()=>this._downloadHistory(rows,admin,zone);
  }
  if(meter.state!=='ready'){
   update('#history-notice',meter.state==='pending'?h.loading:`${h.failed} <button id="history-retry">${h.retry}</button>`);
   const retry=this.querySelector('#history-retry');
   if(retry)retry.onclick=()=>{this._historyMeter=null;this._renderHistory();};
   for(const id of ['history-totals','history-chart','history-rows'])update('#'+id,'');
   return;
  }
  update('#history-totals',[
   [t[5],mark(totals.estimated)+kwh(totals.milliKwh)],[t[6],mark(totals.estimated)+costText(costs)],
   [h.duration,minutes(totals.seconds)],[h.sessions,rows.length]
  ].map(([label,value])=>`<div><small>${label}</small><strong><bdi>${value}</bdi></strong></div>`).join(''));

  const {group,buckets}=evHistoryBuckets(rows,range,this._historyCalendar());
  const chartNode=this.querySelector('#history-chart');
  if(chartNode){
   const max=buckets.reduce((peak,bucket)=>Math.max(peak,bucket.milliKwh),1);
   const label=new Intl.DateTimeFormat(lang,{timeZone:zone,
    ...(group==='hour'?{hour:'2-digit',minute:'2-digit'}:group==='day'?{day:'numeric',month:'short'}:{month:'short',year:'numeric'})});
   const detail=bucket=>`${group==='hour'?dateText(bucket.time)+' '+offsetText(bucket.time):esc(label.format(bucket.time))} · ${mark(bucket.estimated)}${kwh(bucket.milliKwh)} · ${mark(bucket.estimated)}${costText(bucket.costs)}`;
   let selected=buckets.find(bucket=>bucket.time===this._historyBucket);
   if(!selected)selected=buckets.reduce((best,bucket)=>!best||bucket.milliKwh>=best.milliKwh?bucket:best,null);
   const focused=chartNode.querySelector?.(':focus')?.dataset.time;
   update('#history-chart',buckets.length?`<h3>${h.chart}</h3>
    <p class="history-chart-detail" id="history-chart-detail" aria-live="polite" dir="auto">${detail(selected)}</p>
    <div class="history-bars${buckets.length>36?' dense':''}">${buckets.map(bucket=>`<button type="button" data-time="${bucket.time}"
     aria-label="${detail(bucket)}" aria-pressed="${bucket===selected}"${bucket.estimated?' class="estimated"':''}
     style="--bar-height:${100*bucket.milliKwh/max}%"><span aria-hidden="true"></span></button>`).join('')}</div>
    <div class="history-axis"><bdi>${esc(label.format(buckets[0].time))}</bdi>
    ${buckets.length>1?`<bdi>${esc(label.format(buckets.at(-1).time))}</bdi>`:''}</div>`:'');
   if(focused && !chartNode.querySelector?.(':focus'))chartNode.querySelector?.(`[data-time="${focused}"]`)?.focus({preventScroll:true});
   chartNode.onclick=event=>{
    const button=event.target.closest?.('button[data-time]');
    if(!button)return;
    this._historyBucket=Number(button.dataset.time);
    this._renderHistory();
   };
  }
  update('#history-notice',[
   rows.some(row=>row.from>row.start||row.to<row.end)?h.partial:'',
   (totals.estimated||buckets.some(bucket=>bucket.estimated))?h.estimate:''
  ].filter(Boolean).join(' '));
  update('#history-rows',rows.length?rows.map(row=>`<li class="history-session">
   <div class="history-times">
    ${admin?`<bdi class="history-person">${esc(row.session.name)}</bdi>`:''}
    <div><small>${t[9]}</small> <bdi>${dateText(row.start)} ${offsetText(row.start)}</bdi></div>
    <div><small>${t[10]}</small> ${row.running?`<span class="history-running">${t[2]}</span>`:`<bdi>${dateText(row.end)} ${offsetText(row.end)}</bdi>`}</div>
   </div>
   <div class="history-values"><bdi>${minutes(row.seconds)}</bdi><bdi>${mark(row.estimated)}${kwh(row.milliKwh)}</bdi><bdi>${mark(row.estimated)}${evMoney(row.cents,row.session.currency)}</bdi></div>
  </li>`).join(''):`<li class="history-empty">${h.empty}</li>`);
 }
 _downloadHistory(rows,admin,zone){
  const csv=evHistoryCsv(rows,admin,zone);
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='ev-charging-history.csv';
  this.appendChild(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 _renderStats(){
  const node=this.querySelector('#live');if(!node||!this._data)return;
  const d=this._data,a=d.active,t=EV_TEXT[this._language()];
  const status=this.querySelector('#charge-status');if(status)status.textContent=this._statusText();
  // Only use authoritative readings from this integration's server snapshot.
  // hass.states can be stale after a mobile reconnect and must not override them.
  const currentEnergy=d.energy_kwh,power=d.power_w;
  const used=a?(currentEnergy==null?null:Math.max(0,currentEnergy-a.start_kwh)):0;
  node.innerHTML=`<div class="metric power"><small>${t[7]}</small><strong>${power==null?'—':power.toFixed(0)} <span>W</span></strong><div class="metric-detail">${power==null?'—':(power/1000).toFixed(2)} kW</div></div><div class="metric"><small>${t[5]}</small><strong>${used==null?'—':used.toFixed(3)} <span>kWh</span></strong></div><div class="metric"><small>${t[6]}</small><strong><bdi>${used==null?'—':evMoney(Math.round(used*(a?.rate??d.rate??0)*100),a? a.currency:d.currency)}</bdi></strong></div>`;

 }
 _render(){
  if(!this.isConnected||!this._hass)return;
  this._loadHistoryPreference();
  const old=this.querySelector('#email');if(old)this._draft=old.value;
  const d=this._data||{},lang=this._language(),t=EV_TEXT[lang],x=EV_EXTRA[lang],a=d.active,esc=v=>this._esc(v),date=v=>v?new Date(v).toLocaleString(lang==='he'?'he-IL':lang==='ru'?'ru-RU':'en-GB'):'—';
  this.innerHTML=`<style>
  ev-neighbor-charger-panel{display:block;color:var(--primary-text-color,#172a35);font-family:var(--paper-font-body1_-_font-family,Arial);--ev-accent:#0baf91;--ev-border:var(--divider-color,#dce6e9)}
  .settings-button{background:transparent;color:var(--secondary-text-color);border:1px solid var(--ev-border);padding:8px 13px;font-size:21px}.evtop{flex-wrap:wrap;direction:ltr} *{box-sizing:border-box}.evwrap{max-width:1080px;margin:auto;padding:28px 24px 56px}.evtop{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:26px}h1{display:flex;align-items:center;gap:12px;font-size:24px;margin:0;letter-spacing:-.5px}.brand-icon{width:48px;height:48px;object-fit:contain;border-radius:14px}.version{font-size:11px;font-weight:500;border:1px solid var(--ev-border);border-radius:20px;padding:4px 8px;letter-spacing:0}h2{font-size:18px;margin:0 0 20px}.card{background:var(--card-background-color,#fff);border:1px solid var(--ev-border);border-radius:24px;padding:28px;margin:18px 0;box-shadow:0 5px 22px #102b3610}.charge-card{position:relative;overflow:hidden;background:linear-gradient(125deg,#0baf9112,transparent 65%),var(--card-background-color,#fff);border-color:#0baf9140}.charge-card:before{content:"";position:absolute;top:0;inset-inline:0;height:4px;background:linear-gradient(90deg,#0baf91,#4abade)}.status{display:inline-flex;align-items:center;gap:9px;padding:8px 13px;border-radius:30px;background:#0baf9118;color:var(--primary-text-color);font-size:13px;margin:0;font-weight:650}.status:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--ev-accent);box-shadow:0 0 0 4px #0baf9112}.charging-owner{margin:22px 0 12px}.owner-label{font-size:12px;text-transform:uppercase;letter-spacing:1.4px;color:var(--secondary-text-color);margin-bottom:8px}.owner-name{display:block;font-size:clamp(30px,6vw,48px);font-weight:800;line-height:1.15;letter-spacing:-1px;overflow-wrap:anywhere}.session-start{color:var(--secondary-text-color);font-size:13px;margin:12px 0 26px}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:24px 0}.metric{border:1px solid var(--ev-border);border-radius:18px;padding:22px 18px;background:var(--card-background-color,#fff);min-width:0}.metric.power{background:#0baf9110;border-color:#0baf9135}small{display:block;color:var(--secondary-text-color);font-size:13px}strong{display:block;font-size:clamp(25px,3.5vw,39px);font-weight:750;margin-top:12px;letter-spacing:-1px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}strong span{font-size:15px;font-weight:500;letter-spacing:0;color:var(--secondary-text-color)}.metric-detail{font-size:13px;margin-top:8px;color:var(--secondary-text-color)}.session-footer{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}.rate{font-size:13px;color:var(--secondary-text-color)}button{border:0;border-radius:13px;padding:15px 24px;background:var(--ev-accent);color:#fff;font-size:15px;font-weight:650;cursor:pointer;min-height:48px;transition:filter .2s}button:hover{filter:brightness(.94)}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--primary-color,#03a9f4);outline-offset:3px}button:disabled{opacity:.45;cursor:default}input,select{padding:12px;border-radius:12px;border:1px solid var(--ev-border);background:var(--card-background-color,#fff);color:inherit;font-size:15px;min-height:46px}input{width:320px;max-width:100%;margin-top:7px}.form{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end}label{font-size:13px;color:var(--secondary-text-color)}#message{color:var(--error-color,#d44);font-size:14px}.mail-note{color:var(--secondary-text-color);font-size:13px;line-height:1.6}.section-title{display:flex;align-items:center;gap:10px}.section-title:before{content:"";width:4px;height:18px;border-radius:4px;background:var(--ev-accent)}
  @media(max-width:640px){.evwrap{padding:18px 12px 36px}.evtop{gap:8px;margin-bottom:18px;align-items:flex-start}h1{font-size:19px;flex-wrap:wrap;gap:8px}.brand-icon{width:36px;height:36px}.version{font-size:10px}#language{max-width:105px;font-size:13px;padding:9px}.card{padding:22px 16px;border-radius:20px}.stats{gap:8px}.metric{padding:16px 10px;border-radius:14px}strong{font-size:27px}strong span{display:block;font-size:12px;margin-top:5px}small{font-size:12px}.owner-name{font-size:36px}.session-footer button{width:100%}.form label,.form input{width:100%}.form button{width:100%}.metric-detail{font-size:11px}}

  .history-heading,.history-presets,.history-values{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .history-heading{justify-content:space-between;margin-bottom:16px}
  .history-heading h2{margin:0}
  .history-card button{padding:8px 12px;min-height:42px}
  .history-presets button,#history-export{background:transparent;color:inherit;border:1px solid var(--ev-border)}
  .history-presets button[aria-pressed="true"]{background:#0baf9124;border-color:var(--ev-accent)}
  #history-custom{display:grid;grid-template-columns:repeat(2,minmax(0,1fr)) auto;gap:8px;align-items:start;margin-top:12px}
  #history-custom input,#history-custom select,.history-user select{display:block;width:100%;min-width:0}
  #history-custom button{align-self:start;margin-top:25px;min-height:46px}
  #history-error{color:var(--error-color,#d44)}
  #history-error:empty,#history-notice:empty,#history-chart:empty{display:none}
  .history-user{display:block;max-width:320px;margin-top:12px}
  .history-user select{margin-top:6px}
  #history-range,#history-notice,.history-axis{font-size:13px;color:var(--secondary-text-color,#465860);line-height:1.5}
  #history-range{overflow-wrap:anywhere}
  #history-totals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
  #history-totals>div{border:1px solid var(--ev-border);border-radius:12px;padding:10px;min-width:0}
  #history-totals strong{font-size:clamp(16px,2.2vw,24px);letter-spacing:0;margin-top:6px}
  #history-chart{margin:18px 0}
  #history-chart h3{font-size:15px;margin:0 0 5px}
  .history-chart-detail{min-height:1.5em;font-size:13px;margin:0 0 6px}
  .history-bars{display:flex;align-items:stretch;height:100px;border-bottom:1px solid var(--ev-border);gap:clamp(1px,.5vw,5px)}
  .history-bars button{flex:1 1 0;min-width:0;min-height:0;padding:0;display:flex;align-items:end;background:transparent;border-radius:3px}
  .history-bars.dense{overflow-x:auto}
  .history-bars.dense button{min-width:14px}
  .history-bars button span{display:block;width:100%;height:max(2px,var(--bar-height));border-radius:3px 3px 0 0;background:var(--ev-accent)}
  .history-bars button.estimated span{background:repeating-linear-gradient(135deg,var(--ev-accent) 0 3px,#0baf9177 3px 6px)}
  .history-bars button[aria-pressed="true"]{background:#0baf9124}
  .history-axis{display:flex;justify-content:space-between;gap:6px;margin-top:4px}
  #history-rows{padding:0;margin:10px 0 0;list-style:none}
  .history-session{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:10px 0;border-bottom:1px solid var(--ev-border);font-size:14px;overflow-wrap:anywhere}
  .history-session:last-child{border-bottom:0}
  .history-times{display:grid;gap:3px}
  .history-times small{display:inline}
  .history-person,.history-values{font-weight:650}
  .history-values bdi{background:#0baf9115;border-radius:8px;padding:4px 8px}
  .history-running{color:var(--primary-text-color);font-weight:650}
  .history-empty{padding:14px 0 4px;color:var(--secondary-text-color,#465860)}
  @media(max-width:640px){
   #history-totals{grid-template-columns:repeat(2,minmax(0,1fr))}
   #history-custom{grid-template-columns:minmax(0,1fr)}
   #history-custom button{margin-top:0;justify-self:start}
   .history-session{grid-template-columns:minmax(0,1fr);font-size:13px}
  }

  </style><main class="evwrap" dir="${lang==='he'?'rtl':'ltr'}"><div class="evtop">${d.is_admin?`<button id="ha-menu" class="settings-button" aria-label="${esc(x.menu)}">☰</button>`:''}<h1><img class="brand-icon" src="/ev_neighbor_charger/icon.png" alt=""> ${t[0]} <small class="version">v${esc(d.version||'…')}</small></h1>${d.is_admin?`<button class="settings-button" id="integration-settings" aria-label="${esc(x.integrationSettings)}" title="${esc(x.integrationSettings)}">⚙</button>`:'' }${d.can_start?`<button class="settings-button" id="profile-settings" aria-label="${lang==='ru'?'Настройки почты':lang==='he'?'הגדרות דוא״ל':'Email settings'}">@</button>`:''}<select id="language" aria-label="${t[22]}">${[['ru','Русский'],['en','English'],['he','עברית']].map(([k,v])=>`<option value="${k}" ${k===lang?'selected':''}>${v}</option>`).join('')}</select></div><div id="message" role="status">${esc(this._error||'')}</div>
  <section class="card charge-card"><h2 class="status" id="charge-status">${esc(this._statusText())}</h2>${d.busy&&(d.owner||a?.name)?`<div class="charging-owner"><div class="owner-label">${t[11]}</div><bdi class="owner-name">${esc(d.owner||a?.name)}</bdi></div>`:''}${a?`<p class="session-start">${t[9]} · ${esc(date(a.start))}</p>`:''}${d.reservation?`<p class="session-start">${esc(x.when)} · <b>${esc(date(d.reservation.start_at))}</b></p>`:''}${d.schedule_error?`<p role="alert">${esc(d.schedule_error)}</p>`:''}<div id="live" class="stats"></div><div class="session-footer"><span class="rate"><bdi>${evMoney(Math.round((a?.rate??d.rate??0)*100),a? a.currency:d.currency)} / kWh</bdi></span>${!d.busy&&!this._starting?`<button id="start" ${!d.can_start?'disabled':''}>${t[4]} <span aria-hidden="true">↗</span></button><button id="schedule" ${!d.can_start?'disabled':''}>${esc(x.schedule)}</button>`:''}${d.can_manage_reservation?`<button id="start-now">${esc(x.now)}</button><button id="edit-schedule">${esc(x.edit)}</button><button id="cancel-schedule">${esc(x.cancel)}</button>`:''}</div>${this._editingSchedule&&(!d.busy||d.can_manage_reservation)?`<div class="form" style="margin-top:20px"><label>${esc(x.when)} (${esc(x.local)})<br><input id="schedule-time" type="datetime-local" value="${esc(this._scheduleDraft||'')}"></label><button id="save-schedule" ${this._schedulePending?'disabled':''}>${esc(x.confirm)}</button><button id="close-schedule">${esc(x.close)}</button></div>`:''}</section>

  ${d.can_start&&(!d.profile?.email||this._editingEmail)?`<section class="card"><h2 class="section-title">${t[13]}</h2><div class="form"><label>${t[14]}<br><input id="email" type="email" dir="ltr" autocomplete="email" value="${esc(this._draft??d.profile?.email??d.suggested_email??'')}"></label><button id="save">${t[15]}</button></div><p class="mail-note">${t[22]}: ${lang==='he'?'עברית':lang==='ru'?'Русский':'English'}</p>${!d.email_enabled?`<p>${t[17]}</p>`:''}${d.mail_error?`<p>${t[27]}</p>`:''}</section>`:''}
  <section class="card history-card"><div class="history-heading">
   <h2 class="section-title">${t[8]}</h2><button id="history-export" type="button" disabled>${EV_HISTORY[lang].export}</button></div>
   <div id="history-controls">${this._historyControls()}</div>
   <p id="history-range"></p>
   <div id="history-results">
    <div id="history-totals"></div><div id="history-chart"></div><p id="history-notice" role="status"></p>
    <ul id="history-rows"></ul>
   </div>
  </section></main>`;
  this.querySelector('#language').onchange=e=>{this._lang=e.target.value;this._render();};
  const menu=this.querySelector('#ha-menu');if(menu)menu.onclick=()=>this._toggleMenu();
  const integrationSettings=this.querySelector('#integration-settings');if(integrationSettings)integrationSettings.onclick=()=>this._openIntegrationSettings();
  this._wireHistoryControls();
  this._renderHistory();
  const start=this.querySelector('#start');if(start)start.onclick=()=>this._start();
  for(const id of ['schedule','edit-schedule']){const b=this.querySelector('#'+id);if(b)b.onclick=()=>this._openSchedule();}
  const when=this.querySelector('#schedule-time');if(when)when.oninput=e=>{this._scheduleDraft=e.target.value;};
  const saveSchedule=this.querySelector('#save-schedule');if(saveSchedule)saveSchedule.onclick=()=>this._scheduleAction();
  const cancelSchedule=this.querySelector('#cancel-schedule');if(cancelSchedule)cancelSchedule.onclick=()=>this._scheduleAction(true);
  const closeSchedule=this.querySelector('#close-schedule');if(closeSchedule)closeSchedule.onclick=()=>{this._editingSchedule=false;this._render();};
  const startNow=this.querySelector('#start-now');if(startNow)startNow.onclick=()=>this._start();
  const save=this.querySelector('#save');if(save)save.onclick=()=>this._save();const settings=this.querySelector('#profile-settings');if(settings)settings.onclick=()=>this._openEmailSettings();this._renderStats();
 }
 _esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
}
if(!customElements.get('ev-neighbor-charger-panel'))customElements.define('ev-neighbor-charger-panel',EVNeighborChargerPanel);

