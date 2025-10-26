import * as React from "react";
import { Check, ChevronsUpDown, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

type Option = {
  value: string;
  label: string;
};

const DEFAULT_OPTIONS: Option[] = [];

type CreatableSelectProps = {
  options?: Option[];
  placeholder?: string;
  value?: string | number | null;
  onChange?: (next: string | number) => void;
  createLabel?: (query: string) => string;
  className?: string;
  emptyMessage?: string;
};

function normalize(s: string) {
  return s?.toString().trim().toLowerCase();
}

function labelFromInput(input: string) {
  // Title-case-ish fallback for new labels
  return input
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((w) => (w ? w[0]!.toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

function CreatableSelect({
  options,
  placeholder = "Select or create…",
  value,
  onChange,
  createLabel = (q) => `Create "${q}"`,
  className,
  emptyMessage = "No results found.",
}: CreatableSelectProps) {
  const optionsProp = React.useMemo(
    () => options ?? DEFAULT_OPTIONS,
    [options]
  );
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [items, setItems] = React.useState<Option[]>(optionsProp || []);
  const [internalValue, setInternalValue] = React.useState<string | null>(null);

  // Keep local items in sync if options prop changes
  React.useEffect(() => {
    setItems((prev) => {
      // Merge unique by value, preferring incoming optionsProp
      const map = new Map<string, Option>();
      for (const o of prev) map.set(o.value, o);
      for (const o of optionsProp) map.set(o.value, o);
      return Array.from(map.values());
    });
  }, [optionsProp]);

  const selectedValue = value ?? internalValue;
  const selected = items.find((o) => o.value === selectedValue);

  const filtered = React.useMemo(() => {
    const q = normalize(query);
    if (!q) return items;
    return items.filter(
      (o) => normalize(o.label).includes(q) || normalize(o.value).includes(q)
    );
  }, [items, query]);

  const exists = React.useMemo(() => {
    const q = normalize(query);
    if (!q) return true;
    return items.some(
      (o) => normalize(o.label) === q || normalize(o.value) === q
    );
  }, [items, query]);

  function commit(next: string) {
    if (onChange) onChange(next);
    setInternalValue(next);
    setOpen(false);
  }

  function handleCreate() {
    const raw = query.trim();
    if (!raw) return;
    // Use raw as value; ensure uniqueness by suffixing if needed.
    const candidate = normalize(raw).replace(/\s+/g, "-");
    let unique = candidate;
    let i = 2;
    while (items.some((o) => o.value === unique)) {
      unique = `${candidate}-${i++}`;
    }
    const newOption: Option = { value: unique, label: labelFromInput(raw) };
    setItems((prev) => [...prev, newOption]);
    commit(newOption.value);
    setQuery("");
  }

  return (
    <div className={cn("w-full max-w-sm", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between"
          >
            <span
              className={cn("truncate", !selected && "text-muted-foreground")}
            >
              {selected ? selected.label : placeholder}
            </span>
            <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="p-0 w-[--radix-popover-trigger-width] min-w-[220px]"
          align="start"
        >
          <Command shouldFilter={false}>
            <CommandInput
              placeholder="Search or create…"
              value={query}
              onValueChange={setQuery}
              onKeyDown={(e) => {
                if (e.key === "Enter" && query && !exists) {
                  e.preventDefault();
                  handleCreate();
                }
              }}
            />
            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>
              <CommandGroup>
                {filtered.map((o) => (
                  <CommandItem
                    key={o.value}
                    value={o.value}
                    onSelect={() => commit(o.value)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selectedValue === o.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <span className="truncate">{o.label}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              {query && !exists && (
                <>
                  <CommandSeparator />
                  <CommandGroup heading="Create">
                    <CommandItem onSelect={handleCreate}>
                      <PlusCircle className="mr-2 h-4 w-4" />
                      {createLabel(query)}
                    </CommandItem>
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default CreatableSelect;
