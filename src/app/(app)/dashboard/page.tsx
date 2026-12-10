"use client";
import MessageCard from "@/components/MessageCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { Message } from "@/model/User.model";
import { acceptMessageSchema } from "@/schemas/acceptMessageSchema";
import { apiResponse } from "@/types/apiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import {
  Copy,
  Inbox,
  Link2,
  Loader2,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const DashboardPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false); //when msgs is fetching
  const [isSwitchLoading, setIsSwitchLoading] = useState(false); //when switch state changes
  const [profileUrl, setProfileUrl] = useState("");

  const handleDeleteMessage = (messageId: string) => {
    //value update on the UI
    // setMessages(messages.filter((message) => message._id.toString() !== messageId));
    setMessages((message) =>
      message.filter((m) => m._id.toString() !== messageId),
    );
  };
  const { data: session } = useSession();

  //accept msg through zod
  const form = useForm({
    resolver: zodResolver(acceptMessageSchema),
    defaultValues: {
      acceptMessage: false,
    },
  });
  const { register, watch, setValue } = form;

  // inject watch -> kis cheez ko watch krna h
  const acceptMessages = watch("acceptMessage");

  const fetchAcceptMessage = useCallback(async () => {
    setIsSwitchLoading(true);
    try {
      const response = await axios.get<apiResponse>(`/api/accept-message`);
      setValue("acceptMessage", response.data.isAcceptingMessage ?? false); //set the immediate value at UI
    } catch (error) {
      const axiosError = error as AxiosError<apiResponse>;
      toast.add({
        title: "Error",
        description:
          axiosError.response?.data.message ||
          "Failed to fetch message setting",
      });
    } finally {
      setIsSwitchLoading(false);
    }
  }, [setValue]);

  //fetch all messages
  const fetchMessages = useCallback(
    async (refresh: boolean = false) => {
      setIsLoading(true);
      setIsSwitchLoading(false);
      try {
        const response = await axios.get<apiResponse>(`/api/get-messages`);
        setMessages(response.data.messages || []);

        if (refresh) {
          toast.add({
            title: "Messages Refreshed",
            description: "Showing you some more secrets.",
          });
        }
      } catch (error) {
        const axiosError = error as AxiosError<apiResponse>;
        toast.add({
          title: "Error",
          description:
            axiosError.response?.data.message ||
            "Failed to fetch message setting",
        });
      } finally {
        setIsLoading(false);
        setIsSwitchLoading(false);
      }
    },
    [setIsLoading, setMessages],
  );

  useEffect(() => {
    if (!session || !session.user) return;
    fetchMessages();
    fetchAcceptMessage();
    setProfileUrl(`${window.location.origin}/u/${session.user.username}`);
  }, [session, setValue, fetchAcceptMessage, fetchMessages]);

  //change user state
  const handleSwitchChange = async () => {
    try {
      const response = await axios.post<apiResponse>("/api/accept-message", {
        acceptMessages: !acceptMessages,
      });
      setValue("acceptMessage", !acceptMessages);
      toast.add({
        title: response.data.message,
      });
    } catch (error) {
      const axiosError = error as AxiosError<apiResponse>;
      toast.add({
        title: "Error",
        description:
          axiosError.response?.data.message ||
          "Failed to fetch message setting",
      });
    }
  };
  //URL
  // const { username } = session?.user as User;
  // const baseUrl = `${window.location.protocol}//${window.location.host}`;
  // const profileUrl = `${baseUrl}/u/${username}`;

  //copy to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl);
    toast.add({
      title: "Ready to share",
      description: "Your link has been copied",
    });
  };

  if (!session || !session.user) {
    return (
      <main className="flex min-h-[calc(100vh-81px)] items-center justify-center bg-[#E6D9F5] px-5">
        <div className="rounded-3xl border border-white bg-white px-8 py-10 text-center shadow-[0_24px_70px_-28px_rgba(73,49,111,0.25)]">
          <ShieldCheck className="mx-auto h-8 w-8 text-indigo-500" />
          <p className="mt-3 font-bold text-slate-800">Please login</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-[calc(100vh-81px)] overflow-hidden bg-[#E6D9F5] px-4 py-8 text-slate-950 md:px-8 md:py-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-indigo-200/35 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Your Dashboard
            </h1>
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-3xl border border-white bg-white/90 p-5 shadow-[0_20px_60px_-32px_rgba(73,49,111,0.28)] backdrop-blur sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Link2 className="h-4.5 w-4.5" />
              </span>
              <div>
                <h2 className="font-black text-slate-800">Your unique link</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Share it to receive anonymous messages
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-2">
              <input
                type="text"
                value={profileUrl}
                disabled
                className="min-w-0 flex-1 bg-transparent px-2 text-sm text-slate-600 outline-none disabled:cursor-default"
              />
              <Button
                onClick={copyToClipboard}
                className="h-10 shrink-0 rounded-xl bg-slate-950 px-4 text-sm font-bold text-white hover:bg-indigo-600"
              >
                <Copy className="h-4 w-4" />
                Copy
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-3xl border border-white bg-white/90 p-5 shadow-[0_20px_60px_-32px_rgba(73,49,111,0.28)] backdrop-blur sm:p-6">
            <div>
              <p className="font-black text-slate-800">Accept messages</p>
              <p className="mt-1 text-xs text-slate-400">
                {acceptMessages ? "Your inbox is open" : "Your inbox is paused"}
              </p>
            </div>
            <Switch
              checked={acceptMessages ?? false}
              onCheckedChange={handleSwitchChange}
              disabled={isSwitchLoading}
              className="h-6 w-11 bg-slate-200 data-checked:bg-indigo-600"
            />
          </div>
        </section>

        <Separator className="my-7 bg-slate-200/70" />

        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Secret Messages
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {messages.length}{" "}
                {messages.length === 1 ? "message" : "messages"} received
              </p>
            </div>
            <Button
              variant="outline"
              className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-slate-600 shadow-sm hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              onClick={(e) => {
                e.preventDefault();
                fetchMessages(true);
              }}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCcw className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {messages.length > 0 ? (
              messages.map((message) => (
                <MessageCard
                  key={message._id.toString()}
                  message={message}
                  onMessageDelete={handleDeleteMessage}
                />
              ))
            ) : (
              <div className="col-span-full flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white/60 px-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
                  <Inbox className="h-5 w-5" />
                </span>
                <p className="mt-4 font-black text-slate-700">
                  No messages to display
                </p>
                <p className="mt-1 max-w-xs text-sm text-slate-400">
                  You haven't received any messages yet.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default DashboardPage;
