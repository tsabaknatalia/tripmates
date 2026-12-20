import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@/shared/api";

import { AppRouter } from "./routing/AppRouter";

import "./styles/tokens.css";
import "./styles/global.css";

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  );
}
