<?php
$isStandalone = basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME']);
?>
<?php if ($isStandalone): ?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Oscilloscope</title>
  <link rel="stylesheet" href="../assets/monitor.base.css">
  <link rel="stylesheet" href="../assets/oscilloscope.css">
</head>
<body class="single-block">
  <div class="single-shell">
<?php endif; ?>

<div class="monitor oscilloscope">
  <div class="monitor-title">
    <div>Oscilloscope</div>
    <div class="pills">
      <div class="pill">ECG</div>
    </div>
  </div>
  <div class="ecg">
    <div class="label">Ariel Heart Signal</div>
    <div class="right" id="ecgInfo">waiting…</div>
    <canvas id="ecg"></canvas>
  </div>
</div>

<?php if ($isStandalone): ?>
  </div>
  <script src="../assets/monitor.core.js"></script>
  <script src="../assets/oscilloscope.js"></script>
</body>
</html>
<?php endif; ?>
