"use client";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function Pagination({
  page,
  totalPages,
  onPrevious,
  onNext
}: PaginationProps) {
  return (
    <Card className="flex items-center justify-between">
      <Button variant="secondary" disabled={page <= 1} onClick={onPrevious}>
        Previous
      </Button>
      <p className="text-sm text-slate-600">
        Page {page} of {totalPages}
      </p>
      <Button variant="secondary" disabled={page >= totalPages} onClick={onNext}>
        Next
      </Button>
    </Card>
  );
}
