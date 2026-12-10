"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signInSchema } from "@/schemas/signInSchema";
import { signIn } from "next-auth/react";
import { Loader2, LockKeyhole, Mail, PersonStanding } from "lucide-react";
import { useState } from "react";

const signInn = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof signInSchema>) => {
    setIsSubmitting(true);
    try {
      //NEXTAUTH
      const result = await signIn("credentials", {
        redirect: false,
        identifier: data.identifier,
        password: data.password,
      });
      // console.log(result)
      if (result?.error) {
        toast.add({
          title: "Seriously?",
          description: "you forget your username or password",
        });
        return;
        // if (result.error == "CredentialsSignin") {
        //   //optional
        //   toast.add({
        //     title: "Seriously?",
        //     description: "you forget your username or password",
        //   });
        // } else {
        //   toast.add({
        //     title: "Error",
        //     description: result.error,
        //   });
        // }
      }

      if (result?.url) {
        router.replace("/dashboard");
        toast.add({
          title: "Welcome back ji!",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className=" relative min-h-screen overflow-hidden bg-[#E6D9F5] text-slate-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 -top-28 h-96 w-96 rounded-full bg-indigo-200/45 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-violet-200/40 blur-3xl" />
      </div>

      <div className="relative grid min-h-screen lg:grid-cols-[1fr_0.82fr]">
        <section className="hidden flex-col justify-between p-12 lg:flex xl:p-16">
          <Link
            href="/"
            className="flex w-fit items-center gap-3 text-lg font-black tracking-tight"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 to-violet-500 text-white shadow-[0_12px_30px_rgba(73,49,111,0.28)]">
              <PersonStanding className="h-5 w-5" />
            </span>
            Back to Home
          </Link>

          <div className="max-w-xl">
            <h2 className="text-5xl font-black leading-[1.05] tracking-tight xl:text-6xl">
              Back for more
              <br />
              <span className="bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                Secrets?
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-slate-500">
              Welcome back! You missed the anonymous attention right? Go on,
              take a peek !
            </p>
          </div>

          <p className="text-sm font-medium text-slate-400">© 2026 Phantom</p>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:border-l lg:border-white/80 lg:bg-white/45 lg:px-12 lg:backdrop-blur-sm">
          <div className="w-full max-w-md">
            <Link
              href="/"
              className="mb-10 flex w-fit items-center gap-2.5 text-base font-black tracking-tight lg:hidden"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-violet-500 text-white shadow-lg">
                <PersonStanding className="h-4 w-4" />
              </span>
              Back to Home
            </Link>

            <div className="rounded-[2rem] border border-white/90 bg-white/90 p-6 shadow-[0_24px_80px_-28px_rgba(73,49,111,0.28)] backdrop-blur-xl sm:p-8">
              <div className="mb-8">
                <h1 className="text-3xl font-black tracking-tight text-slate-950">
                  Oh, look who's back !
                </h1>
              </div>

              {/* ***** FORM SHADCN ******* */}
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                <FieldGroup>
                  {/* EMAIL */}
                  <Controller
                    name="identifier"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel className="text-sm font-bold text-slate-700">
                          Email / Username
                        </FieldLabel>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <Input
                            placeholder="your unique name please!"
                            autoComplete="username"
                            className="h-12 rounded-xl border-slate-200 bg-slate-50/80 pl-10 pr-4 text-sm text-slate-900 shadow-none focus-visible:border-indigo-400 focus-visible:bg-white focus-visible:ring-indigo-100"
                            {...field}
                          />
                        </div>
                        <FieldError
                          errors={
                            fieldState.error ? [fieldState.error] : undefined
                          }
                        />
                      </Field>
                    )}
                  />
                  {/* PASSWORD */}
                  <Controller
                    name="password"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel className="text-sm font-bold text-slate-700">
                          Password
                        </FieldLabel>
                        <div className="relative">
                          <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <Input
                            type="password"
                            autoComplete="current-password"
                            placeholder="Even secrets need passwords!"
                            className="h-12 rounded-xl border-slate-200 bg-slate-50/80 pl-10 pr-4 text-sm text-slate-900 shadow-none focus-visible:border-indigo-400 focus-visible:bg-white focus-visible:ring-indigo-100"
                            {...field}
                          />
                        </div>
                        <FieldError
                          errors={
                            fieldState.error ? [fieldState.error] : undefined
                          }
                        />
                      </Field>
                    )}
                  />
                </FieldGroup>
                {/* button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 w-full rounded-xl bg-slate-950 text-sm font-bold text-white shadow-[0_12px_28px_rgba(23,16,45,0.16)] transition hover:bg-indigo-600"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading your mysteries...
                    </>
                  ) : (
                    "see what's new !"
                  )}
                </Button>
              </form>

              <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
                first time?{" "}
                <Link
                  href="/sign-up"
                  className="font-bold text-indigo-600 hover:text-indigo-800"
                >
                  Create an account
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default signInn;
