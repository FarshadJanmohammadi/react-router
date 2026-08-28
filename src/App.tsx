import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home";
import About from "./pages/About";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import ProductsLayout from "./layouts/ProductsLayout";
import Products from "./pages/Products";
import MobileDetails from "./pages/MobileDetails";

const router = createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
    ],
  },
  {
    Component: DashboardLayout,
    children: [
      {
        path: "/dashboard",
        Component: Dashboard,
      },
    ],
  },
  {
    Component: ProductsLayout,
    children: [
      {
        path: "/products",
        Component: Products,
        children: [
          {
            path: ":id", // /products/mobile1
            Component: MobileDetails,
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
