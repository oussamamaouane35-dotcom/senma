import Link from "next/link";
import Logo from "./Logo";
import { CATS } from "@/lib/catalog";

export default function Footer({ note }: { note?: string }) {
  return (
    <footer className="mt-10 border-t border-line bg-surface/50 px-[4vw] py-12">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-10">
        <div className="max-w-sm">
          <Logo size={26} />
          <p className="mt-4 leading-8 text-mut">دليل عربي للأفلام والمسلسلات والأنمي، ومكتبة أعمال مفتوحة الترخيص تشاهدها وتحمّلها مجاناً.</p>
        </div>
        <div>
          <h4 className="mb-3 font-black">التصنيفات</h4>
          <ul className="space-y-2 text-mut">{Object.entries(CATS).map(([k, v]) => <li key={k}><Link className="hover:text-brand" href={`/browse/${k}`}>{v.label}</Link></li>)}</ul>
        </div>
        <div className="max-w-xs text-sm leading-7 text-mut">
          <h4 className="mb-3 font-black text-white">عن المحتوى</h4>
          الأفلام التي تُشاهد هنا من إنتاج Blender Foundation وبرخصة Creative Commons. أعمال الدليل للمعلومات فقط، ولا نستضيفها.
          {note && <p className="mt-2" dir="auto">{note}</p>}
          <Link href="/about/" className="mt-2 inline-block font-bold text-brand hover:underline">المصادر والتراخيص ‹</Link>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-mut">© 2026 سينما برو · CinemaPro</p>
    </footer>
  );
}
