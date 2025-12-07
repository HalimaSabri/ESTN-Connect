<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'professor_id',
        'course_code',
        'title',
        'description',
        'credits',
        'semester',
        'capacity',
    ];

    /**
     * Get the professor teaching this course
     */
    public function professor()
    {
        return $this->belongsTo(Professor::class);
    }

    /**
     * Get the students enrolled in this course
     */
    public function students()
    {
        return $this->belongsToMany(Student::class, 'course_student');
    }
}
