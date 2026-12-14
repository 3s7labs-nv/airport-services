(function(){
  var PHONE="+5978180978";
  var $=function(id){return document.getElementById(id)};
  var date=$("date"),pax=$("pax"),minus=$("minus"),plus=$("plus"),dest=$("dest"),go=$("go");
  var cars=[].slice.call(document.querySelectorAll('input[name=car]'));
  var n=2,MAX=6;

  // Fecha mínima: hoy
  var t=new Date(),pad=function(x){return String(x).padStart(2,"0")};
  date.min=t.getFullYear()+"-"+pad(t.getMonth()+1)+"-"+pad(t.getDate());

  function selected(){return cars.filter(function(c){return c.checked})[0]}
  function niceDate(v){
    if(!v)return "";
    var p=v.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);
    var s=d.toLocaleDateString("es",{weekday:"long",day:"numeric",month:"long"});
    return s.charAt(0).toUpperCase()+s.slice(1);
  }
  function render(){
    // Deshabilita los carros donde no caben las personas
    cars.forEach(function(c){c.disabled=n>+c.dataset.max});
    var cur=selected();
    if(!cur||cur.disabled){
      var ok=cars.filter(function(c){return !c.disabled})[0];
      if(ok){ok.checked=true}
    }
    cur=selected();
    pax.textContent=n;
    minus.disabled=n<=1;plus.disabled=n>=MAX;
    $("paxnote").textContent=n>=MAX?"Máximo "+MAX+" personas":"";
    $("sPax").textContent=n+(n===1?" persona":" personas");
    $("sCar").textContent=cur.value;
    $("sDate").textContent=date.value?niceDate(date.value):"Elige un día";
    var d=dest.value.trim();
    $("sDestRow").hidden=!d;$("sDest").textContent=d;

    var ready=!!date.value;
    go.setAttribute("aria-disabled",ready?"false":"true");
    $("hint").textContent=ready?"Se abrirá WhatsApp con tu reserva lista para enviar.":"Elige el día para continuar.";
    if(ready){
      var msg="Hola Dr. VIP, quiero reservar una recogida en el aeropuerto.\n"+
        "Día: "+niceDate(date.value)+"\n"+
        "Personas: "+n+"\n"+
        "Carro: "+cur.value+(d?"\nDestino: "+d:"");
      go.href="https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg);
    }else{go.removeAttribute("href")}
  }
  minus.onclick=function(){if(n>1){n--;render()}};
  plus.onclick=function(){if(n<MAX){n++;render()}};
  date.addEventListener("input",render);
  dest.addEventListener("input",render);
  cars.forEach(function(c){c.addEventListener("change",render)});

  // Botones "Reservar este carro": eligen el carro y suben al formulario
  [].slice.call(document.querySelectorAll("[data-car]")).forEach(function(b){
    b.addEventListener("click",function(){
      var c=$(b.dataset.car);
      if(+c.dataset.max<n){n=+c.dataset.max}   // ajusta las personas si no caben
      c.checked=true;
      render();
      $("f").scrollIntoView({behavior:"smooth",block:"center"});
    });
  });

  render();
})();


(function(){
  var items=[].slice.call(document.querySelectorAll(".gallery button"));
  var lb=document.getElementById("lb"),img=document.getElementById("lbImg"),cap=document.getElementById("lbCap");
  var i=0;
  function show(k){
    i=(k+items.length)%items.length;
    var s=items[i].querySelector("img");
    img.src=s.src;img.alt=s.alt;cap.textContent=s.alt;
  }
  items.forEach(function(b,k){b.addEventListener("click",function(){show(k);lb.showModal()})});
  document.getElementById("lbPrev").onclick=function(){show(i-1)};
  document.getElementById("lbNext").onclick=function(){show(i+1)};
  document.getElementById("lbClose").onclick=function(){lb.close()};
  lb.addEventListener("click",function(e){if(e.target===lb)lb.close()});   // clic fuera cierra
  lb.addEventListener("keydown",function(e){
    if(e.key==="ArrowLeft")show(i-1);
    if(e.key==="ArrowRight")show(i+1);
  });
})();
// Carrusel de tarjetas
(function(){
  var track=document.getElementById("track");
  var step=function(){var c=track.querySelector(".rcard");return c.offsetWidth+18};
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function go(dir){
    var end=track.scrollLeft+track.clientWidth>=track.scrollWidth-4;
    var start=track.scrollLeft<=4;
    if(dir>0&&end)track.scrollTo({left:0,behavior:"smooth"});                       // al final vuelve al inicio
    else if(dir<0&&start)track.scrollTo({left:track.scrollWidth,behavior:"smooth"}); // al inicio salta al final
    else track.scrollBy({left:dir*step(),behavior:"smooth"});
  }
  document.getElementById("rNext").onclick=function(){go(1)};
  document.getElementById("rPrev").onclick=function(){go(-1)};

  // Avance automático (se detiene si la persona interactúa o prefiere menos movimiento)
  if(!reduce){
    var timer,paused=false;
    var start=function(){timer=setInterval(function(){if(!paused)go(1)},5000)};
    ["mouseenter","focusin","touchstart"].forEach(function(e){track.addEventListener(e,function(){paused=true})});
    ["mouseleave","focusout","touchend"].forEach(function(e){track.addEventListener(e,function(){paused=false})});
    start();
  }
})();



