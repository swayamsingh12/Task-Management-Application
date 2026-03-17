import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "rounded-lg px-4 py-2 font-medium transition disabled:cursor-not-allowed disabled:opacity-60";

  const styles = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300",
    danger: "bg-rose-500 text-white hover:bg-rose-600"
  };

  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
