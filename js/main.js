(function(){
  var LANGS=["es","en","nl","pt"];
  var LOC={es:"es",en:"en",nl:"nl",pt:"pt"};

  // Cada fila: [español (texto original), inglés, neerlandés, portugués]
  var ROWS=[
    ["Idioma","Language","Taal","Idioma"],
    ["Viajes rápidos, seguros y económicos","Fast, safe and affordable rides","Snelle, veilige en betaalbare ritten","Viagens rápidas, seguras e econômicas"],
    ["Llamar","Call","Bel","Ligar"],
    ["Flota","Fleet","Wagenpark","Frota"],
    ["Galería","Gallery","Galerij","Galeria"],
    ["Opiniones","Reviews","Beoordelingen","Opiniões"],
    ["Aterriza.","Touch down.","Geland.","Aterrissou."],
    ["Tu chofer","Your driver","Je chauffeur","Seu motorista"],
    ["ya está allí.","is already there.","staat al klaar.","já está lá."],
    ["Traslados desde y hacia el aeropuerto Johan Adolf Pengel (PBM). Elige el día, cuántos viajan y el carro. Te confirmamos por WhatsApp.",
     "Transfers to and from Johan Adolf Pengel airport (PBM). Pick the day, how many people are traveling and the car. We confirm on WhatsApp.",
     "Transfers van en naar luchthaven Johan Adolf Pengel (PBM). Kies de dag, het aantal reizigers en de auto. Wij bevestigen via WhatsApp.",
     "Traslados de e para o aeroporto Johan Adolf Pengel (PBM). Escolha o dia, quantas pessoas viajam e o carro. Confirmamos pelo WhatsApp."],
    ["Traslado al aeropuerto","Airport transfer","Luchthaventransfer","Transfer para o aeroporto"],
    ["Viajes corporativos","Corporate rides","Zakelijke ritten","Viagens corporativas"],
    ["Transporte para eventos","Event transportation","Evenementenvervoer","Transporte para eventos"],
    ["Los modelos y las capacidades de esta página son orientativos. El precio y la hora exacta se confirman al responder tu mensaje.",
     "Models and capacities on this page are approximate. The price and exact time are confirmed when we reply to your message.",
     "De modellen en capaciteiten op deze pagina zijn indicatief. De prijs en het exacte tijdstip bevestigen we in ons antwoord.",
     "Os modelos e as capacidades desta página são orientativos. O preço e o horário exato são confirmados ao responder à sua mensagem."],
    ["Reserva tu recogida","Book your pickup","Boek je ophaalservice","Reserve sua recepção"],
    ["Reserva","Booking","Reservering","Reserva"],
    ["¿Qué día llegas?","What day do you arrive?","Op welke dag kom je aan?","Em que dia você chega?"],
    ["¿Cuántas personas viajan?","How many people are traveling?","Met hoeveel personen reis je?","Quantas pessoas viajam?"],
    ["Quitar una persona","Remove one person","Eén persoon minder","Remover uma pessoa"],
    ["Añadir una persona","Add one person","Eén persoon erbij","Adicionar uma pessoa"],
    ["Elige tu carro","Choose your car","Kies je auto","Escolha seu carro"],
    ["Sedán","Sedan","Sedan","Sedan"],
    ["Chrysler 300 · hasta 3","Chrysler 300 · up to 3","Chrysler 300 · tot 3","Chrysler 300 · até 3"],
    ["Familias y equipaje · hasta 6","Families and luggage · up to 6","Gezinnen en bagage · tot 6","Famílias e bagagem · até 6"],
    ["Camioneta","Pickup truck","Pick-up","Caminhonete"],
    ["Ford F-150 · hasta 4","Ford F-150 · up to 4","Ford F-150 · tot 4","Ford F-150 · até 4"],
    ["Hotel o dirección de destino","Hotel or destination address","Hotel of bestemmingsadres","Hotel ou endereço de destino"],
    ["(opcional)","(optional)","(optioneel)","(opcional)"],
    ["Ej. Hotel en el centro de Paramaribo","E.g. Hotel in central Paramaribo","Bijv. hotel in het centrum van Paramaribo","Ex.: hotel no centro de Paramaribo"],
    ["Día","Day","Dag","Dia"],
    ["Personas","People","Personen","Pessoas"],
    ["Carro","Car","Auto","Carro"],
    ["Destino","Destination","Bestemming","Destino"],
    ["Reservar por WhatsApp","Book on WhatsApp","Reserveer via WhatsApp","Reservar pelo WhatsApp"],
    ["Nuestra flota","Our fleet","Ons wagenpark","Nossa frota"],
    ["Tres carros para cada tipo de viaje. Elige el que mejor se ajuste a tu grupo y a tu equipaje.",
     "Three cars for every kind of trip. Pick the one that best fits your group and luggage.",
     "Drie auto’s voor elk type reis. Kies de auto die het best past bij je groep en bagage.",
     "Três carros para cada tipo de viagem. Escolha o que melhor se ajusta ao seu grupo e à sua bagagem."],
    ["Sedán Chrysler 300","Chrysler 300 sedan","Chrysler 300 sedan","Sedan Chrysler 300"],
    ["Elegante y cómodo para viajes de negocios o de pareja.","Elegant and comfortable for business trips or couples.","Elegant en comfortabel voor zakenreizen of stelletjes.","Elegante e confortável para viagens de negócios ou a dois."],
    ["hasta 3","up to 3","tot 3","até 3"],
    ["hasta 4","up to 4","tot 4","até 4"],
    ["hasta 6","up to 6","tot 6","até 6"],
    ["Maletas","Suitcases","Koffers","Malas"],
    ["2 grandes","2 large","2 grote","2 grandes"],
    ["4 grandes","4 large","4 grote","4 grandes"],
    ["Carga","Cargo","Lading","Carga"],
    ["caja abierta","open bed","open laadbak","caçamba aberta"],
    ["Aire acondicionado","Air conditioning","Airconditioning","Ar-condicionado"],
    ["Chofer incluido","Driver included","Chauffeur inbegrepen","Motorista incluído"],
    ["Ideal para viajes corporativos","Ideal for corporate trips","Ideaal voor zakelijke ritten","Ideal para viagens corporativas"],
    ["Ideal para familias y eventos","Ideal for families and events","Ideaal voor gezinnen en evenementen","Ideal para famílias e eventos"],
    ["Ideal para equipaje grande","Ideal for large luggage","Ideaal voor grote bagage","Ideal para bagagem grande"],
    ["Reservar este carro","Book this car","Boek deze auto","Reservar este carro"],
    ["Espacio de sobra para familias y grupos con mucho equipaje.","Plenty of room for families and groups with lots of luggage.","Ruimte genoeg voor gezinnen en groepen met veel bagage.","Muito espaço para famílias e grupos com muita bagagem."],
    ["Camioneta Ford F-150","Ford F-150 pickup","Ford F-150 pick-up","Caminhonete Ford F-150"],
    ["Potente y espaciosa, perfecta para carga extra o terreno difícil.","Powerful and roomy, perfect for extra cargo or rough terrain.","Krachtig en ruim, perfect voor extra lading of lastig terrein.","Potente e espaçosa, perfeita para carga extra ou terreno difícil."],
    ["Toca una foto para verla en grande.","Tap a photo to see it larger.","Tik op een foto om hem groter te zien.","Toque em uma foto para vê-la em tamanho grande."],
    ["Lo que dicen nuestros pasajeros","What our passengers say","Wat onze passagiers zeggen","O que dizem nossos passageiros"],
    ["Personas que ya viajaron con Dr. VIP.","People who have already traveled with Dr. VIP.","Mensen die al met Dr. VIP hebben gereisd.","Pessoas que já viajaram com a Dr. VIP."],
    ["Opinión anterior","Previous review","Vorige beoordeling","Opinião anterior"],
    ["Opinión siguiente","Next review","Volgende beoordeling","Próxima opinião"],
    ["Opiniones de pasajeros","Passenger reviews","Beoordelingen van passagiers","Opiniões de passageiros"],
    ["Foto ampliada","Enlarged photo","Vergrote foto","Foto ampliada"],
    ["Cerrar","Close","Sluiten","Fechar"],
    ["Foto anterior","Previous photo","Vorige foto","Foto anterior"],
    ["Foto siguiente","Next photo","Volgende foto","Próxima foto"],
    ["WhatsApp y llamadas: +597 8534137","WhatsApp and calls: +597 8534137","WhatsApp en bellen: +597 8534137","WhatsApp e ligações: +597 8534137"],
    ["Chrysler 300 negro","Black Chrysler 300","Zwarte Chrysler 300","Chrysler 300 preto"],
    ["SUV negra","Black SUV","Zwarte SUV","SUV preta"],
    ["Ford F-150 negra","Black Ford F-150","Zwarte Ford F-150","Ford F-150 preta"]
  ];

  // Textos que el script de la reserva arma al vuelo
  var DYN={
    es:{pickDay:"Elige un día",person:"persona",people:"personas",max:"Máximo {n} personas",
        hintOk:"Se abrirá WhatsApp con tu reserva lista para enviar.",hintNeed:"Elige el día para continuar.",
        car_c1:"Sedán Chrysler 300",car_c2:"SUV",car_c3:"Camioneta Ford F-150",
        msgHi:"Hola Dr. VIP, quiero reservar una recogida en el aeropuerto.",msgDay:"Día",msgPax:"Personas",msgCar:"Carro",msgDest:"Destino"},
    en:{pickDay:"Pick a day",person:"person",people:"people",max:"Maximum {n} people",
        hintOk:"WhatsApp will open with your booking ready to send.",hintNeed:"Pick a day to continue.",
        car_c1:"Chrysler 300 sedan",car_c2:"SUV",car_c3:"Ford F-150 pickup",
        msgHi:"Hello Dr. VIP, I would like to book an airport pickup.",msgDay:"Day",msgPax:"People",msgCar:"Car",msgDest:"Destination"},
    nl:{pickDay:"Kies een dag",person:"persoon",people:"personen",max:"Maximaal {n} personen",
        hintOk:"WhatsApp opent met je reservering klaar om te versturen.",hintNeed:"Kies een dag om verder te gaan.",
        car_c1:"Chrysler 300 sedan",car_c2:"SUV",car_c3:"Ford F-150 pick-up",
        msgHi:"Hallo Dr. VIP, ik wil graag een ophaalservice op de luchthaven boeken.",msgDay:"Dag",msgPax:"Personen",msgCar:"Auto",msgDest:"Bestemming"},
    pt:{pickDay:"Escolha um dia",person:"pessoa",people:"pessoas",max:"Máximo de {n} pessoas",
        hintOk:"O WhatsApp será aberto com sua reserva pronta para enviar.",hintNeed:"Escolha o dia para continuar.",
        car_c1:"Sedan Chrysler 300",car_c2:"SUV",car_c3:"Caminhonete Ford F-150",
        msgHi:"Olá Dr. VIP, quero reservar uma recepção no aeroporto.",msgDay:"Dia",msgPax:"Pessoas",msgCar:"Carro",msgDest:"Destino"}
  };

  var MAP={},items=[],ATTRS=["placeholder","alt","aria-label","title"],lang="es";
  ROWS.forEach(function(r){MAP[r[0]]=r});

  // Recoge los textos y atributos traducibles una sola vez
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    var p=n.parentNode.nodeName;
    if(p==="SCRIPT"||p==="STYLE")return NodeFilter.FILTER_REJECT;
    return MAP[n.nodeValue.trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  var nd;while((nd=w.nextNode()))items.push({n:nd,o:nd.nodeValue,k:nd.nodeValue.trim()});
  [].slice.call(document.querySelectorAll("*")).forEach(function(el){
    ATTRS.forEach(function(a){var v=el.getAttribute(a);if(v&&MAP[v])items.push({el:el,a:a,k:v})});
  });

  function apply(){
    var i=LANGS.indexOf(lang);
    items.forEach(function(it){
      var v=MAP[it.k][i];
      if(it.n)it.n.nodeValue=it.o.replace(it.k,v);else it.el.setAttribute(it.a,v);
    });
  }

  var sel=document.getElementById("lang");
  var I=window.I18N={
    onchange:null,
    t:function(k){return (DYN[lang]&&DYN[lang][k])||DYN.es[k]},
    locale:function(){return LOC[lang]},
    set:function(l){
      if(LANGS.indexOf(l)<0)l="es";
      lang=l;document.documentElement.lang=l;apply();
      if(sel)sel.value=l;
      try{localStorage.setItem("lang",l)}catch(e){}
      if(I.onchange)I.onchange();
    }
  };
  if(sel)sel.addEventListener("change",function(){I.set(sel.value)});

  // Idioma inicial: el guardado, si no el del navegador, si no español
  var start="es";
  try{start=localStorage.getItem("lang")||""}catch(e){}
  if(!start)start=(navigator.language||"es").slice(0,2).toLowerCase();
  I.set(start);
})();


(function(){
  var PHONE="5978534137",I=window.I18N;
  var $=function(id){return document.getElementById(id)};
  var date=$("date"),pax=$("pax"),minus=$("minus"),plus=$("plus"),dest=$("dest"),go=$("go");
  var cars=[].slice.call(document.querySelectorAll('input[name=car]'));
  var n=2,MAX=6;

  var t=new Date(),pad=function(x){return String(x).padStart(2,"0")};
  date.min=t.getFullYear()+"-"+pad(t.getMonth()+1)+"-"+pad(t.getDate());

  function selected(){return cars.filter(function(c){return c.checked})[0]}
  function niceDate(v){
    if(!v)return "";
    var p=v.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);
    var s=d.toLocaleDateString(I.locale(),{weekday:"long",day:"numeric",month:"long"});
    return s.charAt(0).toUpperCase()+s.slice(1);
  }
  function render(){
    cars.forEach(function(c){c.disabled=n>+c.dataset.max});
    var cur=selected();
    if(!cur||cur.disabled){
      var ok=cars.filter(function(c){return !c.disabled})[0];
      if(ok){ok.checked=true}
    }
    cur=selected();
    var carName=I.t("car_"+cur.id);
    pax.textContent=n;
    minus.disabled=n<=1;plus.disabled=n>=MAX;
    $("paxnote").textContent=n>=MAX?I.t("max").replace("{n}",MAX):"";
    $("sPax").textContent=n+" "+I.t(n===1?"person":"people");
    $("sCar").textContent=carName;
    $("sDate").textContent=date.value?niceDate(date.value):I.t("pickDay");
    var d=dest.value.trim();
    $("sDestRow").hidden=!d;$("sDest").textContent=d;

    var ready=!!date.value;
    go.setAttribute("aria-disabled",ready?"false":"true");
    $("hint").textContent=I.t(ready?"hintOk":"hintNeed");
    if(ready){
      var msg=I.t("msgHi")+"\n"+
        I.t("msgDay")+": "+niceDate(date.value)+"\n"+
        I.t("msgPax")+": "+n+"\n"+
        I.t("msgCar")+": "+carName+(d?"\n"+I.t("msgDest")+": "+d:"");
      go.href="https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg);
    }else{go.removeAttribute("href")}
  }
  minus.onclick=function(){if(n>1){n--;render()}};
  plus.onclick=function(){if(n<MAX){n++;render()}};
  date.addEventListener("input",render);
  dest.addEventListener("input",render);
  cars.forEach(function(c){c.addEventListener("change",render)});

  // Botones "Reservar este carro" de la flota
  [].slice.call(document.querySelectorAll("[data-car]")).forEach(function(b){
    b.addEventListener("click",function(){
      var c=$(b.dataset.car);
      if(+c.dataset.max<n){n=+c.dataset.max}
      c.checked=true;
      render();
      $("f").scrollIntoView({behavior:"smooth",block:"center"});
    });
  });

  I.onchange=render;   // al cambiar de idioma, vuelve a dibujar el resumen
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



