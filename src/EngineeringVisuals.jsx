import React, {useEffect, useRef, useState} from 'react';

const labels = {
 en: {
  arch:'Inside the Modular Monolith', archIntro:'Select a module to see its responsibility.',
  modules:[
   ['Booking','Applies availability and booking rules, creates and updates reservations.'],
   ['Property','Manages the resort catalogue, room types and inventory.'],
   ['Billing','Handles invoices, wallet transactions and VNPay Sandbox payments.'],
   ['Housekeeping','Supports room cleaning and operational workflows.'],
   ['Assistant','Uses Spring AI and Gemini to recommend rooms and prepare drafts; cannot confirm bookings itself.']
  ], sim:'What if two guests book the last room?', simIntro:'Illustrative simulation, not a live API call. Two guests request one remaining room in the same stay period.',
  run:'Run simulation', running:'Processing…', remaining:'Rooms remaining', guest:['Guest A','Guest B'],
  phases:[['Ready','Ready','Ready to simulate two requests.'],['Waiting for lock','Waiting for lock','Both requests arrive together.'],['Lock acquired','Waiting for lock','Redis/Redisson serializes access to the shared resource.'],['Confirmed','Rechecking availability','A rechecks availability and creates one booking; B gets its turn.'],['Confirmed','Unavailable','B rechecks availability and cannot create another booking.']],
  proofTitle:'Recorded test results', proofText:'In the separate concurrency test in my report, two simultaneous requests competed for one room and one booking was confirmed.',
  metricLabels:['Maven tests passed','Mean response time','P95 response time','Failed requests'], metricNote:'Report: local API test, 100 requests, zero failures. These figures are not chatbot latency or a production load test.'
 },
 vi: {
  arch:'Bên trong Modular Monolith', archIntro:'Chọn hoặc rê chuột vào từng module để xem trách nhiệm.',
  modules:[
   ['Booking','Kiểm tra khả dụng và quy tắc đặt phòng, tạo và cập nhật đơn.'],
   ['Property','Quản lý danh mục cơ sở lưu trú, loại phòng và số lượng phòng.'],
   ['Billing','Xử lý hóa đơn, giao dịch ví và thanh toán VNPay Sandbox.'],
   ['Housekeeping','Hỗ trợ quy trình dọn phòng và vận hành.'],
   ['Assistant','Dùng Spring AI và Gemini để tư vấn phòng, chuẩn bị bản nháp; không tự xác nhận đặt phòng.']
  ], sim:'Nếu hai khách cùng đặt phòng cuối cùng?', simIntro:'Mô phỏng minh họa, không gọi API thật. Hai khách gửi yêu cầu cho một phòng còn trống trong cùng kỳ lưu trú.',
  run:'Chạy mô phỏng', running:'Đang xử lý…', remaining:'Số phòng còn trống', guest:['Khách A','Khách B'],
  phases:[['Sẵn sàng','Sẵn sàng','Sẵn sàng mô phỏng hai yêu cầu.'],['Chờ khóa','Chờ khóa','Hai yêu cầu đến cùng lúc.'],['Đã lấy khóa','Chờ khóa','Redis/Redisson tuần tự hóa truy cập tài nguyên chung.'],['Đã xác nhận','Kiểm tra lại','A kiểm tra lại khả dụng và tạo một đơn; B tới lượt xử lý.'],['Đã xác nhận','Không còn phòng','B kiểm tra lại khả dụng và không tạo thêm đơn.']],
  proofTitle:'Kết quả kiểm thử đã ghi nhận', proofText:'Trong ca kiểm thử đồng thời riêng của báo cáo, hai yêu cầu cùng tranh một phòng còn trống và một đơn được xác nhận.',
  metricLabels:['Test Maven đạt','Thời gian trung bình','Phân vị P95','Yêu cầu lỗi'],metricNote:'Theo báo cáo: kiểm thử API cục bộ 100 yêu cầu, không lỗi. Đây không phải độ trễ chatbot hay phép đo tải production.'
 }
};

export function ArchitectureDiagram({lang}) {
 const t=labels[lang], [selected,setSelected]=useState(0);
 return <section className="engineering-panel architecture-panel">
  <p className="eyebrow small">{t.arch}</p><p className="viz-caption">{t.archIntro}</p>
  <div className="architecture-map">
   <div className="arch-node">React</div><div className="arch-link" aria-hidden="true">↓</div>
   <div className="modular-box"><strong>Spring Boot · Modular Monolith</strong>
    <div className="module-grid">{t.modules.map(([name],i)=><button key={name} type="button" className={'module-chip'+(selected===i?' active':'')} aria-pressed={selected===i} onMouseEnter={()=>setSelected(i)} onFocus={()=>setSelected(i)} onClick={()=>setSelected(i)}>{name}</button>)}</div>
    <div className="module-note" aria-live="polite">{t.modules[selected][1]}</div>
   </div>
   <div className="arch-link" aria-hidden="true">↓</div><div className="storage-nodes"><div className="arch-node">PostgreSQL</div><div className="arch-node redis-node">Redis / Redisson</div></div>
  </div>
 </section>;
}

export function BookingSimulation({lang}) {
 const t=labels[lang], [stage,setStage]=useState(0), timers=useRef([]), [running,setRunning]=useState(false);
 useEffect(()=>()=>timers.current.forEach(clearTimeout),[]);
 function run(){
  if(running)return;
  timers.current.forEach(clearTimeout);timers.current=[];
  setRunning(true);setStage(1);
  const reduced=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const delay=reduced?450:850;
  [2,3,4].forEach((next,i)=>timers.current.push(setTimeout(()=>{setStage(next);if(next===4)setRunning(false)},delay*(i+1))));
 }
 const phase=t.phases[stage], colorA=stage>=3?'ok':stage===2?'working':stage===1?'waiting':'';
 const colorB=stage===4?'unavailable':stage===3?'working':stage>=1?'waiting':'';
 return <section className="engineering-panel sim-panel">
  <p className="eyebrow small">REDIS / REDISSON · {lang==='en'?'CONCURRENCY':'ĐỒNG THỜI'}</p>
  <h4>{t.sim}</h4><p className="viz-caption">{t.simIntro}</p>
  <div className="inventory-box"><IconMini/><span>{t.remaining}</span><strong>{stage>=3?0:1}</strong></div>
  <div className="guest-grid" aria-live="polite">
   {[colorA,colorB].map((tone,i)=><div key={i} className={'guest-status '+tone}><strong>{t.guest[i]}</strong><span>{phase[i]}</span></div>)}
  </div>
  <div className="sim-status" role="status">{phase[2]}</div>
  <button type="button" className="btn primary sim-button" disabled={running} onClick={run}>{running?t.running:t.run}</button>
 </section>;
}
function IconMini(){return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 19V7m18 12v-7H3m0 4h18M7 12V8h5v4m0 0V8h6a3 3 0 0 1 3 3"/></svg>}

const metricValues=[210,48.97,65.78,0];
export function Metrics({lang}) {
 const t=labels[lang], ref=useRef(null), [progress,setProgress]=useState(1);
 useEffect(()=>{
  if(!ref.current||!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let anim=0;
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return;
   observer.disconnect();let start=null;
   function step(now){if(start===null)start=now;let frac=Math.min(1,(now-start)/650);setProgress(1-(1-frac)**3);if(frac<1)anim=requestAnimationFrame(step);}
   setProgress(0);anim=requestAnimationFrame(step);
  },{threshold:.25});
  observer.observe(ref.current);
  return()=>{observer.disconnect();cancelAnimationFrame(anim)};
 },[]);
 return <section ref={ref} className="engineering-panel metric-panel">
  <h4>{t.proofTitle}</h4><p className="viz-caption">{t.proofText}</p>
  <div className="metric-grid">{metricValues.map((v,i)=><div key={i} className="metric-tile"><strong>{i===1||i===2?(v*progress).toFixed(2)+' ms':Math.round(v*progress)+(i===3?'/100':'')}</strong><span>{t.metricLabels[i]}</span></div>)}</div>
  <p className="metric-note">{t.metricNote}</p>
 </section>;
}
