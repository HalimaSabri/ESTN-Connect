<?php

namespace App\Http\Controllers;

use App\Models\Professor;
use Illuminate\Http\Request;

class ProfessorController extends Controller
{
    /**
     * Display a listing of professors
     */
    public function index()
    {
        $professors = Professor::with('user', 'courses')->paginate(15);
        return response()->json($professors);
    }

    /**
     * Store a newly created professor
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'employee_id' => 'required|unique:professors',
            'department' => 'required|string',
            'specialization' => 'required|string',
            'hire_date' => 'required|date',
        ]);

        $professor = Professor::create($validated);
        return response()->json($professor, 201);
    }

    /**
     * Display the specified professor
     */
    public function show(Professor $professor)
    {
        return response()->json($professor->load('user', 'courses'));
    }

    /**
     * Update the specified professor
     */
    public function update(Request $request, Professor $professor)
    {
        $validated = $request->validate([
            'department' => 'string',
            'specialization' => 'string',
        ]);

        $professor->update($validated);
        return response()->json($professor);
    }

    /**
     * Delete the specified professor
     */
    public function destroy(Professor $professor)
    {
        $professor->delete();
        return response()->json(['message' => 'Professor deleted successfully']);
    }
}
