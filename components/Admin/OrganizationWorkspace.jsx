"use client";

import React, { useState } from "react";
import OrganizationEditDialog from "@/components/Admin/OrganizationEditDialog";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { CorporateIcon, Building02Icon, UserGroupIcon, ShieldCheckIcon, Location01Icon, Mail01Icon, Call02Icon, CreditCardIcon, Copy01Icon, MoreHorizontalIcon, Clock01Icon, File02Icon, Globe02Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";

const tabs = [["overview","Overview"],["details","Organization details"],["users","Users"],["facilities","Facilities"],["departments","Departments"],["subscription","Subscription"],["settings","Settings"],["activity","Activity"],["audit-logs","Audit logs"],["documents","Documents"],["integrations","Integrations"]];
const get = (obj, ...keys) => { for (const key of keys) { const result = key.split(".").reduce((v,k) => v?.[k], obj); if (result !== undefined && result !== null && result !== "") return result; } return null; };
const title = (v) => v ? String(v).replaceAll("_"," ").replace(/\b\w/g, c => c.toUpperCase()) : "—";
const date = (v, time = false) => { if (!v) return "—"; const d = new Date(v); return Number.isNaN(d.getTime()) ? String(v) : new Intl.DateTimeFormat("en-IN", time ? {dateStyle:"medium",timeStyle:"short"} : {dateStyle:"long"}).format(d); };
const status = (org) => org.is_active === true ? ["Active","border-emerald-200 bg-emerald-50 text-emerald-700","bg-emerald-500"] : org.is_active === false ? ["Inactive","border-slate-200 bg-slate-100 text-slate-700","bg-slate-400"] : ["Status unavailable","border-slate-200 bg-slate-50 text-slate-600","bg-slate-400"];

function Section({name, note, action, children}) {
  return <section className="min-w-0 rounded-[7px] border border-header-muted bg-white"><div className="flex min-h-12 items-center justify-between gap-3 border-b border-header-muted px-4 py-3"><div><h2 className="text-[12px] font-semibold text-slate-800">{name}</h2>{note && <p className="mt-0.5 text-[10px] text-slate-500">{note}</p>}</div>{action}</div><div className="p-4">{children}</div></section>;
}
function Field({name, value}) {
  return <div className="min-w-0 border-b border-slate-100 py-2.5"><dt className="text-[10px] font-medium text-slate-500">{name}</dt><dd className="mt-1 break-words text-[11px] font-medium text-slate-800">{value || "—"}</dd></div>;
}
function Empty({name, note}) {
  return <div className="rounded-[6px] border border-dashed border-slate-200 px-4 py-8 text-center"><p className="text-[11px] font-semibold text-slate-700">{name}</p><p className="mx-auto mt-1 max-w-md text-[10px] leading-4 text-slate-500">{note}</p></div>;
}
function Metric({name,value,note,icon,tone}) {
  return <div className="flex min-w-0 items-center justify-between gap-3 rounded-[7px] border border-header-muted bg-white px-3.5 py-3"><div className="min-w-0"><p className="text-[10px] font-medium text-slate-500">{name}</p><p className="mt-1 truncate text-[19px] font-semibold text-slate-900">{value ?? "—"}</p><p className="mt-0.5 text-[9px] text-slate-500">{note}</p></div><span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] "+tone}><HugeiconsIcon icon={icon} size={19}/></span></div>;
}

export default function OrganizationWorkspace({organization}) {
  const params = useSearchParams();
  const activeTab = params.get("tab") || "overview";
  const [copied,setCopied] = useState(false);
  const [actions,setActions] = useState(false);
  const [editing,setEditing] = useState(false);
  const name = get(organization,"display_name","legal_name") || "Organization";
  const code = get(organization,"organization_code") || "—";
  const state = status(organization);
  const website = get(organization,"website");
  const websiteUrl = website ? (/^https?:\/\//i.test(website) ? website : "https://"+website) : null;
  const fullAddress = [get(organization,"address_line1"),get(organization,"address_line2"),get(organization,"city"),get(organization,"district"),get(organization,"state"),get(organization,"pincode"),get(organization,"country")].filter(Boolean).join(", ");
  const subscription = get(organization,"subscription","current_subscription");
  const facilities = get(organization,"facilities","facility_list");
  const users = get(organization,"users","members");
  const departments = get(organization,"departments");
  const href = (tab) => "/admin/organizations/"+encodeURIComponent(String(code).toLowerCase())+(tab === "overview" ? "" : "?tab="+tab);
  const profile = [["Display name",get(organization,"display_name")],["Legal name",get(organization,"legal_name")],["Organization code",code],["Organization category",title(get(organization,"organization_category"))],["Legal entity type",title(get(organization,"legal_entity_type"))],["Country of incorporation",get(organization,"country_of_incorporation")],["Year established",get(organization,"year_established")],["Website",website]];
  const contacts = [["Primary contact person",get(organization,"primary_contact_person")],["Designation",get(organization,"contact_designation")],["Primary email",get(organization,"email")],["Alternate email",get(organization,"alternate_email")],["Primary phone",get(organization,"phone")],["Alternate phone",get(organization,"alternate_phone")]];
  const compliance = [["Registration number",get(organization,"registration_number")],["Registration authority",get(organization,"registration_authority")],["Registration issue date",date(get(organization,"registration_issue_date"))],["GSTIN",get(organization,"gst")],["PAN",get(organization,"pan")],["Healthcare license number",get(organization,"license_number")],["License expiry date",date(get(organization,"license_exp_date"))],["Accreditation",get(organization,"accreditation")]];
  const address = [["Address type",get(organization,"address_type")],["Address line 1",get(organization,"address_line1")],["Address line 2",get(organization,"address_line2")],["City",get(organization,"city")],["District",get(organization,"district")],["State",get(organization,"state")],["Country",get(organization,"country")],["PIN code",get(organization,"pincode")]];
  const copy = async () => { try { await navigator.clipboard.writeText(String(code)); setCopied(true); window.setTimeout(() => setCopied(false),1800); } catch { setCopied(false); } };
  const metrics = [
    ["Record ID","#"+(get(organization,"id") ?? "—"),"MediCore identifier",CorporateIcon,"bg-blue-50 text-blue-700"],
    ["Facilities",get(organization,"facility_count","facilities_count") ?? (Array.isArray(facilities) ? facilities.length : "—"),"Registered locations",Building02Icon,"bg-indigo-50 text-indigo-700"],
    ["Users",get(organization,"user_count","users_count") ?? (Array.isArray(users) ? users.length : "—"),"Organization accounts",UserGroupIcon,"bg-violet-50 text-violet-700"],
    ["Departments",get(organization,"department_count","departments_count") ?? (Array.isArray(departments) ? departments.length : "—"),"Configured departments",ShieldCheckIcon,"bg-amber-50 text-amber-700"]
  ];

  return <div className="min-h-full bg-slate-50"><main className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 pb-8">
    <section className="rounded-[7px] border border-header-muted bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <Link href="/admin/organizations" aria-label="Back to organizations" className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-header-muted text-slate-600 hover:bg-slate-50">←</Link>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[7px] bg-[#edf2ff] text-primary"><HugeiconsIcon icon={CorporateIcon} size={25}/></div>
          <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h1 className="text-[18px] font-semibold tracking-tight text-slate-900">{name}</h1><span className={"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold "+state[1]}><i className={"h-1.5 w-1.5 rounded-full "+state[2]}/>{state[0]}</span></div>
          <p className="mt-1 text-[11px] text-slate-500">{title(get(organization,"organization_category"))} <span className="mx-1.5 text-slate-300">•</span><span className="font-mono">{code}</span></p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[10px] text-slate-500"><HugeiconsIcon icon={Location01Icon} size={13}/>{fullAddress || "Registered address not provided"}</p></div>
        </div>
        <div className="flex flex-wrap items-center gap-2 pl-11 lg:pl-0">
          <button type="button" onClick={() => setEditing(true)} className="inline-flex h-8 items-center gap-2 rounded-[6px] border border-header-muted bg-white px-3 text-[10px] font-semibold text-slate-700 hover:bg-slate-50">Edit organization</button>
          <button type="button" onClick={copy} className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-header-muted px-3 text-[10px] font-semibold text-slate-700 hover:bg-slate-50"><HugeiconsIcon icon={Copy01Icon} size={14}/>{copied ? "Copied" : "Copy code"}</button>
          <div className="relative"><button type="button" onClick={() => setActions(v => !v)} aria-expanded={actions} aria-label="More organization actions" className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-header-muted text-slate-600 hover:bg-slate-50"><HugeiconsIcon icon={MoreHorizontalIcon} size={17}/></button>
            {actions && <div className="absolute right-0 z-20 mt-1 w-48 rounded-[6px] border border-header-muted bg-white p-1 shadow-lg"><Link href={href("activity")} onClick={() => setActions(false)} className="block rounded-[5px] px-3 py-2 text-[10px] text-slate-700 hover:bg-slate-50">View organization activity</Link><Link href={href("audit-logs")} onClick={() => setActions(false)} className="block rounded-[5px] px-3 py-2 text-[10px] text-slate-700 hover:bg-slate-50">View audit trail</Link>{websiteUrl && <a href={websiteUrl} target="_blank" rel="noreferrer" className="block rounded-[5px] px-3 py-2 text-[10px] text-slate-700 hover:bg-slate-50">Open website</a>}{get(organization,"email") && <a href={"mailto:"+get(organization,"email")} className="block rounded-[5px] px-3 py-2 text-[10px] text-slate-700 hover:bg-slate-50">Email organization</a>}</div>}
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-4">
        {[["Created on",date(get(organization,"created_at"))],["Last updated",date(get(organization,"updated_at"),true)],["Incorporation country",get(organization,"country_of_incorporation")],["Record status",organization.is_active === true ? "Enabled" : organization.is_active === false ? "Disabled" : "Not provided"]].map(([label,value]) => <div key={label}><p className="text-[9px] uppercase tracking-wide text-slate-400">{label}</p><p className="mt-1 text-[10px] font-medium text-slate-700">{value || "—"}</p></div>)}
      </div>
    </section>

    <nav aria-label="Organization sections" className="flex gap-1 overflow-x-auto rounded-[7px] border border-header-muted bg-white p-1">{tabs.map(([key,label]) => <Link key={key} href={href(key)} aria-current={activeTab === key ? "page" : undefined} className={"shrink-0 rounded-[6px] px-3 py-2 text-[10px] font-semibold "+(activeTab === key ? "bg-primary-light text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")}>{label}</Link>)}</nav>

    {activeTab === "overview" && <>
      <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">{metrics.map(([name,value,note,icon,tone]) => <Metric key={name} name={name} value={value} note={note} icon={icon} tone={tone}/>)}</div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.85fr)]">
        <div className="space-y-4">
          <Section name="Organization profile" note="Legal identity and incorporation profile" action={<Link href={href("details")} className="text-[10px] font-semibold text-primary-light">View all details →</Link>}><dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">{profile.slice(0,6).map(([label,value]) => <Field key={label} name={label} value={value}/>)}</dl></Section>
          <Section name="Registered address" note="Primary registered office address"><div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-slate-600"><HugeiconsIcon icon={Location01Icon} size={18}/></span><div><p className="text-[11px] font-semibold text-slate-800">{get(organization,"address_type") || "Registered address"}</p><p className="mt-1 text-[11px] leading-5 text-slate-600">{fullAddress || "Address details have not been provided."}</p></div></div></Section>
          <Section name="Contact information" note="Primary and alternate organization contacts"><dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">{contacts.map(([label,value]) => <Field key={label} name={label} value={value}/>)}</dl></Section>
        </div>
        <aside className="space-y-4">
          <Section name="Compliance & registrations" note="Regulatory and statutory identifiers"><dl className="divide-y divide-slate-100">{compliance.map(([label,value]) => <Field key={label} name={label} value={value}/>)}</dl></Section>
          <Section name="Subscription snapshot" note="Plan association, when available" action={<Link href={href("subscription")} className="text-[10px] font-semibold text-primary-light">View →</Link>}><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-blue-50 text-blue-700"><HugeiconsIcon icon={CreditCardIcon} size={17}/></span><div><p className="text-[11px] font-semibold text-slate-800">{get(subscription,"plan.name","plan_name","name") || "Subscription details not included"}</p><p className="mt-0.5 text-[9px] text-slate-500">{title(get(subscription,"status"))}</p></div></div><dl className="mt-3 space-y-2 border-t border-slate-100 pt-3"><div className="flex justify-between gap-2 text-[10px]"><dt className="text-slate-500">Start date</dt><dd className="font-medium text-slate-700">{date(get(subscription,"start_date","starts_at"))}</dd></div><div className="flex justify-between gap-2 text-[10px]"><dt className="text-slate-500">End date</dt><dd className="font-medium text-slate-700">{date(get(subscription,"end_date","expires_at"))}</dd></div></dl>{!subscription && <p className="mt-3 text-[9px] leading-4 text-slate-400">The organization API response does not include subscription data.</p>}</Section>
          <Section name="Organization shortcuts" note="Common management sections"><div className="grid grid-cols-2 gap-2">{[["Users","users",UserGroupIcon],["Facilities","facilities",Building02Icon],["Departments","departments",ShieldCheckIcon],["Activity","activity",Clock01Icon],["Documents","documents",File02Icon],["Integrations","integrations",Globe02Icon]].map(([label,tab,icon]) => <Link key={tab} href={href(tab)} className="flex items-center gap-2 rounded-[6px] border border-header-muted px-2.5 py-2.5 text-[10px] font-medium text-slate-700 hover:border-blue-200 hover:bg-blue-50/50"><HugeiconsIcon icon={icon} size={15}/>{label}<HugeiconsIcon icon={ArrowUpRight01Icon} size={12} className="ml-auto"/></Link>)}</div></Section>
        </aside>
      </div>
    </>}

    {activeTab === "details" && <div className="grid gap-4 xl:grid-cols-2">
      <Section name="Organization identity" note="Core organization and incorporation information"><dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">{profile.map(([label,value]) => <Field key={label} name={label} value={value}/>)}</dl></Section>
      <Section name="Primary contacts" note="Organization representatives and communication channels"><dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">{contacts.map(([label,value]) => <Field key={label} name={label} value={value}/>)}</dl></Section>
      <Section name="Registered address" note="Official address on the organization record"><dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">{address.map(([label,value]) => <Field key={label} name={label} value={value}/>)}</dl></Section>
      <Section name="Statutory & healthcare compliance" note="Registration, tax, licensing and accreditation information"><dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">{compliance.map(([label,value]) => <Field key={label} name={label} value={value}/>)}</dl></Section>
    </div>}

    {activeTab === "subscription" && <Section name="Subscription information" note="Subscription details available on this organization record"><Empty name="Subscription details are not part of this response" note="Connect the organization subscription endpoint to display plan, billing cycle, amount, renewal and usage details."/></Section>}
    {["users","facilities","departments"].includes(activeTab) && <Section name={tabs.find(([key]) => key === activeTab)?.[1]} note={"Records associated with "+name}>{(() => { const items = activeTab === "users" ? users : activeTab === "facilities" ? facilities : departments; return Array.isArray(items) && items.length ? <div className="divide-y divide-slate-100">{items.map((item,index) => <div key={get(item,"id","user_id","facility_id") ?? index} className="flex items-center justify-between gap-3 py-3"><div><p className="text-[11px] font-semibold text-slate-800">{get(item,"display_name","name","full_name","email") || "Unnamed record"}</p><p className="mt-1 text-[10px] text-slate-500">{title(get(item,"facility_type","role","status","department_type"))}</p></div><span className="text-[10px] text-slate-500">{get(item,"email","code") || "—"}</span></div>)}</div> : <Empty name={"No "+activeTab+" included in the organization response"} note="The current organization API returns organization profile fields only. This section needs its dedicated organization-scoped endpoint to show live records."/>; })()}</Section>}
    {["settings","activity","audit-logs","documents","integrations"].includes(activeTab) && <Section name={tabs.find(([key]) => key === activeTab)?.[1]} note={"Organization-scoped "+activeTab.replace("-"," ")}><Empty name="Data source not connected" note="This section is reserved for organization-scoped records. It will show live information once its corresponding backend endpoint is available."/></Section>}
  </main>{editing && <OrganizationEditDialog organization={organization} onClose={() => setEditing(false)} />}</div>;
}
