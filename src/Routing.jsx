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
          const res = await fetch(
            `/api/puzzles/${encodeURIComponent(params.gameId)}`,
          );
          if (!res.ok) {
            throw new Response("Not Found", { status: res.status });
          }
          return res.json();
        },
      },
    ],
  },
]);

const Routing = () => {
  return <RouterProvider router={router} />;
};

export default Routing;
