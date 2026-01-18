/** 
 * Node modules
*/
import { useState } from "react";

/**
 * Constants
 */
import { navLinks } from "@/constants";

export const FloatingMenu = () => {
  const [active, setActive] = useState("#hero");
  return <div className="fixed right-10 top-1/2 -translate-y-1/2 bg-black border border-neutral-600 pt-4 rounded-full z-10 lg:block">
    {navLinks.map((link) => {
      const Icon = link.icon;
      return (
        <a key={link.label} href={link.link} onClick={() => setActive(link.link)} className="">
          <Icon className="size-5" />
        </a>
      );
    })}
  </div>
};