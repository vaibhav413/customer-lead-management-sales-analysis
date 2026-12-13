const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "leadnova_customers_v1";
const statuses = ["New","Interested","Qualified","Proposal","Negotiation","Converted","Lost"];
const palette = ["#159c9b","#5598d5","#7dba9d","#e5aa55","#8c78c8","#d46f66","#a5b1b8"];
const today = new Date();
const dateOffset = (days) => { const d=new Date(); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10); };
const sampleLeads = [
 {id:"L1001",name:"Rahul Sharma",contact:"9876543210",course:"Python",source:"Instagram",status:"Interested",followUp:dateOffset(2),assigned:"Admin User",value:15000,notes:"Asked for weekday batch.",created:dateOffset(-1)},
 {id:"L1002",name:"Priya Reddy",contact:"9876501234",course:"Data Analytics",source:"Website",status:"Converted",followUp:dateOffset(-2),assigned:"Ananya",value:22000,notes:"Enrolled in December batch.",created:dateOffset(-8)},
 {id:"L1003",name:"Kiran Kumar",contact:"9123456780",course:"Java",source:"Referral",status:"Qualified",followUp:dateOffset(1),assigned:"Admin User",value:18000,notes:"Needs course details.",created:dateOffset(-3)},
 {id:"L1004",name:"Sneha Varma",contact:"9988776655",course:"Web Development",source:"Facebook",status:"Proposal",followUp:dateOffset(3),assigned:"Ananya",value:20000,notes:"Proposal shared.",created:dateOffset(-5)},
 {id:"L1005",name:"Arjun Rao",contact:"9012345678",course:"Cloud Computing",source:"LinkedIn",status:"New",followUp:dateOffset(0),assigned:"Admin User",value:25000,notes:"New enquiry.",created:dateOffset(-2)},
 {id:"L1006",name:"Divya S",contact:"9345678120",course:"Python",source:"Instagram",status:"Negotiation",followUp:dateOffset(1),assigned:"Ananya",value:15000,notes:"Discussing fees.",created:dateOffset(-10)},
 {id:"L1007",name:"Manoj B",contact:"9876123450",course:"Machine Learning",source:"Website",status:"Lost",followUp:dateOffset(-4),assigned:"Admin User",value:30000,notes:"Not proceeding now.",created:dateOffset(-12)},
 {id:"L1008",name:"Pooja Nair",contact:"8899001122",course:"Data Analytics",source:"Walk-in",status:"Interested",followUp:dateOffset(4),assigned:"Ananya",value:22000,notes:"Interested in weekend batch.",created:dateOffset(-6)},
 {id:"L1009",name:"Vikram Teja",contact:"8765432109",course:"Java",source:"Referral",status:"Converted",followUp:dateOffset(-1),assigned:"Admin User",value:18000,notes:"Payment completed.",created:dateOffset(-15)},
 {id:"L1010",name:"Anusha M",contact:"9988112233",course:"Web Development",source:"Instagram",status:"New",followUp:dateOffset(5),assigned:"Ananya",value:20000,notes:"Called once.",created:dateOffset(-4)}
];
let leads = loadLeads();
let charts = {};
function loadLeads(){try{const raw=localStorage.getItem(STORAGE_KEY);return raw?JSON.parse(raw):structuredClone(sampleLeads)}catch(e){return sampleLeads.map(x=>({...x}))}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(leads));$("navLeadCount").textContent=leads.length;renderAll()}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function fmtDate(s){if(!s)return "—";return new Date(s+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}
function initials(name){return name.split(/\s+/).slice(0,2).map(x=>x[0]||"").join("").toUpperCase()}
function pill(status){return `<span class="status-pill ${status.toLowerCase()}">${esc(status)}</span>`}
function stats(){const total=leads.length,converted=leads.filter(x=>x.status==="Converted").length;return {total,converted,interested:leads.filter(x=>["Interested","Qualified","Proposal","Negotiation"].includes(x.status)).length,pending:leads.filter(x=>x.status!=="Converted"&&x.status!=="Lost"&&x.followUp&&x.followUp>=today.toISOString().slice(0,10)).length,rate:total?Math.round(converted/total*100):0}}
function setText(id,value){$(id).textContent=value}
function renderKpis(){const s=stats();setText("totalLeads",s.total);setText("interestedLeads",s.interested);setText("convertedLeads",s.converted);setText("pendingLeads",s.pending);setText("conversionRate",s.rate+"%");setText("donutTotal",s.total);setText("reportRate",s.rate+"%");setText("openOpps",leads.filter(x=>!["Converted","Lost"].includes(x.status)).length);setText("lostLeads",leads.filter(x=>x.status==="Lost").length)}
function renderRecent(){const recent=[...leads].sort((a,b)=>b.created.localeCompare(a.created)).slice(0,5);$("recentTable").innerHTML=recent.map(x=>`<tr><td><div class="customer-cell"><span class="mini-avatar">${initials(esc(x.name))}</span>${esc(x.name)}</div></td><td>${esc(x.course)}</td><td>${esc(x.source)}</td><td>${pill(x.status)}</td><td>${fmtDate(x.followUp)}</td></tr>`).join("")||`<tr><td colspan="5">No leads available.</td></tr>`}
function renderLeads(){const q=($("searchInput")?.value||"").toLowerCase(),st=$("statusFilter")?.value||"",src=$("sourceFilter")?.value||"";const filtered=leads.filter(x=>(!q||[x.name,x.contact,x.course].join(" ").toLowerCase().includes(q))&&(!st||x.status===st)&&(!src||x.source===src));$("leadsTable").innerHTML=filtered.map(x=>`<tr><td><div class="customer-cell"><span class="mini-avatar">${initials(esc(x.name))}</span>${esc(x.name)}</div></td><td>${esc(x.contact)}</td><td>${esc(x.course)}</td><td>${esc(x.source)}</td><td>${pill(x.status)}</td><td>${fmtDate(x.followUp)}</td><td>${x.status==="Converted"?'<span class="positive">Converted</span>':'Pending'}</td><td><button class="text-link" onclick="editLead('${x.id}')">Edit</button>　<button class="text-link" onclick="deleteLead('${x.id}')">Delete</button></td></tr>`).join("")||`<tr><td colspan="8">No matching leads found.</td></tr>`;setText("tableCount",`${filtered.length} of ${leads.length} leads`)}
function renderPipeline(){const stages=["New","Interested","Qualified","Proposal","Negotiation","Converted","Lost"];$("pipelineGrid").innerHTML=stages.map(s=>{const items=leads.filter(x=>x.status===s);return `<div class="pipeline-column"><div class="pipeline-title">${s}<span>${items.length}</span></div>${items.map(x=>`<div class="lead-card"><strong>${esc(x.name)}</strong><p>${esc(x.course)} · ${esc(x.source)}</p><small>Follow-up: ${fmtDate(x.followUp)}</small><p>₹${Number(x.value||0).toLocaleString("en-IN")}</p><button class="text-link" onclick="editLead('${x.id}')">Edit lead →</button></div>`).join("")||'<p class="muted">No leads in this stage</p>'}</div>`}).join("")}
function renderSources(){const sources=[...new Set([...leads.map(x=>x.source),"Instagram","Facebook","Website","Referral","LinkedIn","Walk-in"])];$("sourceTable").innerHTML=sources.map(s=>{const a=leads.filter(x=>x.source===s),c=a.filter(x=>x.status==="Converted").length;return `<tr><td><strong>${esc(s)}</strong></td><td>${a.length}</td><td>${c}</td><td>${a.length?Math.round(c/a.length*100):0}%</td></tr>`}).join("")}
function chart(id,type,data,options={}){if(!window.Chart)return; if(charts[id])charts[id].destroy();const ctx=$(id);if(!ctx)return;charts[id]=new Chart(ctx,{type,data,options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},...options}})}
function renderCharts(){
 const counts= statuses.map(s=>leads.filter(x=>x.status===s).length);
 chart("overviewChart","bar",{labels:statuses,datasets:[{label:"Leads",data:counts,backgroundColor:palette,borderRadius:5,maxBarThickness:32}]},{scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{beginAtZero:true,grid:{color:"#edf1f2"},ticks:{precision:0,font:{size:9}}}}});
 chart("statusChart","doughnut",{labels:statuses,datasets:[{data:counts,backgroundColor:palette,borderWidth:0,hoverOffset:5}]},{cutout:"73%",plugins:{legend:{display:false}}});
 $("statusLegend").innerHTML=statuses.filter((s,i)=>counts[i]>0).map(s=>`<span><i style="background:${palette[statuses.indexOf(s)]}"></i>${s}</span>`).join("");
 const sources=[...new Set(leads.map(x=>x.source))];chart("sourceChart","bar",{labels:sources,datasets:[{data:sources.map(s=>leads.filter(x=>x.source===s).length),backgroundColor:"#18a5a1",borderRadius:4}]},{indexAxis:"y",scales:{x:{beginAtZero:true,ticks:{precision:0,font:{size:9}},grid:{color:"#edf1f2"}},y:{grid:{display:false},ticks:{font:{size:9}}}}});
 const courses=[...new Set(leads.map(x=>x.course))];chart("courseChart","bar",{labels:courses,datasets:[{data:courses.map(c=>leads.filter(x=>x.course===c).length),backgroundColor:"#d8b52c",borderRadius:4}]},{indexAxis:"y",scales:{x:{beginAtZero:true,ticks:{precision:0,font:{size:9}},grid:{color:"#edf1f2"}},y:{grid:{display:false},ticks:{font:{size:9}}}}});
 const monthLabels=["Jul","Aug","Sep","Oct","Nov","Dec"];const monthCounts=monthLabels.map((m,i)=>leads.filter(x=>{const d=new Date(x.created+"T00:00:00");return d.getMonth()===((6+i)%12)}).length);
 chart("monthlyChart","line",{labels:monthLabels,datasets:[{data:monthCounts,borderColor:"#159c9b",backgroundColor:"#159c9b22",fill:true,tension:.35,pointRadius:4}]},{scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}}}});
 const conv=sources.map(s=>leads.filter(x=>x.source===s&&x.status==="Converted").length);chart("conversionSourceChart","bar",{labels:sources,datasets:[{data:conv,backgroundColor:"#d8b52c",borderRadius:4}]},{scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}}}});
}
function renderAll(){renderKpis();renderRecent();renderLeads();renderPipeline();renderSources();renderCharts()}
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function openModal(lead){$("leadForm").reset();$("leadId").value=lead?.id||"";$("modalTitle").textContent=lead?"Edit lead":"Add new lead";if(lead){$("customerName").value=lead.name;$("contact").value=lead.contact;$("course").value=lead.course;$("source").value=lead.source;$("status").value=lead.status;$("followUp").value=lead.followUp||"";$("assignedTo").value=lead.assigned||"";$("value").value=lead.value||"";$("notes").value=lead.notes||""} $("leadModal").classList.add("show")}
function closeModal(){$("leadModal").classList.remove("show")}
window.editLead=(id)=>{const x=leads.find(l=>l.id===id);if(x)openModal(x)};
window.deleteLead=(id)=>{if(confirm("Delete this lead? This action cannot be undone.")){leads=leads.filter(x=>x.id!==id);save();showToast("Lead deleted")}};
$("leadForm").addEventListener("submit",e=>{e.preventDefault();const id=$("leadId").value;const old=leads.find(x=>x.id===id);const lead={id:id||"L"+Date.now().toString().slice(-8),name:$("customerName").value.trim(),contact:$("contact").value.trim(),course:$("course").value,source:$("source").value,status:$("status").value,followUp:$("followUp").value,assigned:$("assignedTo").value.trim()||"Admin User",value:Number($("value").value||0),notes:$("notes").value.trim(),created:old?.created||new Date().toISOString().slice(0,10)};if(old)leads=leads.map(x=>x.id===id?lead:x);else leads.unshift(lead);save();closeModal();showToast(old?"Lead updated successfully":"New lead added successfully")});
function exportCSV(){const cols=["id","name","contact","course","source","status","followUp","assigned","value","notes","created"];const rows=[cols.join(","),...leads.map(x=>cols.map(k=>`"${String(x[k]??"").replace(/"/g,'""')}"`).join(","))];const blob=new Blob([rows.join("\n")],{type:"text/csv;charset=utf-8;"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="leadnova-leads.csv";a.click();URL.revokeObjectURL(a.href);showToast("CSV export downloaded")}
function navigate(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("breadcrumbPage").textContent=({dashboard:"Dashboard",leads:"Lead Management",pipeline:"Sales Pipeline",reports:"Sales Reports",sources:"Lead Sources",settings:"Settings"})[page]||"Dashboard";if(page==="dashboard"||page==="reports")setTimeout(renderCharts,30);$("sidebar").classList.remove("open")}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();navigate(a.dataset.go)}));
["addLeadTop","addLeadBtn","pipelineAdd"].forEach(id=>$(id).addEventListener("click",()=>openModal()));
["closeModal","cancelModal"].forEach(id=>$(id).addEventListener("click",closeModal));
$("leadModal").addEventListener("click",e=>{if(e.target===$("leadModal"))closeModal()});
["exportBtn","exportLeads","reportExport"].forEach(id=>$(id).addEventListener("click",exportCSV));
["searchInput","statusFilter","sourceFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderLeads));
$("menuToggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("resetData").addEventListener("click",()=>{if(confirm("Restore the original sample leads?")){leads=sampleLeads.map(x=>({...x}));save();showToast("Sample data restored")}});
$("clearData").addEventListener("click",()=>{if(confirm("Delete every lead from this browser?")){leads=[];save();showToast("All lead data deleted")}});
$("dashboardPeriod").addEventListener("change",()=>showToast("Dashboard refreshed"));
$("navLeadCount").textContent=leads.length;
renderAll();
