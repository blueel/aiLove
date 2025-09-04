import { useState, useEffect } from 'react';
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

/**
 * 加载中的界面组件
 */
const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-background to-muted">
      <div className="text-6xl mb-6 animate-bounce">💕</div>
      <h1 className="text-3xl font-romantic font-bold gradient-text mb-4">
        正在加载爱情...
      </h1>
      <p className="text-muted-foreground mb-8">
        稍等片刻，美好即将呈现...
      </p>
      {/* 加载指示器 */}
      <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
    </div>
  );
};

/**
 * 主应用组件，包含加载状态管理
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 模拟页面加载过程
    const simulateLoading = async () => {
      try {
        // 可以在这里添加实际的加载逻辑，如预加载数据、资源等
        // 暂时使用setTimeout模拟加载过程
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error('加载过程中发生错误:', error);
      } finally {
        setIsLoading(false);
      }
    };

    simulateLoading();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        {isLoading ? <LoadingScreen /> : <Router />}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
