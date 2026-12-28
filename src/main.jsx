import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArchitectureDiagram, BookingSimulation, Metrics} from './EngineeringVisuals.jsx';
import './style.css';

const translations = {
  en: {
    nav:['About','Experience','Projects','Contact'], switchLang:'Switch to Vietnamese',
    role:'JAVA BACKEND DEVELOPER', greeting:'Hello, I’m', name:'Đặng Đình Văn',
    pitch:"Building reliable backend systems.",
    intro:"I have approximately one year of hands-on Java backend experience at Fourier Solution (Oct 2025 – Oct 2026), developing RESTful APIs, migrating data from Cassandra to PostgreSQL and implementing business logic within an existing microservices system.",
    work:'Explore selected work', contact:'Get in touch',
    side:'CURRENT FOCUS', focus:["Java & Spring Boot", "RESTful API", "PostgreSQL", "Redis", "Docker", "Microservices", "Modular Monolith"],
    focusNote:"From data migration to reliable reservation workflows.", profile:'GitHub profile',
    aboutK:'01 / ABOUT', aboutH:'Engineering from the business problem.', aboutP:"I pursue software engineering with a focus on Java backend development, reliable APIs, data consistency and maintainable business systems. I want to take responsibility for real-world problems, keep improving my skills and contribute to the team over the long term.",
    skillsH:'Technical toolkit', skillsGroups:["Backend", "Data & infrastructure", "System architecture"],
    skills:[["Java", "Spring Boot", "RESTful API"], ["PostgreSQL", "Redis", "Docker"], ["Microservices", "Modular Monolith"]],
    expK:'02 / EXPERIENCE', expH:'Building in real projects.', company:'FOURIER SOLUTION', position:'Java Backend Developer', expP:"October 2025 – October 2026 · Master Data and backend API development in the existing ASM microservices system.",
    bullets:["Developed RESTful APIs for Master Data management.", "Migrated Master Data from Cassandra to PostgreSQL to support multi-criteria search, relational queries and business report exports.", "Mapped data using business codes and preserved country, province, district and ward parent–child relationships.", "Reviewed existing SSO, gRPC and external API integrations to understand the system workflows."],
    projK:'03 / SELECTED WORK', projH:'What I learned from two real problems.', projP:'Instead of listing technologies, I want to share the questions behind my work, how I approached them, and what I learned.',
    storyProblem:'The context',storyApproach:'My approach',storyLesson:'What I learned', asmK:'ENTERPRISE PROJECT · DATA MIGRATION', asmTitle:'ASM Accommodation Service', asmP:"When I joined ASM during the handover phase, I took responsibility for Master Data. The system used Cassandra, but the business needed more flexible multi-condition searches, relational queries and report exports across administrative regions.",
    asmTags:["Java / Spring Boot", "RESTful API", "Cassandra", "PostgreSQL", "Microservices"],
    asmSteps:['Read source records','Map by business code','Preserve relationships'],
    asmOutcome:'My takeaway: choosing a data model starts with the queries and relationships the business needs, not just with the database technology.', asmDetail:"I developed Master Data APIs and moved the reference data into PostgreSQL. Because the two databases used different identifiers, I mapped records by business code, not ID. I processed countries, provinces, districts and wards in parent-first order and filtered out children whose parent was missing. PostgreSQL supported the relational search and reporting requirements; B-tree indexes were used for suitable query patterns.",
    resortK:'CAPSTONE PROJECT · BOOKING SYSTEM', resortTitle:'Resort Management & Booking', resortP:"While building my resort booking system, I asked what would happen if two guests saw the last available room and tried to reserve it at the same time. The system had to handle the full booking journey without losing data consistency.",
    resortTags:["Spring Boot", "PostgreSQL", "Redis / Redisson", "React", "Spring AI", "Modular Monolith", "VNPay Sandbox"],
    caseK:'ENGINEERING CASE STUDY', caseTitle:'What happens if a guest confirms twice?', caseProblem:'Consider a guest who taps Confirm twice, or two requests arriving together. The draft has not held a room yet. In the project’s confirmation flow, the backend locks and rechecks price and inventory before creating the booking. A repeat confirmation reuses the existing booking rather than creating a second one.',
    flow:['Draft','Confirm','Booking'], flowSub:['No room hold','Recheck price & availability','Reuse on retry'],
    resultK:'REPORTED INTEGRATION TEST · DEC 13, 2026', resultH:'One booking, one wallet debit.', resultP:'The project’s integration test simulated two simultaneous confirmations of the same draft. The reported result was one booking ID and a single wallet debit. For me, this illustrates why a reliable API must be safe to retry. This specific test does not prove every booking path is free from overlaps.',
    readMore:'Read design notes', readLess:'Hide design notes', testScope:'Test environment: PostgreSQL + Redis; project report, not independently rerun.', architecture:'Architecture: modular monolith', architectureNotes:"I used a Modular Monolith to separate booking, property, billing, housekeeping and the assistant by business responsibility. With Redis/Redisson, the booking flow locks and checks availability again before creating an order. I integrated VNPay in its Sandbox environment. The Spring AI/Gemini assistant can recommend rooms and prepare a draft, but the backend owns price checks and reservation confirmation.",
    contactK:'04 / CONTACT', contactH:'Let’s talk about backend engineering.', contactP:'Open to Java backend opportunities and technical conversations.', copy:'Copy email', copied:'Copied!', email:'Email me', cv:'CV available on request', footer:'Designed to be clear, accessible and easy to explore.', top:'Back to top'
  },
  vi: {
    nav:['Giới thiệu','Kinh nghiệm','Dự án','Liên hệ'], switchLang:'Chuyển sang tiếng Anh',
    role:'JAVA BACKEND DEVELOPER', greeting:'Xin chào, tôi là', name:'Đặng Đình Văn',
    pitch:"Xây dựng hệ thống backend đáng tin cậy.",
    intro:"Tôi là Java Backend Developer với khoảng một năm kinh nghiệm thực tế tại Fourier Solution (10/2025 – 10/2026), phát triển RESTful API, chuyển đổi dữ liệu từ Cassandra sang PostgreSQL và xử lý logic nghiệp vụ trong hệ thống Microservices hiện có.",
    work:'Khám phá dự án', contact:'Liên hệ',
    side:'TRỌNG TÂM CHUYÊN MÔN', focus:["Java & Spring Boot", "RESTful API", "PostgreSQL", "Redis", "Docker", "Microservices", "Modular Monolith"],
    focusNote:"Từ chuyển đổi dữ liệu đến quy trình đặt phòng nhất quán.", profile:'Trang GitHub',
    aboutK:'01 / GIỚI THIỆU', aboutH:'Bắt đầu từ bài toán nghiệp vụ.', aboutP:"Tôi định hướng phát triển theo lĩnh vực kỹ thuật phần mềm, chuyên về Java Backend, chú trọng API ổn định, tính nhất quán dữ liệu và hệ thống dễ bảo trì. Tôi mong muốn chủ động giải quyết các bài toán thực tế, không ngừng nâng cao năng lực chuyên môn và đóng góp lâu dài cho doanh nghiệp.",
    skillsH:'Kỹ năng kỹ thuật', skillsGroups:["Backend", "Dữ liệu & hạ tầng", "Kiến trúc hệ thống"],
    skills:[["Java", "Spring Boot", "RESTful API"], ["PostgreSQL", "Redis", "Docker"], ["Microservices", "Modular Monolith"]],
    expK:'02 / KINH NGHIỆM', expH:'Kinh nghiệm từ dự án thực tế.', company:'FOURIER SOLUTION', position:'Java Backend Developer', expP:"10/2025 – 10/2026 · Phát triển API backend và dữ liệu danh mục trong hệ thống Microservices ASM hiện có.",
    bullets:["Phát triển RESTful API quản lý Master Data.", "Chuyển đổi dữ liệu Master Data từ Cassandra sang PostgreSQL nhằm hỗ trợ tìm kiếm đa điều kiện, truy vấn dữ liệu có quan hệ và xuất báo cáo phục vụ nghiệp vụ doanh nghiệp.", "Ánh xạ dữ liệu bằng mã nghiệp vụ và bảo toàn quan hệ cha–con giữa quốc gia, tỉnh, huyện và xã.", "Tìm hiểu các tích hợp SSO, gRPC và API bên ngoài hiện có để nắm rõ luồng xử lý hệ thống."],
    projK:'03 / DỰ ÁN NỔI BẬT', projH:'Hai dự án, hai bài toán tôi đã gặp.', projP:'Thay vì chỉ liệt kê công nghệ, tôi muốn kể về những vấn đề thực tế, cách tôi tiếp cận và điều tôi rút ra từ mỗi dự án.',
    storyProblem:'Bối cảnh',storyApproach:'Cách tôi tiếp cận',storyLesson:'Điều tôi rút ra', asmK:'DỰ ÁN DOANH NGHIỆP · CHUYỂN ĐỔI DỮ LIỆU', asmTitle:'ASM Accommodation Service', asmP:"Khi tham gia ASM ở giai đoạn chuyển giao, tôi đảm nhiệm phần Master Data. Hệ thống lúc đó dùng Cassandra, nhưng nghiệp vụ cần tìm kiếm đa điều kiện, truy vấn dữ liệu có quan hệ và xuất báo cáo linh hoạt, đặc biệt với danh mục hành chính phân cấp.",
    asmTags:["Java / Spring Boot", "RESTful API", "Cassandra", "PostgreSQL", "Microservices"],
    asmSteps:['Đọc dữ liệu nguồn','Ánh xạ theo mã','Giữ quan hệ cha–con'],
    asmOutcome:'Điều tôi rút ra: chọn cơ sở dữ liệu phải xuất phát từ nhu cầu truy vấn và mối quan hệ của dữ liệu nghiệp vụ.', asmDetail:"Tôi xây dựng API Master Data và chuyển đổi dữ liệu sang PostgreSQL. Vì ID của hai cơ sở dữ liệu khác nhau, tôi dùng mã nghiệp vụ để ánh xạ thay vì ID. Tôi chuyển theo thứ tự quốc gia, tỉnh, huyện, xã và lọc bỏ bản ghi con nếu không tìm thấy bản ghi cha. PostgreSQL giúp đáp ứng yêu cầu tìm kiếm và xuất báo cáo; B-tree index được sử dụng cho những truy vấn phù hợp.",
    resortK:'ĐỒ ÁN TỐT NGHIỆP · HỆ THỐNG ĐẶT PHÒNG', resortTitle:'Quản lý & Đặt phòng Resort', resortP:"Khi xây dựng hệ thống Resort, tôi đặt ra một câu hỏi: nếu hai khách cùng nhìn thấy phòng cuối cùng còn trống và đồng thời đặt phòng thì sao? Hệ thống cần xử lý trọn vẹn luồng nghiệp vụ mà vẫn đảm bảo tính nhất quán dữ liệu.",
    resortTags:["Spring Boot", "PostgreSQL", "Redis / Redisson", "React", "Spring AI", "Modular Monolith", "VNPay Sandbox"],
    caseK:'BÀI TOÁN KỸ THUẬT', caseTitle:'Điều gì xảy ra nếu khách xác nhận hai lần?', caseProblem:'Giả sử khách bấm xác nhận hai lần hoặc hai yêu cầu đến cùng lúc. Bản nháp chưa giữ phòng. Ở luồng xác nhận của dự án, backend khóa và kiểm tra lại giá, số phòng còn trống trước khi tạo đơn. Nếu xác nhận lại, hệ thống trả về đơn đã tạo thay vì tạo thêm đơn.',
    flow:['Bản nháp','Xác nhận','Đơn đặt phòng'], flowSub:['Chưa giữ phòng','Kiểm tra lại giá & phòng','Dùng lại đơn đã tạo'],
    resultK:'KẾT QUẢ KIỂM THỬ TÍCH HỢP · 13/12/2026', resultH:'Một đơn, một lần trừ ví.', resultP:'Bài kiểm thử tích hợp của dự án mô phỏng hai yêu cầu xác nhận đồng thời cùng một bản nháp. Kết quả được ghi nhận là một mã đơn và một lần trừ ví. Với tôi, đây là ví dụ cho thấy một API đáng tin cậy cần xử lý được yêu cầu gửi lại. Kết quả này không bảo đảm cho tất cả các luồng đặt phòng.',
    readMore:'Xem ghi chú thiết kế', readLess:'Ẩn ghi chú thiết kế', testScope:'Môi trường test: PostgreSQL + Redis; theo báo cáo dự án, chưa chạy lại độc lập.', architecture:'Kiến trúc: Modular Monolith (nguyên khối mô-đun)', architectureNotes:"Tôi sử dụng Modular Monolith để tách đặt phòng, cơ sở lưu trú, thanh toán, buồng phòng và trợ lý theo trách nhiệm nghiệp vụ. Redis/Redisson giúp khóa và kiểm tra lại khả dụng trước khi ghi đơn. Tôi tích hợp VNPay trong môi trường Sandbox. Trợ lý Spring AI/Gemini có thể tư vấn và chuẩn bị bản nháp, còn backend kiểm tra giá và xác nhận đặt phòng.",
    contactK:'04 / LIÊN HỆ', contactH:'Cùng trao đổi về Backend.', contactP:'Sẵn sàng trao đổi về cơ hội Java Backend và các bài toán kỹ thuật.', copy:'Sao chép email', copied:'Đã sao chép!', email:'Gửi email', cv:'CV cung cấp khi được yêu cầu', footer:'Thiết kế rõ ràng, dễ đọc và dễ khám phá.', top:'Về đầu trang'
  }
};
const emailAddress='dangvan232003@gmail.com';
const github='https://github.com/dinhvan-dev';
function Icon({type='code',size=22}) {
  const shapes={
    code:<><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18"/></>,
    database:<><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 4 16 4 16 0V5M4 12v7c0 4 16 4 16 0v-7"/></>,
    boxes:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    shield:<><path d="M12 2 21 6v6c0 5-6 9-9 10-3-1-9-5-9-10V6z"/><path d="m8 12 3 3 5-6"/></>,
    link:<><path d="M10 7H7a5 5 0 0 0 0 10h3m4-10h3a5 5 0 0 1 0 10h-3M8 12h8"/></>,
    mail:<><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></>,
    copy:<><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[type]}</svg>
}
const skillTone=(name)=>{const x=name.toLowerCase();return x.includes('spring')?'spring':x.includes('java')?'java':x.includes('rest')?'rest':x.includes('postgres')?'pg':x.includes('redis')?'redis':x.includes('docker')?'docker':x.includes('microservice')||x.includes('monolith')?'arch':x.includes('cassandra')?'cassandra':'other';};
function Tags({items}){return <div className="tags">{items.map(x=><span className={'tech-tag tone-'+skillTone(x)} tabIndex={0} key={x}>{x}</span>)}</div>}
function FocusGroups({t}){return <div className="focus-groups">{t.skillsGroups.map((group,i)=><div className="focus-group" key={group}><p>{group}</p><Tags items={t.skills[i]}/></div>)}</div>}
function SectionTitle({label,title,sub}) {return <div className="section-title"><p className="eyebrow">{label}</p><h2>{title}</h2>{sub&&<p className="section-sub">{sub}</p>}</div>}
function App(){
  const [lang,setLang]=useState('en'); const [copied,setCopied]=useState(false);
  const t=translations[lang];
  useEffect(()=>{document.documentElement.lang=lang;},[lang]);
  // Reveal each visible text line once, following the visitor's reading order.
  // No animation or hidden content when reduced motion is requested.
  useEffect(()=>{
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets=[...document.querySelectorAll(
      '.hero-main .role, .hero-main .greeting, .hero-main h1, .hero-main .pitch, .hero-main .intro, ' +
      '.section-title .eyebrow, .section-title h2, .section-sub, .body-large, .skills h3, ' +
      '.exp-card h3, .exp-card p, .exp-card li, .project-content h3, .project-content .eyebrow, ' +
      '.story h4, .story p, .case h4, .case > p, .story-lesson p, .result h5, .result p, ' +
      '.contact-inner h2, .contact-inner > div:first-child p'
    )];
    const observer=new IntersectionObserver(entries=>{
      const entering=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
      entering.forEach((entry,i)=>{
        const el=entry.target;
        const lineHeight=parseFloat(getComputedStyle(el).lineHeight);
        const lines=Math.max(1,Number.isFinite(lineHeight)?Math.round(el.getBoundingClientRect().height/lineHeight):1);
        el.style.setProperty('--read-lines',String(Math.min(lines,12)));
        el.style.setProperty('--read-duration',Math.max(360,Math.min(1000,lines*140+100))+'ms');
        el.style.setProperty('--read-delay',Math.min(i*75,225)+'ms');
        el.classList.remove('reading-wait');
        el.classList.add('reading-in');
        observer.unobserve(el);
      });
    },{threshold:0.08,rootMargin:'0px 0px -24px 0px'});
    targets.forEach(el=>{el.classList.add('reading-wait');observer.observe(el);});
    // If a user changes reduced-motion preferences mid-session, reveal content immediately.
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const showAll=()=>{if(motion.matches){observer.disconnect();targets.forEach(el=>el.classList.remove('reading-wait','reading-in'));}};
    motion.addEventListener?.('change',showAll);
    return ()=>{observer.disconnect();motion.removeEventListener?.('change',showAll);targets.forEach(el=>el.classList.remove('reading-wait','reading-in'));};
  },[]);

  async function copy(){
    try {await navigator.clipboard.writeText(emailAddress);setCopied(true);}
    catch {const el=document.createElement('textarea');el.value=emailAddress;el.style.position='fixed';el.style.opacity=0;document.body.append(el);el.select();setCopied(document.execCommand('copy'));el.remove();}
    setTimeout(()=>setCopied(false),2000)
  }
  const anchors=['about','experience','projects','contact'];
  return <><a href="#main" className="skip">Skip to content</a>
    <header className="header"><div className="shell nav"><a className="brand" href="#top" aria-label="Home"><span className="mark">DV<span>.</span></span><span className="brand-text">VAN DANG</span></a>
      <nav aria-label="Main navigation">{t.nav.map((n,i)=><a href={'#'+anchors[i]} key={n}>{n}</a>)}</nav>
      <div className="language" aria-label="Language"><button aria-label="English" aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button><button aria-label="Tiếng Việt" aria-pressed={lang==='vi'} onClick={()=>setLang('vi')}>VI</button></div>
    </div></header>
    <main id="main"><section className="hero shell" id="top">
      <div className="hero-main"><div className="role"><span></span>{t.role}</div><p className="greeting">{t.greeting}</p><h1>{t.name}<span>.</span></h1><p className="pitch">{t.pitch}</p><p className="intro">{t.intro}</p></div>
      <aside className="focus-card"><div className="focus-head"><div className="monogram">ĐV<span>.</span></div><div><div className="focus-label">{t.side}</div><strong>BACKEND / JAVA</strong></div></div><FocusGroups t={t}/><p className="focus-note">{t.focusNote}</p><a className="textlink" href={github} target="_blank" rel="noreferrer"><Icon type="link" size={18}/>{t.profile}</a></aside>
    </section>
    <section className="section shell about" id="about"><div><SectionTitle label={t.aboutK} title={t.aboutH}/><p className="body-large">{t.aboutP}</p></div><div className="skills"><h3>{t.skillsH}</h3>{t.skillsGroups.map((g,i)=><div className="skill-group" key={g}><p>{g}</p><Tags items={t.skills[i]}/></div>)}</div></section>
    <section className="experience-wrap" id="experience"><div className="shell section experience"><SectionTitle label={t.expK} title={t.expH}/><article className="exp-card"><div className="company-logo">F<span>.</span></div><div><p className="company">{t.company}</p><h3>{t.position}</h3><p>{t.expP}</p><ul>{t.bullets.map(x=><li key={x}>{x}</li>)}</ul></div></article></div></section>
    <section className="section shell" id="projects"><SectionTitle label={t.projK} title={t.projH} sub={t.projP}/>
      <article className="project asm"><div className="project-content"><p className="eyebrow small">{t.asmK}</p><h3>{t.asmTitle}</h3><div className="story"><h4>{t.storyProblem}</h4><p>{t.asmP}</p><h4>{t.storyApproach}</h4><p>{t.asmDetail}</p></div><Tags items={t.asmTags}/></div><div className="diagram-block asm-visual"><div className="db-line"><div className="db-node"><div className="db-label"><b>Cassandra</b><small>{lang==='en'?'Source':'Nguồn'}</small></div><span className="db-icon"><Icon type="database" size={30}/></span></div><span className="connector" aria-hidden="true"><span className="transfer-track"><span className="transfer-beam"/></span></span><div className="db-node"><div className="db-label"><b>PostgreSQL</b><small>{lang==='en'?'Target':'Đích'}</small></div><span className="db-icon pg"><Icon type="database" size={30}/></span></div></div><div className="steps">{t.asmSteps.map((x,i)=><div key={x}><span className="step-index">{i+1}</span>{x}</div>)}</div><div className="story-lesson"><p className="eyebrow small">{t.storyLesson}</p><p>{t.asmOutcome}</p></div></div></article>
      <article className="project resort"><div className="project-content"><p className="eyebrow small">{t.resortK}</p><h3>{t.resortTitle}</h3><div className="story"><h4>{t.storyProblem}</h4><p>{t.resortP}</p><h4>{t.storyApproach}</h4><p>{t.architectureNotes}</p></div><Tags items={t.resortTags}/></div><div className="case"><ArchitectureDiagram lang={lang}/><BookingSimulation lang={lang}/><p className="eyebrow small">{t.caseK}</p><h4>{t.caseTitle}</h4><p>{t.caseProblem}</p><div className="flow">{t.flow.map((x,i)=><div className="flow-card" key={x}><Icon type={['boxes','shield','check'][i]} size={20}/><strong>{x}</strong><span>{t.flowSub[i]}</span></div>)}</div><div className="result"><div className="result-icon"><Icon type="check"/></div><div><p className="eyebrow mini">{t.resultK}</p><h5>{t.resultH}</h5><p>{t.resultP}</p><small>{t.testScope}</small></div></div><Metrics lang={lang}/></div></article>
    </section>
    <section id="contact" className="contact"><div className="shell contact-inner"><div><p className="eyebrow">{t.contactK}</p><h2>{t.contactH}</h2><p>{t.contactP}</p></div><div className="contact-actions"><a className="btn contact-primary" href={'mailto:'+emailAddress}><Icon type="mail" size={19}/>{t.email}</a><button className="btn contact-secondary" onClick={copy}><Icon type={copied?'check':'copy'} size={18}/>{copied?t.copied:t.copy}</button><a className="contact-link" href={github} target="_blank" rel="noreferrer">GitHub · dinhvan-dev</a><span className="cv-status">{t.cv}</span><span role="status" className="sr-only">{copied?t.copied:''}</span></div></div></section>
  </main><footer className="shell footer"><span>© 2026 Đặng Đình Văn</span><span>{t.footer}</span><a href="#top">{t.top}</a></footer></>
}
createRoot(document.getElementById('root')).render(<App/>);
