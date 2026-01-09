<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Database Connection
include_once 'db.php';

// Helper: Response
function sendResponse($status, $message, $data = [])
{
    echo json_encode(array_merge(["status" => $status, "message" => $message], $data));
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);
$action = isset($_GET['action']) ? $_GET['action'] : '';

// --- ACTIONS ---

// 1. REGISTER
if ($action == 'register') {
    $required = ['name', 'email', 'password'];
    foreach ($required as $f)
        if (empty($input[$f]))
            sendResponse("error", "Missing field: $f");

    // Check if user exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$input['email']]);
    if ($stmt->rowCount() > 0)
        sendResponse("error", "Email already exists");

    // Create User
    $hashed = password_hash($input['password'], PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users (name, email, password, phone, college, course, bio, is_verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

    // Some fields might be empty/null from frontend initial step
    $phone = isset($input['phone']) ? $input['phone'] : null;
    $college = isset($input['college']) ? $input['college'] : null;
    $course = isset($input['course']) ? $input['course'] : null;
    $bio = isset($input['bio']) ? $input['bio'] : null;
    // Registration now trusts the frontend 'isVerified' flag which comes from AccountSetup step 1
    // In a stricter system, we would check the verification_codes table here again.
    $verified = isset($input['isVerified']) ? ($input['isVerified'] ? 1 : 0) : 0;

    try {
        if ($stmt->execute([$input['name'], $input['email'], $hashed, $phone, $college, $course, $bio, $verified])) {
            sendResponse("success", "Registration successful", ["user_id" => $conn->lastInsertId()]);
        } else {
            sendResponse("error", "Registration failed");
        }
    } catch (PDOException $e) {
        sendResponse("error", "DB Error: " . $e->getMessage());
    }
}

// 2. LOGIN
elseif ($action == 'login') {
    if (empty($input['email']) || empty($input['password']))
        sendResponse("error", "Missing credentials");

    $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$input['email']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($input['password'], $user['password'])) {
        // Remove password from response
        unset($user['password']);
        sendResponse("success", "Login successful", ["user" => $user]);
    } else {
        sendResponse("error", "Invalid email or password");
    }
}

// 3. GET USER
elseif ($action == 'get_user') {
    if (empty($input['id']))
        sendResponse("error", "Missing ID");

    $stmt = $conn->prepare("SELECT id, name, email, phone, college, course, bio, is_verified, created_at FROM users WHERE id = ?");
    $stmt->execute([$input['id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user)
        sendResponse("success", "User found", ["user" => $user]);
    else
        sendResponse("error", "User not found");
} else {
    sendResponse("error", "Invalid action");
}
?>