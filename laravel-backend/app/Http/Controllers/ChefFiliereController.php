<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\User;

class ChefFiliereController extends Controller
{
    public function students(Request $request)
    {
        $students = DB::table('users')
            ->where('role', 'student')
            ->select('id', 'first_name', 'last_name', 'email', 'student_number', 'phone', 'program_id', 'is_active')
            ->get();

        return response()->json($students);
    }

    public function professors(Request $request)
    {
        $professors = DB::table('users')
            ->where('role', 'professor')
            ->select('id', 'first_name', 'last_name', 'email', 'phone', 'is_active')
            ->get();

        return response()->json($professors);
    }

    public function modules(Request $request)
    {
        // Sample modules data - in real app, this would come from modules table
        $modules = [
            [
                'id' => 1,
                'name' => 'Web Development',
                'code' => 'WD101',
                'credits' => 6,
                'semester' => 'S1',
                'professor_id' => 1,
                'students_count' => 45
            ],
            [
                'id' => 2,
                'name' => 'Database Systems',
                'code' => 'DB201',
                'credits' => 5,
                'semester' => 'S1',
                'professor_id' => 2,
                'students_count' => 42
            ],
        ];

        return response()->json($modules);
    }

    public function grades(Request $request)
    {
        // Sample grades data
        $grades = [
            [
                'id' => 1,
                'student_id' => 1,
                'student_name' => 'John Doe',
                'module_name' => 'Web Development',
                'grade' => 15,
                'semester' => 'S1',
                'status' => 'passed'
            ],
            [
                'id' => 2,
                'student_id' => 2,
                'student_name' => 'Jane Smith',
                'module_name' => 'Database Systems',
                'grade' => 12,
                'semester' => 'S1',
                'status' => 'passed'
            ],
        ];

        return response()->json($grades);
    }

    public function absences(Request $request)
    {
        // Sample absences data
        $absences = [
            [
                'id' => 1,
                'student_id' => 1,
                'student_name' => 'John Doe',
                'module_name' => 'Web Development',
                'date' => '2024-01-15',
                'reason' => 'Medical',
                'status' => 'justified'
            ],
            [
                'id' => 2,
                'student_id' => 3,
                'student_name' => 'Bob Johnson',
                'module_name' => 'Database Systems',
                'date' => '2024-01-16',
                'reason' => 'Unexcused',
                'status' => 'unjustified'
            ],
        ];

        return response()->json($absences);
    }

    public function announcements(Request $request)
    {
        // Sample announcements for department
        $announcements = [
            [
                'id' => 1,
                'title' => 'Module Registration Open',
                'content' => 'Registration for next semester modules is now open.',
                'created_at' => now()->subDays(1),
                'author' => 'Department Office'
            ],
            [
                'id' => 2,
                'title' => 'Schedule Update',
                'content' => 'Class schedules have been updated for next week.',
                'created_at' => now()->subDays(3),
                'author' => 'Department Office'
            ],
        ];

        return response()->json($announcements);
    }

    public function storeAnnouncements(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $announcement = [
            'id' => rand(1000, 9999),
            'title' => $request->title,
            'content' => $request->content,
            'created_at' => now(),
            'author' => auth()->user()->first_name . ' ' . auth()->user()->last_name,
        ];

        return response()->json($announcement, 201);
    }

    public function statistics(Request $request)
    {
        $stats = [
            'total_students' => DB::table('users')->where('role', 'student')->count(),
            'total_modules' => 8,
            'average_grade' => 13.5,
            'attendance_rate' => 92.3,
            'pass_rate' => 87.5,
            'top_performers' => [
                ['name' => 'Alice Johnson', 'average' => 16.5],
                ['name' => 'Bob Smith', 'average' => 15.8],
                ['name' => 'Carol White', 'average' => 15.2],
            ],
        ];

        return response()->json($stats);
    }

    public function documents(Request $request)
    {
        // Sample documents data
        $documents = [
            [
                'id' => 1,
                'title' => 'Course Syllabus Template',
                'type' => 'doc',
                'category' => 'template',
                'module' => 'General',
                'professor' => 'Department',
                'upload_date' => now()->subDays(10)->format('Y-m-d'),
                'size' => '245 KB',
                'downloads' => 15,
                'description' => 'Standard syllabus template for all courses',
                'is_public' => true
            ],
            [
                'id' => 2,
                'title' => 'Exam Guidelines',
                'type' => 'pdf',
                'category' => 'exam',
                'module' => 'General',
                'professor' => 'Department',
                'upload_date' => now()->subDays(5)->format('Y-m-d'),
                'size' => '1.2 MB',
                'downloads' => 28,
                'description' => 'Guidelines for conducting exams',
                'is_public' => true
            ],
        ];

        return response()->json($documents);
    }

    public function uploadDocument(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|string|in:pdf,doc,ppt,video',
            'category' => 'required|string|in:course,assignment,exam,resource,template',
            'is_public' => 'boolean',
        ]);

        // In real app, handle file upload and save to database
        $document = [
            'id' => rand(1000, 9999),
            'title' => $request->title,
            'description' => $request->description,
            'type' => $request->type,
            'category' => $request->category,
            'module' => $request->module ?? 'General',
            'professor' => auth()->user()->first_name . ' ' . auth()->user()->last_name,
            'upload_date' => now()->format('Y-m-d'),
            'size' => '1.5 MB',
            'downloads' => 0,
            'is_public' => $request->is_public ?? true,
        ];

        return response()->json($document, 201);
    }

    public function deleteDocument(Request $request, $id)
    {
        // In real app, delete from database and storage
        return response()->json(['message' => 'Document deleted successfully']);
    }
}
