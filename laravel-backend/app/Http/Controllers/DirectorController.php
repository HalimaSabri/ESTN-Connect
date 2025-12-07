<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\User;

class DirectorController extends Controller
{
    public function statistics(Request $request)
    {
        $stats = [
            'total_students' => DB::table('users')->where('role', 'student')->count(),
            'total_professors' => DB::table('users')->where('role', 'professor')->count(),
            'total_chefs' => DB::table('users')->where('role', 'chef_filiere')->count(),
            'active_students' => DB::table('users')->where('role', 'student')->where('is_active', 1)->count(),
            'recent_registrations' => DB::table('users')
                ->where('role', 'student')
                ->orderBy('created_at', 'desc')
                ->limit(10)
                ->get(['id', 'first_name', 'last_name', 'email', 'created_at']),
        ];

        return response()->json($stats);
    }

    public function departments(Request $request)
    {
        // Sample departments data - in real app, this would come from departments table
        $departments = [
            ['id' => 1, 'name' => 'Computer Science', 'code' => 'CS', 'students_count' => 150],
            ['id' => 2, 'name' => 'Mathematics', 'code' => 'MATH', 'students_count' => 120],
            ['id' => 3, 'name' => 'Physics', 'code' => 'PHY', 'students_count' => 80],
        ];

        return response()->json($departments);
    }

    public function professors(Request $request)
    {
        $professors = DB::table('users')
            ->where('role', 'professor')
            ->select('id', 'first_name', 'last_name', 'email', 'phone', 'is_active')
            ->get();

        return response()->json($professors);
    }

    public function students(Request $request)
    {
        $students = DB::table('users')
            ->where('role', 'student')
            ->select('id', 'first_name', 'last_name', 'email', 'student_number', 'phone', 'is_active')
            ->get();

        return response()->json($students);
    }

    public function announcements(Request $request)
    {
        // Sample announcements - in real app, this would come from announcements table
        $announcements = [
            [
                'id' => 1,
                'title' => 'Exam Schedule Updated',
                'content' => 'Final exam schedule has been updated for all departments.',
                'created_at' => now()->subDays(2),
                'author' => 'Director Office'
            ],
            [
                'id' => 2,
                'title' => 'Holiday Notice',
                'content' => 'University will be closed for holidays from next week.',
                'created_at' => now()->subDays(5),
                'author' => 'Director Office'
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

        // In real app, save to announcements table
        $announcement = [
            'id' => rand(1000, 9999),
            'title' => $request->title,
            'content' => $request->content,
            'created_at' => now(),
            'author' => auth()->user()->first_name . ' ' . auth()->user()->last_name,
        ];

        return response()->json($announcement, 201);
    }

    public function calendar(Request $request)
    {
        // Sample calendar events
        $events = [
            [
                'id' => 1,
                'title' => 'Board Meeting',
                'date' => now()->addDays(7)->format('Y-m-d'),
                'type' => 'meeting',
                'description' => 'Monthly board meeting'
            ],
            [
                'id' => 2,
                'title' => 'Exam Period',
                'date' => now()->addDays(14)->format('Y-m-d'),
                'type' => 'exam',
                'description' => 'Final examination period'
            ],
        ];

        return response()->json($events);
    }

    public function reports(Request $request)
    {
        $reports = [
            [
                'id' => 1,
                'title' => 'Monthly Attendance Report',
                'type' => 'monthly',
                'category' => 'attendance',
                'generated_date' => now()->format('Y-m-d'),
                'format' => 'pdf',
                'size' => '2.3 MB',
                'status' => 'ready'
            ],
            [
                'id' => 2,
                'title' => 'Semester Results Report',
                'type' => 'semester',
                'category' => 'grades',
                'generated_date' => now()->subDays(3)->format('Y-m-d'),
                'format' => 'excel',
                'size' => '1.8 MB',
                'status' => 'ready'
            ],
        ];

        return response()->json($reports);
    }

    public function generateReport(Request $request)
    {
        $request->validate([
            'type' => 'required|string',
            'category' => 'required|string',
            'format' => 'required|string|in:pdf,excel',
        ]);

        // Simulate report generation
        $report = [
            'id' => rand(1000, 9999),
            'title' => ucfirst($request->type) . ' ' . ucfirst($request->category) . ' Report',
            'type' => $request->type,
            'category' => $request->category,
            'format' => $request->format,
            'generated_date' => now()->format('Y-m-d'),
            'size' => $request->format === 'pdf' ? '2.1 MB' : '1.5 MB',
            'status' => 'ready',
            'download_url' => '/api/director/reports/' . rand(1000, 9999) . '/download'
        ];

        return response()->json($report, 201);
    }
}
