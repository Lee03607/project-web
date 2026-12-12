
<?php

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $username = trim($_POST["username"] ?? "");
    $password = $_POST["password"] ?? "";

    if (empty($username) || empty($password)) {

        die("Please fill all fields.");

    }

    // Check username
    $check = $conn->prepare(
        "SELECT id FROM users WHERE username = ?"
    );

    $check->bind_param("s", $username);
    $check->execute();

    $result = $check->get_result();

    if ($result->num_rows > 0) {

        echo "Username already exists.";

    } else {

        // Hash password
        $hashedPassword = password_hash(
            $password,
            PASSWORD_DEFAULT
        );

        // Insert user
        $sql = $conn->prepare(
            "INSERT INTO users (username, password) VALUES (?, ?)"
        );

        $sql->bind_param("ss", $username, $hashedPassword);

        if ($sql->execute()) {

            echo "Account created successfully!";

        } else {

            echo "Registration failed.";

        }

        $sql->close();
    }

    $check->close();

} else {

    echo "Please submit the registration form.";

}

$conn->close();

?>
