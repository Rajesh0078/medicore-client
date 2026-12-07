import React from "react";
import { Panel, FieldGrid, value, formatLabel, formatDate } from "./shared";

export default function DetailsTab({ organization }) {
  const groups = [
    { title: "Organization identity", rows: [["Display name", value(organization, "display_name", "name")], ["Legal name", value(organization, "legal_name")], ["Organization code", value(organization, "organization_code", "code")], ["Category", formatLabel(value(organization, "organization_category"))], ["Legal entity type", formatLabel(value(organization, "legal_entity_type"))], ["Year established", value(organization, "year_established")], ["Registration authority", value(organization, "registration_authority")], ["Registration number", value(organization, "registration_number")], ["Country of incorporation", value(organization, "country_of_incorporation", "country")], ["Description", value(organization, "description")]] },
    { title: "Primary and alternate contacts", rows: [["Primary contact", value(organization, "primary_contact_person")], ["Designation", value(organization, "contact_designation")], ["Email", value(organization, "email")], ["Alternate email", value(organization, "alternate_email")], ["Phone", value(organization, "phone")], ["Alternate phone", value(organization, "alternate_phone")], ["Website", value(organization, "website")]] },
    { title: "Registered address", rows: [["Address type", formatLabel(value(organization, "address_type"))], ["Address line 1", value(organization, "address_line1", "address_line_1")], ["Address line 2", value(organization, "address_line2", "address_line_2")], ["City", value(organization, "city")], ["District", value(organization, "district")], ["State", value(organization, "state")], ["Country", value(organization, "country")], ["PIN code", value(organization, "pincode", "postal_code")]] },
    { title: "Statutory and healthcare compliance", rows: [["GSTIN", value(organization, "gst")], ["PAN", value(organization, "pan")], ["License number", value(organization, "license_number")], ["License expiry", formatDate(value(organization, "license_exp_date"))], ["Registration issue date", formatDate(value(organization, "registration_issue_date"))], ["Accreditation", value(organization, "accreditation")]] },
    { title: "Record information", rows: [["Status", formatLabel(value(organization, "status") ?? (organization.is_active ? "active" : "inactive"))], ["Created", formatDate(value(organization, "created_at"))], ["Last updated", formatDate(value(organization, "updated_at"))]] },
  ];
  return <div className="space-y-3">
    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"><div><h2 className="text-sm font-semibold text-slate-900">Organization profile</h2><p className="mt-1 text-[11px] text-slate-500">Registered identity, contact, address and compliance information.</p></div><span className="text-[10px] text-slate-500">Read-only profile view</span></div>
    {groups.map((group) => <Panel key={group.title} title={group.title}><FieldGrid rows={group.rows} /></Panel>)}
  </div>;
}
