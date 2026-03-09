<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function log_mail_error(string $message): void {
  $line = '[' . date('Y-m-d H:i:s') . '] ' . $message . PHP_EOL;
  @file_put_contents(__DIR__ . '/mail-error.log', $line, FILE_APPEND);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  log_mail_error('Invalid method: ' . ($_SERVER['REQUEST_METHOD'] ?? 'unknown'));
  echo json_encode(['success' => false, 'message' => 'Method not allowed']);
  exit;
}

function clean_text(string $value): string {
  return trim(preg_replace('/\s+/', ' ', strip_tags($value)) ?? '');
}

function val(string $key): string {
  return isset($_POST[$key]) ? clean_text((string)$_POST[$key]) : '';
}

$fullName = val('fullName');
if ($fullName === '') {
  $fullName = val('FullName');
}

$phone = val('PhoneNumber');
if ($phone === '') {
  $phone = val('mobile');
}

$emailInput = val('YourEmail');
$email = filter_var($emailInput, FILTER_VALIDATE_EMAIL) ? $emailInput : '';
$comment = val('comment');
$formSource = val('form_source');

$answers = [
  'question1' => val('question1'),
  'question2' => val('question2'),
  'question3' => val('question3'),
  'question4-1' => val('question4-1'),
  'question5' => val('question5')
];

if ($fullName === '' || $phone === '') {
  http_response_code(422);
  log_mail_error('Validation failed: missing fullName or phone');
  echo json_encode(['success' => false, 'message' => 'Bitte Name und Telefonnummer angeben.']);
  exit;
}

if (!preg_match('/^\d{8,15}$/', $phone)) {
  http_response_code(422);
  log_mail_error('Validation failed: invalid phone "' . $phone . '"');
  echo json_encode(['success' => false, 'message' => 'Telefonnummer nur mit Ziffern (8-15).']);
  exit;
}

$to = 'drawnooblive@gmail.com';
$subject = 'Neue Anfrage - Moroz Logistik';
$isPopupLead = ($formSource === 'popup_quick');
if ($isPopupLead) {
  $subject = 'Neue Schnellanfrage - Moroz Logistik';
} elseif ($formSource !== '') {
  $subject = 'Neue Anfrage [' . $formSource . '] - Moroz Logistik';
}

if ($isPopupLead) {
  $lines = [
    'MOROZ LOGISTIK - SCHNELLANFRAGE',
    '================================',
    'Name: ' . $fullName,
    'Telefon: ' . $phone,
    'Kommentar: ' . ($comment !== '' ? $comment : '-'),
    '--------------------------------',
    'Zeit: ' . date('Y-m-d H:i:s'),
    'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown')
  ];
} else {
  $lines = [
    'MOROZ LOGISTIK - WEBSITE ANFRAGE',
    '=================================',
    'Name: ' . $fullName,
    'Telefon: ' . $phone,
    'E-Mail: ' . ($email !== '' ? $email : '-'),
    'Kommentar: ' . ($comment !== '' ? $comment : '-'),
    '',
    'DETAILS AUS DEM FORMULAR:',
    '- Groesse Auftrag: ' . ($answers['question1'] !== '' ? $answers['question1'] : '-'),
    '- Leistung: ' . ($answers['question2'] !== '' ? $answers['question2'] : '-'),
    '- Immobilie: ' . ($answers['question3'] !== '' ? $answers['question3'] : '-'),
    '- Stockwerk: ' . ($answers['question4-1'] !== '' ? $answers['question4-1'] : '-'),
    '- Aufzug: ' . ($answers['question5'] !== '' ? $answers['question5'] : '-'),
    '',
    'Quelle: ' . ($formSource !== '' ? $formSource : 'unknown'),
    'Zeit: ' . date('Y-m-d H:i:s'),
    'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown')
  ];
}

$message = implode("\r\n", $lines);

$fromDomain = 'moroz-logistik.com';
$from = 'noreply@' . $fromDomain;
$messageId = sprintf('<%s@%s>', str_replace('.', '', uniqid('', true)), $fromDomain);

$headers = [
  'MIME-Version: 1.0',
  'Date: ' . date(DATE_RFC2822),
  'Message-ID: ' . $messageId,
  'X-Mailer: PHP/' . PHP_VERSION,
  'From: Moroz Logistik <' . $from . '>',
];

if ($email !== '') {
  $headers[] = 'Reply-To: ' . $email;
} else {
  $headers[] = 'Reply-To: ' . $to;
}

$hasAttachment = isset($_FILES['uploadPhotos']) && is_uploaded_file($_FILES['uploadPhotos']['tmp_name']);

if ($hasAttachment) {
  $file = $_FILES['uploadPhotos'];
  $maxSize = 5 * 1024 * 1024;
  if (($file['size'] ?? 0) > $maxSize) {
    http_response_code(413);
    log_mail_error('Upload too large: ' . (string)($file['size'] ?? 0));
    echo json_encode(['success' => false, 'message' => 'Foto zu gross (max 5MB).']);
    exit;
  }

  $finfo = finfo_open(FILEINFO_MIME_TYPE);
  $mime = $finfo ? finfo_file($finfo, (string)$file['tmp_name']) : '';
  if ($finfo) {
    finfo_close($finfo);
  }

  $allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!in_array($mime, $allowed, true)) {
    http_response_code(415);
    log_mail_error('Upload invalid mime: ' . (string)$mime);
    echo json_encode(['success' => false, 'message' => 'Nur Bilddateien erlaubt.']);
    exit;
  }

  $boundary = '==Multipart_Boundary_x' . md5((string)microtime(true)) . 'x';
  $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';

  $filename = preg_replace('/[^A-Za-z0-9._-]/', '_', (string)($file['name'] ?? 'upload.jpg'));
  $content = chunk_split(base64_encode((string)file_get_contents((string)$file['tmp_name'])));

  $body = "--{$boundary}\r\n";
  $body .= "Content-Type: text/plain; charset=\"UTF-8\"\r\n";
  $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
  $body .= $message . "\r\n\r\n";
  $body .= "--{$boundary}\r\n";
  $body .= "Content-Type: {$mime}; name=\"{$filename}\"\r\n";
  $body .= "Content-Disposition: attachment; filename=\"{$filename}\"\r\n";
  $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
  $body .= $content . "\r\n";
  $body .= "--{$boundary}--";

  $headersText = implode("\r\n", $headers);
  $ok = mail($to, $subject, $body, $headersText);
} else {
  $headers[] = 'Content-Type: text/plain; charset=UTF-8';
  $headersText = implode("\r\n", $headers);
  $ok = mail($to, $subject, $message, $headersText);
}

if (!$ok) {
  http_response_code(500);
  log_mail_error('mail() failed. Source: ' . ($formSource !== '' ? $formSource : 'unknown') . ', Name: ' . $fullName . ', Phone: ' . $phone);
  echo json_encode(['success' => false, 'message' => 'Mail konnte nicht gesendet werden.']);
  exit;
}

echo json_encode(['success' => true]);
