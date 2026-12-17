<?php
// Συμβατότητα PHP 5.6 - 8.6 (Persistent JSON Storage)
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');

$dataDir = __DIR__ . DIRECTORY_SEPARATOR . 'data';
$jsonFile = $dataDir . DIRECTORY_SEPARATOR . 'notes.json';

if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
}

// Αρχικοποίηση JSON αρχείου με demo δεδομένα αν δεν υπάρχει
if (!file_exists($jsonFile)) {
    $initialNotes = array(
        array(
            'id' => 101,
            'title' => 'Publish monthly ASCOOS stack script',
            'comment' => 'Include JML inline blocks, BootLib modals, and jAscoos modules.',
            'status' => 'Completed',
            'progress' => 100,
            'created_at' => date('Y-m-d H:i')
        ),
        array(
            'id' => 102,
            'title' => 'Test BootLib Modal & JSON persistence',
            'comment' => 'Verify PHP 5.6 to 8.6 compatibility on Linux & Windows hosts.',
            'status' => 'Active',
            'progress' => 75,
            'created_at' => date('Y-m-d H:i')
        )
    );
    file_put_contents($jsonFile, json_encode($initialNotes, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

function readNotes($file) {
    if (!file_exists($file)) {
        return array();
    }
    $content = file_get_contents($file);
    $decoded = json_decode($content, true);
    return is_array($decoded) ? $decoded : array();
}

function writeNotes($file, $notes) {
    return file_put_contents($file, json_encode(array_values($notes), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
}

$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';
$notes = readNotes($jsonFile);

// 1. Προσθήκη νέου Task Note (POST)
if ($method === 'POST') {
    $rawInput = file_get_contents('php://input');
    $data = json_decode($rawInput, true);

    if (!is_array($data) || !isset($data['title']) || trim($data['title']) === '') {
        http_response_code(400);
        echo json_encode(array('ok' => false, 'message' => 'Title is required.'));
        exit;
    }

    $title = htmlspecialchars(trim($data['title']), ENT_QUOTES, 'UTF-8');
    $comment = isset($data['comment']) ? htmlspecialchars(trim($data['comment']), ENT_QUOTES, 'UTF-8') : '';
    $status = isset($data['status']) ? htmlspecialchars(trim($data['status']), ENT_QUOTES, 'UTF-8') : 'Active';
    $progress = isset($data['progress']) ? (int)$data['progress'] : 50;
    if ($progress < 0) $progress = 0;
    if ($progress > 100) $progress = 100;

    $newNote = array(
        'id' => rand(103, 9999),
        'title' => $title,
        'comment' => $comment,
        'status' => $status,
        'progress' => $progress,
        'created_at' => date('Y-m-d H:i')
    );

    array_unshift($notes, $newNote);
    writeNotes($jsonFile, $notes);

    echo json_encode(array('ok' => true, 'message' => 'Task note saved to JSON!', 'note' => $newNote));
    exit;
}

// 2. Διαγραφή ενός note ή Καθαρισμός όλων (DELETE)
if ($method === 'DELETE') {
    $action = isset($_GET['action']) ? $_GET['action'] : '';

    if ($action === 'clear') {
        writeNotes($jsonFile, array());
        echo json_encode(array('ok' => true, 'message' => 'All task notes cleared from JSON!'));
        exit;
    }

    $deleteId = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    $filtered = array();
    foreach ($notes as $item) {
        if ((int)$item['id'] !== $deleteId) {
            $filtered[] = $item;
        }
    }
    writeNotes($jsonFile, $filtered);

    echo json_encode(array('ok' => true, 'message' => 'Note #' . $deleteId . ' deleted from JSON.'));
    exit;
}

// 3. Ανάκτηση δεδομένων & Server Telemetry (GET)
$memoryMb = round(memory_get_usage(true) / 1048576, 2);
$serverSoftware = isset($_SERVER['SERVER_SOFTWARE']) ? $_SERVER['SERVER_SOFTWARE'] : 'Web Server';

echo json_encode(array(
    'ok' => true,
    'server' => array(
        'php_version' => PHP_VERSION,
        'os' => PHP_OS,
        'software' => $serverSoftware,
        'memory_mb' => $memoryMb,
        'timestamp' => date('Y-m-d H:i:s')
    ),
    'notes' => $notes
));
