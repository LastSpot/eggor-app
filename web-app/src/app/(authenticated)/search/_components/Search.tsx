"use client";

import { Input } from "@/components/ui/input";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { EggFried } from "lucide-react";

export default function Search() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("query", query);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 250);

  return (
    <div className="relative flex flex-1 flex-shrink-0 items-center justify-center">
      <div className="relative w-2/3">
        <EggFried
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4"
          color="#D2042D"
        />
        <Input
          type="text"
          placeholder="Search locations..."
          defaultValue={searchParams.get("query")?.toString()}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 bg-background border-border"
        />
      </div>
    </div>
  );
}
