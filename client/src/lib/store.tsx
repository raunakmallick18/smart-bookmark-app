import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import { nanoid } from "nanoid";

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  createdAt: string;
  favicon?: string;
}

interface StoreContextType {
  bookmarks: Bookmark[];
  addBookmark: (url: string, title?: string) => void;
  deleteBookmark: (id: string) => void;
  isLoading: boolean;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_BOOKMARKS: Bookmark[] = [
  {
    id: "1",
    title: "Replit",
    url: "https://replit.com",
    createdAt: new Date().toISOString(),
    favicon: "https://www.google.com/s2/favicons?domain=replit.com&sz=128"
  },
  {
    id: "2",
    title: "Next.js Documentation",
    url: "https://nextjs.org/docs",
    createdAt: new Date(Date.now() - 100000).toISOString(),
    favicon: "https://www.google.com/s2/favicons?domain=nextjs.org&sz=128"
  },
  {
    id: "3",
    title: "Tailwind CSS",
    url: "https://tailwindcss.com",
    createdAt: new Date(Date.now() - 200000).toISOString(),
    favicon: "https://www.google.com/s2/favicons?domain=tailwindcss.com&sz=128"
  }
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Load initial data
    setTimeout(() => {
      setBookmarks(INITIAL_BOOKMARKS);
      setIsLoading(false);
    }, 500);

    // Simulate Realtime updates from "other tabs/users"
    const interval = setInterval(() => {
      if (Math.random() > 0.85) { // 15% chance every 10s
        const newBookmark: Bookmark = {
          id: nanoid(),
          title: "New Discovery " + Math.floor(Math.random() * 100),
          url: "https://example.com",
          createdAt: new Date().toISOString(),
          favicon: "https://www.google.com/s2/favicons?domain=example.com&sz=128"
        };
        
        setBookmarks(prev => [newBookmark, ...prev]);
        toast({
          title: "New Bookmark Synced",
          description: "A new bookmark was added from another device.",
        });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [toast]);

  const addBookmark = (url: string, title?: string) => {
    // Basic validation
    let validUrl = url;
    if (!url.startsWith('http')) {
      validUrl = `https://${url}`;
    }

    try {
      const urlObj = new URL(validUrl);
      const newBookmark: Bookmark = {
        id: nanoid(),
        title: title || urlObj.hostname,
        url: validUrl,
        createdAt: new Date().toISOString(),
        favicon: `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=128`
      };

      setBookmarks(prev => [newBookmark, ...prev]);
      toast({
        title: "Bookmark Added",
        description: "Successfully saved to your collection.",
      });
    } catch (e) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid website address.",
        variant: "destructive"
      });
    }
  };

  const deleteBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
    toast({
      title: "Bookmark Deleted",
      description: "Removed from your collection.",
    });
  };

  return (
    <StoreContext.Provider value={{ bookmarks, addBookmark, deleteBookmark, isLoading }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
