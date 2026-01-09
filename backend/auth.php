<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

include_once 'db.php';

$data = json_decode(file_get_contents("php://input"));
$action = isset($_GET['action']) ? $_GET['action'] : '';

if ($action == 'send_otp') {
    $email = $data->email;
    $otp = rand(1000, 9999);

    // Check if entry exists for email
    $stmt = $conn->prepare("SELECT id FROM verification_codes WHERE email = ?");
    $stmt->execute([$email]);

    if ($stmt->rowCount() > 0) {
        $stmt = $conn->prepare("UPDATE verification_codes SET otp = ? WHERE email = ?");
        $stmt->execute([$otp, $email]);
    } else {
        $stmt = $conn->prepare("INSERT INTO verification_codes (email, otp) VALUES (?, ?)");
        $stmt->execute([$email, $otp]);
    }

    echo json_encode(["status" => "success", "message" => "OTP sent to $email", "otp" => $otp]);

} elseif ($action == 'verify_otp') {
    $email = $data->email;
    $input_otp = $data->otp;

    $stmt = $conn->prepare("SELECT otp FROM verification_codes WHERE email = ?");
    $stmt->execute([$email]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($row && $row['otp'] == $input_otp) {
        // Mark verified in the verification table or return success so frontend knows
        // If user exists in users table, update them too
        $stmt = $conn->prepare("UPDATE users SET is_verified = 1 WHERE email = ?");
        $stmt->execute([$email]);

        echo json_encode(["status" => "success", "message" => "OTP Verified"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Invalid OTP"]);
    }

} elseif ($action == 'reset_password') {
    $email = $data->email;
    $new_password = password_hash($data->new_password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("UPDATE users SET password = ? WHERE email = ?");
    if ($stmt->execute([$new_password, $email])) {
        echo json_encode(["status" => "success", "message" => "Password updated"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to update password"]);
    }
}
?>