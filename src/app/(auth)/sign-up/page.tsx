"use client";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { useDebounceCallback} from "usehooks-ts";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { signUpSchema } from "@/schemas/signUpSchema";
import axios, { AxiosError } from "axios";
import { apiResponse } from "@/types/apiResponse";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const signUp = () => {
  const [username, setUsername] = useState("");
  const [usernameMessage, setUsernameMessage] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  //the username value is checked using debouncing, not immediately checked(delay)
  //callback -> function
  const debounced = useDebounceCallback(setUsername, 300);

  //ZOD implementation
  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),

    // form default state
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    const checkUsernameUnique = async () => {
      if (username) {
        setIsCheckingUsername(true); //currently checking
        setUsernameMessage(""); //empty

        try {
          //NEXTJS prepend the url
          const response = await axios.get(
            `/api/check-username-unique?username=${username}`
          )
          // console.log(response.data.message)
          // let message = response.data.message
          setUsernameMessage(response.data.message);
          // console.log(response);

        } catch (error) {
          const axiosError = error as AxiosError<apiResponse>;
          setUsernameMessage(
            axiosError.response?.data.message ?? "Error checking username",
          );
        } finally {
          //always run
          setIsCheckingUsername(false);
        }
      }
    };
    checkUsernameUnique();
  }, [username]);

  //submit handler
  const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
    setIsSubmitting(true); //loading state

    try {
      const response = await axios.post<apiResponse>(`/api/sign-up`, data);
      toast.add({
        title: "Success",
        description: response.data.message,
      });
      router.replace(`/verify/${username}`); //redirect
      setIsSubmitting(false);

    } catch (error) {
      console.error("Error in signUp of user", error);

      const axiosError = error as AxiosError<apiResponse>;
      let errorMessage = axiosError.response?.data.message;
      toast.add({
        title: "SignUp failed",
        description: errorMessage,
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Mystery Message
          </h1>
          <p className="mb-4">
            Sign-up to start your anonymous adventure
          </p>
        </div>

        {/* ***** FORM SHADCN ******* */}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FieldGroup>
            {/* USERNAME */}
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Username
                  </FieldLabel>
                  <Input
                    placeholder="username"
                    {...field}
                    onChange={ (e) => {
                      field.onChange(e)
                      debounced(e.target.value)
                    }}  //insert value
                    aria-invalid={fieldState.invalid}
                  />
                  { isCheckingUsername && <Loader2 className="animate-spin" /> }

                  <p className={`text-sm ${usernameMessage === "Unique Username" ? 'text-green-500' : 'text-red-500'}`}>
                    test {usernameMessage}
                  </p>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* EMAIL */}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>
                    Email
                  </FieldLabel>
                  <Input
                    placeholder="email"
                    {...field}
                  />
                  <FieldError/>
                </Field>
              )}
            />
            {/* PASSWORD */}
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>
                    Password
                  </FieldLabel>
                  <Input
                    type="password"
                    placeholder="password"
                    {...field}
                  />
                  <FieldError/>
                </Field>
              )}
            />

          </FieldGroup>
          {/* button */}
          <Button type="submit" disabled={isSubmitting} > 
            {
              isSubmitting ? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
                </>
              ) : ("Sign Up")
            }
          </Button>
        </form>

        <div className="text-center mt-4">
          <p>
            Already a member?{' '}
            <Link href="/sign-in" className="text-blue-600 hover:text-blue-800">
            Sign In
            </Link>
          </p>
        </div>

      </div>
    </div>
  )
};

export default signUp;
