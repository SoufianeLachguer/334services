/* Modified by 334 Services: logo of the demonstration brand. */
import React from "react";
import { DrinkLogo } from "@/components/DrinkLogo";

type Props = object;

export default function Header({}: Props) {
  return (
    <header className="-mb-28 flex justify-center py-4">
      <DrinkLogo className="z-10 h-14 md:h-20 cursor-pointer text-sky-800" />
    </header>
  );
}
