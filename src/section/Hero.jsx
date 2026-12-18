import { useEffect, useRef } from "react";
import { setupAnimations } from "../lib/gsap";

const data = {
  name: ["Syalwa", "Nabila", "Raihan"],
  role: "Creative & Digital Enthusiast",
  intro:
    "Aku suka mengubah ide yang masih berantakan jadi karya yang rapi dan enak dilihat.",
};

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return setupAnimations((gsap) => {
      const ctx = gsap.context(() => {
        /* ---------- Animasi masuk (timeline ringan) ---------- */
        const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });

        // Role: huruf demi huruf muncul melayang
        tl.from(".hero-role .role-char", {
          y: 24,
          opacity: 0,
          rotate: 6,
          stagger: 0.03,
          duration: 0.5,
        })
          // Nama: tiap baris naik dengan bounce playful
          .from(
            ".hero-name-line",
            {
              yPercent: 110,
              opacity: 0,
              stagger: 0.12,
              duration: 0.8,
              ease: "power4.out",
            },
            "-=0.2"
          )
          // Paragraf intro
          .from(".hero-intro", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
          // Tombol CTA pop-in
          .from(
            ".hero-cta",
            {
              scale: 0.6,
              opacity: 0,
              stagger: 0.1,
              duration: 0.5,
              ease: "elastic.out(1, 0.6)",
            },
            "-=0.3"
          )
          // Foto / blok visual
          .from(
            ".hero-visual",
            { scale: 0.8, opacity: 0, rotation: -4, duration: 0.9 },
            "-=0.8"
          );

        /* ---------- Idle: bentuk dekoratif "bernapas" ---------- */
        gsap.to(".blob-lg", {
          y: -14,
          rotation: 4,
          duration: 3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
        gsap.to(".blob-sm", {
          y: 12,
          scale: 1.08,
          duration: 2.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
        gsap.to(".hero-badge", {
          rotation: 360,
          duration: 18,
          repeat: -1,
          ease: "none",
        });

        /* ---------- Interaktif: parallax mengikuti kursor ---------- */
        const quickX = gsap.quickTo(".hero-visual-inner", "x", {
          duration: 0.6,
          ease: "power3.out",
        });
        const quickY = gsap.quickTo(".hero-visual-inner", "y", {
          duration: 0.6,
          ease: "power3.out",
        });
        const quickRot = gsap.quickTo(".hero-visual-inner", "rotation", {
          duration: 0.8,
          ease: "power3.out",
        });

        const onMove = (e) => {
          const { innerWidth: w, innerHeight: h } = window;
          const dx = (e.clientX - w / 2) / w; // -0.5 .. 0.5
          const dy = (e.clientY - h / 2) / h;
          quickX(dx * 26);
          quickY(dy * 20);
          quickRot(dx * 4);
        };
        const onLeave = () => {
          quickX(0);
          quickY(0);
          quickRot(0);
        };
        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseleave", onLeave);

        /* ---------- Playful: nama "melompat" saat dihover ---------- */
        const hopName = (el) =>
          gsap
            .timeline()
            .to(el, { y: -12, duration: 0.18, ease: "power2.out" })
            .to(el, { y: 0, duration: 0.45, ease: "bounce.out" });

        const nameLines = root.querySelectorAll(".hero-name-line");
        const ctaButtons = root.querySelectorAll(".hero-cta");

        const onNameEnter = (e) => hopName(e.currentTarget);
        nameLines.forEach((el) => el.addEventListener("mouseenter", onNameEnter));

        const onCtaEnter = (e) =>
          gsap.to(e.currentTarget, {
            scale: 1.07,
            rotate: e.currentTarget.dataset.tilt || 0,
            duration: 0.25,
            ease: "back.out(3)",
          });
        const onCtaLeave = (e) =>
          gsap.to(e.currentTarget, {
            scale: 1,
            rotate: 0,
            duration: 0.35,
            ease: "power2.out",
          });
        const onCtaDown = (e) =>
          gsap.to(e.currentTarget, { scale: 0.94, duration: 0.1 });
        const onCtaUp = (e) =>
          gsap.to(e.currentTarget, {
            scale: 1.07,
            duration: 0.3,
            ease: "elastic.out(1, 0.5)",
          });

        ctaButtons.forEach((el) => {
          el.addEventListener("mouseenter", onCtaEnter);
          el.addEventListener("mouseleave", onCtaLeave);
          el.addEventListener("pointerdown", onCtaDown);
          el.addEventListener("pointerup", onCtaUp);
        });

        return () => {
          window.removeEventListener("mousemove", onMove);
          document.removeEventListener("mouseleave", onLeave);
          nameLines.forEach((el) =>
            el.removeEventListener("mouseenter", onNameEnter)
          );
          ctaButtons.forEach((el) => {
            el.removeEventListener("mouseenter", onCtaEnter);
            el.removeEventListener("mouseleave", onCtaLeave);
            el.removeEventListener("pointerdown", onCtaDown);
            el.removeEventListener("pointerup", onCtaUp);
          });
        };
      }, root);

      return () => ctx.revert();
    });
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden px-6 pb-24 pt-16 md:grid-cols-[1.4fr_1fr] md:pt-24"
    >
      <div>
        <p className="hero-role mb-6 text-base text-[#23204A]/70">
          {data.role.split("").map((ch, i) => (
            <span key={i} className="role-char inline-block whitespace-pre">
              {ch}
            </span>
          ))}
        </p>

        <h1 className="font-display text-[clamp(3.5rem,13vw,9rem)] font-extrabold leading-[0.85] tracking-tighter text-[#23204A]">
          {data.name.map((n, i) => (
            <span key={n} className="block overflow-hidden">
              <span
                className={`hero-name-line block cursor-pointer select-none will-change-transform ${
                  i === 1 ? "pl-[0.6em] text-[#E8456B]" : ""
                }`}
              >
                {n}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-intro mt-8 max-w-md text-lg leading-relaxed text-[#23204A]/80">
          {data.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#portfolio"
            data-tilt="-2"
            className="hero-cta inline-block rounded-full bg-[#23204A] px-6 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8456B]"
          >
            Lihat karya
          </a>
          <a
            href="#contact"
            data-tilt="2"
            className="hero-cta inline-block rounded-full border-2 border-[#23204A] px-6 py-3 text-sm font-semibold text-[#23204A] hover:bg-[#23204A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8456B]"
          >
            Hubungi aku
          </a>
        </div>
      </div>

      {/* Ganti blok ini dengan <img src="/foto.jpg" alt="Foto Syalwa" className="..." /> */}
      <div className="hero-visual relative mx-auto aspect-[4/5] w-full max-w-sm">
        <div className="hero-visual-inner absolute inset-0 will-change-transform">
          <div className="blob-lg absolute inset-0 rounded-t-full bg-[#D6D9FF]" />
          <div className="blob-sm absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-[#FFD3DC]" />
          <div className="absolute inset-0 flex items-center justify-center font-display text-8xl font-extrabold text-[#23204A]/25">
            SNR
          </div>
          <svg
            className="hero-badge absolute -right-6 top-6 h-24 w-24"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <defs>
              <path id="hero-circle-path" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" />
            </defs>
            <text className="fill-[#E8456B] text-[11px] font-bold uppercase tracking-widest">
              <textPath href="#hero-circle-path">hello • welcome • hi •</textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
