(() => {
  const heart = document.getElementById("heart");
  const stateEl = document.getElementById("state");

  if (!heart || !stateEl || !window.ArielMonitor) return;

  function animateHeart(){
    heart.classList.add("beat");
    setTimeout(() => heart.classList.remove("beat"), 180);
  }

  function setWsState(isOnline){
    stateEl.textContent = isOnline ? "ONLINE" : "OFFLINE";
  }

  window.ArielMonitor.on("heartbeat", () => {
    animateHeart();
  });

  window.ArielMonitor.on("wsStatus", ({ online }) => {
    setWsState(online);
  });
})();
