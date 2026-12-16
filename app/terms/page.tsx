import type { Metadata } from "next";
import PageShell, { Box } from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "شروط الاستخدام" };
export default function Terms() {
  return (
    <PageShell eyebrow="TERMS OF USE" title="شروط الاستخدام" lead={`يرجى قراءة هذه الشروط قبل استخدام ${SITE.brand.name}.`}>
      {SITE.pages.terms.map((x, i) => <Box key={i} n={i + 1} title={x.h}><p className="whitespace-pre-line">{x.p}</p></Box>)}
    </PageShell>
  );
}
