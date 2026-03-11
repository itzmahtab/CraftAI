"use client";

import React from "react";
import Image from "next/image";
import { MoveRight, Moon, Sun } from "lucide-react";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] transition-all dark:rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] transition-all rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle Theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>

        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>

        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Header() {
  const { user } = useUser();

  return (
    <div className="flex items-center justify-between p-4 border-b">
      
      {/* Left */}
      <div className="flex items-center gap-3">
        <Image
          src="/logo.gif"
          alt="Logo"
          width={150}
          height={45}
          className="rounded-full"
        />

        <h2 className="text-xl font-semibold">
          <span className="text-indigo-600">UI/UX </span>Mockup
        </h2>
      </div>

      {/* Center */}
      <ul className="flex items-center gap-10">
        <li className="relative text-lg text-gray-600 cursor-pointer transition-all duration-300 hover:text-indigo-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full">
          Home
        </li>

        <li className="relative text-lg text-gray-600 cursor-pointer transition-all duration-300 hover:text-indigo-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full">
          Pricing
        </li>
      </ul>

      {/* Right */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        {!user ? (
          <SignInButton mode="modal">
            <Button className="group bg-primary text-white flex items-center rounded-lg px-4 py-2 gap-2 transition-all duration-300 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg">
              Get Started
              <MoveRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </SignInButton>
        ) : (
          <UserButton />
        )}
      </div>
    </div>
  );
}

export default Header;