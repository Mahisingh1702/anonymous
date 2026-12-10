"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { verifySchema } from "@/schemas/verifySchema";
import { apiResponse } from "@/types/apiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { Footprints, LockKeyhole, MailCheck } from "lucide-react";

const VerifyAccount = () => {
  const router = useRouter(); //redirect
  const params = useParams<{ username: string }>(); //data from params

  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
  });

  const onSubmit = async (data: z.infer<typeof verifySchema>) => {
    try {
      const response = await axios.post(`/api/verify-code`, {
        username: params?.username,
        code: data.code,
      });

      toast.add({
        title: "You're all set!",
        description: response.data.message,
      });
      router.replace("/sign-in");
    } catch (error) {
      console.error("Error in signUp of user", error);
      const axiosError = error as AxiosError<apiResponse>;
      toast.add({
        title: "SignUp failed",
        description: axiosError.response?.data.message,
      });
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#E6D9F5] text-slate-950">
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
              <LockKeyhole className="h-5 w-5" />
            </span>
            Phantom
          </Link>

          <div className="max-w-xl">
            <h2 className="text-5xl font-black leading-[1.05] tracking-tight xl:text-6xl">
              Secret access requires
              <br />
              <span className="bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                a secret code.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-slate-500">
              We've sent a little secret to your email. Enter it to unlock world
              of secrets!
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
                <Footprints className="h-4 w-4" />
              </span>
              Phantom
            </Link>

            <div className="rounded-[2rem] border border-white/90 bg-white/90 p-6 shadow-[0_24px_80px_-28px_rgba(73,49,111,0.28)] backdrop-blur-xl sm:p-8">
              <div className="mb-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-black-600">
                  <MailCheck className="h-6 w-6" />
                </div>
                <h1 className="text-3xl font-black tracking-tight text-indigo-600">
                  Hold on! Just Checking it's really U?
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Enter the 6-digit code sent to your email.
                </p>
              </div>

              {/* FORM */}
              <form
                className="space-y-5"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <FieldGroup>
                  <Controller
                    name="code"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel className="text-sm font-bold text-slate-700">
                          Your secret code goes here
                        </FieldLabel>
                        <Input
                          {...field}
                          placeholder="000000"
                          inputMode="numeric"
                          maxLength={6}
                          className="h-14 rounded-xl border-slate-200 bg-slate-50/80 px-4 text-center text-xl font-black tracking-[0.45em] text-slate-900 shadow-none focus-visible:border-indigo-400 focus-visible:bg-white focus-visible:ring-indigo-100"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>

                {/* button */}
                <Button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-slate-950 text-sm font-bold text-white shadow-[0_12px_28px_rgba(23,16,45,0.16)] transition hover:bg-indigo-600"
                >
                  Unlock account
                </Button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default VerifyAccount;
