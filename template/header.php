<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aplikasi Modular</title>
<style>
  body { font-family: Arial, sans-serif; margin: 0; }
  header, footer { background: #2c3e50; color: #fff; padding: 10px 20px; }
  .layout { display: flex; }
  nav { width: 200px; padding: 20px; background: #ecf0f1; min-height: 70vh; }
  nav a { display: block; margin-bottom: 10px; }
  main { flex: 1; padding: 20px; }
  table { border-collapse: collapse; }
  td, th { border: 1px solid #aaa; padding: 6px 10px; }
</style>
</head>
<body>
<header><h1>Aplikasi Modular PHP</h1></header>
<div class="layout">
<?php include __DIR__ . "/sidebar.php"; ?>
<main>