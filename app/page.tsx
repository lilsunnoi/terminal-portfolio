"use client";
import { useState } from "react";

const projects = [
  ["01","signal/noise","A real-time observability console that turns dense telemetry into calm, actionable signals.",["Next.js","TypeScript","WebSockets"],"live · 99.99%"],
  ["02","relay.sh","A privacy-first webhook relay with instant inspection, replay, and shareable local tunnels.",["Go","Redis","Docker"],"2.4k stars"],
  ["03","vector-01","A tiny generative graphics engine for expressive, code-native brand systems.",["Rust","WASM","Canvas"],"experimental"],
  ["04","fieldnotes","An offline notebook for developers who think best in plain text, links, and quick commands.",["React","SQLite","Tauri"],"v1.8.0"]
] as const;
const skills = [["Java",8],["C#",8],["HTML",9],["CSS",9],["JavaScript",8],["PHP",7]] as const;

function Prompt({cmd}:{cmd:string}) { return <div className="prompt"><b>thanusin@portfolio</b><span>:</span><i>~</i><em>$</em><span>{cmd}</span></div> }

export default function Home(){
 const [copied,setCopied]=useState(false); const email="lolofwhat@gmail.com";
 async function copy(){await navigator.clipboard.writeText(email);setCopied(true);setTimeout(()=>setCopied(false),1600)}
 return <main className="shell"><div className="glow g1"/><div className="glow g2"/><div className="terminal">
  <header><div className="dots"><i/><i/><i/></div><span>thanusin@portfolio: ~</span><small>● SECURE</small></header>
  <nav aria-label="Primary navigation"><a href="#home">~/home</a><a href="#about">~/about</a><a href="#projects">~/projects</a><a href="#stack">~/stack</a><a href="#contact">~/contact</a></nav>
  <div className="body">
   <section id="home" className="hero"><Prompt cmd="whoami"/><div className="indent"><p className="eyebrow">HELLO, WORLD. I'M</p><h1 data-text="THANUSIN LEENARAT">THANUSIN LEENARAT</h1><p className="role"><b>&gt;</b> SOFTWARE TESTER <i className="cursor"/></p><p className="intro">I test software with precision, uncover risks early, and help teams ship reliable experiences.</p><div className="actions"><a className="btn primary" href="#projects">[ VIEW PROJECTS ]</a><a className="btn" href="#contact">[ START A CONVERSATION ]</a></div></div></section>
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
-   .-. :-:.:+*:.+%%%#+--#%%*=--`}</pre></div><div className="palette"><i/><i/><i/><i/><i/></div></div><dl>{[["USER","thanusin.leenarat"],["OS","humanOS 29.4 LTS"],["ROLE","software tester"],["STACK","java · c# · web"],["EDITOR","test tools + code"],["UPTIME","focused on software quality"],["LOCATION","Thailand / UTC+7"],["STATUS","● ready to test and improve"]].map(x=><div key={x[0]}><dt>{x[0]}</dt><dd>{x[1]}</dd></div>)}</dl></div></section>
   <section id="projects"><Prompt cmd="ls -la ~/projects/featured"/><div className="listing indent"><span>total 4</span><span>drwxr-xr-x · shipped with intent</span></div><div className="grid indent">{projects.map(p=><article key={p[1]}><div className="top"><span>drwxr-xr-x</span><b>{p[0]}</b></div><h2>./{p[1]}</h2><p>{p[2]}</p><div className="tags">{p[3].map(t=><span key={t}>{t}</span>)}</div><div className="cardfoot"><em>◆ {p[4]}</em><span><a href="https://example.com" target="_blank" rel="noreferrer">live ↗</a><a href="https://github.com/lilsunnoi?tab=repositories" target="_blank" rel="noreferrer">src ↗</a></span></div></article>)}</div></section>
   <section id="stack"><Prompt cmd="cat ~/stack.txt"/><div className="stack indent"><div className="stackhead"><span>SKILL</span><span>PROFICIENCY</span><span>LVL</span></div>{skills.map(([name,n])=><div className="skill" key={name}><span>{name}</span><b aria-label={`${name}: ${n} out of 10`}>{"█".repeat(n)}<i>{"░".repeat(10-n)}</i></b><span>{n}/10</span></div>)}<p>// Currently compiling: distributed systems, shaders &amp; better coffee.</p></div></section>
   <section id="contact"><Prompt cmd="./contact --open-channel"/><div className="contact indent"><div><p className="eyebrow">CONNECTION READY</p><h2>Let's build something<br/>that feels <em>alive.</em></h2></div><div className="contactbox"><small>Send a packet:</small><button onClick={copy} aria-label="Copy email"><span>$ mail -s &quot;hello&quot; {email}</span><b>{copied?"COPIED!":"COPY"}</b></button><div className="social"><a href="https://github.com/lilsunnoi?tab=repositories" target="_blank" rel="noreferrer">[ GitHub ↗ ]</a><a href="https://www.instagram.com/lil.sunnoi" target="_blank" rel="noreferrer" aria-label="Instagram: lil.sunnoi"><b aria-hidden="true">[ @ ]</b> Instagram ↗</a><a href="https://www.facebook.com/sun.sunn.368389" target="_blank" rel="noreferrer" aria-label="Facebook: sun.sunn.368389"><b aria-hidden="true">[ f ]</b> Facebook ↗</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">[ LinkedIn ↗ ]</a><a href="https://x.com" target="_blank" rel="noreferrer">[ X ↗ ]</a></div></div></div></section>
   <footer><span>© 2026 THANUSIN LEENARAT</span><span>BUILT WITH CAFFEINE + CURIOSITY</span><span>STATUS: ● ONLINE</span></footer>
  </div></div></main>
}
