<?php
$isStandalone = basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME']);
?>
<?php if ($isStandalone): ?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Status</title>
  <link rel="stylesheet" href="../assets/monitor.base.css">
  <link rel="stylesheet" href="../assets/status.css">
</head>
<body class="single-block">
  <div class="single-shell">
<?php endif; ?>

<div class="monitor status-monitor">
  <div class="monitor-title">
    <div>Life Monitor</div>
    <div class="pills">
      <button id="soundBtn" class="pill pill-btn" type="button" aria-pressed="false">SOUND: OFF</button>
      <div class="pill">LIVE</div>
    </div>
  </div>

  <div class="grid">
    <div class="kv">
      <div class="label">Status</div>
      <div class="value"><span id="dot" class="dot offline"></span><span id="wsState">DISCONNECTED</span></div>
    </div>
    <div class="kv">
      <div class="label">Interval</div>
      <div class="value" id="interval">10s</div>
    </div>
    <div class="kv">
      <div class="label">Seconds since beat</div>
      <div class="value timer" id="since">—</div>
    </div>
    <div class="kv">
      <div class="label">Last heartbeat</div>
      <div class="value" id="lastBeat">—</div>
    </div>
    <div class="kv">
      <div class="label">Beats received</div>
      <div class="value" id="count">0</div>
    </div>
  </div>

  <div class="small">
  </div>
</div>

<?php if ($isStandalone): ?>
  </div>
  <script src="../assets/monitor.core.js"></script>
  <script src="../assets/status.js"></script>
</body>
</html>
<?php endif; ?>
