import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function Card({ children }: Props) {
  return (
    <div
      className="
      rounded-3xl
      border
      border-white/10
      bg-white/5
      backdrop-blur-sm
      p-8
      transition-all
      duration-300
      hover:border-[#9FE870]
      hover:-translate-y-2
      "
    >
      {children}
    </div>
  );
}