import Link from "next/link";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export default function Button({
  href = "#",
  children,
  variant = "primary",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-4 transition-all duration-300 font-medium";

  const styles = {
    primary:
      "bg-[#9FE870] text-black hover:scale-105 hover:shadow-[0_0_25px_rgba(159,232,112,0.45)]",

    secondary:
      "border border-white text-white hover:bg-white hover:text-black",
  };

  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </Link>
  );
}