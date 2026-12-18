document.querySelectorAll("[data-plan]").forEach(a=>a.addEventListener("click",()=>{document.querySelector("select[name=plan]").value=a.dataset.plan;}));
document.getElementById("f").addEventListener("submit",e=>{e.preventDefault();e.target.hidden=true;document.getElementById("ok").hidden=false;});
document.querySelectorAll("#acc details").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)document.querySelectorAll("#acc details").forEach(o=>{if(o!==d)o.open=false;});}));
const h=document.querySelector(".hdr");addEventListener("scroll",()=>h.classList.toggle("sh",scrollY>10));
