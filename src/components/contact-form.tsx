"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { areas } from "@/lib/areas";
import { site, whatsappUrl } from "@/lib/site";
import { ease } from "./motion";

const URGENCY = [
  { v: "Planlı", d: "Önümüzdeki haftalarda" },
  { v: "Bu hafta", d: "Birkaç gün içinde" },
  { v: "Süre işliyor", d: "Tebligat veya kesin süre var" },
];
const MODE = ["Büroda", "Çevrim içi", "Telefonla"];

/** Ön görüşme talebi: bilgiler WhatsApp veya e-posta ile iletilmek üzere hazırlanır (sunucuya kayıt yok). */
export function ContactForm() {
  const [area, setArea] = useState<string>("");
  const [urgency, setUrgency] = useState("Planlı");
  const [mode, setMode] = useState("Büroda");
  const [form, setForm] = useState({ name: "", phone: "", email: "", note: "" });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  // Yol haritasından gelindiyse konu önceden seçili olsun
  useEffect(() => {
    const k = new URLSearchParams(location.search).get("konu");
    if (k) setArea(k);
  }, []);

  const text = () =>
    [
      `Merhaba, ${site.fullName} web sitesi üzerinden ön görüşme talep ediyorum.`,
      ``,
      `Ad Soyad: ${form.name}`,
      `Telefon: ${form.phone}`,
      form.email ? `E-posta: ${form.email}` : null,
      `Konu: ${area || "Belirtilmedi"}`,
      `Aciliyet: ${urgency}`,
      `Görüşme tercihi: ${mode}`,
      form.note ? `Kısa not: ${form.note}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (form.name.trim().length < 3) er.name = "Lütfen adınızı ve soyadınızı yazın.";
    if (form.phone.replace(/\D/g, "").length < 10) er.phone = "Size ulaşabileceğimiz bir telefon numarası yazın.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = "E-posta adresini kontrol edin.";
    if (!consent) er.consent = "Devam etmek için aydınlatma metnini onaylayın.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setDone(true);
  };

  const field = "w-full border-b border-forest/20 bg-transparent py-3 text-[17px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-forest";

  return (
    <div id="form" className="scroll-mt-28">
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.form key="f" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} className="space-y-10">
            <fieldset>
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">01 · Konu</legend>
              <div className="flex flex-wrap gap-2">
                {[...areas.map((a) => a.title), "Diğer"].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setArea(area === t ? "" : t)}
                    aria-pressed={area === t}
                    className={`rounded-full border px-4 py-2 text-[13.5px] transition-colors ${area === t ? "border-forest bg-forest text-ink" : "border-forest/20 text-ink/80 hover:border-forest/40"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">02 · Aciliyet</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {URGENCY.map((u) => (
                  <button
                    type="button"
                    key={u.v}
                    onClick={() => setUrgency(u.v)}
                    aria-pressed={urgency === u.v}
                    className={`rounded-2xl border p-4 text-left transition-colors ${urgency === u.v ? "border-forest bg-mint-2" : "border-forest/15 hover:border-forest/40"}`}
                  >
                    <span className="flex items-center gap-2 text-[15px] font-medium">
                      <span className={`h-2 w-2 rounded-full ${urgency === u.v ? "bg-forest" : "bg-forest/20"}`} />
                      {u.v}
                    </span>
                    <span className="mt-1 block text-[12.5px] text-mute">{u.d}</span>
                  </button>
                ))}
              </div>
              {urgency === "Süre işliyor" && (
                <p className="mt-3 text-[13px] leading-relaxed text-copper">Kesin süreli işlemlerde formu beklemeden doğrudan arayın: <a className="underline" href={site.phoneHref}>{site.phoneDisplay}</a></p>
              )}
            </fieldset>

            <fieldset className="grid gap-8 sm:grid-cols-2">
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-mute sm:col-span-2">03 · İletişim bilgileri</legend>
              <label className="block">
                <span className="sr-only">Ad soyad</span>
                <input className={field} placeholder="Ad soyad *" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} />
                {errors.name && <span className="mt-2 block text-[12.5px] text-copper">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="sr-only">Telefon</span>
                <input className={field} placeholder="Telefon *" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-invalid={!!errors.phone} />
                {errors.phone && <span className="mt-2 block text-[12.5px] text-copper">{errors.phone}</span>}
              </label>
              <label className="block sm:col-span-2">
                <span className="sr-only">E-posta</span>
                <input className={field} placeholder="E-posta (isteğe bağlı)" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} />
                {errors.email && <span className="mt-2 block text-[12.5px] text-copper">{errors.email}</span>}
              </label>
              <label className="block sm:col-span-2">
                <span className="sr-only">Kısa not</span>
                <textarea className={`${field} min-h-28 resize-y`} placeholder="Konuyu bir iki cümleyle anlatın (isteğe bağlı)" maxLength={500} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
                <span className="mt-2 block text-[12px] text-ink/45">Lütfen bu alana sağlık bilgisi, kimlik numarası veya dosyanın gizli ayrıntılarını yazmayın; bunları görüşmede konuşuruz.</span>
              </label>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">04 · Görüşme tercihi</legend>
              <div className="inline-flex rounded-full border border-forest/15 p-1">
                {MODE.map((m) => (
                  <button type="button" key={m} onClick={() => setMode(m)} aria-pressed={mode === m} className={`rounded-full px-5 py-2.5 text-[13.5px] transition-colors ${mode === m ? "bg-forest text-canvas" : "text-ink/75"}`}>
                    {m}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-mute">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-[#0f3d33]" />
                <span>
                  Kişisel verilerimin ön görüşme talebimin değerlendirilmesi amacıyla işlenmesine ilişkin{" "}
                  <Link href="/kvkk" className="text-ink underline underline-offset-4">aydınlatma metnini</Link> okudum.
                </span>
              </label>
              {errors.consent && <span className="mt-2 block text-[12.5px] text-copper">{errors.consent}</span>}
            </div>

            <button type="submit" className="group inline-flex h-14 items-center gap-3 rounded-full bg-forest pl-8 pr-2 font-semibold text-canvas transition-colors hover:bg-forest-2">
              Talebi hazırla
              <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-canvas transition-transform duration-500 group-hover:rotate-45">↗</span>
            </button>
          </motion.form>
        ) : (
          <motion.div key="d" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="relative overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white p-8 text-ink lift sm:p-10">
            <div className="ruled absolute inset-0 opacity-70" aria-hidden />
            <div className="relative">
              <motion.div initial={{ scale: 1.8, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} transition={{ duration: 0.5, delay: 0.2, ease: [0.5, 0, 0.2, 1.4] }} className="absolute right-0 top-0 grid h-24 w-24 place-items-center rounded-full border-2 border-forest font-mono text-[10px] uppercase leading-tight tracking-[0.14em] text-copper">
                <span className="text-center">Talep<br />hazır</span>
              </motion.div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">Son adım</p>
              <h3 className="mt-4 max-w-[16ch] text-[2rem] font-medium leading-tight tracking-[-0.03em]">Talebinizi nasıl iletmek istersiniz?</h3>
              <pre className="mt-6 max-h-52 overflow-auto whitespace-pre-wrap border-l-2 border-forest bg-ink/[0.04] p-4 font-mono text-[12.5px] leading-relaxed text-ink/75">{text()}</pre>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsappUrl(text())} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-forest px-7 text-[14px] font-semibold text-canvas">WhatsApp ile gönder</a>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent("Ön görüşme talebi")}&body=${encodeURIComponent(text())}`} className="inline-flex h-12 items-center rounded-full border border-ink/30 px-7 text-[14px] font-semibold">E-posta ile gönder</a>
                <button onClick={() => setDone(false)} className="inline-flex h-12 items-center px-3 text-[14px] text-ink/60 underline underline-offset-4">Düzenle</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
