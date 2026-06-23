"use client";

import { SessionProvider } from 'next-auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ScrollProvider } from '@/components/shared/ScrollProvider';
import { useState } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <ScrollProvider>
          {children}
        </ScrollProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}
