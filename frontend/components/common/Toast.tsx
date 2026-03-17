export default function Toast({
  message,
  type
}: {
  message: string;
  type: "success" | "error";
}) {
  return (
    <div
      className={`rounded-lg px-4 py-2 text-sm font-medium ${
        type === "success" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
      }`}
    >
      {message}
    </div>
  );
}
