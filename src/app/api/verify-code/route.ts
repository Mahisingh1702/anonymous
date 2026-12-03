import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";

//verifyCode can be get/post both
export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, code } = await request.json();

    //when data come from url we have to decode
    const decodedUsername = decodeURIComponent(username);

    const user = await UserModel.findOne({ username: decodedUsername });

    if (!user) {
      return Response.json(
        {
          success: false,
          message: "User Not Found",
        },
        {
          status: 500,
        },
      );
    }

    //USER FOUND : the code and expiry date have large limit
    const isCodeValid = user.verifyCode === code;
    const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date();

    if (isCodeValid && isCodeNotExpired) {
      user.isVerified = true;
      await user.save();

      return Response.json(
        {
          success: true,
          message: "Account verified successfully",
        },
        {
          status: 200,
        },
      );
    } else if (!isCodeValid) {
      return Response.json(
        {
          success: false,
          message: "code is not valid",
        },
        {
          status: 400,
        },
      );
    } else {
      return Response.json(
        {
          success: false,
          message:
            "verification code is expired, Please SignUp again to get a new code",
        },
        {
          status: 400,
        },
      );
    }
  } catch (error) {
    console.error("Error verifying user", error);
    return Response.json(
      {
        success: false,
        message: "Error verifying user",
      },
      {
        status: 500,
      },
    );
  }
}
