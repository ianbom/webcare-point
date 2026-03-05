import { Link } from '@inertiajs/react';
import { LayoutGrid, Plus, Settings } from 'lucide-react';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { dashboard } from '@/routes';
import { edit } from '@/routes/profile';
import { cn } from '@/lib/utils';

export function AppBottomNav() {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
            {/* Glass background with shadow */}
            <div className="border-t border-sidebar-border/50 bg-white/90 backdrop-blur-xl dark:bg-neutral-950/90">
                <div className="flex h-16 items-center justify-around px-6">
                    {/* Left nav item — Dashboard */}
                    <Link
                        href={dashboard()}
                        prefetch
                        className={cn(
                            'flex flex-col items-center gap-1 transition-colors',
                            isCurrentUrl(dashboard())
                                ? 'text-neutral-900 dark:text-white'
                                : 'text-neutral-400 dark:text-neutral-500',
                        )}
                    >
                        <LayoutGrid className="size-5" />
                        <span className="text-[10px] font-medium">Dashboard</span>
                    </Link>

                    {/* Center action button — elevated */}
                    <div className="-mt-6">
                        <Link
                            href={dashboard()}
                            prefetch
                            className="flex size-14 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg shadow-neutral-900/30 transition-transform active:scale-95 dark:bg-white dark:text-neutral-900 dark:shadow-white/20"
                        >
                            <Plus className="size-6" strokeWidth={2.5} />
                        </Link>
                    </div>

                    {/* Right nav item — Settings */}
                    <Link
                        href={edit()}
                        prefetch
                        className={cn(
                            'flex flex-col items-center gap-1 transition-colors',
                            isCurrentUrl(edit())
                                ? 'text-neutral-900 dark:text-white'
                                : 'text-neutral-400 dark:text-neutral-500',
                        )}
                    >
                        <Settings className="size-5" />
                        <span className="text-[10px] font-medium">Settings</span>
                    </Link>
                </div>
            </div>

            {/* Safe area bottom padding for iOS */}
            <div className="bg-white/90 backdrop-blur-xl dark:bg-neutral-950/90" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} />
        </nav>
    );
}
