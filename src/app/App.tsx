import AppProviders from "./providers/AppProviders";
import AppRouter from "./router/AppRouter";

/**
 * Root component: global providers wrapped around the router.
 */
export default function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}