<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Http\Requests\Task\StoreTaskRequest;
use App\Http\Requests\Task\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use App\Models\TaskCategory;
use App\Models\User;
use App\Services\TaskService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class TaskController extends Controller
{
    public function __construct(
        private TaskService $taskService,
    ) {}

    /**
     * Display a listing of tasks.
     */
    public function index(): Response
    {
        $user = auth()->user();
        $tasks = $this->taskService->getAllTasks($user);
        $categories = TaskCategory::all();

        $data = [
            'tasks' => TaskResource::collection($tasks)->resolve(),
            'categories' => $categories,
        ];

        // Admin gets the list of users for assignment
        if ($user->role === UserRole::Admin) {
            $data['users'] = User::select('id', 'name', 'email')->get();
        }

        return Inertia::render('task/list-task', $data);
    }

    /**
     * Store a newly created task.
     */
    public function store(StoreTaskRequest $request): RedirectResponse
    {
        $this->taskService->createTask($request->validated(), $request->user());

        return redirect()->route('tasks.index')->with('success', 'Task berhasil dibuat.');
    }

    /**
     * Update the specified task.
     */
    public function update(UpdateTaskRequest $request, Task $task): RedirectResponse
    {
        $this->taskService->updateTask($task, $request->validated(), $request->user());

        return redirect()->route('tasks.index')->with('success', 'Task berhasil diperbarui.');
    }

    /**
     * Remove the specified task.
     */
    public function destroy(Task $task): RedirectResponse
    {
        $user = auth()->user();

        // Admin can delete any. User can only delete own tasks.
        if (!$user->isAdmin() && $task->created_by !== $user->id) {
            abort(403);
        }

        $this->taskService->deleteTask($task);

        return redirect()->route('tasks.index')->with('success', 'Task berhasil dihapus.');
    }
}
