import "@/styles/illustrated-tile.css";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ModuleArtwork, type ModuleArt } from "./ModuleArtwork";

/** The button contains presentation only. Outcome/correction buttons belong
 * beside it so touch, keyboard and screen readers never meet nested buttons. */
export const IllustratedTile = forwardRef(function IllustratedTile({
  art,
  title,
  status,
  children,
  className = "",
  ...button
}: {
  art: ModuleArt;
  title?: string;
  status: string;
  children?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>, ref: React.ForwardedRef<HTMLButtonElement>) {
  return (
    <button
      ref={ref}
      type="button"
      className={`play-illustrated-tile ${className}`}
      {...button}
    >
      <ModuleArtwork art={art} />
      <span className="play-tile-caption">
        {title && <strong>{title}</strong>}
        {status && <small className="play-tile-state">{status}</small>}
      </span>
      {children}
    </button>
  );
});
