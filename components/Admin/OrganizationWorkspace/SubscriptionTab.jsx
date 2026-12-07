import React from "react";
import { FieldGrid, MetricCard, PageIntro, Panel, StatusPill, value, formatDate, formatLabel } from "./shared";

export default function SubscriptionTab({ organization }) {
  const sub = value(organization,"subscription","current_subscription") || {};
  const plan = value(sub,"plan.name","plan_name","name") || value(organization,"subscription_plan.name","subscription_plan_name");
  const status = value(sub,"status");
  const rows = [["Plan",plan],["Subscription status",<StatusPill status={status} />],["Billing cycle",formatLabel(value(sub,"billing_cycle","interval"))],["Currency",value(sub,"currency") || value(organization,"currency")],["Start date",formatDate(value(sub,"start_date","starts_at"))],["Renewal / end date",formatDate(value(sub,"end_date","expires_at","current_period_end"))],["Trial end",formatDate(value(sub,"trial_end","trial_ends_at"))],["Next invoice",formatDate(value(sub,"next_invoice_at"))],["Subscription reference",value(sub,"subscription_code","reference","id")]];
  return <div className="space-y-4">
    <PageIntro title="Subscription and billing" description="Review the organization's current plan, subscription lifecycle and billing configuration. Billing actions are available when the subscription management API is connected." />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3"><MetricCard label="Current plan" count={plan || "Not assigned"} note="Assigned subscription plan" /><MetricCard label="Subscription status" count={formatLabel(status)} note="Current lifecycle state" tone="emerald" /><MetricCard label="Renewal date" count={formatDate(value(sub,"end_date","expires_at","current_period_end"))} note="End of current term" tone="amber" /></div>
    <Panel title="Subscription overview"><FieldGrid rows={rows} /></Panel>
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-2"><Panel title="Plan entitlements"><p className="text-[11px] leading-5 text-slate-500">Plan limits and feature entitlements will be displayed from the subscription plan API. No limits are inferred from the plan name.</p><div className="mt-3 rounded-[6px] border border-dashed border-header-muted bg-slate-50"><p className="px-4 py-5 text-center text-[11px] text-slate-500">Entitlement details unavailable</p></div></Panel><Panel title="Billing history"><p className="text-[11px] leading-5 text-slate-500">Invoices, payment attempts and billing documents require the billing history endpoint.</p><div className="mt-3 rounded-[6px] border border-dashed border-header-muted bg-slate-50"><p className="px-4 py-5 text-center text-[11px] text-slate-500">No billing records loaded</p></div></Panel></div>
  </div>;
}
