(() => {
  const dot = document.getElementById("dot");
  const wsState = document.getElementById("wsState");
  const intervalEl = document.getElementById("interval");
  const sinceEl = document.getElementById("since");
  const lastBeatEl = document.getElementById("lastBeat");
  const countEl = document.getElementById("count");
  const soundBtn = document.getElementById("soundBtn");

  if (!dot || !wsState || !intervalEl || !sinceEl || !lastBeatEl || !countEl || !soundBtn || !window.ArielMonitor) return;

  function formatLocalClock(isoLike){
    const d = new Date(isoLike);
    if (Number.isNaN(d.getTime())) return "—";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function syncSoundUI(enabled){
    soundBtn.classList.toggle("on", enabled);
    soundBtn.textContent = enabled ? "SOUND: ON" : "SOUND: OFF";
    soundBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
  }

  function setWsOnline(isOnline){
    dot.classList.toggle("online", isOnline);
    dot.classList.toggle("offline", !isOnline);
    wsState.textContent = isOnline ? "CONNECTED" : "DISCONNECTED";
  }

  soundBtn.addEventListener("click", () => {
    const current = window.ArielMonitor.getState().soundEnabled;
    window.ArielMonitor.setSoundEnabled(!current);
    syncSoundUI(!current);
  });

  syncSoundUI(window.ArielMonitor.getState().soundEnabled);

  window.ArielMonitor.on("wsStatus", ({ online }) => {
    setWsOnline(online);
  });

  window.ArielMonitor.on("heartbeat", ({ count, lastBeatAt, time, heartbeat_interval_seconds: heartbeatIntervalSeconds }) => {
    countEl.textContent = String(count);
    lastBeatEl.textContent = time ? formatLocalClock(time) : "—";
    sinceEl.textContent = "0s";

    const intervalSeconds = Number(heartbeatIntervalSeconds);
    if (Number.isFinite(intervalSeconds)) {
      intervalEl.textContent = `${intervalSeconds}s`;
    }

    if (lastBeatAt) {
      const timer = () => {
        sinceEl.textContent = `${Math.floor((Date.now() - lastBeatAt)/1000)}s`;
      };
      timer();
    }
  });

  setInterval(() => {
    const lastBeatAt = window.ArielMonitor.getState().lastBeatAt;
    if (!lastBeatAt) { sinceEl.textContent = "—"; return; }
    sinceEl.textContent = `${Math.floor((Date.now() - lastBeatAt)/1000)}s`;
  }, 200);
})();
