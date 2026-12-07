import React from "react";
import { EmptyState, PageIntro, Panel } from "./shared";

export default function ActivityTab() {
  return <div className="space-y-4"><PageIntro title="Organization activity" description="A chronological view of important organization events, administrative changes and operational milestones."/><Panel title="Activity timeline"><EmptyState title="Activity feed is not connected" detail="Connect an organization-scoped activity endpoint to display events with actor, timestamp, action and affected resource. This view does not fabricate timeline entries." icon="↗"/></Panel></div>;
}
