

<?php

session_start();

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $username = $_POST["username"];
    $password = $_POST["password"];

    if (empty($username) || empty($password)) {

        echo "Please fill all fields.";

    } else {

        // Search for username
        $sql = "SELECT * FROM users WHERE username = ?";

        $stmt = $conn->prepare($sql);
        $stmt->bind_param("s", $username);
        $stmt->execute();

        $result = $stmt->get_result();

        if ($result->num_rows == 1) {

            $user = $result->fetch_assoc();

            // Check password
            if (password_verify($password, $user["password"])) {

                $_SESSION["username"] = $user["username"];
                $_SESSION["user_id"] = $user["id"];

                echo "Welcome to Lib Papyrus!";

            } else {

                echo "Incorrect password.";

            }

        } else {

            echo "Username not found.";

        }

        $stmt->close();
    }
}

$conn->close();

?>
