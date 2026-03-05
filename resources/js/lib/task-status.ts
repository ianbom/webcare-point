export const statusConfig: Record<
    string,
    { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; className: string }
> = {
    assigned: {
        label: 'Assigned',
        variant: 'outline',
        className:
            'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300',
    },
    submitted: {
        label: 'Submitted',
        variant: 'outline',
        className:
            'border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-300',
    },
    completed: {
        label: 'Completed',
        variant: 'outline',
        className:
            'border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300',
    },
    revision: {
        label: 'Revision',
        variant: 'outline',
        className:
            'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300',
    },
};
