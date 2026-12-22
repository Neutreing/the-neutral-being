import { Check, ChevronDown, Copy, Download, Mail, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BUDGET_OPTIONS, CONTACT, DESKS, SERVICE_OPTIONS } from "@/content/studio";
import { mailtoUrl, vCard, whatsappUrl, type Brief } from "@/lib/brief";

import { Reveal } from "./Reveal";

const fieldClass =
  "h-12 rounded-xl border-input bg-secondary px-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-2";

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copy ${value}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          toast.success("Copied", { description: value });
          setTimeout(() => setCopied(false), 1800);
        } catch {
          toast.error("Could not copy. Select and copy it instead.");
        }
      }}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </button>
  );
}

function downloadVCard() {
  const blob = new Blob([vCard()], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "precious-oloye-the-neutral-being.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Contact() {
  const [brief, setBrief] = useState<Brief>({ name: "", service: "", budget: "", details: "" });
  const update = (key: keyof Brief) => (value: string) => setBrief((b) => ({ ...b, [key]: value }));

  const send = (channel: "whatsapp" | "email") => (e?: FormEvent) => {
    e?.preventDefault();
    if (!brief.service || !brief.details.trim()) {
      toast.error("Pick a service and add a few project details first.");
      return;
    }
    if (channel === "whatsapp") {
      window.open(whatsappUrl(brief), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoUrl(brief);
    }
  };

  return (
    <section id="contact" className="theme-navy grain relative overflow-hidden py-24 md:py-36">
      <div className="bg-navy-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-muted-foreground">
            <span className="text-foreground">08</span>
            <span className="h-px w-10 bg-foreground/30" />
            Contact
          </p>
          <h2 className="display-lg mt-5 text-balance">Talk to the studio directly.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Fill the brief. Send it on WhatsApp or email. Expect a reply within a day.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-[1.2fr_0.8fr] [&>*]:min-w-0">
          <Reveal>
            <form
              onSubmit={send("whatsapp")}
              className="rounded-3xl border border-border bg-card p-6 shadow-card md:p-10"
            >
              <p className="eyebrow text-muted-foreground">Project Brief</p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-semibold">Your name</span>
                  <Input
                    value={brief.name}
                    onChange={(e) => update("name")(e.target.value)}
                    placeholder="Jane Doe"
                    autoComplete="name"
                    maxLength={100}
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Service needed</span>
                  <span className="relative block">
                    <select
                      value={brief.service}
                      onChange={(e) => update("service")(e.target.value)}
                      className={`${fieldClass} w-full appearance-none border pr-10 focus-visible:outline-none focus-visible:ring-ring`}
                    >
                      <option value="" disabled className="bg-background">
                        Choose a service
                      </option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-background">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  </span>
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Budget range</span>
                  <span className="relative block">
                    <select
                      value={brief.budget}
                      onChange={(e) => update("budget")(e.target.value)}
                      className={`${fieldClass} w-full appearance-none border pr-10 focus-visible:outline-none focus-visible:ring-ring`}
                    >
                      <option value="" disabled className="bg-background">
                        Choose a range
                      </option>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-background">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  </span>
                </label>
                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-semibold">Project details</span>
                  <Textarea
                    value={brief.details}
                    onChange={(e) => update("details")(e.target.value)}
                    placeholder="What are we making, who is it for, and when do you need it?"
                    rows={6}
                    maxLength={2000}
                    className="rounded-xl border-input bg-secondary px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-2"
                  />
                </label>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button type="submit" variant="hero" size="xl" className="w-full sm:w-auto sm:flex-1">
                  <MessageCircle />
                  Send via WhatsApp
                </Button>
                <Button
                  type="button"
                  variant="heroOutline"
                  size="xl"
                  className="w-full sm:w-auto sm:flex-1"
                  onClick={send("email")}
                >
                  <Mail />
                  Send via Email
                </Button>
              </div>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-3xl border border-border p-6 md:p-10">
              <p className="eyebrow text-muted-foreground">Direct line</p>

              <ul className="mt-8 divide-y divide-border">
                <li className="flex items-center gap-4 pb-5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Phone className="size-4" />
                  </span>
                  <a
                    href={`https://wa.me/${CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1"
                  >
                    <span className="block text-xs text-muted-foreground">WhatsApp and phone</span>
                    <span className="font-display block text-lg font-extrabold hover:underline">
                      {CONTACT.phoneDisplay}
                    </span>
                  </a>
                  <CopyButton value={CONTACT.phoneDisplay} />
                </li>
                {CONTACT.emails.map((email, i) => (
                  <li key={email} className="flex items-center gap-4 py-5">
                    <span className="hidden size-10 shrink-0 items-center justify-center rounded-full border border-border min-[360px]:inline-flex">
                      <Mail className="size-4" />
                    </span>
                    <a href={`mailto:${email}`} className="min-w-0 flex-1">
                      <span className="block text-xs text-muted-foreground">
                        {i === 0 ? "Primary email" : "Email"}
                      </span>
                      <span className="block text-sm font-semibold [overflow-wrap:anywhere] sm:text-base hover:underline">
                        {email.split("@")[0]}
                        <wbr />@{email.split("@")[1]}
                      </span>
                    </a>
                    <CopyButton value={email} />
                  </li>
                ))}
              </ul>

              <Button
                type="button"
                variant="hero"
                size="xl"
                className="mt-4 w-full"
                onClick={downloadVCard}
              >
                <Download />
                Save Contact Card
              </Button>

              <div className="mt-auto pt-10">
                <p className="eyebrow text-muted-foreground">Elsewhere</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <li>
                    <a
                      href={CONTACT.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full border border-border px-4 py-2.5 text-xs sm:px-3 sm:py-1.5 font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      YouTube
                    </a>
                  </li>
                  {DESKS.map((desk) => (
                    <li key={desk.href}>
                      <a
                        href={desk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full border border-border px-4 py-2.5 text-xs sm:px-3 sm:py-1.5 font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {desk.platform === "Fiverr" ? `Fiverr: ${desk.title}` : desk.platform}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
