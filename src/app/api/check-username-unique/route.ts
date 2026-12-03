import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";
import { success, z } from "zod";
import { userNameValidation } from "@/schemas/signUpSchema";

const UsernameQuerySchema = z.object({
  username: userNameValidation,
});

//if someone do signUp, verify its exist, is the one or valid
export async function GET(request: Request) {
  await dbConnect();

  try {
    //check username with url in query paramaeter
    //URL -> localhost:2000/api/coo?username=hittu?mail=lko
    const { searchParams } = new URL(request.url);
    //extract only username query: a suntax to write
    const queryParam = {
      username: searchParams.get("username"),
    };
    //validate the username with zod: a method to validate
    const result = UsernameQuerySchema.safeParse(queryParam);
    // console.log(result);

    if (!result.success) {
      //error.formaat -> all kind of errors thatswhy
      const usernameErrors = result.error.format().username?._errors || [];

      return Response.json(
        {
          success: false,
          message:
            usernameErrors?.length > 0
              ? usernameErrors.join(",")
              : "Invalid query parameters",
        },
        { status: 400 },
      );
    }

    //IF SUCCESSS: result -> data

    const { username } = result.data;

    const existingVerifiedUser = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingVerifiedUser) {
      return Response.json(
        {
          success: false,
          message: "Username already existed",
        },
        { status: 400 },
      );
    }

    //not exist username
    return Response.json(
      {
        success: true,
        message: "Unique Username",
      },
      { status: 400 },
    );
  } catch (error) {
    console.error("Error checking username", error);
    return Response.json(
      {
        success: false,
        message: "Error checking username",
      },
      {
        status: 500,
      },
    );
  }
}
