"use client";

import type { ReactNode } from "react";

interface ScrollToTopLinkProps {
  className?: string;
  children: ReactNode;
}

export default function ScrollToTopLink({ className, children }: ScrollToTopLinkProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    // Drop any #section hash so a refresh always starts from the very top.
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + window.location.search
    );
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <a href="#home" onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
