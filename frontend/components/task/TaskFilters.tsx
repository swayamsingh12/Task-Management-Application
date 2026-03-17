"use client";

import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

interface TaskFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export default function TaskFilters({
  search,
  status,
  onSearchChange,
  onStatusChange
}: TaskFiltersProps) {
  return (
    <Card>
      <div className="grid gap-3 md:grid-cols-3">
        <Input
          className="md:col-span-2"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <Select value={status} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="">All status</option>
          <option value="true">Completed</option>
          <option value="false">Pending</option>
        </Select>
      </div>
    </Card>
  );
}
