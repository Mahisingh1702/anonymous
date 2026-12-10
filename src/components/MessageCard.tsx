"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Message } from "@/model/User.model";
import { toast } from "./ui/toast";
import axios, { AxiosError } from "axios";
import { apiResponse } from "@/types/apiResponse";
import { MessageCircle } from "lucide-react";

type MessageCardProps = {
  message: Message;
  onMessageDelete: (messageId: string) => void;
};

const MessageCard = ({ message, onMessageDelete }: MessageCardProps) => {
  const handleDeleteConfirm = async () => {
    try {
      const response = await axios.delete<apiResponse>(
        `/api/delete-message/${message._id}`,
      );
      toast.add({
        title: response.data.message,
      });
      onMessageDelete(message._id.toString());
    } catch (error) {
      const axiosError = error as AxiosError<apiResponse>;
      toast.add({
        title: "Error",
        description: axiosError.response?.data.message ?? "Failed to delete",
      });
    }
  };
  return (
    <Card className="border-white bg-white/90 py-0 shadow-[0_16px_50px_-28px_rgba(73,49,111,0.24)]">
      <CardHeader className="grid grid-cols-[auto_1fr] items-start gap-3 border-b border-slate-100 px-5 py-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-violet-500 text-white shadow-md">
          <MessageCircle className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <CardTitle className="text-base leading-7 font-bold text-slate-800">
            {message.content}
          </CardTitle>
          <CardDescription className="mt-2 text-xs text-slate-400">
            {new Date(message.createdAt).toLocaleString()}
          </CardDescription>
        </div>

        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button
                variant="ghost"
                className="col-start-2 row-start-1 h-8 w-8 justify-self-end rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500"
                aria-label="Delete message"
              >
                <X className="h-4 w-4" />
              </Button>
            }
          />
          <AlertDialogContent className="border-white bg-white text-slate-900 shadow-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-slate-900">
                Delete this message?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This message will be permanently
                deleted.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-500 text-white hover:bg-red-600"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardHeader>
      <CardContent></CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
};

export default MessageCard;
