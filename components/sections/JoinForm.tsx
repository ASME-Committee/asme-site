"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Linkedin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button, ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/content";

/**
 * Membership form — replicated from the ASME Airtable intake form.
 * Submission is not yet wired to a backend; onSubmit currently confirms
 * client-side. Wire `handleSubmit` to Airtable (or another store) later.
 */

type SelectField = {
  name: string;
  label: string;
  required: boolean;
  options: string[];
  help?: string;
};

const BASED = [
  "Victoria",
  "New South Wales",
  "Queensland",
  "South Australia",
  "Tasmania",
  "Western Australia",
  "Northern Territory",
  "Other",
];

const GENDER = ["Woman", "Man", "Non-binary", "Prefer not to say"];


const AGE = ["17-25", "26-35", "36-45", "46-55", "56-65", "65+"];

const CLINICAL_PROFESSION = [
  "Not applicable",
  "Aboriginal and Torres Strait Islander health practice",
  "Chinese medicine",
  "Chiropractic",
  "Dental",
  "Medical",
  "Medical radiation practice",
  "Midwifery",
  "Nursing",
  "Occupational therapy",
  "Optometry",
  "Osteopathy",
  "Paramedicine",
  "Pharmacy",
  "Physiotherapy",
  "Podiatry",
  "Psychology",
];

// Supplied by ASME. Surgical specialities are folded in here, so there is no
// separate surgical question.
const MEDICAL_SPECIALITY = [
  "Not applicable",
  "Anaesthesiology",
  "Cardiology",
  "Dermatology",
  "Emergency Medicine",
  "Endocrinology",
  "ENT",
  "Epidemiology",
  "Gastroenterology & Hepatology",
  "General Physician",
  "Geriatrics",
  "GP",
  "Gynecology",
  "Haematology",
  "Health Administration",
  "Health Informatics",
  "Immunology",
  "Infectious Diseases",
  "Intensive Care",
  "International Medical Graduate",
  "Locum",
  "Medical Education",
  "Nephrologist",
  "Neurology",
  "Obstetrics",
  "Oncology",
  "Ophthalmology",
  "Orthopaedics",
  "Paediatrics",
  "Pain Medicine",
  "Palliative Care",
  "Pathology",
  "Pharmacology",
  "Plastics & Reconstruction",
  "Psychiatry",
  "Public Health",
  "Radiation Oncology",
  "Radiology",
  "Rehabilitation Medicine",
  "Renal",
  "Respiratory Physician",
  "Rheumatology",
  "Rural Generalist (ACCRM GP)",
  "Sexual Health",
  "Sports Medicine",
  "Student",
  "Surgery",
  "Urology",
];


const CURRENT_USE = [
  "Clinician",
  "Researcher",
  "Entrepreneur/Founder",
  "Investor",
  "Management/Strategy Consulting",
  "Advisor",
  "Medical student",
];

const HOW_FOUND = [
  "Personal connection",
  "Email invitation",
  "LinkedIn",
  "ASME or ASME related event",
  "Facebook/other social media",
];

const selects: SelectField[] = [
  { name: "based", label: "Where are you primarily based?", required: true, options: BASED },
  { name: "gender", label: "How do you describe your gender?", required: true, options: GENDER },
  { name: "age", label: "What is your age range?", required: true, options: AGE },
  {
    name: "clinicalProfession",
    label: "Clinical profession",
    required: false,
    options: CLINICAL_PROFESSION,
    help: "AHPRA-registered clinicians only.",
  },
  {
    name: "medicalSpeciality",
    label: "Medical speciality",
    required: false,
    options: MEDICAL_SPECIALITY,
  },
];

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-surface-elevated px-4 text-sm text-fg outline-none transition-colors placeholder:text-fg-subtle focus-visible:border-fg/40 focus-visible:ring-2 focus-visible:ring-accent/40";
const selectClass = `${inputClass} appearance-none bg-[right_0.75rem_center] bg-no-repeat pr-10`;

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <span className="mb-2 block text-sm font-medium text-fg">
      {children}
      {required && <span className="ml-0.5 text-brand-coral">*</span>}
    </span>
  );
}

export function JoinForm() {
  const [uses, setUses] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  function toggleUse(value: string) {
    setUses((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: POST to Airtable / backend. For now, confirm client-side.
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (done) {
    return (
      <section className="section relative">
        <Container className="max-w-2xl">
          <Reveal className="card p-10 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <Check className="h-7 w-7" />
            </span>
            <h2 className="mt-6 font-display text-2xl tracking-tight text-fg">You&rsquo;re on the list.</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-fg-muted pretty">
              Thanks for joining ASME. We&rsquo;ll be in touch shortly with your welcome and next steps.
            </p>

            <div className="mt-8 border-t border-border pt-8">
              <p className="mx-auto max-w-md text-sm leading-relaxed text-fg-muted pretty">
                While you wait, follow us on LinkedIn to see what members are building and to catch events before they fill up.
              </p>
              <div className="mt-5 flex justify-center">
                <ButtonLink
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="md"
                >
                  <Linkedin className="h-4 w-4" />
                  Follow us on LinkedIn
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section className="section relative">
      <Container className="max-w-2xl">
        <form onSubmit={handleSubmit} className="grid gap-6">
          {/* Name */}
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <Label required>First name</Label>
              <input name="firstName" type="text" required autoComplete="given-name" className={inputClass} />
            </label>
            <label className="block">
              <Label required>Family name</Label>
              <input name="familyName" type="text" required autoComplete="family-name" className={inputClass} />
            </label>
          </div>

          {/* Email */}
          <label className="block">
            <Label required>Email</Label>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@hospital.org.au"
              className={inputClass}
            />
          </label>

          {/* Selects */}
          {selects.map((f) => (
            <label key={f.name} className="block">
              <Label required={f.required}>{f.label}</Label>
              {f.help && <span className="-mt-1 mb-2 block text-xs text-fg-subtle">{f.help}</span>}
              <select
                name={f.name}
                required={f.required}
                defaultValue=""
                className={selectClass}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none' stroke='%2364748b' stroke-width='1.5'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E\")",
                }}
              >
                <option value="" disabled>
                  Select an option
                </option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          ))}

          {/* Current use — multi-select */}
          <fieldset>
            <Label required>
              How are you currently using your clinical degree and experience?
            </Label>
            <span className="-mt-1 mb-3 block text-xs text-fg-subtle">Select all that apply.</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {CURRENT_USE.map((u) => {
                const checked = uses.includes(u);
                return (
                  <label
                    key={u}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                      checked
                        ? "border-brand-blue bg-brand-blue/5 text-fg"
                        : "border-border bg-surface-elevated text-fg-muted hover:border-border-strong"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        checked ? "border-brand-blue bg-brand-blue text-white" : "border-border-strong"
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <input
                      type="checkbox"
                      name="currentUse"
                      value={u}
                      checked={checked}
                      onChange={() => toggleUse(u)}
                      className="sr-only"
                    />
                    {u}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* How found */}
          <label className="block">
            <Label required>How did you find out about ASME?</Label>
            <select
              name="howFound"
              required
              defaultValue=""
              className={selectClass}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none' stroke='%2364748b' stroke-width='1.5'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E\")",
              }}
            >
              <option value="" disabled>
                Select an option
              </option>
              {HOW_FOUND.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>

          <div className="pt-2">
            <Button type="submit" size="lg">
              Submit application
              <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="mt-4 text-xs text-fg-subtle">
              Free to join. We&rsquo;ll only use your details to welcome you into ASME.
            </p>
          </div>
        </form>
      </Container>
    </section>
  );
}
