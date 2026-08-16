"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type SortOption = "price-asc" | "price-desc" | "name-asc" | "name-desc";

interface ProductFiltersProps {
  onSearchChange: (search: string) => void;
  onSortChange: (sort: SortOption) => void;
}

export function ProductFilters({ onSearchChange, onSortChange }: ProductFiltersProps) {
  const [search, setSearch] = useState("");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search, onSearchChange]);

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center py-6 border-b border-stone-200 mb-8">
      <div className="relative w-full sm:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-stone-50 border-stone-200 focus-visible:ring-amber-500 rounded-none"
        />
      </div>

      <div className="w-full sm:w-48">
        <Select onValueChange={(val) => onSortChange(val as SortOption)} defaultValue="name-asc">
          <SelectTrigger className="bg-stone-50 border-stone-200 rounded-none focus:ring-amber-500">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Name: A to Z</SelectItem>
            <SelectItem value="name-desc">Name: Z to A</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
