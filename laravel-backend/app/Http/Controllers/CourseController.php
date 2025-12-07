<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    /**
     * Display a listing of courses
     */
    public function index()
    {
        $courses = Course::with('professor', 'students')->paginate(15);
        return response()->json($courses);
    }

    /**
     * Store a newly created course
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'professor_id' => 'required|exists:professors,id',
            'course_code' => 'required|unique:courses',
            'title' => 'required|string',
            'description' => 'string',
            'credits' => 'required|integer|min:1|max:4',
            'semester' => 'required|string',
            'capacity' => 'required|integer|min:1',
        ]);

        $course = Course::create($validated);
        return response()->json($course, 201);
    }

    /**
     * Display the specified course
     */
    public function show(Course $course)
    {
        return response()->json($course->load('professor', 'students'));
    }

    /**
     * Update the specified course
     */
    public function update(Request $request, Course $course)
    {
        $validated = $request->validate([
            'title' => 'string',
            'description' => 'string',
            'credits' => 'integer|min:1|max:4',
            'semester' => 'string',
            'capacity' => 'integer|min:1',
        ]);

        $course->update($validated);
        return response()->json($course);
    }

    /**
     * Delete the specified course
     */
    public function destroy(Course $course)
    {
        $course->delete();
        return response()->json(['message' => 'Course deleted successfully']);
    }
}
