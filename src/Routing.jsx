import { createBrowserRouter, RouterProvider } from "react-router";
import Board from "./pages/Board";
import Home from "./pages/Home";
import Layout from "./Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "game/:gameId",
        element: <Board />,
        loader: async ({ params }) => {
          try {
            const module = await import(`./data/${params.gameId}.js`);
            return module.default;
          } catch {
            throw new Response("Not Found", { status: 404 });
          }
        },
      },
    ],
  },
]);

const Routing = () => {
  return <RouterProvider router={router} />;
};

export default Routing;
