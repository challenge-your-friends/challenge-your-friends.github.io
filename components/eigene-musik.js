// ---------- Eigene Musik (6.12.2026): Playlist in Spotify & Co. – App-Musik aus, Stimme optional, Piepen immer ----------
const MAPPS=[["spotify","Spotify","https://open.spotify.com/"],["ytm","YouTube Music","https://music.youtube.com/"],["apple","Apple Music","https://music.apple.com/"],["amazon","Amazon Music","https://music.amazon.de/"],["own","Andere App","" ]];
let extWait=false;
function musBtnLbl(){const a=ls("extmus","");const x=MAPPS.find(m=>m[0]===a);$("bMus").textContent=a?"🎵 "+(x?x[1]:"Eigene Musik")+" · ändern":"🎵 Eigene Musik"}
$("bMus").onclick=()=>{const a=ls("extmus","");
  $("mTxt").innerHTML='<b>🎵 Eigene Musik</b><br><span style="font-size:14px">Spiel deine Playlist in deiner Musik-App. Die App-Musik geht dann aus, das Piepen bei den letzten 3 Sekunden kommt immer laut über deine Musik.</span>'
   +'<div style="display:grid;gap:6px;margin:10px 0">'+MAPPS.map(m=>'<button class="chip" data-ma="'+m[0]+'" style="padding:10px;'+(a===m[0]?'border-color:var(--acc);color:var(--acc)':'')+'">'+m[1]+'</button>').join("")+'</div>'
   +'<div class="row" style="justify-content:center;gap:6px"><button class="chip" data-q="0" style="'+(!quiet?'border-color:var(--acc);color:var(--acc)':'')+'">🗣️ Stimme an</button><button class="chip" data-q="1" style="'+(quiet?'border-color:var(--acc);color:var(--acc)':'')+'">🔕 nur Piepen</button></div>'
   +(a?'<button class="chip" data-ma="" style="margin-top:10px">🎶 Zurück zur App-Musik</button>':'');
  $("mYes").textContent="Fertig";$("mNo").textContent="Schließen";$("modal").style.display="flex";const close=()=>{$("modal").style.display="none"};$("mYes").onclick=close;$("mNo").onclick=close;
  $("mTxt").querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{quiet=+b.dataset.q;lsSet("quiet",quiet);$("mTxt").querySelectorAll("[data-q]").forEach(x=>{const on=+x.dataset.q===quiet;x.style.borderColor=on?"var(--acc)":"";x.style.color=on?"var(--acc)":""})});
  $("mTxt").querySelectorAll("[data-ma]").forEach(b=>b.onclick=()=>{const id=b.dataset.ma,m=MAPPS.find(x=>x[0]===id);lsSet("extmus",id);lsSet("extmusT",Date.now());audSess();close();musBtnLbl();
    if(!id){if(running&&steps[idx]){musWant=musFor(steps[idx]);musStart()}toast("🎶 App-Musik wieder an");return}
    musStop();if(running&&!paused)pauseNow();extWait=running;
    if(m&&m[2]){try{window.open(m[2],"_blank")}catch(e){location.href=m[2]}}
    toast(running?"⏸ Pausiert – Playlist starten und zurück zu CYF kommen":"🎵 Starte deine Playlist – App-Musik ist aus")})};
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")audSess();if(document.visibilityState!=="visible"||!extWait||!running)return;extWait=false;
  setTimeout(()=>ask("🎵 Läuft deine Musik? Dann geht's weiter.",()=>{unlockAudio().then(()=>beep(880,.08));if(paused){unpause();saveRun()}},null,"▶ Weiter","Noch nicht"),400)});
musBtnLbl();
