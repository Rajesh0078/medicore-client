import React from "react";
import { EmptyState, PageIntro, Panel } from "./shared";

export default function DocumentsTab() {
  return <div className="space-y-4"><PageIntro title="Organization documents" description="Centralized access to registration certificates, licenses, accreditation evidence, contracts and other organization-level records."/><div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{[["Legal documents","Registration certificates and statutory records"],["Healthcare compliance","Facility and organization licenses, accreditation"],["Commercial documents","Contracts, subscription and billing documents"]].map(([title,detail])=><div key={title} className="rounded-[6px] border border-header-muted bg-white p-4"><p className="text-xs font-semibold text-slate-800">{title}</p><p className="mt-1 text-[11px] leading-5 text-slate-500">{detail}</p></div>)}</div><Panel title="Document register"><EmptyState title="Document storage is not connected" detail="Connect the organization document API and storage provider to list files, versions, owners, upload dates and expiry dates. No sample documents are shown." icon="▤"/></Panel></div>;
}
