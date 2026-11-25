import React, { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <div className=" bg-black flex flex-col items-center ">
      <main className="w-full">{children}</main>
    </div>
  );
}
