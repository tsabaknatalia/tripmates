import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@/shared/api";

import { connectSession } from "./providers/connectSession";
import { AppRouter } from "./routing/AppRouter";

import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/motion.css";

connectSession();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  );
}
