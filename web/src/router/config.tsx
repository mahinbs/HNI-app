import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Dashboard from "../pages/dashboard/page";
import Deals from "../pages/deals/page";
import DealDetail from "../pages/deals/[id]/page";
import DealCreate from "../pages/deals/create/page";
import Meetings from "../pages/meetings/page";
import MeetingDetail from "../pages/meetings/[id]/page";
import AIAudit from "../pages/ai-audit/page";
import Experiences from "../pages/experiences/page";
import Profile from "../pages/profile/page";
import Experts from "../pages/experts/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/deals",
    element: <Deals />,
  },
  {
    path: "/deals/create",
    element: <DealCreate />,
  },
  {
    path: "/deals/:id",
    element: <DealDetail />,
  },
  {
    path: "/meetings",
    element: <Meetings />,
  },
  {
    path: "/meetings/:id",
    element: <MeetingDetail />,
  },
  {
    path: "/ai-audit",
    element: <AIAudit />,
  },
  {
    path: "/experiences",
    element: <Experiences />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/experts",
    element: <Experts />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
