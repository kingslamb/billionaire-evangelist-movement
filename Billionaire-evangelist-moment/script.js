var CFG={EMAIL:"billionaireevangelist@gmail.com",WHATSAPP:"2348110665294",PRAYER_GROUP:""};
/* ADMIN: edit the two lists below. Dates stay "To be announced" until confirmed. */
var EVENTS=[
  {cat:"Prayer",title:"When Entrepreneurs Pray",date:"Thursdays, 12AM, on WhatsApp",text:"Join Christian entrepreneurs in prayer for your business.",cta:"Register",href:"when-entrepreneurs-pray.html#join"},
 {cat:"Summit",title:"WEP Platform Summit",date:"First and third Saturday of every month",text:"The summit of the When Entrepreneurs Pray platform.",cta:"Join",href:"when-entrepreneurs-pray.html#join"},
 {cat:"Entrepreneurship",title:"The Gathering of Christian Entrepreneurs",date:"Date: To be announced",text:"Teaching, networking, and Kingdom business education.",cta:"Register",href:"the-gathering.html#register"},
 {cat:"Humanitarian",title:"Community Outreach",date:"Date: To be announced",text:"Charity and humanitarian support through the Foundation.",cta:"Get Involved",href:"foundation.html#support"}
];
var CATS=["Books","Biblical Teachings","Financial Education","Christian Entrepreneurship","Wealth Creation","Leadership","Youth & Purpose","Audio","Video","Articles","Founder’s Teachings"];
/* Add resources like: {cat:"Books",title:"Title",text:"Short description",link:"files/book.pdf",cta:"Download"} */
var RES=[];
(function(){
 var $=function(i){return document.getElementById(i)};
 var btn=$("menu-btn"),menu=$("menu");
 btn.addEventListener("click",function(){var o=menu.classList.toggle("open");btn.setAttribute("aria-expanded",o)});
 menu.addEventListener("click",function(e){if(e.target.tagName==="A")menu.classList.remove("open")});
 document.querySelectorAll("[data-wa]").forEach(function(a){
  a.href=(a.dataset.group==="prayer"&&CFG.PRAYER_GROUP)||"https://wa.me/"+CFG.WHATSAPP+"?text="+encodeURIComponent(a.dataset.wa);a.target="_blank";a.rel="noopener"});
 if($("ev-grid"))$("ev-grid").innerHTML=EVENTS.map(function(e){return '<div class="ev rv"><span class="tag">'+e.cat+'</span><h3>'+e.title+'</h3><div class="date">'+e.date+'</div><p>'+e.text+'</p><a class="btn sm" style="align-self:flex-start" href="'+e.href+'">'+e.cta+'</a></div>'}).join("");
 if($("res-grid")){
  var cur="All";
  var draw=function(){
   $("res-chips").innerHTML=["All"].concat(CATS).map(function(c){return '<button class="chip'+(c===cur?' on':'')+'" data-c="'+c+'">'+c+'</button>'}).join("");
   var l=RES.filter(function(r){return cur==="All"||r.cat===cur});
   $("res-grid").innerHTML=l.length?l.map(function(r){return '<div class="ev"><span class="tag">'+r.cat+'</span><h3>'+r.title+'</h3><p>'+(r.text||"")+'</p>'+(r.link?'<a class="btn sm" style="align-self:flex-start" href="'+r.link+'">'+(r.cta||"Open")+'</a>':'')+'</div>'}).join(""):'<p class="lead">Resources are being added. Please check back soon.</p>';
  };
  $("res-chips").addEventListener("click",function(e){if(e.target.dataset.c){cur=e.target.dataset.c;draw()}});
  draw();
 }
 document.querySelectorAll("form[data-form]").forEach(function(f){f.addEventListener("submit",function(e){
  e.preventDefault();
  var s=f.querySelector(".status"),b=f.querySelector("button");s.textContent="Sending...";b.disabled=true;
  var d=new FormData(f);d.append("_subject",f.dataset.form+" | Billionaire Evangelist Movement");d.append("_captcha","false");
  fetch("https://formsubmit.co/ajax/"+CFG.EMAIL,{method:"POST",headers:{Accept:"application/json"},body:d})
   .then(function(r){return r.json()})
   .then(function(j){if(String(j.success)==="false")throw 0;s.textContent="Thank you. We have received your submission.";f.reset()})
   .catch(function(){s.textContent="Could not send. Please email "+CFG.EMAIL+" or message us on WhatsApp."})
   .then(function(){b.disabled=false});
 })});
 var els=document.querySelectorAll(".rv");
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});els.forEach(function(el){io.observe(el)})}
 else els.forEach(function(el){el.classList.add("in")});
})();