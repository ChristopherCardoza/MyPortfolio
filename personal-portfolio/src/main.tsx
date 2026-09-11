/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

/**
 * Node modules
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

/**
 * Styles
 */
import "@/index.css";

/**
 * Components
 */
import { App } from "@/App";
import { Sidebar } from "@/components/Sidebar";
import { FloatingMenu } from "@/components/FloatingMenu";
import { Profile } from "@/components/Profile";
import { MeshGradientBackground } from "@/components/ui/mesh-gradient";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MeshGradientBackground />
    <div className="relative z-10 min-h-screen lg:flex lg:justify-center lg:items-start lg:gap-10">
      <Sidebar />
      <FloatingMenu />
      <Profile />
      <App />
    </div>
  </StrictMode>
);
