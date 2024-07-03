import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ClientPage from "./pages/ClientPage";
import PortfolioPage from "./pages/PortfolioPage";
import ServicesPage from "./pages/ServicesPage";
import TeamPage from "./pages/TeamPage";
import ContactPage from "./pages/ContactPage";
import ManageClients from "./pages/ManageClients";
import ManageProjects from "./pages/ManageProjects";
import ManageTeam from "./pages/ManageTeam";
import ProtectedRoute from "./components/ProtectedRoutes";
import UnprotectedRoute from "./components/UnprotectedRoutes";
import ProjectDetail from "./pages/ProjectDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        element: <UnprotectedRoute />,
        children: [
          {
            path: "/",
            element: <Home />,
          },
          {
            path: "/clients",
            element: <ClientPage />,
          },
          {
            path: "/services",
            element: <ServicesPage />,
          },
          {
            path: "/projects",
            element: <PortfolioPage />,
          },
          {
            path: "/team",
            element: <TeamPage />,
          },
          {
            path: "/contact",
            element: <ContactPage />,
          },
          {
            path: "/projects/:projectId",
            element: <ProjectDetail />,
          },
        ],
      },

      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "/manage-clients",
            element: <ManageClients />,
          },
          {
            path: "/manage-projects",
            element: <ManageProjects />,
          },
          {
            path: "manage-team",
            element: <ManageTeam />,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
