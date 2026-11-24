import type { ReactNode } from "react";

interface PageBannerProps {
  children?: ReactNode;
  title: string;
}

export default function PageBanner({ children, title }: PageBannerProps) {
  return (
    <div className="banner">
      <div className="banner__inner">
        <h1>{title}</h1>
        {children && <div className="banner__intro">{children}</div>}
      </div>
    </div>
  );
}
