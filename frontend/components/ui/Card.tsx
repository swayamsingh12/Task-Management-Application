import React from "react";

export default function Card({
  className = "",
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-xl bg-white p-4 shadow-md transition hover:shadow-lg ${className}`}>
      {children}
    </div>
  );
}
