import { useForm, usePage } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

type TaskData = {
    id?: number;
    title: string;
    description: string;
    category_id: string;
    deadline: string;
    point: string;
    user_id: string;
    user?: { id: number; name: string };
    creator?: { id: number; name: string };
    category?: { id: number; name: string };
    can_edit?: boolean;
};

type Category = {
    id: number;
    name: string;
};

type SimpleUser = {
    id: number;
    name: string;
    email: string;
};

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    task?: TaskData | null;
    categories: Category[];
    users?: SimpleUser[];
};

export function TaskForm({ open, onOpenChange, task, categories, users }: Props) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role === 'admin';
    const isEditing = !!task?.id;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: '',
        description: '',
        category_id: '',
        deadline: '',
        point: '0',
        user_id: '',
    });

    useEffect(() => {
        if (open && task?.id) {
            setData({
                title: task.title || '',
                description: task.description || '',
                category_id: task.category?.id?.toString() || '',
                deadline: task.deadline ? new Date(task.deadline).toISOString().slice(0, 16) : '',
                point: task.point?.toString() || '0',
                user_id: task.user?.id?.toString() || '',
            });
        } else if (open && !task?.id) {
            reset();
            if (!isAdmin) {
                setData('user_id', auth.user.id.toString());
            }
        }
    }, [open, task?.id]); // eslint-disable-line react-hooks/exhaustive-deps

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        const options = {
            onSuccess: () => {
                onOpenChange(false);
                reset();
            },
            preserveScroll: true,
        };

        if (isEditing) {
            put(`/tasks/${task!.id}`, options);
        } else {
            post('/tasks', options);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>{isEditing ? 'Edit Task' : 'Buat Task Baru'}</DialogTitle>
                    <DialogDescription>
                        {isEditing
                            ? 'Ubah detail task di bawah ini.'
                            : 'Isi form di bawah untuk membuat task baru.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Judul Task</Label>
                        <Input
                            id="title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="Masukkan judul task"
                        />
                        {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Deskripsi</Label>
                        <Textarea
                            id="description"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            placeholder="Masukkan deskripsi task"
                            rows={3}
                        />
                        {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="category_id">Kategori</Label>
                            <Select
                                value={data.category_id}
                                onValueChange={(value) => setData('category_id', value)}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Pilih kategori" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((cat) => (
                                        <SelectItem key={cat.id} value={cat.id.toString()}>
                                            {cat.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.category_id && <p className="text-sm text-destructive">{errors.category_id}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="point">Point</Label>
                            <Input
                                id="point"
                                type="number"
                                min="0"
                                value={data.point}
                                onChange={(e) => setData('point', e.target.value)}
                            />
                            {errors.point && <p className="text-sm text-destructive">{errors.point}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="deadline">Deadline</Label>
                        <Input
                            id="deadline"
                            type="datetime-local"
                            value={data.deadline}
                            onChange={(e) => setData('deadline', e.target.value)}
                        />
                        {errors.deadline && <p className="text-sm text-destructive">{errors.deadline}</p>}
                    </div>

                    {/* Admin only: assign to user */}
                    {isAdmin && users && (
                        <div className="space-y-2">
                            <Label htmlFor="user_id">Assign ke User</Label>
                            <Select
                                value={data.user_id}
                                onValueChange={(value) => setData('user_id', value)}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Pilih user" />
                                </SelectTrigger>
                                <SelectContent>
                                    {users.map((u) => (
                                        <SelectItem key={u.id} value={u.id.toString()}>
                                            {u.name} ({u.email})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.user_id && <p className="text-sm text-destructive">{errors.user_id}</p>}
                        </div>
                    )}

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : isEditing ? 'Simpan Perubahan' : 'Buat Task'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
