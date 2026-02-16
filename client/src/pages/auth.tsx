import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bookmark, Lock, Zap } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function AuthPage() {
  const { login, user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user && !isLoading) {
      setLocation("/");
    }
  }, [user, isLoading, setLocation]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 relative overflow-hidden">
      {/* Background with abstract shapes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full max-w-md px-4"
      >
        <Card className="glass-panel border-0 shadow-2xl">
          <CardHeader className="text-center space-y-4 pt-10 pb-6">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
              <Bookmark className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
              SmartMarks
            </CardTitle>
            <CardDescription className="text-base text-gray-500">
              Your intelligent, synchronized bookmark manager.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pb-10 px-8">
            <div className="space-y-4">
              <Button 
                onClick={login}
                disabled={isLoading}
                className="w-full h-12 text-base font-medium shadow-lg hover:shadow-xl transition-all duration-300 bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 cursor-pointer"
              >
                {isLoading ? (
                  <span className="animate-spin mr-2">⏳</span>
                ) : (
                  <svg className="mr-2 h-5 w-5" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
                )}
                Continue with Google
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex flex-col items-center p-3 bg-gray-50 rounded-xl">
                <Lock className="w-5 h-5 text-gray-400 mb-2" />
                <span className="text-xs font-medium text-gray-600">Private</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-gray-50 rounded-xl">
                <Zap className="w-5 h-5 text-gray-400 mb-2" />
                <span className="text-xs font-medium text-gray-600">Real-time</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
