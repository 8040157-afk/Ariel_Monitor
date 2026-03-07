(() => {
  const subconsciousStream = document.getElementById("subconsciousStream");
  if (!subconsciousStream || !window.ArielMonitor) return;

  const MAX_SUBCONSCIOUS_LINES = 80;

  function appendSubconsciousLine(text){
    if (!text) return;
    const line = document.createElement("div");
    line.className = "subconscious-line";
    line.textContent = text;
    subconsciousStream.appendChild(line);

    while (subconsciousStream.children.length > MAX_SUBCONSCIOUS_LINES){
      subconsciousStream.removeChild(subconsciousStream.firstChild);
    }

    subconsciousStream.scrollTop = subconsciousStream.scrollHeight;
  }

  function handleSubconsciousPayload(payload){
    if (payload == null) return;
    if (Array.isArray(payload)){
      payload.forEach((entry) => appendSubconsciousLine(String(entry)));
      return;
    }
    appendSubconsciousLine(String(payload));
  }

  function syncPanelHeight(){
    if (!document.body.classList.contains("dashboard")) return;
    const leftStack = document.querySelector(".left-stack");
    const rightColumn = document.querySelector(".right-column");
    const panel = subconsciousStream.closest(".subconscious-panel");
    if (!leftStack || !rightColumn || !panel) return;

    const leftHeight = leftStack.getBoundingClientRect().height;
    rightColumn.style.maxHeight = `${leftHeight}px`;
    panel.style.maxHeight = `${leftHeight}px`;
  }

  syncPanelHeight();
  window.addEventListener("resize", syncPanelHeight);

  window.ArielMonitor.on("subconscious", handleSubconsciousPayload);
})();
