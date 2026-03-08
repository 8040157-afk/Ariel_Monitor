(() => {
  const state = {
    lastBeatAt: null,
    beats: 0,
    soundEnabled: (localStorage.getItem("ariel_sound") === "on"),
    audioCtx: null,
    ws: null,
    listeners: {
      heartbeat: [],
      wsStatus: [],
      subconscious: []
    }
  };

  function on(eventName, handler){
    if (!state.listeners[eventName]) return () => {};
    state.listeners[eventName].push(handler);
    return () => {
      const idx = state.listeners[eventName].indexOf(handler);
      if (idx >= 0) state.listeners[eventName].splice(idx, 1);
    };
  }

  function emit(eventName, payload){
    const handlers = state.listeners[eventName];
    if (!handlers) return;
    handlers.forEach((handler) => {
      try { handler(payload); } catch(e) {}
    });
  }

  function ensureAudio(){
    if (!state.audioCtx){
      state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (state.audioCtx && state.audioCtx.state === "suspended"){
      state.audioCtx.resume().catch(() => {});
    }
  }

  function beep(){
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!state.audioCtx) return;

    const t0 = state.audioCtx.currentTime;
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(880, t0);
    osc.frequency.exponentialRampToValueAtTime(1320, t0 + 0.03);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.10, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07);

    osc.connect(gain);
    gain.connect(state.audioCtx.destination);

    osc.start(t0);
    osc.stop(t0 + 0.08);
  }

  function setSoundEnabled(next){
    state.soundEnabled = Boolean(next);
    localStorage.setItem("ariel_sound", state.soundEnabled ? "on" : "off");
    if (state.soundEnabled) ensureAudio();
    emit("sound", { enabled: state.soundEnabled });
  }

  function connect(){
    state.ws = new WebSocket("wss://aitek.ca/ariel/ws");

    state.ws.onopen = () => emit("wsStatus", { online: true });

    state.ws.onmessage = (event) => {
      let data;
      try { data = JSON.parse(event.data); } catch(e) { return; }

      if (data.type === "heartbeat") {
        state.beats += 1;
        state.lastBeatAt = Date.now();

        emit("heartbeat", {
          count: state.beats,
          lastBeatAt: state.lastBeatAt,
          time: data.time || new Date().toISOString(),
          heartbeat_interval_seconds: data.heartbeat_interval_seconds
        });

        emit("wsStatus", { online: true });

        beep();
      }

      if (data.subconscious_stream != null) {
        emit("subconscious", data.subconscious_stream);
      }
    };

    state.ws.onclose = () => {
      emit("wsStatus", { online: false });
      setTimeout(connect, 1200);
    };

    state.ws.onerror = () => {
      emit("wsStatus", { online: false });
      try { state.ws.close(); } catch(e) {}
    };
  }

  connect();

  window.ArielMonitor = {
    on,
    getState(){
      return {
        lastBeatAt: state.lastBeatAt,
        beats: state.beats,
        soundEnabled: state.soundEnabled
      };
    },
    setSoundEnabled
  };
})();
