import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import portrait from "@/public/images/portrait.webp";
import NightSky, { Moon } from "./night-sky";

export default function Hero() {
  const { headline, intro, primary, secondary } = site.hero;

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-4 pt-32 pb-4 sm:px-8 sm:pb-8 lg:justify-center lg:pt-28 lg:pb-12">
      <NightSky />

      {/* The moon is sized from the portrait so it always sits behind the head.
          On small screens the panel below overlaps the photo's cut-off edge. */}
      <div className="relative mx-auto -mb-12 w-full max-w-sm sm:-mb-20 sm:max-w-xl lg:absolute lg:right-[2vw] lg:bottom-0 lg:mb-0 lg:w-[min(50vw,88svh)] lg:max-w-none">
        {/* <Moon className="top-[-11%] left-[13%] w-[70%]" /> */}
        <Image
          src={portrait}
          alt={`Portrait of ${site.name}`}
          sizes="(min-width: 1024px) 50vw, (min-width: 640px) 36rem, 24rem"
          loading="eager"
          fetchPriority="high"
          className="relative h-auto w-full"
        />
      </div>

      <div className="mx-auto w-full max-w-7xl">
        <div className="glass max-w-2xl rounded-4xl rounded-br-[6rem] p-7 sm:p-10 lg:max-w-xl lg:rounded-br-[11rem] lg:p-14 lg:pr-16 xl:max-w-2xl">
          <h1 className="font-display text-6xl leading-[1.06]   text-balance">
            {/* Word joiner after hyphens keeps words like "real-world" on one line. */}
            {headline.replaceAll("-", "-\u2060")}
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-pretty text-foam/90 lg:mt-7 lg:text-xl lg:leading-relaxed">
            {intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <Link
              href={primary.href}
              className="rounded-full bg-mint px-5 py-3.5 text-lg font-bold sm:px-6 text-ink transition-colors hover:bg-moon"
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className="rounded-full px-5 py-3.5 text-lg font-bold sm:px-6 text-foam ring-2 ring-foam/45 ring-inset transition-colors hover:bg-foam/15"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
