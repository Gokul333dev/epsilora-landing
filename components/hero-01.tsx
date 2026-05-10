"use client"

import {
  AnimatedCard,
  CardVisual,
  CardBody,
  CardTitle,
  CardDescription,
} from "@/components/ui/animated-card"

import { Visual2 } from "@/components/ui/visual-2"

export function HeroSection01() {
  return (
    <div className="relative flex h-screen items-center justify-center overflow-hidden bg-background text-foreground">
      
      {/* Background */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        <div className="relative min-h-screen w-full">
          
          {/* Grid */}
          <div
            className="absolute inset-0 z-0 opacity-15 dark:opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(to right, var(--primary) 1px, transparent 1px),
                linear-gradient(to bottom, var(--primary) 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 0 0",
              maskImage: `
                repeating-linear-gradient(
                  to right,
                  black 0px,
                  black 3px,
                  transparent 3px,
                  transparent 8px
                ),
                repeating-linear-gradient(
                  to bottom,
                  black 0px,
                  black 3px,
                  transparent 3px,
                  transparent 8px
                ),
                radial-gradient(
                  ellipse 70% 60% at 50% 0%,
                  #000 60%,
                  transparent 100%
                )
              `,
              WebkitMaskImage: `
                repeating-linear-gradient(
                  to right,
                  black 0px,
                  black 3px,
                  transparent 3px,
                  transparent 8px
                ),
                repeating-linear-gradient(
                  to bottom,
                  black 0px,
                  black 3px,
                  transparent 3px,
                  transparent 8px
                ),
                radial-gradient(
                  ellipse 70% 60% at 50% 0%,
                  #000 60%,
                  transparent 100%
                )
              `,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          />

          {/* Radial Glow */}
          <div
            className="absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(125% 125% at 50% 10%, transparent 40%, var(--primary) 100%)",
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="container relative z-10 flex flex-col items-center text-center">

        {/* Top Badge */}
        <p className="mb-8 mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-gradient-to-b from-white/10 to-white/5 px-5 py-2 text-sm font-medium tracking-wide text-muted-foreground shadow-[0_0_30px_rgba(255,255,255,0.03)] backdrop-blur-md md:text-base">
          <span className="h-2 w-2 rounded-full bg-white/70 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          AI-native intelligence for India's private market.
        </p>

        {/* Heading */}
        <h2 className="max-w-6xl text-6xl font-extrabold leading-[0.95] tracking-tighter md:text-7xl lg:text-9xl">
          The Edge is <br /> Information.
        </h2>

        {/* Card Section */}
        <div className="flex flex-col items-center justify-center px-6 pt-12 text-center">
          <AnimatedCard>
            <CardVisual>
              <Visual2
                mainColor="#676767"
                secondaryColor="#ffffff"
              />
            </CardVisual>

            <CardBody>
              <CardTitle>
                Know the move before it's made.
              </CardTitle>

              <CardDescription>
                Before the announcement. Before the news.
              </CardDescription>
            </CardBody>
          </AnimatedCard>
        </div>
      </div>
    </div>
  )
}