(() => {
  const ecgCanvas = document.getElementById("ecg");
  const ecgInfo = document.getElementById("ecgInfo");

  if (!ecgCanvas || !ecgInfo || !window.ArielMonitor) return;

  const HB_INTERVAL_SEC = 10;
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  const ctx = ecgCanvas.getContext("2d");

  let W = 0, H = 0, mid = 0;
  let signalBuf = null;
  let noiseBuf = null;
  let head = 0;
  let lastRenderTs = 0;

  const BEATS_ON_SCREEN = 3;
  const WINDOW_SEC = HB_INTERVAL_SEC * BEATS_ON_SCREEN;

  function resize(){
    const rect = ecgCanvas.getBoundingClientRect();
    ecgCanvas.width  = Math.floor(rect.width * dpr);
    ecgCanvas.height = Math.floor(rect.height * dpr);
    W = ecgCanvas.width;
    H = ecgCanvas.height;
    mid = H * 0.58;

    signalBuf = new Float32Array(W);
    noiseBuf = new Float32Array(W);
    signalBuf.fill(0);
    noiseBuf.fill(0);
    head = 0;
  }

  resize();
  window.addEventListener("resize", resize);

  let baselinePhase1 = Math.random() * Math.PI * 2;
  let baselinePhase2 = Math.random() * Math.PI * 2;
  let drift = 0;
  let driftVel = 0;
  let baselineRW = 0;
  let micro = 0;
  let sampleClock = 0;

  function addBaselineSample(){
    const t = sampleClock / (48 * dpr);

    baselinePhase1 += 0.004 + (Math.random() - 0.5) * 0.0008;
    baselinePhase2 += 0.007 + (Math.random() - 0.5) * 0.0012;

    driftVel += (Math.random() - 0.5) * 0.002;
    driftVel *= 0.985;
    drift += driftVel;
    drift *= 0.995;

    baselineRW += (Math.random() - 0.5) * (H * 0.00028);
    baselineRW = Math.max(-(H * 0.020), Math.min(H * 0.020, baselineRW));

    micro += (Math.random() - 0.5) * 0.18;
    micro *= 0.6;

    const baseline =
      Math.sin(t + baselinePhase1) * (H * 0.010) +
      Math.sin(t * 2.7 + baselinePhase2) * (H * 0.006) +
      Math.sin(t * 7.1) * (H * 0.002) +
      drift * (H * 0.010) +
      baselineRW +
      micro * (H * 0.0026) +
      (Math.random() - 0.5) * (H * 0.0009);

    sampleClock += 1;
    return baseline;
  }

  function injectBeat(){
    if (!signalBuf) return;

    const baseA = H * 0.46;
    const A = baseA * (0.9 + Math.random() * 0.2);
    const tWaveScale = 0.85 + Math.random() * 0.30;
    const widthScale = 0.90 + Math.random() * 0.20;
    const span = Math.floor(52 * dpr * widthScale);

    const jitter = Math.round((Math.random() - 0.5) * 6 * dpr);
    const xPos = (Math.floor(W * 0.80) + jitter + W) % W;
    const start = (head + xPos) % W;

    for (let i = 0; i < span; i++){
      const p = Math.exp(-Math.pow((i - span*0.18)/(span*0.10),2)) * (A * 0.06);
      const q = -Math.exp(-Math.pow((i - span*0.30)/(span*0.06),2)) * (A * 0.22);
      const r =  Math.exp(-Math.pow((i - span*0.35)/(span*0.035),2)) * (A * 1.00);
      const s = -Math.exp(-Math.pow((i - span*0.43)/(span*0.055),2)) * (A * 0.35);
      const t = Math.exp(-Math.pow((i - span*0.72)/(span*0.16),2)) * (A * 0.18) * tWaveScale;

      const v = p + q + r + s + t;

      const idx = (start + i) % W;
      signalBuf[idx] = Math.max(signalBuf[idx] * 0.15, v);
    }
  }

  function drawGrid(){
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle = "rgba(210,220,230,0.14)";
    ctx.lineWidth = 1 * dpr;

    const step = 24 * dpr;
    for(let x=0; x<=W; x+=step){
      ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke();
    }
    for(let y=0; y<=H; y+=step){
      ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke();
    }
  }

  function render(ts){
    if (!signalBuf || !noiseBuf) { requestAnimationFrame(render); return; }
    if (!lastRenderTs) lastRenderTs = ts;
    const dt = Math.min(0.05, (ts - lastRenderTs) / 1000);
    lastRenderTs = ts;

    const pxPerSec = W / WINDOW_SEC;
    const advance = pxPerSec * dt;
    const steps = Math.max(1, Math.floor(advance));

    for (let k=0; k<steps; k++){
      signalBuf[head] *= 0.08;
      noiseBuf[head] = addBaselineSample();
      head = (head + 1) % W;
    }

    drawGrid();

    ctx.strokeStyle = "rgba(255,255,255,0.98)";
    ctx.lineWidth = 2 * dpr;
    ctx.shadowColor = "rgba(255,255,255,0.35)";
    ctx.shadowBlur = 10 * dpr;

    ctx.beginPath();
    for (let x=0; x<W; x++){
      const idx = (head + x) % W;
      const y = mid - (signalBuf[idx] + noiseBuf[idx]);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const lastBeatAt = window.ArielMonitor.getState().lastBeatAt;
    if (lastBeatAt){
      ecgInfo.textContent = `last beat: ${Math.floor((Date.now() - lastBeatAt)/1000)}s ago`;
    } else {
      ecgInfo.textContent = `waiting…`;
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);

  window.ArielMonitor.on("heartbeat", () => {
    injectBeat();
  });
})();
