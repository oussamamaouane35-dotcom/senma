import type { Metadata } from "next";
import PageShell, { Box } from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "سياسة الخصوصية" };
export default function Privacy() {
  return (
    <PageShell eyebrow="PRIVACY" title="سياسة الخصوصية" lead={`خصوصيتك مهمة لنا. توضح هذه الصفحة ما يحدث لبياناتك عند استخدام ${SITE.brand.name}.`}>
      {SITE.pages.privacy.map((x, i) => <Box key={i} n={i + 1} title={x.h}><p className="whitespace-pre-line">{x.p}</p></Box>)}
    </PageShell>
  );
}
