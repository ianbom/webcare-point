import { Head, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { TaskForm } from '@/components/task-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { statusConfig } from '@/lib/task-status';
import type { BreadcrumbItem } from '@/types';

type TaskUser = {
    id: number;
    name: string;
};

type TaskCategory = {
    id: number;
    name: string;
};

type Task = {
    id: number;
    title: string;
    description: string;
    deadline: string;
    status: 'assigned' | 'submitted' | 'completed' | 'revision';
    point: number;
    user: TaskUser;
    creator: TaskUser;
    category: TaskCategory;
    can_edit: boolean;
    created_at: string;
};

type SimpleUser = {
    id: number;
    name: string;
    email: string;
};

type PageProps = {
    tasks: Task[];
    categories: TaskCategory[];
    users?: SimpleUser[];
};
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Tasks', href: '/tasks' },
];

export default function ListTask() {
    const { tasks, categories, users } = usePage<{ props: PageProps }>().props as unknown as PageProps;
    const { auth } = usePage().props;
    const isAdmin = auth.user.role === 'admin';

    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const openCreate = () => {
        setEditingTask(null);
        setModalOpen(true);
    };

    const openEdit = (task: Task) => {
        setEditingTask(task);
        setModalOpen(true);
    };

    const deleteTask = (task: Task) => {
        if (confirm('Yakin ingin menghapus task ini?')) {
            router.delete(`/tasks/${task.id}`, { preserveScroll: true });
        }
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tasks" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Tasks</h1>
                        <p className="text-muted-foreground text-sm">
                            {isAdmin ? 'Kelola semua task anak magang' : 'Daftar task kamu'}
                        </p>
                    </div>
                    <Button onClick={openCreate} className="gap-2">
                        <Plus className="size-4" />
                        Buat Task
                    </Button>
                </div>

                {/* Task List */}
                {tasks.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-sidebar-border/70 p-12">
                        <div className="text-center">
                            <p className="text-muted-foreground text-lg font-medium">Belum ada task</p>
                            <p className="text-muted-foreground mt-1 text-sm">Klik tombol "Buat Task" untuk membuat task baru.</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid gap-3">
                        {tasks.map((task) => {
                            const status = statusConfig[task.status];
                            const canEdit = task.can_edit;
                            const canDelete = isAdmin || task.creator.id === auth.user.id;

                            return (
                                <div
                                    key={task.id}
                                    className="group flex items-start justify-between rounded-xl border border-sidebar-border/70 bg-card p-4 transition-shadow hover:shadow-md dark:border-sidebar-border"
                                >
                                    <div className="min-w-0 flex-1 space-y-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="truncate font-semibold">{task.title}</h3>
                                            <Badge variant={status.variant} className={status.className}>
                                                {status.label}
                                            </Badge>
                                            <Badge variant="secondary" className="text-xs">
                                                {task.point} pts
                                            </Badge>
                                        </div>

                                        <p className="text-muted-foreground line-clamp-2 text-sm">
                                            {task.description}
                                        </p>

                                        <div className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 text-xs">
                                            <span>
                                                <span className="font-medium">Kategori:</span> {task.category.name}
                                            </span>
                                            <span>
                                                <span className="font-medium">Assigned to:</span> {task.user.name}
                                            </span>
                                            {isAdmin && (
                                                <span>
                                                    <span className="font-medium">Dibuat oleh:</span> {task.creator.name}
                                                </span>
                                            )}
                                            <span>
                                                <span className="font-medium">Deadline:</span> {formatDate(task.deadline)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="ml-4 flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                        {canEdit && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="size-8"
                                                onClick={() => openEdit(task)}
                                            >
                                                <Pencil className="size-4" />
                                            </Button>
                                        )}
                                        {canDelete && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="size-8 text-destructive hover:text-destructive"
                                                onClick={() => deleteTask(task)}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <TaskForm
                open={modalOpen}
                onOpenChange={setModalOpen}
                task={editingTask as any}
                categories={categories}
                users={users}
            />
        </AppLayout>
    );
}
