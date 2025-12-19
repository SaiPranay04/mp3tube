import React from 'react';
import { History, Music, Trash2, Clock, X } from 'lucide-react';
import { useDownloadHistory } from '@/hooks/useDownloadHistory';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';

const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};

const extractVideoId = (url: string): string => {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : '';
};

interface AppSidebarProps {
  onSelectItem?: (url: string, quality: string) => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({ onSelectItem }) => {
  const { history, removeFromHistory, clearHistory } = useDownloadHistory();
  const { state, setOpenMobile } = useSidebar();
  const isCollapsed = state === 'collapsed';

  return (
    <Sidebar side="right" variant="floating" collapsible="offcanvas">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            {!isCollapsed && (
              <span className="font-semibold text-sidebar-foreground">Download History</span>
            )}
          </div>
          <SidebarTrigger className="md:hidden" />
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Music className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No downloads yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Your converted songs will appear here
            </p>
          </div>
        ) : (
          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center justify-between">
              <span>Recent</span>
              <span className="text-xs text-muted-foreground">{history.length} items</span>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {history.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <div 
                      className="group relative flex items-start gap-3 rounded-lg p-3 hover:bg-sidebar-accent transition-colors cursor-pointer"
                      onClick={() => {
                        onSelectItem?.(item.url, item.quality);
                        setOpenMobile(false);
                      }}
                    >
                      {/* Thumbnail placeholder */}
                      <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                        <img
                          src={`https://i.ytimg.com/vi/${extractVideoId(item.url)}/mqdefault.jpg`}
                          alt=""
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                          <Music className="h-4 w-4 text-primary" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-sidebar-foreground truncate">
                          {item.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            {item.quality} kbps
                          </span>
                          <span className="flex items-center text-xs text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            {formatTimeAgo(item.timestamp)}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromHistory(item.id);
                        }}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                        aria-label="Remove from history"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      {history.length > 0 && (
        <SidebarFooter className="border-t border-sidebar-border p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearHistory}
            className="w-full text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear History
          </Button>
        </SidebarFooter>
      )}
    </Sidebar>
  );
};
