import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useStore, Bookmark } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, LogOut, ExternalLink, Search } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { bookmarks, addBookmark, deleteBookmark, isLoading } = useStore();
  const [url, setUrl] = useState("");
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    addBookmark(url);
    setUrl("");
  };

  const filteredBookmarks = bookmarks.filter(b => 
    b.title.toLowerCase().includes(search.toLowerCase()) || 
    b.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <h1 className="font-display font-bold text-xl hidden sm:block">SmartMarks</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-600 hidden sm:block">
                {user?.name}
              </span>
              <img 
                src={user?.avatar} 
                alt={user?.name} 
                className="w-8 h-8 rounded-full border border-gray-200"
              />
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={logout}
              className="text-gray-500 hover:text-red-500 hover:bg-red-50"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Add Bookmark Section */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">
              Save what matters.
            </h2>
            <p className="text-gray-500">
              Paste a link to save it instantly to your private collection.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Plus className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full h-14 pl-12 pr-32 rounded-2xl border-0 shadow-lg ring-1 ring-black/5 focus:ring-2 focus:ring-primary/20 bg-white text-lg placeholder:text-gray-400 transition-all outline-none"
            />
            <Button 
              type="submit" 
              className="absolute right-2 top-2 h-10 px-6 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-md transition-all hover:scale-105 active:scale-95"
            >
              Save
            </Button>
          </form>
        </div>

        {/* Search & Grid */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-700">
            My Bookmarks ({filteredBookmarks.length})
          </h3>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-4 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredBookmarks.map((bookmark) => (
                <motion.div
                  key={bookmark.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <Card className="h-full glass-card border border-white/40 overflow-hidden group">
                    <div className="p-5 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-3">
                          <img 
                            src={bookmark.favicon} 
                            alt="" 
                            className="w-8 h-8 rounded-lg bg-gray-50 p-1 object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://www.google.com/s2/favicons?domain=google.com&sz=128`;
                            }}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteBookmark(bookmark.id)}
                            className="h-8 w-8 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-red-500 hover:bg-red-50 transition-all"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <h4 className="font-medium text-gray-900 line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                          <a href={bookmark.url} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-primary/30 underline-offset-4">
                            {bookmark.title}
                          </a>
                        </h4>
                        <p className="text-xs text-gray-400 font-mono truncate">
                          {new URL(bookmark.url).hostname}
                        </p>
                      </div>
                      
                      <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-100/50">
                        <span className="text-xs text-gray-400">
                          {formatDistanceToNow(new Date(bookmark.createdAt), { addSuffix: true })}
                        </span>
                        <a 
                          href={bookmark.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-primary transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
        
        {filteredBookmarks.length === 0 && !isLoading && (
          <div className="text-center py-20 opacity-50">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p>No bookmarks found.</p>
          </div>
        )}
      </main>
    </div>
  );
}
