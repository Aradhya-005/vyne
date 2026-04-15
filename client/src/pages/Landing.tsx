import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import circular from "../assets/circular_ring.svg";
import HeroBottom from "../assets/hero-right-bottom.png";
import Logo from "../assets/logo.svg";
import Navbar from "../components/Navbar";

export default function Landing() {
  const circularRef = useRef<HTMLImageElement>(null);

  const howItWorks = [
                {
                  n: "01",
                  title: "Claim your username",
                  desc: "Sign up free and grab your unique Vyne link — like vyne.com/you. Takes 30 seconds.",
                },
                {
                  n: "02",
                  title: "Add your links",
                  desc: "Add all your important links — socials, portfolio, store, anything you want the world to see.",
                },
                {
                  n: "03",
                  title: "Share everywhere",
                  desc: "Drop your Vyne in your Instagram bio, TikTok, Twitter — one link, endless reach.",
                },
              ]

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Rotate circular ring continuously
      gsap.to(circularRef.current, {
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: "none",
      });

      // Hero heading reveal — each line slides up
      gsap.fromTo(
        ".hero-line",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.2,
        },
      );

      // Subtext fade in
      gsap.fromTo(
        ".hero-sub",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", delay: 0.7 },
      );

      // CTA button pop in
      gsap.fromTo(
        ".hero-cta",
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
          delay: 1,
        },
      );

      // Only hero-bottom-icon moves with cursor
      const handleParallax = (e: MouseEvent) => {
        const xPct = (e.clientX / window.innerWidth - 0.5) * 2;
        const yPct = (e.clientY / window.innerHeight - 0.5) * 2;

        gsap.to(".hero-bottom-icon", {
          x: xPct * -30,
          y: yPct * -20,
          duration: 0.9,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", handleParallax);
      return () => window.removeEventListener("mousemove", handleParallax);
    });

    return () => ctx.revert();
  }, []);


  return (
    <>
      <div className="min-h-screen bg-[#6B3FA0] font-sans overflow-x-hidden">
        <Navbar/>
        {/* Hero  Section */}
        <section className="relative top-15 flex flex-col justify-center  px-6 md:px-30 pt-25 pb-40 overflow-hidden">
          {/* Hero bottom icon */}
          <img
            className="hero-bottom-icon absolute bottom-70 right-96 w-15 h-20 md:w-20 md:h-30 pointer-events-none"
            src={HeroBottom}
            alt="doodle shape"
          />
          {/* circular img */}
          <img
            ref={circularRef}
            src={circular}
            alt=""
            className="w-20 h-20 md:w-25 md:h-25 mb-2 absolute left-65 top-10 "
          />

          {/* Heading */}
          <div className="">
            <div className="overflow-hidden relative">
              <h1 className="hero-line font-geist text-[clamp(4rem,14vw,12rem)] font-medium text-[#fbebd1] leading-none tracking-tight">
                Connect
              </h1>
            </div>
            <div className="overflow-hidden flex items-end justify-end gap-4">
              <h1 className="hero-line font-geist text-[clamp(4rem,14vw,12rem)] font-medium text-[#fbebd1] leading-none tracking-tight">
                anything
              </h1>
            </div>
          </div>

          {/* Subtext + CTA */}
          <div className="hero-sub mt-20 flex flex-col md:flex-row md:items-center md:justify-between ">
            <div className="flex items-center gap-3 max-w-lg">
              <span className="text-white/60 text-8xl font-extralight font-geist leading-none">{`{`}</span>
              <p className="text-white/40 text-lg leading-relaxed font-geist">
                Share your socials, portfolio, and work — all from one
                beautiful, personal page that's always you.
              </p>
              <span className="text-white/60 text-8xl font-extralight font-geist leading-none">{`}`}</span>
            </div>
            <div>
              <Link
                to="/signup"
                className="text-[18px] tracking-wide font-medium font-geist text-[#C5F135] border border-[#C5F135] rounded-full px-10 py-3 hover:bg-[#C5F135] hover:text-black transition-all duration-200"
              >
                Get Started →
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="px-6 md:px-16 py-20 bg-[#1a1a1a]">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <span className="text-white/20 text-5xl font-extralight font-geist leading-none">{`{`}</span>
              <span className="text-white/50 text-sm font-black uppercase tracking-widest font-geist">
                How it works
              </span>
              <span className="text-white/20 text-5xl font-extralight font-geist leading-none">{`}`}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-[#F5F0E8] leading-tight mb-3 tracking-tight">
              Up and running
              <br />
              in 2 minutes.
            </h2>
            <p className="text-white/30 text-sm mb-12 font-geist">
              No design skills needed. Just sign up, add your links, and share.
            </p>

            {/*how it works*/}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
              {howItWorks.map((step, i) => (
                <div
                  key={step.n}
                  className="group relative flex flex-col justify-between p-8 bg-[#111111] hover:bg-[#161616] transition-colors duration-300"
                >
                  {i < 2 && (
                    <div className="hidden md:block absolute right-0 top-8 bottom-8 w-px bg-white/5" />
                  )}
                  <span className="text-[#6B3FA0] text-xs font-black tracking-widest uppercase font-geist mb-6">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="text-xl font-black text-[#F5F0E8] mb-3 tracking-tight font-geist">
                      {step.title}
                    </h3>
                    <p className="text-sm text-white/30 leading-relaxed font-geist">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-8 h-px w-0 bg-[#C5F135] transition-all duration-500 group-hover:w-full" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#1a1a1a] px-6 py-20 text-left">
          <div className="relative z-10 max-w-4xl mx-auto ">
            <h2 className="text-4xl md:text-7xl font-semibold font-geist text-white leading-tight mb-3 ">
              Jumpstart your
              <br />
              corner of the{" "}
              <span className="text-[#C5F135] italic">internet.</span>
            </h2>
            <div className="hero-sub mt-20 flex flex-col md:flex-row md:items-center md:justify-between ">
              <div className="flex items-center gap-3 max-w-lg">
                <span className="text-white/40 text-8xl font-extralight font-geist leading-none">{`{`}</span>
                <p className="text-white/40 text-lg font-geist">
                  Join creators sharing their world with one simple link. Free
                  to start, always.
                </p>
                <span className="text-white/40 text-8xl font-extralight font-geist leading-none">{`}`}</span>
              </div>
              <div>
                <Link
                  to="/signup"
                  className="inline-block bg-[#C5F135] text-gray-900 text-base font-black px-8 font-geist tracking-wide py-4 rounded-full hover:bg-[#b0dc20] transition"
                >
                  Create your Vyne free →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-20  bg-[#1a1a1a]  ">
          <div className="flex justify-between items-center flex-wrap gap-4  border-t border-white/5 pt-6">
            <img src={Logo} alt="text VYNE" className="w-20 h-20" />
            <p className="text-xs text-white/20">
              © 2026 VYNE. All rights reserved.
            </p>
            \
          </div>
        </footer>
      </div>
    </>
  );
}
