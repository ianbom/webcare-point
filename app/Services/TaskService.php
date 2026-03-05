<?php

namespace App\Services;

use App\Enums\TaskStatus;
use App\Models\Task;
use App\Models\TaskTimeline;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class TaskService
{
    /**
     * Get all tasks based on user role.
     * Admin: all tasks. User: only their own tasks.
     */
    public function getAllTasks(User $user): Collection
    {
        $query = Task::with(['user', 'creator', 'category']);

        if (!$user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        return $query->latest()->get();
    }

    /**
     * Create a new task and log timeline.
     */
    public function createTask(array $data, User $creator): Task
    {
        // If user is not admin, force assign to self
        if (!$creator->isAdmin()) {
            $data['user_id'] = $creator->id;
        }

        $task = Task::create([
            'user_id' => $data['user_id'],
            'created_by' => $creator->id,
            'category_id' => $data['category_id'],
            'title' => $data['title'],
            'description' => $data['description'],
            'deadline' => $data['deadline'],
            'status' => TaskStatus::Assigned,
            'point' => $data['point'] ?? 0,
        ]);

        // Log timeline
        TaskTimeline::create([
            'task_id' => $task->id,
            'user_id' => $creator->id,
            'action' => 'assigned',
            'notes' => $creator->isAdmin() && $data['user_id'] != $creator->id
                ? "Task assigned to {$task->user->name} by {$creator->name}"
                : "Task created by {$creator->name}",
        ]);

        return $task->load(['user', 'creator', 'category']);
    }

    /**
     * Update an existing task and log timeline.
     */
    public function updateTask(Task $task, array $data, User $editor): Task
    {
        $task->update($data);

        TaskTimeline::create([
            'task_id' => $task->id,
            'user_id' => $editor->id,
            'action' => 'updated',
            'notes' => "Task updated by {$editor->name}",
        ]);

        return $task->load(['user', 'creator', 'category']);
    }

    /**
     * Delete a task.
     */
    public function deleteTask(Task $task): void
    {
        $task->delete();
    }
}
