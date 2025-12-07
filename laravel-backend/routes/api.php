<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Health check endpoint
Route::get('/health', function () {
    return response()->json(['status' => 'ok', 'message' => 'API is running']);
});

// Debug endpoint to check request data
Route::post('/debug', function (Request $request) {
    \Log::info('Debug endpoint called', [
        'method' => $request->method(),
        'headers' => $request->headers->all(),
        'input' => $request->all(),
        'content' => $request->getContent(),
    ]);
    
    return response()->json([
        'headers' => $request->headers->all(),
        'input' => $request->all(),
        'method' => $request->method(),
        'content' => $request->getContent(),
    ]);
});

// Authentication routes (public)
Route::prefix('auth')->group(function () {
    Route::post('/register', [\App\Http\Controllers\AuthController::class, 'register']);
    Route::post('/login', [\App\Http\Controllers\AuthController::class, 'login']);
    Route::post('/logout', [\App\Http\Controllers\AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('/me', [\App\Http\Controllers\AuthController::class, 'me'])->middleware('auth:sanctum');
});

// Debug login endpoint
Route::post('/debug-login', function (Request $request) {
    \Log::info('Debug login request', [
        'headers' => $request->headers->all(),
        'input' => $request->all(),
        'content' => $request->getContent(),
    ]);
    
    // Try to find the user
    $user = \App\Models\User::where('email', $request->email)->first();
    
    if (!$user) {
        return response()->json([
            'error' => 'User not found',
            'email' => $request->email,
            'request_data' => $request->all(),
        ]);
    }
    
    // Test password verification
    $passwordValid = \Illuminate\Support\Facades\Hash::check($request->password, $user->password);
    
    return response()->json([
        'user_found' => true,
        'password_valid' => $passwordValid,
        'user_id' => $user->id,
        'request_email' => $request->email,
        'request_password_length' => strlen($request->password),
        'stored_password_hash' => $user->password,
    ]);
});

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    // Student routes
    Route::prefix('student')->group(function () {
        Route::get('/schedule', [\App\Http\Controllers\StudentController::class, 'schedule']);
        Route::get('/courses', [\App\Http\Controllers\StudentController::class, 'courses']);
        Route::get('/grades', [\App\Http\Controllers\StudentController::class, 'grades']);
        Route::get('/announcements', [\App\Http\Controllers\StudentController::class, 'announcements']);
        Route::get('/absences', [\App\Http\Controllers\StudentController::class, 'absences']);
        Route::post('/grades/pdf', [\App\Http\Controllers\StudentController::class, 'downloadGradesPDF']);
    });
    
    // Professor routes
    Route::prefix('professor')->group(function () {
        Route::get('/dashboard', [\App\Http\Controllers\ProfessorController::class, 'dashboard']);
        Route::get('/schedule', [\App\Http\Controllers\ProfessorController::class, 'schedule']);
        Route::get('/students', [\App\Http\Controllers\ProfessorController::class, 'students']);
        Route::get('/grades', [\App\Http\Controllers\ProfessorController::class, 'grades']);
        Route::post('/grades', [\App\Http\Controllers\ProfessorController::class, 'storeGrades']);
        Route::get('/absences', [\App\Http\Controllers\ProfessorController::class, 'absences']);
        Route::post('/absences', [\App\Http\Controllers\ProfessorController::class, 'storeAbsences']);
        Route::get('/announcements', [\App\Http\Controllers\ProfessorController::class, 'announcements']);
        Route::post('/announcements', [\App\Http\Controllers\ProfessorController::class, 'storeAnnouncements']);
    });
    
    // Director routes
    Route::prefix('director')->group(function () {
        Route::get('/statistics', [\App\Http\Controllers\DirectorController::class, 'statistics']);
        Route::get('/departments', [\App\Http\Controllers\DirectorController::class, 'departments']);
        Route::get('/professors', [\App\Http\Controllers\DirectorController::class, 'professors']);
        Route::get('/students', [\App\Http\Controllers\DirectorController::class, 'students']);
        Route::get('/announcements', [\App\Http\Controllers\DirectorController::class, 'announcements']);
        Route::post('/announcements', [\App\Http\Controllers\DirectorController::class, 'storeAnnouncements']);
        Route::get('/calendar', [\App\Http\Controllers\DirectorController::class, 'calendar']);
        Route::get('/reports', [\App\Http\Controllers\DirectorController::class, 'reports']);
        Route::post('/reports/generate', [\App\Http\Controllers\DirectorController::class, 'generateReport']);
    });
    
    // Chef de Filiere routes
    Route::prefix('chef-filiere')->group(function () {
        Route::get('/students', [\App\Http\Controllers\ChefFiliereController::class, 'students']);
        Route::get('/professors', [\App\Http\Controllers\ChefFiliereController::class, 'professors']);
        Route::get('/modules', [\App\Http\Controllers\ChefFiliereController::class, 'modules']);
        Route::get('/grades', [\App\Http\Controllers\ChefFiliereController::class, 'grades']);
        Route::get('/absences', [\App\Http\Controllers\ChefFiliereController::class, 'absences']);
        Route::get('/announcements', [\App\Http\Controllers\ChefFiliereController::class, 'announcements']);
        Route::post('/announcements', [\App\Http\Controllers\ChefFiliereController::class, 'storeAnnouncements']);
        Route::get('/statistics', [\App\Http\Controllers\ChefFiliereController::class, 'statistics']);
        Route::get('/documents', [\App\Http\Controllers\ChefFiliereController::class, 'documents']);
        Route::post('/documents', [\App\Http\Controllers\ChefFiliereController::class, 'uploadDocument']);
        Route::delete('/documents/{id}', [\App\Http\Controllers\ChefFiliereController::class, 'deleteDocument']);
    });
    
    // Course routes
    Route::apiResource('courses', \App\Http\Controllers\CourseController::class);
});

// Fallback route for 404
Route::fallback(function () {
    return response()->json(['error' => 'Endpoint not found'], 404);
});
