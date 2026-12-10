"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import messages from "@/messages.json";
import { MessageCircle } from "lucide-react";

const home = () => {
  return (
    <main className="relative flex min-h-[calc(100vh-81px)] flex-col overflow-hidden bg-[#E6D9F5] text-slate-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-violet-200/35 blur-3xl" />
        <div className="absolute left-[8%] top-[18%] h-2 w-2 rounded-full bg-indigo-400/60" />
        <div className="absolute right-[12%] top-[28%] h-3 w-3 rounded-full bg-violet-400/50" />
        <div className="absolute bottom-[18%] left-[18%] h-1.5 w-1.5 rounded-full bg-slate-400/50" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-5 py-14 text-center md:px-8 md:py-20">
        <section className="mx-auto max-w-3xl">
          <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
            Step into the shadows of{" "}
            <span className="bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
              ANONYMITY
            </span>
            .
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
            Enter a realm where identities fade and secrets speak.
          </p>
        </section>

        <Carousel
          plugins={[Autoplay({ delay: 2800 })]}
          opts={{ loop: true }}
          className="mt-10 w-[calc(100%-3rem)] max-w-lg sm:w-[calc(100%-5rem)]"
        >
          <CarouselContent>
            {messages.map((message, index) => (
              <CarouselItem key={index}>
                <Card className="border-indigo-100/80 bg-white py-0 shadow-[0_24px_70px_-24px_rgba(73,49,111,0.28)]">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-violet-500 text-white shadow-md">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-bold text-slate-700">
                        {message.title}
                      </span>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.12)]" />
                  </CardHeader>
                  <CardContent className="flex min-h-44 items-center justify-center px-8 py-8 sm:min-h-48">
                    <blockquote className="text-balance text-xl font-semibold leading-relaxed text-slate-800 sm:text-2xl">
                      &ldquo;{message.content}&rdquo;
                    </blockquote>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-12 border-white bg-white text-slate-600 shadow-lg hover:bg-indigo-50 hover:text-indigo-700" />
          <CarouselNext className="-right-12 border-white bg-white text-slate-600 shadow-lg hover:bg-indigo-50 hover:text-indigo-700" />
        </Carousel>
      </div>

      <footer className="relative border-t border-slate-200/70 bg-white/60 px-4 py-5 text-center text-xs font-medium text-slate-400 backdrop-blur">
        © 2026 Phantom. All rights reserved.
      </footer>
    </main>
  );
};

export default home;
