"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signInSchema } from "@/schemas/signInSchema";
import { signIn } from "next-auth/react";

const signInn = () => {
 
  const router = useRouter();

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof signInSchema>) => {
    //NEXTAUTH
    const result = await signIn("credentials", {
      redirect: false,
      identifier: data.identifier,
      password: data.password,
    });
    // console.log(result)
    if (result?.error) {
      if (result.error == "CredentialsSignin") {
        //optional
        toast.add({
          title: "Login Failed",
          description: "Incorrect username or Password",
        });
      } else {
        toast.add({
          title: "Error",
          description: result.error,
        });
      }
    }

    if (result?.url) {
      router.replace("/dashboard");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Mystery Message
          </h1>
          <p className="mb-4">Sign-in to start your anonymous adventure</p>
        </div>

        {/* ***** FORM SHADCN ******* */}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FieldGroup>
            {/* EMAIL */}
            <Controller
              name="identifier"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Email/Username</FieldLabel>
                  <Input 
                  placeholder="email/username" 
                  {...field} 
                  />
                  <FieldError />
                </Field>
              )}
            />
            {/* PASSWORD */}
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Password</FieldLabel>
                  <Input 
                  type="password" 
                  placeholder="password" 
                  {...field} 
                  />
                  <FieldError />
                </Field>
              )}
            />
          </FieldGroup>
          {/* button */}
          <Button type="submit" >
            Sign In
          </Button>
        </form>

        <div className="text-center mt-4">
          <p>
            Coming for the first time?{" "}
            <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default signInn;
