<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\User;

class StudentController extends Controller
{
    public function index()
    {
        $students = User::where('role', 'student')->get();
        return response()->json($students);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'student_number' => 'nullable|string|unique:users',
            'phone' => 'nullable|string',
            'program_id' => 'nullable|integer',
        ]);

        $validated['password'] = bcrypt($validated['password']);
        $validated['role'] = 'student';
        $validated['is_active'] = true;

        $student = User::create($validated);
        return response()->json($student, 201);
    }

    public function show(User $student)
    {
        return response()->json($student);
    }

    public function update(Request $request, User $student)
    {
        $validated = $request->validate([
            'first_name' => 'sometimes|string|max:255',
            'last_name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $student->id,
            'student_number' => 'nullable|string|unique:users,student_number,' . $student->id,
            'phone' => 'nullable|string',
            'program_id' => 'nullable|integer',
            'is_active' => 'sometimes|boolean',
        ]);

        if (isset($validated['password'])) {
            $validated['password'] = bcrypt($validated['password']);
        }

        $student->update($validated);
        return response()->json($student);
    }

    public function destroy(User $student)
    {
        $student->delete();
        return response()->json(null, 204);
    }

    public function schedule(Request $request)
    {
        // Sample schedule data
        $schedule = [
            [
                'id' => 1,
                'day' => 'Monday',
                'time' => '08:00 - 10:00',
                'module' => 'Web Development',
                'professor' => 'Prof. Smith',
                'room' => 'Room 101',
                'type' => 'Lecture'
            ],
            [
                'id' => 2,
                'day' => 'Monday',
                'time' => '10:00 - 12:00',
                'module' => 'Database Systems',
                'professor' => 'Prof. Johnson',
                'room' => 'Lab 201',
                'type' => 'Lab'
            ],
            [
                'id' => 3,
                'day' => 'Tuesday',
                'time' => '14:00 - 16:00',
                'module' => 'Mathematics',
                'professor' => 'Prof. Williams',
                'room' => 'Room 102',
                'type' => 'Tutorial'
            ],
        ];

        return response()->json($schedule);
    }

    public function courses(Request $request)
    {
        // Sample courses data
        $courses = [
            [
                'id' => 1,
                'name' => 'Web Development',
                'code' => 'WD101',
                'credits' => 6,
                'semester' => 'S1',
                'professor' => 'Prof. Smith',
                'status' => 'enrolled',
                'grade' => null
            ],
            [
                'id' => 2,
                'name' => 'Database Systems',
                'code' => 'DB201',
                'credits' => 5,
                'semester' => 'S1',
                'professor' => 'Prof. Johnson',
                'status' => 'enrolled',
                'grade' => null
            ],
            [
                'id' => 3,
                'name' => 'Mathematics',
                'code' => 'MATH101',
                'credits' => 4,
                'semester' => 'S1',
                'professor' => 'Prof. Williams',
                'status' => 'completed',
                'grade' => 15
            ],
        ];

        return response()->json($courses);
    }

    public function grades(Request $request)
    {
        // Sample grades data
        $grades = [
            [
                'id' => 1,
                'module_name' => 'Web Development',
                'coefficient' => 3,
                'grades' => [
                    'cc' => 15,
                    'tp' => 16,
                    'final_exam' => 14,
                ],
                'average' => 15.0,
                'mention' => 'Bien',
                'credits' => 6,
                'status' => 'passed',
                'semester' => 'S1'
            ],
            [
                'id' => 2,
                'module_name' => 'Database Systems',
                'coefficient' => 2,
                'grades' => [
                    'cc' => 12,
                    'tp' => 13,
                    'final_exam' => 14,
                ],
                'average' => 13.0,
                'mention' => 'Assez Bien',
                'credits' => 5,
                'status' => 'passed',
                'semester' => 'S1'
            ],
            [
                'id' => 3,
                'module_name' => 'Mathematics',
                'coefficient' => 2,
                'grades' => [
                    'cc' => 16,
                    'tp' => 15,
                    'final_exam' => 17,
                ],
                'average' => 16.0,
                'mention' => 'Très Bien',
                'credits' => 4,
                'status' => 'passed',
                'semester' => 'S1'
            ],
        ];

        $stats = [
            'total_modules' => count($grades),
            'total_credits' => array_sum(array_column($grades, 'credits')),
            'general_average' => array_sum(array_column($grades, 'average')) / count($grades),
            'passed_modules' => count(array_filter($grades, fn($g) => $g['status'] === 'passed')),
            'failed_modules' => count(array_filter($grades, fn($g) => $g['status'] === 'failed')),
            'class_rank' => 5,
            'total_students' => 42,
            'mention' => 'Bien',
        ];

        return response()->json([
            'grades' => $grades,
            'stats' => $stats
        ]);
    }

    public function announcements(Request $request)
    {
        // Sample announcements
        $announcements = [
            [
                'id' => 1,
                'title' => 'Mid-term Exam Schedule',
                'content' => 'Mid-term exams will start next week. Check the schedule carefully.',
                'date' => now()->subDays(2)->format('Y-m-d'),
                'author' => 'Academic Office',
                'priority' => 'high'
            ],
            [
                'id' => 2,
                'title' => 'Assignment Deadline',
                'content' => 'Web Development project deadline is extended by 2 days.',
                'date' => now()->subDays(1)->format('Y-m-d'),
                'author' => 'Prof. Smith',
                'priority' => 'medium'
            ],
        ];

        return response()->json($announcements);
    }

    public function absences(Request $request)
    {
        // Sample absences data
        $absences = [
            [
                'id' => 1,
                'date' => '2024-01-15',
                'module' => 'Web Development',
                'time' => '08:00 - 10:00',
                'reason' => 'Medical',
                'status' => 'justified',
                'professor' => 'Prof. Smith'
            ],
            [
                'id' => 2,
                'date' => '2024-01-22',
                'module' => 'Database Systems',
                'time' => '10:00 - 12:00',
                'reason' => 'Personal',
                'status' => 'unjustified',
                'professor' => 'Prof. Johnson'
            ],
        ];

        $stats = [
            'total_absences' => count($absences),
            'justified_absences' => count(array_filter($absences, fn($a) => $a['status'] === 'justified')),
            'unjustified_absences' => count(array_filter($absences, fn($a) => $a['status'] === 'unjustified')),
            'attendance_rate' => 92.5,
        ];

        return response()->json([
            'absences' => $absences,
            'stats' => $stats
        ]);
    }

    public function downloadGradesPDF(Request $request)
    {
        // In a real implementation, you would use a PDF library like DomPDF or TCPDF
        // For now, we'll return a mock PDF download response
        
        $user = auth()->user();
        
        // Generate PDF content (mock)
        $pdfContent = "Grade Report for {$user->first_name} {$user->last_name}\n" .
                     "Generated on: " . now()->format('Y-m-d H:i:s') . "\n" .
                     "This would be a real PDF in production.";

        // Return file download response
        return response($pdfContent)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'attachment; filename="grades_' . $user->id . '_' . date('Y-m-d') . '.pdf"')
            ->header('Content-Length', strlen($pdfContent));
    }
}
