<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Professor extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'employee_id',
        'department',
        'specialization',
        'hire_date',
    ];

    protected $casts = [
        'hire_date' => 'datetime',
    ];

    /**
     * Get the user associated with this professor
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the courses taught by this professor
     */
    public function courses()
    {
        return $this->hasMany(Course::class);
    }
}
