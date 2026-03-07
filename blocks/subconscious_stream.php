<?php
$isStandalone = basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME']);
?>
<?php if ($isStandalone): ?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Subconscious Stream</title>
  <link rel="stylesheet" href="../assets/monitor.base.css">
  <link rel="stylesheet" href="../assets/subconscious_stream.css">
</head>
<body class="single-block">
  <div class="single-shell">
<?php endif; ?>

<div class="monitor subconscious-panel">
  <div class="monitor-title">
    <div>Subconscious Stream</div>
  </div>
  <div class="subconscious-stream" id="subconsciousStream" aria-live="polite"></div>
</div>

<?php if ($isStandalone): ?>
  </div>
  <script src="../assets/monitor.core.js"></script>
  <script src="../assets/subconscious_stream.js"></script>
</body>
</html>
<?php endif; ?>
