"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AVATARS, avatarEmoji, useList, type Profile } from "@/components/ListProvider";

/** "who's watching?" — profiles live on this device only (no accounts, no passwords) */
export default function Profiles() {
  const { profiles, saveProfile, delProfile, pickProfile, profile } = useList();
  const router = useRouter();
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState<Profile | null>(null);

  const go = (p: Profile) => { pickProfile(p.id); router.push("/home/"); };
  const newProfile = () => setForm({ id: profiles.length ? `p${Date.now().toString(36)}` : "main", name: "", c: profiles.length % AVATARS.length });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !form.name.trim()) return;
    const p = { ...form, name: form.name.trim().slice(0, 18) };
    saveProfile(p); setForm(null);
    if (!profiles.length) go(p);
  };

  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-[5vw] py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_45%_at_50%_30%,color-mix(in_srgb,var(--brand2)_30%,transparent),transparent)]" />
      <div className="relative w-full max-w-3xl text-center">
        <h1 className="fade-up mb-3 text-4xl font-black sm:text-6xl">{profiles.length ? "من يشاهد الآن؟" : "أنشئ ملفك الأول"}</h1>
        <p className="fade-up mb-12 text-lg text-mut" style={{ animationDelay: "100ms" }}>
          {profiles.length ? "لكل ملف قائمته وتقدّم مشاهدته." : "اسم وصورة فقط، بدون بريد ولا كلمة مرور. يُحفظ على جهازك."}
        </p>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {profiles.map((p, i) => (
            <div key={p.id} className="fade-up group flex w-28 flex-col items-center gap-3 sm:w-36" style={{ animationDelay: `${150 + i * 80}ms` }}>
              <button onClick={() => (edit ? setForm(p) : go(p))} aria-label={p.name}
                className={`relative grid aspect-square w-full place-items-center rounded-[2rem] text-5xl shadow-[0_20px_50px_-15px_rgba(0,0,0,.8)] ring-4 transition duration-300 group-hover:-translate-y-2 group-hover:scale-105 sm:text-6xl ${profile?.id === p.id ? "ring-white" : "ring-transparent group-hover:ring-white/70"}`}
                style={{ background: `linear-gradient(145deg, ${AVATARS[p.c % AVATARS.length]}, color-mix(in srgb, ${AVATARS[p.c % AVATARS.length]} 45%, #0b1126))` }}>
                {avatarEmoji(p)}
                {edit && <span className="absolute inset-0 grid place-items-center rounded-[2rem] bg-black/55 text-3xl">✎</span>}
              </button>
              <b className="line-clamp-1 text-lg">{p.name}</b>
            </div>
          ))}
          {profiles.length < 6 && (
            <div className="fade-up flex w-28 flex-col items-center gap-3 sm:w-36" style={{ animationDelay: `${150 + profiles.length * 80}ms` }}>
              <button onClick={newProfile} aria-label="إضافة ملف"
                className="grid aspect-square w-full place-items-center rounded-[2rem] border-2 border-dashed border-white/30 text-5xl text-white/60 transition hover:-translate-y-2 hover:border-brand hover:text-brand">+</button>
              <b className="text-lg text-mut">إضافة</b>
            </div>
          )}
        </div>

        {profiles.length > 0 && (
          <button onClick={() => setEdit(!edit)} className={`mt-12 rounded-full px-8 py-3 font-bold ring-1 transition ${edit ? "bg-white text-[#07101c] ring-white" : "ring-white/30 hover:ring-white"}`}>
            {edit ? "تم" : "تعديل الملفات"}
          </button>
        )}
      </div>

      {form && (
        <div className="fixed inset-0 z-[95] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setForm(null)}>
          <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="page-in w-full max-w-md rounded-[2rem] bg-[#0f1730] p-7 ring-1 ring-white/12">
            <h2 className="mb-6 text-2xl font-black">{profiles.some((p) => p.id === form.id) ? "تعديل الملف" : "ملف جديد"}</h2>
            <div className="mb-5 grid grid-cols-4 gap-3">
              {AVATARS.map((c, i) => (
                <button type="button" key={c} onClick={() => setForm({ ...form, c: i })} aria-label={`صورة ${i + 1}`}
                  className={`grid aspect-square place-items-center rounded-2xl text-3xl transition ${form.c === i ? "scale-110 ring-4 ring-white" : "opacity-70 hover:opacity-100"}`} style={{ background: c }}>
                  {avatarEmoji({ ...form, c: i })}
                </button>
              ))}
            </div>
            <input autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="الاسم" maxLength={18}
              className="mb-6 w-full rounded-2xl bg-white/8 px-5 py-3.5 text-lg outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-brand" />
            <div className="flex gap-3">
              <button className="flex-1 rounded-full bg-gradient-to-l from-brand to-brand2 py-3.5 text-lg font-black text-[#04120f]">حفظ</button>
              {profiles.some((p) => p.id === form.id) && profiles.length > 1 && (
                <button type="button" onClick={() => { delProfile(form.id); setForm(null); }} className="rounded-full px-6 font-bold text-[#ff7aa8] ring-1 ring-[#ff7aa8]/50">حذف</button>
              )}
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
