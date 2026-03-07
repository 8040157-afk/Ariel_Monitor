<?php
$isStandalone = basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME']);
?>
<?php if ($isStandalone): ?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Heart</title>
  <link rel="stylesheet" href="../assets/monitor.base.css">
  <link rel="stylesheet" href="../assets/heart.css">
</head>
<body class="single-block">
  <div class="single-shell">
<?php endif; ?>

<div class="heart">
  <h1>Ariel — Artificial Personality</h1>
  <div id="heart">❤️</div>
  <div class="status">Subconscious: <span id="state">CONNECTING...</span></div>
</div>

<?php if ($isStandalone): ?>
  </div>
  <script src="../assets/monitor.core.js"></script>
  <script src="../assets/heart.js"></script>
</body>
</html>
<?php endif; ?>
