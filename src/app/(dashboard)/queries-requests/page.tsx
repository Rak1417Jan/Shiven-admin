"use client";

import { useEffect } from "react";

export default function QueriesRequestsPage() {
  useEffect(() => {
    window.location.replace("/crm-module/service-requests");
  }, []);

  return null;
}
