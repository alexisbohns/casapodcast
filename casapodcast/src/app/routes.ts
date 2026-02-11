import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import Episode from "./pages/Episode";
import Story from "./pages/Story";
import StatGame from "./pages/StatGame";
import SubmitStory from "./pages/SubmitStory";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "episode/:id", Component: Episode },
      { path: "story/:id", Component: Story },
      { path: "stat/:id", Component: StatGame },
      { path: "submit", Component: SubmitStory },
    ],
  },
]);
