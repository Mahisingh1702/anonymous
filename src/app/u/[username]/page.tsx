"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios, { AxiosError } from "axios";
import {
  Footprints,
  Loader2,
  MessageCircle,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { messageSchema } from "@/schemas/messageSchema";
import { apiResponse } from "@/types/apiResponse";

const PublicProfilePage = () => {
  const params = useParams<{ username: string }>();
  const username = params?.username ?? "";
  const [isSending, setIsSending] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([
    "What's a hobby you've recently started?",
    "If you could have dinner with any historical figure, who would it be?",
    "What's a simple thing that makes you happy?",
  ]);
  const form = useForm<z.infer<typeof messageSchema>>({
    resolver: zodResolver(messageSchema),
    defaultValues: { content: "" },
  });

  const onSubmit = async (data: z.infer<typeof messageSchema>) => {
    setIsSending(true);
    try {
      const response = await axios.post<apiResponse>("/api/send-message", {
        username,
        content: data.content,
      });
      toast.add({
        title: "Message Sent!",
        description: "Your anonymous message is on it's way",
      });
      form.reset({ content: "" });
    } catch (error) {
      const axiosError = error as AxiosError<apiResponse>;
      toast.add({
        title: "User is not ready to find the truth!",
        description:
          axiosError.response?.data.message ?? "Failed to send message",
      });
    } finally {
      setIsSending(false);
    }
  };

  const fetchSuggestions = async () => {
    setIsSuggesting(true);
    try {
      const response = await axios.post("/api/suggest-messages");
      const list = String(response.data.suggestions)
        .split("||")
        .map((s) => s.trim())
        .filter(Boolean);
      if (list.length) setSuggestions(list);
    } catch {
      toast.add({ title: "Error", description: "Could not load suggestions" });
    } finally {
      setIsSuggesting(false);
    }
  };
  return (
    <main className="relative min-h-[calc(100vh-81px)] overflow-hidden bg-[#E6D9F5] px-4 py-8 text-slate-950 md:px-8 md:py-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet-200/35 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-3xl">
        <div className="mb-7 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 to-violet-500 text-white shadow-[0_14px_35px_rgba(73,49,111,0.28)]">
              <Footprints className="h-6 w-6" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Phantom
            </p>
          </div>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Got something to say? Say it to{" "}
            <span className="text-indigo-600">@{username}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
            Your identity will stay private. Say it honestly, kindly, and
            freely.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white bg-white/90 p-5 shadow-[0_24px_70px_-30px_rgba(73,49,111,0.28)] backdrop-blur sm:p-7">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Write your thoughts here
              </label>
              <Textarea
                placeholder="Don't overthink, just type..."
                className="min-h-36 resize-none rounded-2xl border-slate-200 bg-slate-50/80 p-4 text-base text-slate-900 shadow-none placeholder:text-slate-400 focus-visible:border-indigo-400 focus-visible:bg-white focus-visible:ring-indigo-100"
                {...form.register("content")}
              />
              {form.formState.errors.content && (
                <p className="mt-2 text-sm font-medium text-red-500">
                  {form.formState.errors.content.message}
                </p>
              )}
            </div>
            <div className="flex w-full flex-col items-center gap-3">
              <p className="max-w-lg text-center text-sm leading-6 text-slate-500">
                Don't worry, we won't ask your name.
              </p>
              <Button
                type="submit"
                disabled={isSending}
                className="h-11 w-full rounded-xl bg-slate-950 px-5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(23,16,45,0.16)] transition hover:bg-indigo-600 sm:w-auto"
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Converting in mysterious
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-4 w-4" />
                    Send message
                  </>
                )}
              </Button>
            </div>
          </form>

          <div className="mt-7 border-t border-slate-100 pt-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-black text-slate-800">
                  <Sparkles className="h-4 w-4 text-violet-500" />
                  Out of words ?
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Don't worry we've got AI !
                </p>
              </div>
              <Button
                onClick={fetchSuggestions}
                disabled={isSuggesting}
                variant="outline"
                className="h-9 shrink-0 rounded-xl border-indigo-100 bg-indigo-50/70 px-3 text-xs font-bold text-indigo-700 hover:border-indigo-200 hover:bg-indigo-100"
              >
                {isSuggesting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Something Cooking!
                  </>
                ) : (
                  <h2 className="flex items-center gap-2 text-slate-800">
                    <WandSparkles className="h-4 w-4 text-violet-500" />
                    AI, save me
                  </h2>
                )}
              </Button>
            </div>

            <div className="flex flex-col gap-2.5">
              {suggestions.map((s, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="h-auto min-h-12 justify-start whitespace-normal rounded-xl border-slate-200 bg-slate-50/60 px-4 py-3 text-left text-sm leading-6 font-medium text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  onClick={() =>
                    form.setValue("content", s, { shouldValidate: true })
                  }
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PublicProfilePage;
