import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`
        w-full
        max-w-[1400px]
        mx-auto
        px-6
        md:px-10
        xl:px-16
        ${className}
      `}
    >
      {children}
    </div>
  );
}