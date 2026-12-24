import { lazy, Suspense, useState } from "react";
import {
  createBrowserRouter,
  createMemoryRouter,
  RouterProvider,
  Route,
  Routes,
} from "react-router-dom";
import ContentProvider from "./components/ContentProvider";
import ErrorBoundary from "./components/ErrorBoundary";
import RouteEffects from "./components/RouteEffects";
import Portfolio from "./folio/Portfolio";
import "./folio/folio.css";
const Workspace = lazy(() => import("./components/admin/Workspace"));
function Shell() {
  return (
    <ErrorBoundary>
      <RouteEffects />
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<p role="status">Opening workspace…</p>}>
              <Workspace />
            </Suspense>
          }
        />
        <Route path="*" element={<Portfolio />} />
      </Routes>
    </ErrorBoundary>
  );
}
const browserRouter =
  typeof document !== "undefined"
    ? createBrowserRouter([{ path: "*", element: <Shell /> }])
    : null;
export default function App({ url = "/", initialContent }) {
  const [router] = useState(
    () =>
      browserRouter ||
      createMemoryRouter([{ path: "*", element: <Shell /> }], {
        initialEntries: [url],
      }),
  );
  return (
    <ErrorBoundary>
      <ContentProvider initialContent={initialContent}>
        <RouterProvider router={router} />
      </ContentProvider>
    </ErrorBoundary>
  );
}
