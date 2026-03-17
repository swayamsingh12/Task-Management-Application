export default function Loader({ text = "Loading..." }: { text?: string }) {
  return <p className="text-sm text-slate-600">{text}</p>;
}
