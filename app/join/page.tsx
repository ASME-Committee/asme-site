import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/sections/PageHeader";
import { JoinForm } from "@/components/sections/JoinForm";

export const metadata: Metadata = {
  title: "Join ASME",
  description:
    "Join the Australian Society for Medical Entrepreneurship & Innovation. Free membership for clinicians building, investing in, and shaping the future of healthcare.",
};

export default function JoinPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Membership"
        title="Join ASME."
        lead="Welcome to the Australian Society for Medical Entrepreneurship & Innovation. Membership is free and takes less than a minute to complete."
      />
      <JoinForm />
    </PageShell>
  );
}
