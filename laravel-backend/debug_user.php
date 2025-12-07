<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);

$app->boot();

// Check the user
$user = \App\Models\User::where('email', 'test@example.com')->first();

if ($user) {
    echo "User found:\n";
    echo "ID: " . $user->id . "\n";
    echo "Email: " . $user->email . "\n";
    echo "First Name: " . $user->first_name . "\n";
    echo "Last Name: " . $user->last_name . "\n";
    echo "Role: " . $user->role . "\n";
    echo "Password Hash: " . $user->password . "\n";
    
    // Test password verification
    if (password_verify('password123', $user->password)) {
        echo "Password verification: SUCCESS\n";
    } else {
        echo "Password verification: FAILED\n";
    }
    
    // Test with different password
    if (password_verify('wrongpassword', $user->password)) {
        echo "Wrong password verification: UNEXPECTED SUCCESS\n";
    } else {
        echo "Wrong password verification: EXPECTED FAILURE\n";
    }
} else {
    echo "User not found\n";
}
