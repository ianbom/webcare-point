<?php

namespace App\Http\Requests\Task;

use App\Enums\UserRole;
use Illuminate\Foundation\Http\FormRequest;

class UpdateTaskRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     * Admin can edit all tasks. User can only edit tasks they created.
     */
    public function authorize(): bool
    {
        $task = $this->route('task');
        $user = $this->user();

        // Admin can edit any task
        if ($user->role === UserRole::Admin) {
            return true;
        }

        // User can only edit tasks they created themselves
        return $task->created_by === $user->id;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'required', 'string'],
            'category_id' => ['sometimes', 'required', 'exists:task_categories,id'],
            'deadline' => ['sometimes', 'required', 'date'],
            'point' => ['sometimes', 'required', 'integer', 'min:0'],
        ];

        // Admin can reassign
        if ($this->user()->role === UserRole::Admin) {
            $rules['user_id'] = ['sometimes', 'required', 'exists:users,id'];
        }

        return $rules;
    }
}
