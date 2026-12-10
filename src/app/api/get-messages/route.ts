import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";
import { User } from "next-auth";
import mongoose from "mongoose";

export async function GET(request: Request) {
  await dbConnect();

  //GET CURRENT USER
  const session = await getServerSession(authOptions);
  const user: User = session?.user as User;

  //IF SESSION & USER IS NOT THERE
  if (!session || !session.user) {
    return Response.json(
      {
        success: false,
        message: "Not Authenticated",
      },
      { status: 401 },
    );
  }

  //IF FOUND
  //Aggregation pipeline can make issue of the user in string -> convert in mongoose ID
  const userId = new mongoose.Types.ObjectId(user._id);

  try {
    const user = await UserModel.aggregate([
      { $match: { _id: userId } }, //1. match the user
      //2. covert the array msg in multiple objects easy to sort
      {
        $unwind: {
          path: "$messages",
          preserveNullAndEmptyArrays: true,
        },
      },
      { $sort: { "messages.createdAt": -1 } }, //3. sort on the basis of when its created
      { $group: { _id: "$_id", messages: { $push: "$messages" } } }, //4. group the messages of the id
    ]);

    if (!user || user.length === 0) {
      return Response.json(
        {
          success: true,
          message: "No messages found",
          messages: [],
        },
        { status: 200 },
      );
    }

    return Response.json(
      {
        success: true,
        messages: user[0].messages, //AP return in array
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("An Unexpected error occured:", error);
    return Response.json(
      {
        success: false,
        message: "Error in getting messages",
      },
      { status: 500 },
    );
  }
}
