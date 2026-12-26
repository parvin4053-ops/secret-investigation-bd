"use client";
import { useEffect, useState } from "react";
import { dict, type Lang } from "@/lib/i18n";

function Section({ title, body, id }: { title: string; body: string; id: string }) {
  return (
    <section id={id} className="border-t border-line py-8 md:grid md:grid-cols-3 md:gap-8">
      <h2 className="font-display text-xl">{title}</h2>
      <p className="mt-3 text-muted md:col-span-2 md:mt-0">{body}</p>
    </section>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("bn");
  const t = dict[lang];

  useEffect(() => {
    try { if (localStorage.getItem("lang") === "en") setLang("en"); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  function toggle() {
    const next: Lang = lang === "bn" ? "en" : "bn";
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
  }

  return (
    <div className="mx-auto max-w-4xl px-5">
      <header className="flex items-center justify-between gap-4 py-4">
        <span className="text-sm font-semibold text-gold">SECRET INVESTIGATION BD</span>
        <button onClick={toggle} className="min-h-11 rounded border border-line px-4">
          {lang === "bn" ? "English" : "বাংলা"}
        </button>
      </header>
      <main>
        <div className="py-12 md:py-20">
          <h1 className="font-display text-4xl leading-tight md:text-6xl">SECRET INVESTIGATION BD</h1>
          <p className="mt-4 text-lg text-muted">{t.tagline}</p>
          <a href="tel:999" className="mt-8 inline-block rounded bg-alert px-6 py-3 font-semibold text-white">{t.emergency}</a>
          <p className="mt-5 max-w-xl border-l-2 border-gold pl-4 text-sm text-muted">{t.disclaimer}</p>
        </div>
        <Section id="alerts" title={t.alerts} body={t.noAlerts} />
        <Section id="missing" title={t.missing} body={t.noMissing} />
        <section className="border-t border-line py-8">
          <h2 className="font-display text-xl">{t.levels}</h2>
          <ul className="mt-4 space-y-2">
            {([[t.red, "bg-alert"], [t.yellow, "bg-yellow-400"], [t.green, "bg-green-600"]] as const).map(([text, color]) => (
              <li key={color} className="flex items-start gap-3 rounded bg-panel p-4">
                <span aria-hidden className={`mt-2 size-3 shrink-0 rounded-full ${color}`} />{text}
              </li>
            ))}
          </ul>
        </section>
        <Section id="map" title={t.map} body={t.mapNote} />
        <Section id="report" title={t.report} body={t.reportNote} />
      </main>
    </div>
  );
}
