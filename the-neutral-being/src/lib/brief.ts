import { CONTACT } from "@/content/studio";

export type Brief = {
  name: string;
  service: string;
  budget: string;
  details: string;
};

export function briefText(brief: Brief): string {
  return [
    "Hi Precious, I have a project for The Neutral Being.",
    "",
    `Name: ${brief.name.trim() || "Not given"}`,
    `Service: ${brief.service || "Not sure yet"}`,
    `Budget: ${brief.budget || "Not sure yet"}`,
    "",
    "Project details:",
    brief.details.trim() || "Not given",
  ].join("\n");
}

export function emailSubject(service: string): string {
  return `Project enquiry: ${service || "General"} | The Neutral Being`;
}

export function whatsappUrl(brief: Brief): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(briefText(brief))}`;
}

export function mailtoUrl(brief: Brief): string {
  const subject = encodeURIComponent(emailSubject(brief.service));
  const body = encodeURIComponent(briefText(brief));
  return `mailto:${CONTACT.primaryEmail}?subject=${subject}&body=${body}`;
}

export function vCard(): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Oloye;Precious;John;;",
    "FN:Precious John Oloye",
    "ORG:The Neutral Being",
    "TITLE:Video Editor / Graphics Designer",
    `TEL;TYPE=CELL,VOICE:${CONTACT.phoneE164}`,
    ...CONTACT.emails.map((email, i) => `EMAIL;TYPE=INTERNET${i === 0 ? ",PREF" : ""}:${email}`),
    `URL:${CONTACT.instagramUrl}`,
    `URL:${CONTACT.youtubeUrl}`,
    "ADR;TYPE=WORK:;;;Ibadan;;;Nigeria",
    "NOTE:@neutreing. One creative. Every discipline.",
    "END:VCARD",
  ];
  return lines.join("\r\n");
}
