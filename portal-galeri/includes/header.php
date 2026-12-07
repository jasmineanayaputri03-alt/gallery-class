<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#FAF8F6">
  <meta name="description" content="Galeri Kelas — galeri foto & kegiatan kelas.">
  <title><?php echo isset($pageTitle) ? $pageTitle . " — Galeri Kelas" : "Galeri Kelas"; ?></title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;500;600&family=Noto+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="<?php echo isset($base_url) ? $base_url : ''; ?>assets/css/style.css">
  <?php if (isset($extra_css)) echo $extra_css; ?>
</head>
<body>

<svg class="sprite" aria-hidden="true" focusable="false">
  <symbol id="i-home" viewBox="0 0 24 24"><path d="M4 10.6 12 4l8 6.6V20a1 1 0 0 1-1 1h-4.4v-6H9.4v6H5a1 1 0 0 1-1-1v-9.4Z"/></symbol>
  <symbol id="i-camera" viewBox="0 0 24 24"><path d="M3 8.4h3.1l1.4-2h9l1.4 2H21v10.6H3V8.4Z"/><circle cx="12" cy="13.4" r="3.4"/></symbol>
  <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.2" y="5.4" width="17.6" height="15" rx="1.6"/><path d="M3.2 9.6h17.6M7.6 3.4v3.6M16.4 3.4v3.6"/></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 19.6s-7.3-4.3-7.3-9.1a4 4 0 0 1 7.3-2.4 4 4 0 0 1 7.3 2.4c0 4.8-7.3 9.1-7.3 9.1Z"/></symbol>
  <symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.1"/><path d="M19.1 14.3a1.5 1.5 0 0 0 .3 1.7l.1.1a1.8 1.8 0 1 1-2.6 2.6l-.1-.1a1.5 1.5 0 0 0-1.7-.3 1.5 1.5 0 0 0-.9 1.4v.2a1.8 1.8 0 1 1-3.6 0v-.1a1.5 1.5 0 0 0-1-1.4 1.5 1.5 0 0 0-1.7.3l-.1.1a1.8 1.8 0 1 1-2.6-2.6l.1-.1a1.5 1.5 0 0 0 .3-1.7 1.5 1.5 0 0 0-1.4-.9H4.1a1.8 1.8 0 1 1 0-3.6h.1a1.5 1.5 0 0 0 1.4-1 1.5 1.5 0 0 0-.3-1.7l-.1-.1A1.8 1.8 0 1 1 7.8 4.5l.1.1a1.5 1.5 0 0 0 1.7.3H9.7a1.5 1.5 0 0 0 .9-1.4V3.3a1.8 1.8 0 1 1 3.6 0v.1a1.5 1.5 0 0 0 .9 1.4 1.5 1.5 0 0 0 1.7-.3l.1-.1a1.8 1.8 0 1 1 2.6 2.6l-.1.1a1.5 1.5 0 0 0-.3 1.7v.1a1.5 1.5 0 0 0 1.4.9h.2a1.8 1.8 0 1 1 0 3.6h-.1a1.5 1.5 0 0 0-1.4.9Z"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.6 2.4h15.2L18 16.5Z"/><path d="M10 20.6a2 2 0 0 0 4 0"/></symbol>
  <symbol id="i-dots" viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.5" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.6" cy="10.6" r="6.2"/><path d="m15.3 15.3 4.2 4.2"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="M14.5 5.5 8 12l6.5 6.5"/></symbol>
  <symbol id="i-chev" viewBox="0 0 24 24"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></symbol>
  <symbol id="i-print" viewBox="0 0 24 24"><path d="M7 9V3.8h10V9"/><rect x="3.4" y="9" width="17.2" height="7" rx="1.4"/><path d="M7 14.4h10v5.8H7z"/></symbol>
  <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3.6v11.2M7.6 10.6 12 15l4.4-4.4M4.4 19.6h15.2"/></symbol>
  <symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 7h16M9.4 7V4.6h5.2V7M6.4 7l1 13h9.2l1-13M10 11v6M14 11v6"/></symbol>
  <symbol id="i-share" viewBox="0 0 24 24"><circle cx="18" cy="5.6" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="18.4" r="2.6"/><path d="m8.4 10.8 7.2-3.9M8.4 13.2l7.2 3.9"/></symbol>
  <symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m14 6 4 4"/></symbol>
  <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></symbol>
  <symbol id="i-eyeoff" viewBox="0 0 24 24"><path d="M4 4 20 20"/><path d="M9.6 5.9A9.7 9.7 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a17 17 0 0 1-2.9 3.7M6.2 7.7A17.3 17.3 0 0 0 2.5 12S6 18.2 12 18.2a9.9 9.9 0 0 0 3.6-.7"/><path d="M9.9 10.2a3 3 0 0 0 4.1 4.2"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.6"/><path d="M4.6 20.4a7.4 7.4 0 0 1 14.8 0"/></symbol>
  <symbol id="i-music" viewBox="0 0 24 24"><circle cx="7" cy="17.5" r="2.6"/><circle cx="18" cy="15.5" r="2.6"/><path d="M9.6 17.5V6.4l11-2v11.1"/></symbol>
</svg>

<div class="app">
  <aside class="rail" id="rail" aria-label="Navigasi utama"></aside>
  <main class="main">
    <div class="view" id="view">