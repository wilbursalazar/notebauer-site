<?php
// Adds one to today's count for a download. It keeps the day, the file and the site the visitor came from: no address,
// no browser, no cookie. The counts sit outside the public folder, in clicks.json.
header('Cache-Control: no-store');
$files = ['Notebauer-mac-arm64.dmg', 'Notebauer-mac-intel.dmg', 'Notebauer-Windows-Setup.exe', 'Notebauer-linux-amd64.deb',
  'Notebauer-linux-arm64.deb', 'Notebauer-linux-x86_64.AppImage', 'Notebauer-linux-arm64.AppImage', 'Notebauer-Clipper.zip', 'all-downloads'];
$file = $_POST['file'] ?? '';
$from = $_POST['from'] ?? '';
$site = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !is_string($file) || !is_string($from) || !in_array($file, $files, true)
  || !in_array($site, ['notebauer.com', 'www.notebauer.com'], true)) { http_response_code(400); exit; }
$from = strtolower($from);
if ($from === '') $from = 'direct';
elseif (!preg_match('/^[a-z0-9-]+(\.[a-z0-9-]+)+$/', $from) || strlen($from) > 80) $from = 'other';

$store = @fopen(dirname(__DIR__) . '/clicks.json', 'c+');
if (!$store || !flock($store, LOCK_EX)) { http_response_code(503); exit; }
$counts = json_decode(stream_get_contents($store), true) ?: [];
$day = (new DateTime('now', new DateTimeZone('America/Los_Angeles')))->format('Y-m-d');
// A day lists at most 200 sites, so nobody can fill the file with invented ones.
if (!isset($counts[$day]['from'][$from]) && count($counts[$day]['from'] ?? []) >= 200) $from = 'other';
$counts[$day]['files'][$file] = ($counts[$day]['files'][$file] ?? 0) + 1;
$counts[$day]['from'][$from] = ($counts[$day]['from'][$from] ?? 0) + 1;
rewind($store); ftruncate($store, 0);
fwrite($store, json_encode($counts, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
fflush($store); flock($store, LOCK_UN); fclose($store);
http_response_code(204);
