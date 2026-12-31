$("bPause").onclick=()=>{if(!paused){pauseNow();say(["paused"],true)}else{unpause();say(["weiter"],true);saveRun()}};
$("bStop").onclick=()=>{if(running)confirmStop();else stop()};
$("bBack").onclick=()=>{$("done").style.display="none";$("menu").style.display="block";renderMenu();window.scrollTo(0,0)};
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&running){pauseNow()}
if(document.visibilityState==="visible"){if(running)lock();else renderMenu()}});
chips("music",[0,.35,.7],musVol,v=>v===0?"aus":v===.35?"leise":"mittel",v=>{musVol=v;lsSet("musvol",v);if(!v)musStop();else musApply()});
backGuard();document.addEventListener("pointerdown",backGuard,{once:true});
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
setupVoice();renderMenu();initApi();checkResume();if(!API_URL&&!ls("helpSeen",0))showHelp();
