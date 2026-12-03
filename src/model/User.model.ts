import mongoose, { Schema, Document } from "mongoose";

//MESSAGE
//as we have to make by using mongoose -> extend Document
export interface Message extends Document {
  content: string;
  createdAt: Date;
}

//we have created custom datatype: Message
const MessageSchema: Schema<Message> = new Schema(
  {
    content: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  { timestamps: true },
);

//USER
export interface User extends Document {
  username: string;
  email: string;
  password: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
  isVerified: boolean;
  isAcceptingMessage: boolean;
  messages: Message[]; //every messages
}

const UserSchema: Schema<User> = new Schema(
  {
    username: {
      type: String,
      required: [true, "UserName is required"],
      trim: true,
      unique: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      //to test valid email -> mongoose -> match : [RegexR, message]
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please use a Valid Email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    verifyCode: {
      type: String,
      required: [true, "Code is required"],
    },
    verifyCodeExpiry: {
      type: Date,
      required: [true, "VerifyCodeExpiry is required"],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isAcceptingMessage: {
      type: Boolean,
      default: true,
    },
    messages: [MessageSchema],
  },
  { timestamps: true },
);

//NextJS run on edge -> means it does not know the app is running for the first time or...
//that's why we export the model based on it was first created or not...
//models: already created model with typescript || created for first time like we always create in mongoose with User schema
const UserModel =
  (mongoose.models.User as mongoose.Model<User>) ||
  mongoose.model<User>("User", UserSchema);

export default UserModel;
