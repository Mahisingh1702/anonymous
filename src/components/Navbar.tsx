"use client";
import React from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { User } from "next-auth"; //having session data
import { Button } from "@base-ui/react/button";

const Navbar = () => {
  //is session is active;
  const { data: session } = useSession();
  //we can extract the data from the user's session
  const user: User = session?.user as User;

  return (
    <nav className="p-4 md:p-6 shadow-md">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <a className="text-xl font-bold mb-4 md:mb-0" href="#">Mystry Message</a>
        {session ? (
          <>
            <span className="mr-4">Welcome, {user?.username || user?.email}</span>
            <Button className='w-full md:w-auto' onClick={() => signOut()}> LogOut </Button>
          </>
        ) : (
          <>
          <Link href="/sign-in">
            <Button className='w-full md:w-auto'> Login </Button>
          </Link>
          <Link href="/sign-up">
            <Button className='w-full md:w-auto'> SignUp </Button>
          </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
