import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainSite from "./components/MainSite";

const AdminPanel = lazy(() => import("./components/AdminPanel"));

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSite />} />
      <Route
        path="/admin"
        element={
          <Suspense
            fallback={
              <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center text-[#c8a96e]">
                Loading Admin Panel...
              </div>
            }
          >
            <AdminPanel />
          </Suspense>
        }
      />
    </Routes>
  );
}

export default App;
