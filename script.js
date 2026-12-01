const $=s=>document.querySelector(s);
const seed=[
 {nickname:"หัวหน้าแก๊ง",role:"FOUNDER",game:"TRABAP LEADER",photo:"",instagram:""},
 {nickname:"ทีมงาน",role:"SUPPORT",game:"SUPPORT",photo:"",instagram:""},
 {nickname:"สมาชิกตัวอย่าง",role:"MEMBER",game:"MEMBER",photo:"",instagram:""}
];
const get=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
let members=get("trabap_members",seed),apps=get("trabap_apps",[]);
const save=()=>{try{localStorage.setItem("trabap_members",JSON.stringify(members));localStorage.setItem("trabap_apps",JSON.stringify(apps))}catch(e){alert("พื้นที่จัดเก็บรูปเต็ม กรุณาใช้รูปขนาดเล็กลง")}};
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function instagramLink(value=""){
 const v=String(value).trim(); if(!v)return "";
 if(/^https?:\/\//i.test(v))return v;
 return "https://www.instagram.com/"+v.replace(/^@/,"").replace(/\/$/,"")+"/";
}
function renderMembers(){
 const q=$("#search").value.toLowerCase();
 const list=members.filter(m=>(m.nickname+" "+m.role+" "+m.game+" "+(m.instagram||"")).toLowerCase().includes(q));
 $("#memberList").innerHTML=list.length?list.map(m=>`<article class="member"><div class="avatar">${m.photo?`<img src="${m.photo}" alt="">`:escapeHtml((m.nickname||"?").slice(0,1))}</div><div><h3>${escapeHtml(m.nickname)}</h3><div class="role">${escapeHtml(m.role)}</div><div class="muted">${escapeHtml(m.game||"")}</div>${m.instagram?`<a class="member-ig" href="${escapeHtml(instagramLink(m.instagram))}" target="_blank" rel="noopener">Instagram: ${escapeHtml(m.instagram)}</a>`:""}</div></article>`).join(""):'<div class="empty">ไม่พบสมาชิก</div>';
}
function renderApps(){
 const box=$("#applications");
 box.innerHTML=apps.length?apps.map((a,i)=>`<div class="application"><div style="display:flex;gap:12px;align-items:center">${a.photo?`<img src="${a.photo}" alt="">`:""}<div><b>${escapeHtml(a.nickname)}</b><p>เกม: ${escapeHtml(a.game)} · Instagram: ${escapeHtml(a.instagram||"-")} · Discord: ${escapeHtml(a.discord||"-")}</p><p>${escapeHtml(a.reason)}</p></div></div><div class="actions"><button class="approve" data-approve="${i}">รับเข้า</button><button data-reject="${i}">ปฏิเสธ</button></div></div>`).join(""):'<p class="muted">ยังไม่มีใบสมัคร</p>';
}
$("#search").addEventListener("input",renderMembers);
$("#applyForm").addEventListener("submit",e=>{
 e.preventDefault();const form=e.target;const d=Object.fromEntries(new FormData(form));const file=$("#profileImage").files[0];
 const submit=photo=>{apps.push({...d,photo,created:Date.now()});save();form.reset();$("#formMessage").textContent="ส่งใบสมัครเรียบร้อยแล้ว";renderApps()};
 if(file){if(file.size>700*1024){$("#formMessage").textContent="กรุณาใช้รูปไม่เกิน 700 KB";return}const reader=new FileReader();reader.onload=()=>submit(reader.result);reader.readAsDataURL(file)}else submit("");
});
$("#adminLogin").addEventListener("click",()=>{if($("#adminPass").value==="trabap2026"){renderApps();$("#adminMessage").textContent="เข้าสู่ระบบตัวอย่างสำเร็จ"}else $("#adminMessage").textContent="รหัสไม่ถูกต้อง"});
$("#applications").addEventListener("click",e=>{
 let i=e.target.dataset.approve??e.target.dataset.reject;if(i===undefined)return;let app=apps[Number(i)];
 if(e.target.dataset.approve!==undefined){members.push({nickname:app.nickname,game:app.game,role:"MEMBER",photo:app.photo||"",instagram:app.instagram||""});$("#adminMessage").textContent="เพิ่มสมาชิกแล้ว"}
 apps.splice(Number(i),1);save();renderApps();renderMembers();
});
renderMembers();renderApps();
