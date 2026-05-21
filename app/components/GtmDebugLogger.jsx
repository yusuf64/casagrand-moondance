"use client";

import { useEffect } from "react";

export default function GtmDebugLogger({ pageName }) {
  useEffect(() => {
    const dataLayer = window.dataLayer;
    const hasDataLayer = Array.isArray(dataLayer);

    console.log(`[GTM Debug] ${pageName}`, {
      hasDataLayer,
      dataLayerLength: hasDataLayer ? dataLayer.length : 0,
      currentUrl: window.location.href,
    });

    if (hasDataLayer) {
      window.dataLayer.push({
        event: "gtm_debug_page_view",
        page_name: pageName,
        page_path: window.location.pathname,
      });

      console.log(`[GTM Debug] ${pageName} event pushed`, {
        event: "gtm_debug_page_view",
        page_name: pageName,
      });
    } else {
      console.warn(`[GTM Debug] ${pageName} dataLayer not available yet`);
    }
  }, [pageName]);

  return null;
}
