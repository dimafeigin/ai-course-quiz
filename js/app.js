const statusEl = document.getElementById("status");
const retryEl = document.getElementById("retry");

// textContent ולא innerHTML: הטקסט מוצג תמיד כטקסט
function showStatus(text, className) {
  statusEl.textContent = text;
  statusEl.className = className;
}

async function loadStatus() {
  retryEl.hidden = true;

  if (!CONFIG.supabaseUrl || !CONFIG.supabaseKey) {
    showStatus("עוד לא חובר בסיס נתונים.", "muted");
    return;
  }

  showStatus("טוען...", "muted");
  try {
    const response = await fetch(CONFIG.supabaseUrl + "/rest/v1/rpc/get_site_status", {
      method: "POST",
      headers: { apikey: CONFIG.supabaseKey, "Content-Type": "application/json" },
      body: "{}",
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error("HTTP " + response.status);

    const message = await response.json();
    if (!message) throw new Error("לא התקבל נתון");
    showStatus("✓ " + message, "ok");
  } catch (error) {
    console.error(error);
    showStatus("✗ לא הצלחנו להתחבר. בדוק את החיבור לאינטרנט ונסה שוב.", "error");
    retryEl.hidden = false;
  }
}

retryEl.addEventListener("click", loadStatus);
loadStatus();
