"use client";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type Review = { id:number; name:string; rating:number; comment:string; created_at:string };

const projects = [
  ["01","line-botnoi-ai","A LINE Official Account chatbot powered by Gemini AI, with a live dashboard and local ngrok workflow.",["JavaScript","Node.js","Gemini API"],"AI chatbot","https://github.com/lilsunnoi/line-botnoi-ai"],
  ["02","page-counter-pro","A tea shop POS and management dashboard with real-time sales, PDF export, staff roles, and dark mode.",["Laravel","Blade","JavaScript"],"1 star","https://github.com/lilsunnoi/page-counter-pro"],
  ["03","88823665-camp-66","An HTML form workshop covering personal details, dates, file uploads, selections, and consent fields.",["HTML","Forms","Workshop"],"course project","https://github.com/lilsunnoi/88823665-camp-66"],
  ["04","multiple-table","A multiplication-table learning repository created as a small programming exercise.",["Learning","Math","Exercise"],"repository","https://github.com/lilsunnoi/multiple-table"]
] as const;
const skills = [["Java",8],["C#",8],["HTML",9],["CSS",9],["JavaScript",8],["PHP",7]] as const;
const projectThai = [
  "แชตบอตสำหรับ LINE Official Account ที่ใช้ Gemini AI พร้อมแดชบอร์ดแบบเรียลไทม์และขั้นตอนเชื่อมต่อผ่าน ngrok",
  "ระบบ POS และแดชบอร์ดจัดการร้านชา พร้อมยอดขายแบบเรียลไทม์ ส่งออก PDF จัดการสิทธิ์พนักงาน และโหมดมืด",
  "แบบฝึกหัดฟอร์ม HTML สำหรับข้อมูลส่วนบุคคล วันที่ อัปโหลดไฟล์ ตัวเลือก และช่องยินยอมให้เก็บข้อมูล",
  "Repository แบบฝึกหัดตารางสูตรคูณสำหรับฝึกพื้นฐานการเขียนโปรแกรม"
] as const;

function Prompt({cmd}:{cmd:string}) { return <div className="prompt"><b>thanusin@portfolio</b><span>:</span><i>~</i><em>$</em><span>{cmd}</span></div> }

export default function Home(){
 const [copied,setCopied]=useState(false); const [lang,setLang]=useState<"en"|"th">("en"); const th=lang==="th"; const email="lolofwhat@gmail.com";
 const [reviews,setReviews]=useState<Review[]>([]); const [reviewCount,setReviewCount]=useState(0); const [average,setAverage]=useState(0);
 const [rating,setRating]=useState(5); const [reviewName,setReviewName]=useState(""); const [comment,setComment]=useState(""); const [reviewStatus,setReviewStatus]=useState(""); const [sending,setSending]=useState(false);
 async function copy(){await navigator.clipboard.writeText(email);setCopied(true);setTimeout(()=>setCopied(false),1600)}
 async function loadReviews(){try{const response=await fetch("/api/reviews",{cache:"no-store"});if(!response.ok)return;const data=await response.json();setReviews(data.reviews??[]);setReviewCount(data.count??0);setAverage(data.average??0)}catch{}}
 useEffect(()=>{void loadReviews()},[]);
 async function submitReview(event:FormEvent<HTMLFormElement>){event.preventDefault();setSending(true);setReviewStatus("");try{const response=await fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:reviewName,rating,comment,website:""})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Unable to save review");setReviewName("");setComment("");setRating(5);setReviewStatus(th?"บันทึกรีวิวแล้ว ขอบคุณครับ!":"REVIEW SAVED. THANK YOU!");await loadReviews()}catch(error){setReviewStatus(error instanceof Error?error.message:"Unable to save review")}finally{setSending(false)}}
 return <main className="shell"><div className="glow g1"/><div className="glow g2"/><div className="terminal">
  <header><div className="dots"><i/><i/><i/></div><span>thanusin@portfolio: ~</span><small>● SECURE</small></header>
  <nav aria-label={th?"เมนูหลัก":"Primary navigation"}><a href="#home">~/home</a><a href="#about">~/about</a><a href="#projects">~/projects</a><a href="#stack">~/stack</a><a href="#reviews">~/reviews</a><a href="#contact">~/contact</a><button type="button" className="lang-toggle" onClick={()=>setLang(th?"en":"th")} aria-label={th?"Switch to English":"เปลี่ยนเป็นภาษาไทย"} aria-pressed={th}>[ {th?"EN":"TH"} ]</button></nav>
  <div className="body">
   <section id="home" className="hero"><Prompt cmd="whoami"/><div className="indent"><p className="eyebrow">{th?"สวัสดี นี่คือ":"HELLO, WORLD. I'M"}</p><h1 data-text="THANUSIN LEENARAT">THANUSIN LEENARAT</h1><p className="role"><b>&gt;</b> {th?"นักทดสอบซอฟต์แวร์":"SOFTWARE TESTER"} <i className="cursor"/></p><p className="intro">{th?"ผมทดสอบซอฟต์แวร์อย่างละเอียด ค้นหาความเสี่ยงตั้งแต่เนิ่น ๆ และช่วยให้ทีมส่งมอบประสบการณ์ที่เชื่อถือได้":"I test software with precision, uncover risks early, and help teams ship reliable experiences."}</p><div className="actions"><a className="btn primary" href="#projects">{th?"[ ดูผลงาน ]":"[ VIEW PROJECTS ]"}</a><a className="btn" href="#contact">{th?"[ ติดต่อพูดคุย ]":"[ START A CONVERSATION ]"}</a><a className="btn resume-btn" href="/Thanusin-Leenarat-Resume.pdf" download>{th?"[ ดาวน์โหลดเรซูเม่.PDF ]":"[ DOWNLOAD_RESUME.PDF ]"}</a></div></div></section>
   <section id="about"><Prompt cmd="neofetch --profile"/><div className="identity indent"><div className="avatar"><div className="avatar-sprite portrait-ascii" aria-label="ASCII portrait generated from the supplied character image"><pre aria-hidden="true">{` .:-=:                 ....-++-.
   ..       . ...          .::..
         .+#=*#+%=*+:         .:
   .    ..-+==##+=*%#-
   .:   :==::.-:==---=-.
    -=        ..   .---=-:
      .+***+=:::...:=+*+=..  :::
      :@@@@@#- .-+##*+====..-+-
       +##@@%-.*%%@@@@@@#*+.
        +*+#%###%%%%#*+**%=.
         -*#%%%%%%%****+%%+.
          .=*#####*+=-:.=%%*:
..         .:+*=::::-----=*%%-.
  :. ..      :-=**=+++=-=#@%##+:
   :: .-:   .-#*=:-+++***%%%*=-:
-   .-. :-:.:+*:.+%%%#+--#%%*=--`}</pre></div><div className="palette"><i/><i/><i/><i/><i/></div></div><dl>{[["USER","thanusin.leenarat"],["OS","humanOS 29.4 LTS"],["ROLE",th?"นักทดสอบซอฟต์แวร์":"software tester"],["STACK","java · c# · web"],["EDITOR","test tools + code"],["UPTIME",th?"มุ่งเน้นคุณภาพซอฟต์แวร์":"focused on software quality"],["LOCATION",th?"ประเทศไทย / UTC+7":"Thailand / UTC+7"],["STATUS",th?"● พร้อมทดสอบและพัฒนา":"● ready to test and improve"]].map(x=><div key={x[0]}><dt>{x[0]}</dt><dd>{x[1]}</dd></div>)}</dl></div></section>
   <section id="projects"><Prompt cmd="ls -la ~/projects/featured"/><div className="listing indent"><span>{th?"ทั้งหมด 4":"total 4"}</span><span>{th?"drwxr-xr-x · ส่งมอบอย่างมีคุณภาพ":"drwxr-xr-x · shipped with intent"}</span></div><div className="grid indent">{projects.map((p,index)=><article key={p[1]}><div className="top"><span>drwxr-xr-x</span><b>{p[0]}</b></div><h2>./{p[1]}</h2><p>{th?projectThai[index]:p[2]}</p><div className="tags">{p[3].map(t=><span key={t}>{t}</span>)}</div><div className="cardfoot"><em>◆ {p[4]}</em><span><a href={p[5]} target="_blank" rel="noreferrer">src ↗</a></span></div></article>)}</div></section>
   <section id="stack"><Prompt cmd="cat ~/stack.txt"/><div className="stack indent"><div className="stackhead"><span>{th?"ทักษะ":"SKILL"}</span><span>{th?"ความชำนาญ":"PROFICIENCY"}</span><span>{th?"ระดับ":"LVL"}</span></div>{skills.map(([name,n])=><div className="skill" key={name}><span>{name}</span><b aria-label={`${name}: ${n} out of 10`}>{"█".repeat(n)}<i>{"░".repeat(10-n)}</i></b><span>{n}/10</span></div>)}<p>{th?"// กำลังทดสอบ: เว็บแอป REST API และระบบอัตโนมัติ":"// Currently testing: web apps, REST APIs & automation pipelines."}</p></div></section>
   <section id="reviews"><Prompt cmd="./reviews --rate-portfolio"/><div className="reviews indent">
    <div className="review-summary"><div><p className="eyebrow">{th?"เสียงตอบรับ":"VISITOR FEEDBACK"}</p><h2>{reviewCount?average.toFixed(1):"--"}<small>/5</small></h2><div className="summary-stars" aria-label={`${average.toFixed(1)} out of 5 stars`}>{[1,2,3,4,5].map(star=><span className={star<=Math.round(average)?"active":""} key={star}>★</span>)}</div><p>{reviewCount} {th?"รีวิว":"reviews"}</p></div></div>
    <form className="review-form" onSubmit={submitReview}><p className="eyebrow">{th?"เขียนรีวิว":"WRITE A REVIEW"}</p><div className="rating-input" role="group" aria-label="Rating from 1 to 5 stars">{[1,2,3,4,5].map(star=><button type="button" key={star} className={star<=rating?"active":""} onClick={()=>setRating(star)} aria-label={`${star} star${star>1?"s":""}`} aria-pressed={star===rating}>★</button>)}</div><label><span>{th?"ชื่อ":"NAME"}</span><input value={reviewName} onChange={event=>setReviewName(event.target.value)} minLength={2} maxLength={40} required placeholder={th?"ชื่อของคุณ":"your name"}/></label><label><span>{th?"ข้อความรีวิว (ไม่บังคับ)":"REVIEW (OPTIONAL)"}</span><textarea value={comment} onChange={event=>setComment(event.target.value)} maxLength={300} placeholder={th?"เขียนเพิ่มเติมได้ หรือเว้นว่างไว้":"Add a comment or leave this blank"}/></label><input className="review-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/><button className="review-submit" type="submit" disabled={sending}>{sending?(th?"กำลังส่ง...":"SENDING..."):(th?"[ ส่งรีวิว ]":"[ SUBMIT REVIEW ]")}</button>{reviewStatus&&<p className="review-status" role="status">{reviewStatus}</p>}</form>
    <div className="review-list"><p className="eyebrow">{th?"รีวิวล่าสุด":"LATEST REVIEWS"}</p>{reviews.length?reviews.map(review=><article key={review.id}><div><b>{review.name}</b><span>{"★".repeat(review.rating)}<i>{"☆".repeat(5-review.rating)}</i></span></div>{review.comment&&<p>{review.comment}</p>}<time dateTime={review.created_at}>{new Date(`${review.created_at}Z`).toLocaleDateString(th?"th-TH":"en-US",{year:"numeric",month:"short",day:"numeric"})}</time></article>):<p className="review-empty">{th?"ยังไม่มีรีวิว — เป็นคนแรกได้เลย":"No reviews yet — be the first."}</p>}</div>
   </div></section>
   <section id="contact"><Prompt cmd="./contact --open-channel"/><div className="contact indent"><div><p className="eyebrow">{th?"พร้อมเชื่อมต่อ":"CONNECTION READY"}</p><h2>{th?<>มาสร้างสิ่งที่<br/><em>มีชีวิต</em>ไปด้วยกัน</>:<>Let's build something<br/>that feels <em>alive.</em></>}</h2></div><div className="contactbox"><small>{th?"ส่งข้อความ:":"Send a packet:"}</small><button onClick={copy} aria-label="Copy email"><span>$ mail -s &quot;hello&quot; {email}</span><b>{copied?(th?"คัดลอกแล้ว!":"COPIED!"):(th?"คัดลอก":"COPY")}</b></button><a className="contact-resume" href="/Thanusin-Leenarat-Resume.pdf" download>{th?"[ ดาวน์โหลดเรซูเม่.PDF ↓ ]":"[ DOWNLOAD_RESUME.PDF ↓ ]"}</a><div className="social"><a href="https://github.com/lilsunnoi?tab=repositories" target="_blank" rel="noreferrer">[ GitHub ↗ ]</a><a href="https://www.instagram.com/lil.sunnoi" target="_blank" rel="noreferrer" aria-label="Instagram: lil.sunnoi"><b aria-hidden="true">[ @ ]</b> Instagram ↗</a><a href="https://www.facebook.com/sun.sunn.368389" target="_blank" rel="noreferrer" aria-label="Facebook: sun.sunn.368389"><b aria-hidden="true">[ f ]</b> Facebook ↗</a></div></div></div></section>
   <footer><span>© 2026 THANUSIN LEENARAT</span><span>{th?"สร้างด้วยคาเฟอีน + ความอยากรู้อยากเห็น":"BUILT WITH CAFFEINE + CURIOSITY"}</span><span>STATUS: ● ONLINE</span></footer>
  </div></div></main>
}
