"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [showAbout, setShowAbout] = useState(false);

  const services = [
    "Website Design and Development",
    "Consultation and Digital Strategy",
    "Web Application Development",
    "Web Analytics and Reporting",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#a54ddb] via-[#b768e8] to-[#ff5cb8] px-6 py-8 text-[#1f1d4f] sm:px-10 lg:px-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:gap-14">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 rounded-2xl bg-white/30 px-3 py-2 backdrop-blur-sm">
            <Image
              src="/thula-funds-logo.png"
              alt="Thula Tech logo"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
              priority
            />
            <span className="rounded-full bg-[#f45db7] px-5 py-2 text-sm font-semibold tracking-[0.2em] text-[#1f1d4f]">
              THULA TECH
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowAbout((prev) => !prev)}
            className="rounded-full bg-[#f45db7] px-5 py-2 text-sm font-semibold tracking-[0.2em] text-[#1f1d4f] transition hover:bg-[#ff7bc7]"
          >
            {showAbout ? "CLOSE" : "ABOUT US"}
          </button>
        </header>

        {showAbout && (
          <section className="rounded-3xl bg-white/30 p-5 text-base leading-relaxed text-[#1f1d4f] backdrop-blur-sm sm:p-7 sm:text-lg">
            <p>
              At Thula Tech, we blend creativity with technology to build
              meaningful digital experiences.
            </p>
            <p className="mt-4">
              We design and develop modern web and mobile solutions that are
              not only functional, but intuitive and beautiful. Our goal is to
              help individuals and businesses bring their ideas to life through
              clean, innovative, and reliable technology.
            </p>
          </section>
        )}

        <section className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <h1 className="max-w-xl text-4xl font-black uppercase leading-[0.95] sm:text-6xl">
              Website
              <br />
              Development
              <br />
              Services
            </h1>

            <ul className="space-y-4 text-lg font-medium sm:text-2xl">
              {services.map((service) => (
                <li key={service} className="flex items-start gap-4">
                  <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-md border-2 border-[#f45db7] bg-[#d975f3] text-xl text-[#f45db7]">
                    ✓
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            <div className="inline-flex items-center gap-4 rounded-2xl bg-[#f45db7] px-5 py-4 shadow-lg">
              <span className="text-3xl">☎</span>
              <div>
                <p className="text-lg font-semibold">Contact</p>
                <p className="text-4xl font-extrabold tracking-wide">+260956402190</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto mt-4 h-[480px] w-full max-w-md">
            <div className="absolute bottom-3 left-1/2 h-[420px] w-[220px] -translate-x-1/2 rounded-[36px] border-[3px] border-[#403a7f] bg-[#c779ed] shadow-2xl">
              <div className="m-4 h-[300px] rounded-[22px] border-2 border-dashed border-[#f8b6ea] bg-[#d089ef]" />
              <div className="mx-4 h-20 rounded-2xl border border-[#7f66c9] bg-[#b364de]" />
            </div>

            <div className="absolute right-0 top-8 rounded-2xl bg-[#8aa0d9] px-8 py-5 text-sm font-semibold text-[#1f1d4f] shadow-lg">
              Web Solutions
            </div>
            <div className="absolute left-0 top-28 rounded-2xl bg-[#8aa0d9] px-6 py-5 text-sm font-semibold text-[#1f1d4f] shadow-lg">
              Digital Strategy
            </div>
            <div className="absolute bottom-24 right-4 rounded-2xl bg-[#8aa0d9] px-7 py-5 text-sm font-semibold text-[#1f1d4f] shadow-lg">
              Analytics
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
