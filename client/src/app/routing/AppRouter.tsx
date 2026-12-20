import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { RootLayout } from "../layouts/RootLayout";

import { RouteErrorPage } from "./RouteErrorPage";
import { GuestOnly, RequireAuth } from "./RouteGuards";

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
      {
        element: <RequireAuth />,
        children: [
          { path: "trips", lazy: () => import("@/pages/trips").then((module) => ({ Component: module.TripsPage })) },
          { path: "trips/new", lazy: () => import("@/pages/trip-new").then((module) => ({ Component: module.TripCreatePage })) },
          {
            path: "trips/:tripId",
            lazy: () => import("@/pages/trip").then((module) => ({ Component: module.TripLayoutPage })),
            children: [
              { index: true, lazy: () => import("@/pages/trip").then((module) => ({ Component: module.TripOverviewTab })) },
              { path: "plan", lazy: () => import("@/pages/trip").then((module) => ({ Component: module.TripPlanTab })) },
              { path: "plan/new", lazy: () => import("@/pages/trip").then((module) => ({ Component: module.ActivityEditorPage })) },
              {
                path: "plan/:activityId/edit",
                lazy: () => import("@/pages/trip").then((module) => ({ Component: module.ActivityEditorPage })),
              },
              { path: "expenses", lazy: () => import("@/pages/trip").then((module) => ({ Component: module.TripExpensesTab })) },
              { path: "expenses/new", lazy: () => import("@/pages/trip").then((module) => ({ Component: module.ExpenseEditorPage })) },
              {
                path: "expenses/:expenseId/edit",
                lazy: () => import("@/pages/trip").then((module) => ({ Component: module.ExpenseEditorPage })),
              },
              { path: "balances", lazy: () => import("@/pages/trip").then((module) => ({ Component: module.TripBalancesTab })) },
              { path: "members", lazy: () => import("@/pages/trip").then((module) => ({ Component: module.TripMembersTab })) },
            ],
          },
          { path: "trips/:tripId/edit", lazy: () => import("@/pages/trip-edit").then((module) => ({ Component: module.TripEditPage })) },
        ],
      },
      { path: "*", lazy: () => import("@/pages/not-found").then((module) => ({ Component: module.NotFoundPage })) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
