import type { CSSProperties } from "react";

import { floatingLogos, publicUrl } from "@/data/site";

export function FloatingLogos() {
  return (
    <div id="floats" aria-hidden="true">
      {floatingLogos.map((logo) => {
        const style = {
          "--x": logo.x,
          "--y": logo.y,
          "--s": `${logo.size}px`,
          "--s0": `${logo.size}px`,
          "--r": `${logo.rotate}deg`,
          "--d": `${logo.duration}s`,
          "--dl": `${logo.delay}s`,
          "--mx": logo.mobile?.x,
          "--my": logo.mobile?.y,
        } as CSSProperties;

        const className = [
          "float",
          logo.back ? "back" : "",
          logo.hideOnMobile ? "hide-m" : "",
          logo.mobile ? "has-m" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <div
            key={logo.file}
            className={className}
            style={style}
            data-depth={logo.depth}
            data-x={Number.parseFloat(logo.x)}
          >
            <div className="chip">
              <img
                src={publicUrl(`logos/${logo.file}.${logo.ext ?? "svg"}`)}
                alt=""
                className={logo.ext === "png" ? "app-icon" : undefined}
              />
              <em>{logo.name}</em>
            </div>
          </div>
        );
      })}
    </div>
  );
}
