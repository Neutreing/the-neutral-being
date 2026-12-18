import { ArrowDownRight, Play } from "lucide-react";

import { Wordmark } from "@/components/brand/Logos";
import { Button } from "@/components/ui/button";
import { STATS } from "@/content/studio";

import { HeroVideo } from "./HeroVideo";
import { Portrait } from "./Portrait";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" className="theme-navy grain relative overflow-hidden">
      <HeroVideo />
      <div className="bg-navy-glow pointer-events-none absolute inset-0" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p className="eyebrow animate-fade-up text-muted-foreground" style={d(100)}>
              Studio of Precious Oloye · Ibadan to worldwide
            </p>
            <Wordmark className="animate-fade-up mt-6 h-auto w-full max-w-xl" style={d(200)} />
            <h1 className="display-xl animate-fade-up mt-8 text-balance" style={d(320)}>
              One creative. Every discipline.
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
              style={d(440)}
            >
              Video, motion, brand, web, automation and publishing. One studio in Ibadan for clients
              worldwide.
            </p>
            <div className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={d(560)}>
              <Button asChild variant="hero" size="xl">
                <a href="#crafts">
                  <Play className="fill-current" />
                  See the Work
                </a>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <a href="#contact">
                  Start a Project
                  <ArrowDownRight />
                </a>
              </Button>
            </div>
          </div>

          <div className="animate-fade-up relative mx-auto w-full max-w-[19rem] sm:max-w-sm" style={d(300)}>
            <div className="absolute -inset-10 rounded-full bg-primary/15 blur-3xl" aria-hidden />
            <Portrait className="relative rotate-[3deg] shadow-lift transition-transform duration-700 hover:rotate-0" />
            <div className="absolute -bottom-5 -left-4 rounded-2xl bg-primary text-primary-foreground px-4 py-3 shadow-lift sm:-left-8">
              <p className="font-display text-sm font-extrabold">Precious Oloye</p>
              <p className="text-xs font-medium text-primary-foreground/80">Creative, Ibadan</p>
            </div>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-6 md:mt-28 md:grid-cols-4 md:gap-x-10">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="animate-fade-up border-t border-border py-7"
              style={d(820 + i * 90)}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="font-display block text-4xl font-extrabold md:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
