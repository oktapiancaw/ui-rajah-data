"use client";
import { Button } from "@/components/ui/button";

import { useTheme } from "next-themes";
import { ArrowDownToLine, Moon, Sun } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import React from "react";
import { Input } from "./ui/input";
type MenuProps = {
	title?: string
  handleExport: () => void;
  handleImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setTitle: (value: string) => void;
};

export default function Menu({ title, setTitle, handleExport, handleImport }: MenuProps) {
  const { setTheme } = useTheme();
  return (
    <div className="flex py-2 px-5 items-center justify-between w-full h-[60px] border-b border-dashed bg-slate-200">
      <div className="flex">
				<input
					type="text"
					value={title}
					onChange={(e) => setTitle(e.target.value)
					}
					className="text-xl font-medium bg-transparent border-none outline-none focus:bg-slate-200 dark:focus:bg-slate-900 duration-200 focus:border focus:border-slate-300 rounded px-2 py-1"
				/>
      </div>
      <div className="flex justify-center items-center space-x-2">
        <Input
          id="picture"
          type="file"
          className="w-full bg-slate-100"
          onChange={(e) => handleImport(e) }
        />
        <Button variant={'outline'} className=" h-[36px] w-[36px] bg-slate-300 hover:bg-slate-400 duration-200" onClick={() => handleExport()}>
					<ArrowDownToLine className="" />
				</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="bg-slate-300 hover:bg-slate-400 duration-200">
              <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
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
      </div>
    </div>
  );
}
