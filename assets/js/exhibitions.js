// Рендер таймлайну виставок з data/exhibitions.json
fetch("data/exhibitions.json").then(r=>r.json()).then(d=>{
  row(document.getElementById("ex-personal"), d.personal, true);
  row(document.getElementById("ex-group"), d.group, false);
}).catch(()=>{
  const w=document.getElementById("ex-personal");
  if(w)w.innerHTML='<p>Не вдалося завантажити список виставок.</p>';
});

function row(host, list, bold){
  if(!host)return;
  host.innerHTML = list.map(e=>`
    <div class="ex-row">
      <span class="yr">${e.year}</span>
      <span class="ev">${bold?`<b>«${e.title}»</b>`:`«${e.title}»`} — ${e.place}</span>
      <span class="city">${e.city||""}</span>
    </div>`).join("");
}
