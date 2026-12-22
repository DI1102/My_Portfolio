
// PASTE YOUR LINKS HERE. Empty ones stay hidden.
const links={GitHub:"https://github.com/DI1102",LinkedIn:"https://in.linkedin.com/in/disha-radhwani",Email:"disha.radhwani11@gmail.com",Resume:"Disha_Radhwani_Resume.pdf"};
// ADD OR EDIT PROJECTS HERE
const projects=[
["📊","Business Analytics Dashboard","Turns Google Maps business data into interactive visualisations and exportable insights.",["React","Recharts","Leaflet","Tailwind"],"","https://github.com/DI1102/Buisness_db"],
["🛒","Smart Shopping Cart","Team project: a cart that follows the shopper, with RFID smart card scanning.",["RFID","Smart card","Hardware"],"",""],
["🏥","Sehat Saarthi","Healthcare navigation and referral platform connecting citizens, health workers and facilities.",["Healthcare","Web app"],"https://sehat-saarthi-neon.vercel.app/login",""],
["✍️","Role-Based Blogging Platform","MERN app with JWT login, image uploads and an Admin, Publisher and Public approval flow.",["MongoDB","Express","React","Node.js"],"",""],
["🌐","The Hilfe Website","Company website with animated stats, service grids and team profiles.",["Website","GoDaddy"],"",""]];
const btn=(u,l)=>u?`<a class="btn" href="${u}">${l}</a>`:"";
const list=document.getElementById("list");if(list)list.innerHTML=projects.map(([i,t,d,tags,live,code])=>`<article class="card"><div class="art">${i}</div><h3>${t}</h3><p>${d}</p>${tags.map(x=>`<span class="tag">${x}</span>`).join("")}<div>${btn(live,"Live demo")}${btn(code,"Code")}</div></article>`).join("");
document.querySelectorAll(".links").forEach(e=>e.innerHTML=Object.entries(links).map(([k,v])=>btn(k==="Email"&&v?"mailto:"+v:v,k)).join(""));
// moving particle background
const c=document.querySelector("canvas"),x=c&&c.getContext("2d");
const dots=Array.from({length:60},()=>[Math.random(),Math.random(),(Math.random()-.5)/1500,(Math.random()-.5)/1500]);
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(c)(function draw(){c.width=c.offsetWidth;c.height=c.offsetHeight;
for(const d of dots){d[0]=(d[0]+d[2]+1)%1;d[1]=(d[1]+d[3]+1)%1;x.fillStyle="#7aa32a";x.beginPath();x.arc(d[0]*c.width,d[1]*c.height,2.5,0,7);x.fill();}
if(!still)requestAnimationFrame(draw)})();

["📊","🛒","💻","☁️","✨"].forEach((g,i)=>{const e=document.createElement("span");e.className="float";e.ariaHidden="true";e.textContent=g;e.style.cssText=`left:${[4,88,70,12,92][i]}%;top:${[22,18,68,76,48][i]}%;animation-delay:-${i*1.4}s`;document.body.append(e)});
