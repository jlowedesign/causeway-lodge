import Image from "next/image";
import type { CSSProperties } from "react";

import logoImage from "../assets/logo_no_bg.png";
import sketchImage from "../images/bg.png";

const phoneDisplay = "07735 961846";
const phoneHref = "tel:07735961846";

const testimonials = [
  {
    lines: ["The room, service and location", "were definitely a five."],
    name: "Mark Robinson"
  },
  {
    lines: ["Great rooms, quiet, safe", "and absolutely stunning."],
    name: "Patrick Kelley"
  },
  {
    lines: ["The perfect place to stay.", "Everything exceeded expectations."],
    name: "Jessica Hirschi"
  },
  {
    lines: ["Beautiful décor, wonderfully", "comfortable and welcoming."],
    name: "Amie Novosel"
  }
];

function AnimatedWords({
  line,
  testimonialIndex,
  wordOffset
}: {
  line: string;
  testimonialIndex: number;
  wordOffset: number;
}) {
  return (
    <>
      {line.split(" ").map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="testimonial-word"
          style={
            {
              "--word-delay": `${testimonialIndex * 5000 + (wordOffset + index) * 65}ms`
            } as CSSProperties
          }
        >
          {word}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-svh overflow-hidden bg-[#fefbf9] text-[#253026]">
      <section className="relative isolate min-h-svh px-5 py-6 sm:px-8 lg:px-12">
        <Image
          src={sketchImage}
          alt=""
          fill
          priority
          quality={88}
          sizes="100vw"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-auto -z-10 h-[62svh] w-full object-cover object-bottom opacity-70 sm:h-[72svh] lg:h-[82svh]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#fefbf9_0%,rgba(254,251,249,0.72)_48%,rgba(254,251,249,0.4)_100%)]" />

        <header className="mx-auto flex max-w-7xl items-center justify-center md:justify-start">
          <a
            href="/"
            className="block w-[190px] outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#d86a45] sm:w-[240px]"
            aria-label="Causeway Lodge home"
          >
            <Image
              src={logoImage}
              alt="Causeway Lodge"
              priority
              className="h-auto w-full"
            />
          </a>
        </header>

        <div className="pointer-events-none absolute inset-x-5 top-1/2 -translate-y-1/2 text-center sm:inset-x-8 md:text-left lg:inset-x-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#d86a45] sm:text-sm">
              New website coming soon
            </p>
            <div
              className="testimonial-stage mx-auto mt-5 h-[13.5rem] w-full max-w-5xl overflow-hidden text-[clamp(1.15rem,5vw,2.25rem)] leading-[1.15] text-[#253026] sm:h-[15.5rem] sm:text-4xl md:mx-0 md:text-5xl lg:h-[17rem] lg:text-6xl"
              aria-label="Guest testimonial highlights"
            >
              {testimonials.map((testimonial, testimonialIndex) => {
                const firstLineWordCount = testimonial.lines[0].split(" ").length;

                return (
                  <figure
                    key={testimonial.name}
                    className="testimonial-item"
                    style={
                      {
                        "--item-delay": `${testimonialIndex * 5000}ms`
                      } as CSSProperties
                    }
                  >
                    <blockquote aria-hidden={testimonialIndex !== 0}>
                      {testimonial.lines.map((line, lineIndex) => (
                        <span
                          key={line}
                          className="testimonial-line"
                        >
                          <AnimatedWords
                            line={line}
                            testimonialIndex={testimonialIndex}
                            wordOffset={lineIndex === 0 ? 0 : firstLineWordCount}
                          />
                        </span>
                      ))}
                    </blockquote>
                    <figcaption className="testimonial-credit mt-5 text-base leading-6 text-[#253026]/72 sm:mt-6 sm:text-lg">
                      <span>{testimonial.name}</span>
                      <span className="mt-1 block text-sm tracking-[0.16em] text-[#d86a45]">
                        ★★★★★ Google Review
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-5 bottom-28 text-center sm:inset-x-8 md:bottom-24 md:text-left lg:inset-x-12">
          <div className="mx-auto max-w-7xl">
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#253026]/68 sm:text-lg md:mx-0">
              While our new website is being prepared, call us to arrange your
              stay at Causeway Lodge.
            </p>

            <div className="mt-7 flex flex-col items-center gap-4 md:mt-9 md:flex-row">
              <a
                href={phoneHref}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#253026] px-7 text-base font-semibold text-[#fefbf9] shadow-[0_18px_45px_rgba(37,48,38,0.18)] outline-none transition hover:bg-[#d86a45] focus-visible:ring-2 focus-visible:ring-[#d86a45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#fefbf9]"
                aria-label="Call to book your stay at Causeway Lodge"
              >
                Call to book
              </a>
              <a
                href={phoneHref}
                className="text-lg font-semibold text-[#253026] outline-none transition hover:text-[#d86a45] focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#d86a45]"
                aria-label="Call us on 07735 961846"
              >
                {phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <footer className="absolute inset-x-5 bottom-5 mx-auto flex max-w-7xl justify-center text-center text-xs text-[#253026]/54 sm:inset-x-8 md:justify-end md:text-right lg:inset-x-12">
          <p className="flex flex-col gap-1 md:block">
            <span>&copy; {currentYear} Causeway Lodge</span>
            <span className="hidden md:inline">
              <span className="mx-2 text-[#253026]/28">|</span>
              Website by{" "}
              <a
                href="https://johnnylowe.design"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#253026]/72 outline-none transition hover:text-[#d86a45] focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#d86a45]"
              >
                Johnny Lowe Design
              </a>
            </span>
            <span className="md:hidden">
              Website by{" "}
              <a
                href="https://johnnylowe.design"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#253026]/72 outline-none transition hover:text-[#d86a45] focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#d86a45]"
              >
                Johnny Lowe Design
              </a>
            </span>
          </p>
        </footer>
      </section>
    </main>
  );
}
