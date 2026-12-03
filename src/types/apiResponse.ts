import { Message } from "@/model/User.model";
//to handle such reponsee when showing all messages from db

//how our response must look
export interface apiResponse {
  success: boolean;
  message: string;
  isAcceptingMessage?: boolean; //is user is accepting message
  messages?: Array<Message>;
}
