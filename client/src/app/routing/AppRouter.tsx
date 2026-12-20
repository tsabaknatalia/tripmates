import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { RootLayout } from "../layouts/RootLayout";

import { RouteErrorPage } from "./RouteErrorPage";
import { GuestOnly } from "./RouteGuards";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, lazy: () => import("@/pages/home").then((module) => ({ Component: module.HomePage })) },
      { path: "about", lazy: () => import("@/pages/about").then((module) => ({ Component: module.AboutPage })) },
      {
        element: <GuestOnly />,
        children: [
          { path: "login", lazy: () => import("@/pages/login").then((module) => ({ Component: module.LoginPage })) },
          { path: "register", lazy: () => import("@/pages/register").then((module) => ({ Component: module.RegisterPage })) },
        ],
      },
      { path: "*", lazy: () => import("@/pages/not-found").then((module) => ({ Component: module.NotFoundPage })) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
