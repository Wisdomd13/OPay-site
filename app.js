const DEFAULT_BALANCE=500000;
let balance=Number(localStorage.getItem("flowpay_balance")||DEFAULT_BALANCE);
let tx=JSON.parse(localStorage.getItem("flowpay_tx")||"null")||[
 {title:"Demo wallet funded",amount:500000,type:"credit",time:"Today, 08:30",icon:"₦"}
];
let hidden=false;
const $=s=>document.querySelector(s);
const money=n=>"₦"+Number(n).toLocaleString("en-NG",{minimumFractionDigits:2,maximumFractionDigits:2});

function save(){localStorage.setItem("flowpay_balance",balance);localStorage.setItem("flowpay_tx",JSON.stringify(tx))}
function render(){
 $("#balance").textContent=hidden?"₦••••••":money(balance);
 $("#txList").innerHTML=tx.slice().reverse().map(t=>`
 <div class="tx">
  <div class="tx-left"><div class="tx-icon">${t.icon||"₦"}</div><div><div class="tx-title">${escapeHtml(t.title)}</div><div class="tx-time">${escapeHtml(t.time)}</div><span class="status">Successful</span></div></div>
  <div class="tx-amt ${t.type}">${t.type==="debit"?"-":"+"}${money(t.amount)}</div>
 </div>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function openModal(mode){
 const titles={send:"Send demo money",bank:"Transfer to bank (demo)",withdraw:"Withdraw (demo)"};
 $("#modalTitle").textContent=titles[mode]||"Demo transaction";
 $("#modalHint").textContent="This action only changes the local demo wallet. No real money is moved.";
 $("#recipientLabel").textContent=mode==="withdraw"?"Destination":"Recipient";
 $("#recipient").placeholder=mode==="withdraw"?"Wallet / destination":"Name, phone or account number";
 $("#recipient").value="";$("#amount").value="";
 $("#actionForm").dataset.mode=mode;
 $("#actionForm").classList.remove("hidden");$("#serviceMessage").classList.add("hidden");
 $("#modal").classList.remove("hidden");
}
document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>openModal(b.dataset.action));
$("#closeModal").onclick=()=>$("#modal").classList.add("hidden");
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.add("hidden")};
$("#toggleBalance").onclick=()=>{hidden=!hidden;render()};
$("#historyBtn").onclick=()=>$("#transactions").scrollIntoView({behavior:"smooth"});
$("#addMoney").onclick=()=>{
 balance+=10000;tx.push({title:"Demo wallet top-up",amount:10000,type:"credit",time:new Date().toLocaleString("en-NG"),icon:"+"});save();render();toast("₦10,000 demo funds added");
};
$("#clearTx").onclick=()=>{balance=DEFAULT_BALANCE;tx=[{title:"Demo wallet funded",amount:500000,type:"credit",time:"Today, 08:30",icon:"₦"}];save();render();toast("Demo account reset")};

$("#actionForm").onsubmit=e=>{
 e.preventDefault();
 const mode=e.currentTarget.dataset.mode, recipient=$("#recipient").value.trim()||"Demo recipient", amount=Number($("#amount").value);
 if(!amount||amount<=0)return toast("Enter a valid amount");
 if(amount>balance)return toast("Insufficient demo balance");
 balance-=amount;
 const label=mode==="send"?"Sent to ":"Transferred to bank: ";
 tx.push({title:label+recipient,amount,type:"debit",time:new Date().toLocaleString("en-NG"),icon:mode==="send"?"↑":"↗"});
 save();render();$("#modal").classList.add("hidden");toast("Demo transaction successful");
};
document.querySelectorAll("[data-service]").forEach(b=>b.onclick=()=>{
 const name=b.dataset.service;
 $("#modalTitle").textContent=name;
 $("#modalHint").textContent=`${name} is represented as a demo feature in this prototype.`;
 $("#actionForm").classList.add("hidden");
 $("#serviceMessage").classList.remove("hidden");
 $("#serviceMessage").textContent="Feature ready for integration. Connect a real backend/payment provider before using this in production.";
 $("#modal").classList.remove("hidden");
});
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>toast(`${b.dataset.tab} screen is a UI placeholder in this demo`));
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window._toast);window._toast=setTimeout(()=>t.classList.remove("show"),2400)}
render();
