(function(){
var S=window.SITE||{},d=document;
var msg={psi:"Olá, Norma! Vim pelo seu site e gostaria de saber mais sobre o atendimento psicológico.",dou:"Olá, Norma! Vim pelo seu site e gostaria de saber mais sobre a doulagem.",geral:"Olá, Norma! Vim pelo seu site."};
d.querySelectorAll("[data-wa]").forEach(function(a){
  var t=a.getAttribute("data-wa");
  a.href=S.whatsapp?"https://wa.me/"+S.whatsapp+"?text="+encodeURIComponent(msg[t]||msg.geral):"https://ig.me/m/"+S.instagram;
  a.target="_blank";a.rel="noopener";
});
d.querySelectorAll("[data-ig]").forEach(function(a){a.href="https://instagram.com/"+S.instagram;a.target="_blank";a.rel="noopener"});
d.querySelectorAll("[data-crp]").forEach(function(e){if(S.crp){e.textContent=S.crp}else{e.hidden=true}});
d.querySelectorAll("[data-ed]").forEach(function(a){if(S.entreDoulas){a.href=S.entreDoulas;a.target="_blank";a.rel="noopener"}else{a.hidden=true}});
var b=d.querySelector(".menu-b"),m=d.getElementById("menu");
if(b&&m){b.addEventListener("click",function(){var o=m.classList.toggle("on");b.setAttribute("aria-expanded",o)});
m.addEventListener("click",function(e){if(e.target.tagName==="A")m.classList.remove("on")})}
/* Reflexões */
var L=d.getElementById("lista");
if(L&&window.POSTS){
  var P=window.POSTS,V=d.getElementById("leitura"),T=d.getElementById("lista-topo");
  function esc(s){return s.replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  function render(){
    var slug=location.hash.slice(1),p=P.filter(function(x){return x.slug===slug})[0];
    if(p){L.hidden=true;T.hidden=true;V.hidden=false;
      V.innerHTML='<a href="#" class="btn b-out">Voltar às reflexões</a><span class="tag" style="margin-top:24px">'+esc(p.tema)+'</span><h1 style="font-size:clamp(2rem,7vw,3rem)">'+esc(p.titulo)+'</h1><div class="corpo">'+p.corpo.map(function(t){return"<p>"+esc(t)+"</p>"}).join("")+'</div><p class="nota">Este texto tem caráter informativo e não substitui o atendimento de profissionais de saúde.</p>';
      d.title=p.titulo+" | Norma Souza";scrollTo(0,0)
    }else{V.hidden=true;T.hidden=false;L.hidden=false;
      L.innerHTML=P.map(function(x){return'<article class="cartao post"><span class="tag">'+esc(x.tema)+'</span><h3><a href="#'+x.slug+'">'+esc(x.titulo)+'</a></h3><p>'+esc(x.resumo)+'</p><a href="#'+x.slug+'">Ler texto</a></article>'}).join("");
      d.title="Reflexões | Norma Souza"}
  }
  addEventListener("hashchange",render);render()
}
})();
