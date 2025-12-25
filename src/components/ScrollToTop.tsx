import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Resets scroll position to the top on every route change across the app
export const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  // Disable browser's automatic scroll restoration for SPA navigation
  useEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Use useLayoutEffect for synchronous scroll before paint
  useLayoutEffect(() => {
    // Immediate scroll
    window.scrollTo(0, 0);
    
    // Also scroll after a frame to handle any async content
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  }, [pathname, search]);

  return null;
};
