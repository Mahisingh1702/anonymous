"use client";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { useDebounceCallback } from "usehooks-ts";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { signUpSchema } from "@/schemas/signUpSchema";
import axios, { AxiosError } from "axios";
import { apiResponse } from "@/types/apiResponse";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  LockKeyhole,
  Loader2,
  Mail,
  UserRound,
  PersonStanding,
  Coffee,
} from "lucide-react";

const signUp = () => {
  const [username, setUsername] = useState("");
  const [usernameMessage, setUsernameMessage] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  //the username value is checked using debouncing, not immediately checked(delay)
  //callback -> function
  const debounced = useDebounceCallback(setUsername, 300);

  //ZOD implementation
  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),

    // form default state
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    const checkUsernameUnique = async () => {
      if (username) {
        setIsCheckingUsername(true); //currently checking
        setUsernameMessage(""); //empty

        try {
          //NEXTJS prepend the url
          const response = await axios.get(
            `/api/check-username-unique?username=${username}`,
          );
          // console.log(response.data.message)
          // let message = response.data.message
          setUsernameMessage(response.data.message);
          // console.log(response);
        } catch (error) {
          const axiosError = error as AxiosError<apiResponse>;
          setUsernameMessage(
            axiosError.response?.data.message ?? "Error checking username",
          );
        } finally {
          //always run
          setIsCheckingUsername(false);
        }
      }
    };
    checkUsernameUnique();
  }, [username]);

  //submit handler
  const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
    setIsSubmitting(true); //loading state

    try {
      const response = await axios.post<apiResponse>(`/api/sign-up`, data);
      toast.add({
        title: "Welcome",
        description: response.data.message,
      });
      router.replace(`/verify/${data.username}`); //redirect
      setIsSubmitting(false);
    } catch (error) {
      console.error("Error in signUp of user", error);

      const axiosError = error as AxiosError<apiResponse>;
      let errorMessage = axiosError.response?.data.message;
      toast.add({
        title: "Signup failed",
        description: errorMessage,
      });
      setIsSubmitting(false);
    }
  };

  return (
    <main className=" relative min-h-screen bg-[#E6D9F5] text-slate-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 -top-28 h-96 w-96 rounded-full bg-indigo-200/45 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-violet-200/40 blur-3xl" />
      </div>

      <header className="absolute left-5 top-8 z-10 sm:left-8 sm:top-12">
        <Link
          href="/"
          className="flex w-fit items-center gap-3 text-lg font-black tracking-tight"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 to-violet-500 text-white shadow-[0_12px_30px_rgba(73,49,111,0.28)]">
            <PersonStanding className="h-5 w-5" />
          </span>
          Back to Home
        </Link>
      </header>

      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 pb-4 pt-20 sm:px-8 sm:pb-4 sm:pt-20">
        <section className="flex flex-col items-center">
          <div className="mb-4 w-full text-center">
            <h2 className="text-3xl font-black leading-[1.05] tracking-tight lg:whitespace-nowrap xl:text-6xl">
              Your{" "}
              <span className="bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                anonymous
              </span>
              <br />
              <span className="text-3xl font-black leading-[1.05] tracking-tight lg:whitespace-nowrap xl:text-6xl">
                world starts here.
              </span>
            </h2>
            <p className="mx-auto mt-1 text-lg leading-8 text-slate-500 lg:whitespace-nowrap">
              Create your account, grab your link, & let the tea spill
              <Coffee className="ml-1 inline-block h-5 w-5 align-middle" />
            </p>
          </div>

          <div className="w-full max-w-md">
            <div className="rounded-[2rem] border border-white/90 bg-white/90 p-6 mt-5 shadow-[0_24px_80px_-28px_rgba(73,49,111,0.28)] backdrop-blur-xl sm:p-6">
              <div className="mb-4">
                <h1 className="text-3xl font-black tracking-tight text-slate-950">
                  Create account for the chaos
                </h1>
              </div>

              {/* ***** FORM SHADCN ******* */}
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FieldGroup>
                  {/* USERNAME */}
                  <Controller
                    name="username"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="form-rhf-demo-title"
                          className="text-sm font-bold text-slate-700"
                        >
                          Username
                        </FieldLabel>
                        <div className="relative">
                          <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <Input
                            placeholder="What should we call you ?"
                            className="h-12 rounded-xl border-slate-200 bg-slate-50/80 pl-10 pr-10 text-sm text-slate-900 shadow-none focus-visible:border-indigo-400 focus-visible:bg-white focus-visible:ring-indigo-100"
                            {...field}
                            onChange={(e) => {
                              field.onChange(e);
                              debounced(e.target.value);
                            }}
                            aria-invalid={fieldState.invalid}
                          />
                          {isCheckingUsername && (
                            <Loader2 className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-indigo-500" />
                          )}
                        </div>
                        {usernameMessage && (
                          <p
                            className={`text-xs font-medium ${
                              usernameMessage === "Unique Username"
                                ? "text-emerald-600"
                                : "text-red-500"
                            }`}
                          >
                            {usernameMessage}
                          </p>
                        )}
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  {/* EMAIL */}
                  <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel className="text-sm font-bold text-slate-700">
                          Email
                        </FieldLabel>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <Input
                            placeholder="Where can we reach you ?"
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
                            placeholder="Hmm...what to say"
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
                      you have to wait!
                    </>
                  ) : (
                    "Ready for the tea !"
                  )}
                </Button>
              </form>

              <div className="mt-5 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
                Already anonymous?{" "}
                <Link
                  href="/sign-in"
                  className="font-bold text-indigo-600 hover:text-indigo-800"
                >
                  Welcome back
                </Link>
              </div>
            </div>
          </div>
        </section>

        <p className="mt-auto pt-4 text-center text-sm font-medium text-slate-400">
          © 2026 Phantom
        </p>
      </div>
    </main>
  );
};

export default signUp;
