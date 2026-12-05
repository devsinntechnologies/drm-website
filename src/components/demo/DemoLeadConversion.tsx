"use client";

import { useEffect } from "react";
import { trackDemoLead } from "@/lib/tracking";

/**
 * Reports a completed demo request to Google Ads / Meta. Only rendered on
 * /thank-you, which the proxy shows once per successful submit.
 */
export default function DemoLeadConversion() {
  useEffect(() => {
    trackDemoLead();
  }, []);
  return null;
}
