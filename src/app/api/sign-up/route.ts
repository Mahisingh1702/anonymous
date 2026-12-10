//API -> algorithm
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User.model";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";

//in NEXTJS we name function as GET, PATCH, POST
export async function POST(request: Request) {
  await dbConnect();
  try {
    //SEARCHING the user with these details, if available return already existed
    const { username, email, password } = await request.json();
    //any user with username and verified alredy existed
    const existingUserVerifiesByUsername = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingUserVerifiesByUsername) {
      return Response.json(
        { success: false, message: "This username is already registered" },
        { status: 400 },
      );
    }
    //same username wala koi aur unverified user ho to hatao (unique error se bachne ke liye)
    await UserModel.deleteMany({ username, isVerified: false, email: { $ne: email } });

    //IF NOT then check username with email
    const existingUserByEmail = await UserModel.findOne({ email });
    //verifycode  -> 6 digit
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existingUserByEmail) {
      //IF USER IS VERIFIED
      if (existingUserByEmail.isVerified) {
        return Response.json(
          {
            success: false,
            message: "user is already exist with this email",
          },
          { status: 400 },
        );
      }
      //If not verified -> re-generate the password and send verification code
      else {
        const hashedPassword = await bcrypt.hash(password, 10);
        existingUserByEmail.username = username;
        existingUserByEmail.password = hashedPassword;
        existingUserByEmail.verifyCode = verifyCode;
        existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000); //1 hour

        //save it
        await existingUserByEmail.save();
      }
    }

    //IF NOT found we will register the user
    else {
      const hashedPassword = await bcrypt.hash(password, 10);

      //expiry code
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1);

      //SAVING user in DB
      const newUser = new UserModel({
        username,
        email,
        password: hashedPassword,
        verifyCode,
        verifyCodeExpiry: expiryDate,
        isVerified: false,
        isAcceptingMessage: true,
        messages: [],
      });
      await newUser.save();
    }

    //SEND VERIFICATION EMAIL
    const emailResponse = await sendVerificationEmail(
      email,
      username,
      verifyCode,
    );
    if (!emailResponse.success) {
      return Response.json(
        {
          success: false,
          message: emailResponse.message,
        },
        { status: 500 },
      );
    }

    return Response.json(
      {
        success: true,
        message: "User Registered Successfully. Please verify your E-MAIL",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("error in registering user", error); //terminal
    //frontend
    return Response.json(
      {
        success: false,
        message: "error in registering user",
      },
      { status: 500 },
    );
  }
}
