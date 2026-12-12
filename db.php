

<?php

$host = "localhost";
$user = "root";
$password = "";
$database = "lib_papyrus";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

echo "Database Connected Successfully!";

?>
