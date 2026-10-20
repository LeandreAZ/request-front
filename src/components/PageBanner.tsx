import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export interface Crumb {
  label: string;
  to?: string;
}

interface PageBannerProps {
  breadcrumb: Crumb[];
  caption?: string;
  children?: ReactNode;
  title: string;
}

// Top of every player page: where the player is, a small caption, the title and an intro text.
export default function PageBanner({ breadcrumb, caption, children, title }: PageBannerProps) {
  const lastIndex = breadcrumb.length - 1;

  return (
    <div className="banner">
      <div className="banner__inner">
        <nav aria-label="Fil d'Ariane">
          <ol className="breadcrumb">
            {breadcrumb.map((crumb, index) => (
              <li key={crumb.label}>
                {crumb.to && index < lastIndex ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span aria-current={index === lastIndex ? "page" : false}>{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {caption && <p className="banner__caption">{caption}</p>}
        <h1>{title}</h1>
        {children && <div className="banner__intro">{children}</div>}
      </div>
    </div>
  );
}
