import { useEffect, useRef } from "react";
import { setupAnimations } from "../lib/gsap";

const data = {
  about: [
    "Halo, aku Syalwa Nabila Raihan, lulusan SMA dengan jurusan Ilmu Pengetahuan Alam yang memiliki pengalaman menjadi tim Marketing dan Personal Assistant (PA).",
    "Memiliki kemampuan dasar mengoperasikan Microsoft Word dan Excel, terbiasa membuat laporan keuangan bulanan, mengatur jadwal harian, bernegosiasi dengan client atau nasabah, mengatur penjualan import, serta bekerja sama dalam kelompok dengan baik.",
  ],
  facts: [
    { label: "Berbasis di", value: "Indonesia" },
    { label: "Fokus", value: "Marketing & PA" },
    { label: "Bahasa", value: "Indonesia" },
  ],
};

export default function About() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        /* ---------- Judul: huruf jatuh satu-satu (stagger playful) ---------- */
        gsap.from(".about-title .title-char", {
          yPercent: 120,
          opacity: 0,
          rotate: 8,
          stagger: 0.04,
          duration: 0.6,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: ".about-title",
            start: "top 85%",
            once: true,
          },
        });

        /* ---------- Paragraf: muncul bergeser saat di-scroll ---------- */
        gsap.utils.toArray(".about-para").forEach((p, i) => {
          gsap.from(p, {
            x: i % 2 === 0 ? -40 : 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: p, start: "top 88%", once: true },
          });
        });

        /* ---------- Fakta: baris naik berurutan + garis pengisi ---------- */
        gsap.utils.toArray(".about-fact").forEach((row, i) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: row, start: "top 90%", once: true },
          });
          tl.from(row, { y: 28, opacity: 0, duration: 0.6, ease: "power2.out" })
            .from(
              row.querySelector(".fact-line"),
              { scaleX: 0, transformOrigin: "left center", duration: 0.5, ease: "power3.out" },
              "-=0.3"
            );
        });

        /* ---------- Interaktif: kartu fakta miring mengikuti kursor ---------- */
        const facts = gsap.utils.toArray(".about-fact");
        const factHandlers = facts.map((el) => {
          const onMove = (e) => {
            const r = el.getBoundingClientRect();
            const dx = (e.clientX - r.left) / r.width - 0.5;
            const dy = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(el, {
              rotateY: dx * 10,
              rotateX: -dy * 8,
              y: -4,
              backgroundColor: "rgba(255,255,255,0.06)",
              duration: 0.4,
              ease: "power2.out",
              transformPerspective: 600,
            });
          };
          const onLeave = () =>
            gsap.to(el, {
              rotateY: 0,
              rotateX: 0,
              y: 0,
              backgroundColor: "rgba(255,255,255,0)",
              duration: 0.6,
              ease: "elastic.out(1, 0.5)",
            });
          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);
          return { el, onMove, onLeave };
        });

        /* ---------- Playful: value fakta "menggoyang" saat dihover ---------- */
        const wiggleTargets = gsap.utils.toArray(".about-fact dd");
        const onValueEnter = (e) =>
          gsap.fromTo(
            e.currentTarget,
            { rotation: 0 },
            { rotation: 3, duration: 0.12, repeat: 5, yoyo: true, ease: "sine.inOut", transformOrigin: "center" }
          );
        wiggleTargets.forEach((el) =>
          el.addEventListener("mouseenter", onValueEnter)
        );

        return () => {
          factHandlers.forEach(({ el, onMove, onLeave }) => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
          });
          wiggleTargets.forEach((el) =>
            el.removeEventListener("mouseenter", onValueEnter)
          );
        };
      }, root);

      return () => ctx.revert();
    });
  }, []);

  const title = "Tentang aku";

  return (
    <section id="about" ref={rootRef} className="bg-[#23204A] py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <div>
          <h2 className="about-title font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {title.split("").map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <span className="title-char inline-block whitespace-pre will-change-transform">
                  {ch}
                </span>
              </span>
            ))}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/80">
            {data.about.map((p) => (
              <p key={p} className="about-para will-change-transform">
                {p}
              </p>
            ))}
          </div>
        </div>

        <dl className="self-end divide-y divide-white/15 border-y border-white/15">
          {data.facts.map((f) => (
            <div
              key={f.label}
              className="about-fact relative flex justify-between gap-6 rounded-lg px-3 py-4 will-change-transform"
            >
              <dt className="text-white/60">{f.label}</dt>
              <dd className="relative text-right font-medium">
                {f.value}
                <span className="fact-line absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full bg-[#E8456B]" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
