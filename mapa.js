/* ---------- 1. ROOMS: [code, name, x, y, w, h, type] ---------- */
const ROOMS = [
 // Maria Ofelia A. Redono Building
 ["MOR-205","Library 1",115,130,148,70,"class"],
 ["MOR-204","Library 1",264,130,135,70,"class"],
 ["MOR-203","Library 1",400,130,140,70,"class"],
 ["MOR-202","RDE and GAD Office",541,130,114,70,"office"],
 ["MOR-201","Library Discussion Room",656,130,150,70,"class"],
 ["CR-1","Comfort Rooms",115,203,150,28,"cr"],
 ["MOR-105","Classroom",115,232,148,70,"class"],
 ["MOR-104A","Sports Science Office",265,232,72,70,"office"],
 ["MOR-104","SWCD Office",339,232,92,70,"office"],
 ["MOR-103","Classroom",432,232,116,70,"class"],
 ["MOR-102","Guidance, Admission and Testing Center",550,232,136,70,"office"],
 ["MOR-101","Mock Room",688,232,118,70,"class"],
 ["CR-2","Comfort Rooms",115,305,150,28,"cr"],
 // Sergio Osmeña Sr. Building
 ["SOS-103","Classroom",115,358,150,68,"class"],
 ["SOS-102","Classroom",267,358,150,68,"class"],
 ["SOS-101","Classroom",418,358,150,68,"class"],
 // Manuel A. Roxas Building
 ["MR-101","Classroom",674,370,133,60,"class"],
 ["MR-102","Classroom",809,370,125,60,"class"],
 ["MR-103","Classroom",937,370,125,60,"class"],
 ["MR-104","Classroom",1064,370,133,60,"class"],
 // Admin / Emilio F. Aguinaldo Building
 ["SSG","SSG Office",100,452,66,38,"office"],
 ["GEN","Generator Set",72,495,128,24,"plain"],
 ["AD-104","BEED Faculty",75,520,113,100,"office"],
 ["AD-103","Medical and Dental Clinic",75,622,113,55,"office"],
 ["AD-102","Admin Office",75,679,113,46,"office"],
 ["AD-101","Cashier's Office",75,727,113,50,"office"],
 ["EA-102","Institutional Quality Assurance (IQA) Office",225,518,178,62,"office"],
 ["EA-101","Registrar's Office",405,518,160,62,"office"],
 ["NOOK","Student Nook",566,518,105,62,"plain"],
 // Pamfilo M. Lacson Building
 ["PL-101","BSCA and FM Faculty Room",676,518,135,60,"office"],
 ["PL-102","OH Faculty",814,518,120,60,"office"],
 ["PL-103","Supply and Publication",936,518,76,60,"office"],
 ["PL-104","SKS Office",1014,518,98,60,"office"],
 ["PWD-CR","PWD CR",1143,480,38,48,"cr"],
 ["CR-3","Comfort Rooms",1160,527,138,50,"cr"],
 // Science / Computer labs
 ["EQ-102","Science Lab",676,615,205,95,"class"],
 ["EQ-101","Mts/Computer Laboratory 2",883,615,213,95,"class"],
 ["STAFF","Staff House",1148,615,150,95,"plain"],
 ["MKT","Marketing Center",1337,695,78,70,"office"],
 // Others
 ["STAGE","Stage",75,780,120,115,"plain"],
 ["GYM","Gymnasium",207,772,520,150,"plain"],
 // Jose P. Laurel Building
 ["JL-101","Computer Laboratory 1",970,790,238,100,"class"],
 ["JL-102","Computer Laboratory 3",1212,790,120,100,"class"],
 ["BSIT","BSIT Faculty",1336,790,78,100,"office"],
 ["STOCK","Stock Room",1045,898,50,25,"plain"]
];

/* ---------- 2. SCHEDULES (EDIT THESE) ----------
   Format: "ROOM-CODE": [ ["Day","Time","Subject / Activity"], ... ]
   Rooms not listed here fall back to the DEFAULTS below. */
const SCHEDULES = {
 "EA-101":[["Mon–Fri","7:00 AM – 8:30 PM","Registrar services"],["Mon–Fri","1:00 PM – 5:00 PM","Registrar services"]],
 "AD-101":[["Mon–Fri","8:00 AM – 12:00 PM","Cashier open"],["Mon–Fri","1:00 PM – 4:30 PM","Cashier open"]],
 "EQ-101":[["Mon","8:00 – 11:00 AM","IT 101 – Intro to Computing"],["Wed","1:00 – 4:00 PM","IT 205 – Networking"],["Fri","9:00 – 12:00 PM","IT 110 – Programming"]],
 "JL-101":[["Tue","8:00 – 11:00 AM","BSIT 2A – Web Development"],["Thu","1:00 – 4:00 PM","BSIT 3B – Database"]]
};
const DEFAULTS = {
 class:[["Mon","8:00 – 10:00 AM","Subject / Section (edit me)"],["Tue","10:00 AM – 12:00 PM","Subject / Section (edit me)"],["Wed","1:00 – 3:00 PM","Subject / Section (edit me)"],["Thu","3:00 – 5:00 PM","Subject / Section (edit me)"]],
 office:[["Mon–Fri","8:00 AM – 12:00 PM","Office hours"],["Mon–Fri","1:00 PM – 5:00 PM","Office hours"]],
 cr:[["Daily","All day","Open to all"]],
 plain:[["—","—","No schedule available"]]
};

/* ---------- 3. RENDER MAP ---------- */
const NS="http://www.w3.org/2000/svg", svg=document.getElementById("map");
const el=(t,a={},txt)=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);if(txt)n.textContent=txt;return n};

// building labels
[["MARIA OFELIA A. REDONO BUILDING (1st Floor)",535,222],["SERGIO OSMEÑA, SR. BUILDING",240,350],
 ["MANUEL A. ROXAS BUILDING",877,360],["EMILIO F. AGUINALDO BUILDING",385,510],
 ["PAMFILO M. LACSON BUILDING",900,505],["JOSE P. LAUREL BUILDING",1180,912]]
 .forEach(([t,x,y])=>{const b=el("text",{x,y,class:"bldg","text-anchor":"middle"},t);svg.appendChild(b)});

// road labels
svg.appendChild(el("text",{x:450,y:985,"text-anchor":"middle","font-size":26,"font-weight":800,fill:"currentColor"},"JOPSON GROUND"));
svg.appendChild(el("text",{x:1145,y:985,"text-anchor":"middle","font-size":26,"font-weight":800,fill:"currentColor"},"JOPSON GROUND"));
svg.appendChild(el("line",{x1:20,y1:945,x2:1430,y2:945,stroke:"#888","stroke-dasharray":"18 10","stroke-width":2}));
svg.appendChild(el("text",{x:920,y:888,"font-size":12,"font-weight":700,fill:"currentColor"},"Main Gate"));

// rooms
const nodes={};
ROOMS.forEach(([code,name,x,y,w,h,type])=>{
  const g=el("g",{class:"room"+(type==="plain"?" plain":""),"data-code":code});
  g.appendChild(el("rect",{x,y,width:w,height:h,rx:3}));
  const words=name.length>16?wrap(name,Math.max(12,Math.floor(w/6.5))):[name];
  const lines=[...words,...(type==="plain"?[]:[code])];
  const startY=y+h/2-(lines.length-1)*7+4;
  lines.forEach((ln,i)=>{
    const isCode=type!=="plain"&&i===lines.length-1;
    g.appendChild(el("text",{x:x+w/2,y:startY+i*14,class:isCode?"c":""},ln));
  });
  if(type!=="plain"){g.addEventListener("click",()=>show(code));}
  svg.appendChild(g);nodes[code]=g;
});
function wrap(s,n){const out=[];let cur="";s.split(" ").forEach(w=>{if((cur+" "+w).trim().length>n){out.push(cur);cur=w}else cur=(cur+" "+w).trim()});out.push(cur);return out.slice(0,4)}

// evacuation route (from EQ-101 to Main Gate)
const route=el("path",{id:"route",d:"M895 715 L895 925"});
svg.appendChild(route);
svg.appendChild(el("polygon",{points:"885,925 905,925 895,945",fill:"#dc2626",id:"arrow"}));
document.getElementById("rt").onclick=()=>{
  const v=route.style.display==="none"?"":"none";
  route.style.display=v;document.getElementById("arrow").style.display=v;
};

/* ---------- 4. SCHEDULE PANEL ---------- */
const panel=document.getElementById("panel");
function show(code){
  Object.values(nodes).forEach(n=>n.classList.remove("active"));
  nodes[code].classList.add("active");
  const r=ROOMS.find(r=>r[0]===code);
  const rows=SCHEDULES[code]||DEFAULTS[r[6]];
  panel.innerHTML=`<h2>${r[1]}</h2><div class="sub">Room code: ${r[0]}</div>
   <table><thead><tr><th>Day</th><th>Time</th><th>Subject / Activity</th></tr></thead>
   <tbody>${rows.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("")}</tbody></table>
   <div class="note">Sample data — edit the SCHEDULES object in the code with the real schedule.</div>`;
  panel.scrollIntoView({behavior:"smooth",block:"nearest"});
}

/* ---------- 5. SEARCH ---------- */
document.getElementById("q").addEventListener("input",e=>{
  const s=e.target.value.trim().toLowerCase();
  ROOMS.forEach(([code,name])=>{
    const hit=!s||code.toLowerCase().includes(s)||name.toLowerCase().includes(s);
    nodes[code].classList.toggle("dim",!hit);
  });
});