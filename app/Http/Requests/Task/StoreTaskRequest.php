<?php

namespace App\Http\Requests\Task;

use App\Enums\UserRole;
use Illuminate\Foundation\Http\FormRequest;

class StoreTaskRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'category_id' => ['required', 'exists:task_categories,id'],
            'deadline' => ['required', 'date', 'after:now'],
            'point' => ['required', 'integer', 'min:0'],
        ];

        // Admin can assign to other users
        if ($this->user()->role === UserRole::Admin) {
            $rules['user_id'] = ['required', 'exists:users,id'];
        }

        return $rules;
    }
}
