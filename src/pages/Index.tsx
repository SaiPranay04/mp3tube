import React, { useRef } from 'react';
import { History } from 'lucide-react';
import { ConverterCard, ConverterCardRef } from '@/components/ConverterCard';
import { AppSidebar } from '@/components/AppSidebar';
import { DownloadHistoryProvider } from '@/hooks/useDownloadHistory';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';

const Index: React.FC = () => {
  const converterRef = useRef<ConverterCardRef>(null);

  const handleSelectHistoryItem = (url: string, quality: string) => {
    converterRef.current?.prefill(url, quality);
  };

  return (
    <DownloadHistoryProvider>
      <SidebarProvider defaultOpen={false}>
        <div className="min-h-screen flex w-full">
          {/* Main content */}
          <main className="flex-1 gradient-bg flex items-center justify-center p-4 md:p-8 relative">
            {/* Background decorative elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            </div>

            {/* History toggle button */}
            <div className="fixed top-4 right-4 z-50">
              <SidebarTrigger className="h-10 w-10 rounded-xl bg-card/80 backdrop-blur-sm border border-border shadow-soft hover:bg-card transition-colors">
                <History className="h-5 w-5" />
              </SidebarTrigger>
            </div>

            {/* Converter card */}
            <div className="relative z-10 w-full flex flex-col items-center">
              <ConverterCard ref={converterRef} />
            </div>
          </main>

          {/* Sidebar for history */}
          <AppSidebar onSelectItem={handleSelectHistoryItem} />
        </div>
      </SidebarProvider>
    </DownloadHistoryProvider>
  );
};

export default Index;
