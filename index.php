<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Ariel Life Monitor</title>
<link rel="stylesheet" href="assets/monitor.base.css">
<link rel="stylesheet" href="assets/monitor.layout.css">
<link rel="stylesheet" href="assets/oscilloscope.css">
<link rel="stylesheet" href="assets/heart.css">
<link rel="stylesheet" href="assets/status.css">
<link rel="stylesheet" href="assets/subconscious_stream.css">
</head>

<body class="dashboard">
<div class="wrap">
  <div class="shell shell-grid">
    <div class="left-stack">
      <?php include 'blocks/oscilloscope.php'; ?>

      <div class="card card-row">
        <?php include 'blocks/heart.php'; ?>
        <?php include 'blocks/status.php'; ?>
      </div>
    </div>

    <div class="right-column">
      <?php include __DIR__ . '/blocks/subconscious_stream.php'; ?>
    </div>
  </div>
</div>

<script src="assets/monitor.core.js"></script>
<script src="assets/oscilloscope.js"></script>
<script src="assets/heart.js"></script>
<script src="assets/status.js"></script>
<script src="assets/subconscious_stream.js"></script>
</body>
</html>
