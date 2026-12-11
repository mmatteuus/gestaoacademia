import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AppTopbar } from './AppTopbar';
import { BottomNav } from './BottomNav';
import { SheetsPrefetcher } from './SheetsPrefetcher';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  return (
    <div className="flex h-[calc(100vh-env(safe-area-inset-top))] flex-col overflow-hidden bg-background supports-[height:100dvh]:h-[calc(100dvh-env(safe-area-inset-top))]">
      <SheetsPrefetcher />
      <AppTopbar />
      {/* Só o conteúdo rola; o menu reserva a própria altura, inclusive a safe area. */}
      <main key={location.pathname} data-admin-scroll className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-6xl page-transition motion-reduce:animate-none">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
