// Illustrative product screens, drawn in HTML so they stay sharp and light.
// Sample names and numbers here are illustrative, not real data.

const phone = (inner, bg) => `<div class="phone" aria-hidden="true"><div class="scr" style="background:${bg}">${inner}</div></div>`;
const browser = (url, inner) => `<div class="browser" aria-hidden="true"><div class="bar"><i></i><i></i><i></i><span>${url}</span></div>${inner}</div>`;

const ilmuhub = () => phone(`
  <div style="background:#0E4641;color:#FDF7F0;padding:16px 14px 14px">
    <div style="font:600 15px var(--head)">IlmuHub</div>
    <div style="opacity:.8;font-size:11px">Johor Bahru</div>
    <div style="margin-top:12px;display:flex;justify-content:space-between;background:rgba(255,255,255,.12);border-radius:10px;padding:8px 10px">
      <span>Next prayer: Asar</span><b>4:31 pm</b></div>
  </div>
  <div style="padding:12px 12px 0;color:#0E4641;font:600 12px var(--head)">Kuliah tonight</div>
  ${[["8:15 pm","Tafsir Surah Al-Kahf","Masjid Al-Falah","Ustaz Hakim"],["8:30 pm","Fiqh solat harian","Surau Ar-Rahman","Ustazah Aminah"],["9:00 pm","Sirah Nabawiyah","Masjid An-Nur","Ustaz Faris"]].map(([t,ti,m,s])=>`
  <div style="margin:8px 12px 0;background:#fff;border-radius:12px;padding:9px 10px;display:flex;gap:10px;box-shadow:0 1px 0 #E9DFD2">
    <div style="font:600 12px var(--head);color:#0E4641;white-space:nowrap">${t}</div>
    <div style="color:#2B3A38"><div style="font-weight:600">${ti}</div><div style="font-size:11px;color:#6A7774">${m} · ${s}</div></div>
  </div>`).join("")}
  <div style="margin:auto 12px 12px;display:flex;justify-content:space-around;padding-top:10px;border-top:1px solid #E9DFD2;color:#6A7774;font-size:10px">
    <span style="color:#0E4641;font-weight:600">Kuliah</span><span>Masjid</span><span>Qibla</span><span>Saved</span></div>`, "#FDF7F0");

const sewatrack = () => browser("sewatrack.app/owner", `
  <div style="padding:12px 14px">
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font:600 13px var(--head);color:#1B4080">SewaTrack</b><span style="color:#6B778A">December</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0">
      ${[["Collected","RM 4,850","#16707A"],["To approve","2 receipts","#C4513A"],["Arrears","RM 1,200","#1B4080"]].map(([l,v,c])=>`<div style="background:#F4F6F9;border-radius:8px;padding:7px"><div style="color:#6B778A;font-size:9.5px">${l}</div><b style="color:${c};font-size:12px;white-space:nowrap">${v}</b></div>`).join("")}
    </div>
    ${[["Rumah A-12","Paid","#E2EFEF","#16707A"],["Kedai 3","Awaiting approval","#FBE6E0","#C4513A"],["Rumah B-4","Paid","#E2EFEF","#16707A"],["Rumah C-7","RM 600 due","#E4EBF7","#1B4080"]].map(([u,s,bg,c])=>`<div style="display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid #EEF1F5"><span>${u}</span><span style="background:${bg};color:${c};border-radius:99px;padding:1px 8px;font-weight:600;font-size:10px">${s}</span></div>`).join("")}
  </div>`);

const emarstay = () => browser("sky28-sireh.vercel.app", `
  <div style="height:78px;background:linear-gradient(160deg,#7FB7C9,#1F8A93 55%,#0E4641);display:flex;align-items:flex-end;padding:10px 12px;color:#fff;font:600 13px var(--head)">Sky28 @ Sireh</div>
  <div style="padding:10px 12px">
    <div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>January</b><span style="color:#6B778A">2 guests</span></div>
    <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center;font-size:9.5px">
      ${Array.from({length:21},(_,i)=>{const booked=[3,4,5,11,12,17].includes(i);const pick=i===8||i===9;return `<span style="padding:3px 0;border-radius:4px;${booked?"background:#EEF1F5;color:#A3ACB9;text-decoration:line-through":pick?"background:#1F8A93;color:#fff":""}">${i+1}</span>`}).join("")}
    </div>
    <div style="margin-top:9px;background:#0C1B33;color:#fff;border-radius:8px;padding:7px;text-align:center;font-weight:600">Book 2 nights</div>
  </div>`);

const darkpace = () => phone(`
  <div style="padding:16px 14px;color:#E9E4FF;display:flex;flex-direction:column;gap:12px;height:100%;background:radial-gradient(120% 60% at 50% 0%,#3B2A6B,#121633 70%)">
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font:700 13px var(--head);letter-spacing:.06em;color:#E8C46A">DARKPACE</b><span style="border:1px solid #E8C46A;color:#E8C46A;border-radius:6px;padding:1px 7px;font-weight:700">C</span></div>
    <div><div style="display:flex;justify-content:space-between;font-size:11px"><span>Level 24</span><span>7,240 / 9,000 XP</span></div>
      <div style="height:7px;border-radius:9px;background:#2A2F55;margin-top:5px"><div style="width:80%;height:100%;border-radius:9px;background:linear-gradient(90deg,#8B6CF0,#E8C46A)"></div></div></div>
    <div style="background:rgba(255,255,255,.06);border:1px solid rgba(232,196,106,.35);border-radius:12px;padding:12px">
      <div style="font-size:11px;opacity:.75">Today's run</div><div style="font:700 26px var(--head);color:#fff">5.2 km</div><div style="color:#E8C46A;font-weight:600">+520 XP</div></div>
    <div style="background:rgba(255,255,255,.06);border-radius:12px;padding:12px"><div style="font-size:11px;opacity:.75">Solo dungeon</div><b style="color:#fff">Floor 37 of 1,000</b></div>
    <div style="margin-top:auto;background:#E8C46A;color:#121633;border-radius:10px;text-align:center;padding:9px;font-weight:700">Start run</div>
  </div>`, "#121633");

const playoff = () => phone(`
  <div style="background:#16707A;color:#fff;padding:16px 14px 12px"><div style="font-size:11px;opacity:.8">Pickleball · Doubles</div><div style="font:600 15px var(--head)">Family Cup</div></div>
  <div style="padding:10px 12px;display:grid;gap:8px;color:#0C1B33">
    <div style="font:600 11px var(--head);color:#6B778A">Semi-finals</div>
    ${[["Court 1","Aiman / Sara","11","Hadi / Nur","7"],["Court 2","Irfan / Mia","9","Danial / Alya","11"]].map(([c,a,sa,b,sb])=>`
    <div style="background:#fff;border-radius:10px;padding:8px 10px;box-shadow:0 1px 0 #DCE1E6">
      <div style="font-size:10px;color:#16707A;font-weight:600;margin-bottom:3px">${c}</div>
      <div style="display:flex;justify-content:space-between;${+sa>+sb?"font-weight:700":""}"><span>${a}</span><span>${sa}</span></div>
      <div style="display:flex;justify-content:space-between;${+sb>+sa?"font-weight:700":""}"><span>${b}</span><span>${sb}</span></div></div>`).join("")}
    <div style="font:600 11px var(--head);color:#6B778A;margin-top:4px">Final</div>
    <div style="background:#fff;border:1.5px dashed #9CC9CD;border-radius:10px;padding:10px;text-align:center;color:#6B778A">Aiman / Sara vs Danial / Alya<br><span style="font-size:10px">Court 1 · 9:40 pm</span></div>
    <div style="display:flex;gap:8px;align-items:center;margin-top:2px;background:#E2EFEF;border-radius:10px;padding:8px">
      <div style="width:30px;height:30px;background:repeating-conic-gradient(#0C1B33 0 25%,#fff 0 50%) 0 0/8px 8px;border-radius:3px"></div><span style="font-size:11px">Share results with players</span></div>
  </div>`, "#F4F6F9");

const vte = () => phone(`
  <div style="background:#1B4080;color:#fff;padding:16px 14px 12px"><div style="font-size:11px;opacity:.8">Risk score</div><div style="font:600 15px var(--head)">Padua prediction score</div></div>
  <div style="padding:8px 12px;color:#0C1B33;display:grid;gap:0">
    ${[["Active cancer","3",1],["Previous VTE","3",0],["Reduced mobility","3",0],["Age 70 or over","1",1],["Acute infection","1",0],["Obesity (BMI 30+)","1",0]].map(([f,p,on])=>`
    <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid #EEF1F5">
      <span>${f} <span style="color:#6B778A">+${p}</span></span>
      <span style="width:28px;height:16px;border-radius:9px;background:${on?"#1F8A93":"#D7DCE3"};position:relative"><span style="position:absolute;top:2px;${on?"right:2px":"left:2px"};width:12px;height:12px;border-radius:50%;background:#fff"></span></span></div>`).join("")}
  </div>
  <div style="margin:auto 12px 12px;background:#FBE6E0;border-radius:12px;padding:10px;color:#8A3524">
    <div style="font-size:11px">Total</div><div style="font:700 22px var(--head)">4 <span style="font-size:13px">High risk</span></div></div>`, "#fff");

const shipahead = () => phone(`
  <div style="height:100%;display:flex;flex-direction:column;background:linear-gradient(#8ED3F2,#BEE7F7 45%,#7CC57A 45%,#4FA25C)">
    <div style="display:flex;justify-content:space-between;padding:12px 12px 0;font-weight:700;color:#0C1B33"><span>Volcano Isle</span><span>1:42</span></div>
    <div style="display:flex;gap:4px;padding:4px 12px">${[1,1,0].map(f=>`<span style="width:16px;height:20px;border-radius:3px;background:${f?"#EE7A5F":"rgba(255,255,255,.5)"};border:1.5px solid #0C1B33"></span>`).join("")}<span style="margin-left:6px;font-size:11px;color:#0C1B33;font-weight:600">2 of 3 fuel cans</span></div>
    <div style="margin:auto 10px 12px;background:#fff;border-radius:14px;padding:12px;color:#0C1B33;box-shadow:0 6px 0 rgba(12,27,51,.15)">
      <div style="font-size:11px;color:#6B778A">Maths</div><div style="font:700 20px var(--head);margin:2px 0 10px">7 × 8 = ?</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-weight:700">${["54","56","63","48"].map((o,i)=>`<span style="text-align:center;padding:7px;border-radius:9px;background:${i===1?"#16707A":"#F1F4F7"};color:${i===1?"#fff":"#0C1B33"}">${o}</span>`).join("")}</div>
    </div>
  </div>`, "#BEE7F7");

export const mockups = { ilmuhub, sewatrack, emarstay, darkpace, playoff, vte, shipahead };
