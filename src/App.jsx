import {
  createRoutesFromElements,
  createBrowserRouter,
  RouterProvider,
  Route,
} from "react-router-dom";
import MainLayout from "./layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import CountryDetails from "./components/CountryDetails.jsx";
import { Toaster } from "react-hot-toast";
import PageNotFound from "./components/PageNotFound.jsx";

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/country/:name" element={<CountryDetails />} />
        <Route path="*" element={<PageNotFound />} />

      </Route>
    )
  );
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
