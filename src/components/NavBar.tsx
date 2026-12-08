'use client'

import React from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Button } from './ui/button';
import { User } from 'next-auth';

function Navbar() {
  const { data: session } = useSession();
  const user : User = session?.user;

  return (
    <nav className="p-4 md:p-6 shadow-md bg-linear-to-br from-[#0b0908] via-[#552a12] to-[#f97316] bg-fixed text-white">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <a
          href="#"
          className="mb-4 flex items-center gap-2 text-xl font-bold text-orange-500 md:mb-0"
        >
          <img
            src="/logo.gif"
            alt=""
            className="h-8 w-8 object-contain"
          />
          <span>Lo-Feedback</span>
      </a>
        {session ? (
          <>
            <span className="mr-4">
              Welcome, {user.username || user.email}
            </span>
            <Button onClick={() => signOut()} className="w-full md:w-auto border-orange-500 bg-[#1a1816] text-orange-500 hover:border-orange-600 hover:bg-[#1a1816] hover:text-orange-500" variant='outline'>
              Logout
            </Button>
          </>
        ) : (
          <Link href="/sign-in">
            <Button className="w-full md:w-auto border-orange-500 bg-orange-500 text-black hover:border-orange-600 hover:bg-orange-600 hover:text-black" variant={'outline'}>Login</Button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;