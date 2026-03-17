import Card from "@/components/ui/Card";

export default function EmptyState({ text }: { text: string }) {
  return (
    <Card className="text-center">
      <p className="text-sm text-slate-600">{text}</p>
    </Card>
  );
}
