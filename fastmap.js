/* SGS Logistics Egypt maps: Google Maps wherever a map is shown, and a light tap map (MapLibre + OpenFreeMap,
   free, no key) only for choosing a pickup point, because Google's keyless map cannot be tapped.
   SGSMap.google = address of a Google map, team = the team's own Google map of routes,
   frame = a Google map in a box, pick = choose a point. */
(function(){
"use strict";
if(window.SGSMap)return;
var LIB="https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.0/dist/maplibre-gl",STYLE="https://tiles.openfreemap.org/styles/liberty",RTL="https://cdn.jsdelivr.net/npm/@mapbox/mapbox-gl-rtl-text@0.3.0/dist/mapbox-gl-rtl-text.js",
    TEAM="https://www.google.com/maps/d/embed?mid=1hjO82-BzVLp3F-DT5YaZNHLNhD3bwsA&hl=en";
var job=null,gl=null,off=false,still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Google ---------- */
["https://www.google.com","https://maps.gstatic.com","https://maps.googleapis.com"].forEach(function(h){var l=document.createElement("link");l.rel="preconnect";l.href=h;document.head.appendChild(l)});
function google(ll,z,pin){return"https://www.google.com/maps?"+(pin?"q=":"ll=")+ll[0]+","+ll[1]+"&z="+z+"&hl=en&output=embed"}
function team(ll,z){return TEAM+(ll?"&ll="+ll[0]+","+ll[1]+"&z="+z:"")}
function frame(el,url,title){var f=el.querySelector("iframe.gm");if(f&&f.getAttribute("data-u")===url)return f;
  el.innerHTML='<div class="fm"><div class="fm-w">Loading Google Maps…</div></div>';var b=el.firstChild;f=document.createElement("iframe");f.className="gm";f.title=title;f.setAttribute("data-u",url);f.setAttribute("allowfullscreen","");f.referrerPolicy="no-referrer-when-downgrade";
  f.onload=function(){b.classList.add("rdy")};f.src=url;b.appendChild(f);return f}

/* ---------- the tap map ---------- */
function ok(){if(off)return false;if(gl===null){try{var c=document.createElement("canvas");gl=!!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){gl=false}}return gl}
var EN=["coalesce",["get","name:en"],["get","name_en"],["get","name:latin"],["get","name"]];
function tidy(s){s.layers=s.layers.filter(function(l){return l.type!=="fill-extrusion"});s.layers.forEach(function(l){var t=l.layout&&l.layout["text-field"];if(t&&/name/.test(JSON.stringify(t)))l.layout["text-field"]=EN});return s}
function load(){
  if(job)return job;
  var css=document.createElement("link");css.rel="stylesheet";css.href=LIB+".css";document.head.appendChild(css);
  job=Promise.all([new Promise(function(y,n){if(window.maplibregl)return y();var s=document.createElement("script");s.src=LIB+".js";s.async=true;s.onload=y;s.onerror=n;document.head.appendChild(s)}),
    fetch(STYLE).then(function(r){if(!r.ok)throw 0;return r.json()}).then(tidy)]).then(function(a){try{if(maplibregl.getRTLTextPluginStatus()==="unavailable")maplibregl.setRTLTextPlugin(RTL,true)}catch(e){}return a[1]});
  job.catch(function(){job=null});return job;
}
/* fetch the tap map quietly, so it is ready when someone presses Move the pin */
function warm(){if(!ok()||(navigator.connection&&navigator.connection.saveData))return;var go=function(){load().catch(function(){})};window.requestIdleCallback?requestIdleCallback(go,{timeout:2500}):setTimeout(go,1200)}

var st=document.createElement("style");st.textContent=[
".fm{position:relative;width:100%;height:100%;min-height:200px;background:#E8EEF2;border-radius:inherit;overflow:hidden}",
".fm-w{position:absolute;inset:0;z-index:1;display:grid;place-items:center;color:#16143F;font-size:15px;background:#E8EEF2;transition:opacity .25s}.fm.rdy .fm-w{opacity:0;pointer-events:none}",
".fm iframe.gm{position:absolute;inset:0;width:100%!important;height:100%!important;margin:0!important;border:0;border-radius:0!important;display:block}",
".fm .maplibregl-ctrl-group button{width:44px;height:44px}.fm .maplibregl-marker{cursor:grab}",
".mbox>.fm{height:min(66vh,500px);border-radius:20px}.mbox.gmb{background:none;border:0}.mgrid.one{grid-template-columns:1fr!important}.mgrid.one>div:nth-child(2){display:none}",
".fmp{height:240px;border-radius:12px;overflow:hidden;margin-top:12px}"
].join("\n");document.head.appendChild(st);

function at(ll){return[ll[1],ll[0]]}
/* choose a point: tap, drag the pin, or press Enter to use the middle of the map */
function pick(el,o){var mk=null,m=null,dead=false,want=o.pos,view=null,r6=function(n){return+n.toFixed(6)};
  el.innerHTML='<div class="fm"><div class="fm-w">Loading map…</div></div>';var box=el.firstChild;
  function move(ll,z){m[still?"jumpTo":"easeTo"]({center:at(ll),zoom:z,duration:500})}
  function put(ll,fly){want=ll;if(!m)return;if(!mk){mk=new maplibregl.Marker({color:"#D6206E",draggable:true}).setLngLat(at(ll)).addTo(m);mk.on("dragend",function(){var c=mk.getLngLat();want=[r6(c.lat),r6(c.lng)];o.onPick(want)})}else mk.setLngLat(at(ll));if(fly)move(ll,16)}
  var to=function(c){var p=[r6(c.lat),r6(c.lng)];put(p);o.onPick(p)};
  load().then(function(style){if(dead)return;var s=want||(view&&view[0])||o.center;
    m=new maplibregl.Map({container:box,style:style,center:at(s),zoom:want?16:o.zoom,minZoom:4,maxZoom:18.5,dragRotate:false,pitchWithRotate:false,fadeDuration:0,attributionControl:{compact:true}});
    m.touchZoomRotate.disableRotation();m.keyboard.disableRotation();m.addControl(new maplibregl.NavigationControl({showCompass:false}),"top-right");
    var first=function(e){if(e.tile){m.off("sourcedata",first);box.classList.add("rdy")}};m.on("sourcedata",first);m.once("load",function(){box.classList.add("rdy")});
    m.on("click",function(e){to(e.lngLat)});m.getCanvas().addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();to(m.getCenter())}});
    if(want)put(want);m.resize();
  }).catch(function(){if(!dead&&o.onFail)o.onFail()});
  return{set:put,view:function(c,z){view=[c,z];if(m)move(c,z)},stop:function(){dead=true;if(m)m.remove()}}}

window.SGSMap={ok:ok,warm:warm,google:google,team:team,frame:frame,pick:pick,giveUp:function(){off=true}};
})();
