'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { Check, Filter } from 'lucide-react';

interface DataTableFacetedFilterProps {
    title?: string;
    options: {
        label: string;
        value: string;
        icon?: React.ComponentType<{ className?: string }>;
    }[];

    onChange?: (value: string[]) => void;

    values?: string[];
}

export function DataTableMerchantFacetedFilter({
    title,
    options,
    onChange,
    values: pValues,
}: DataTableFacetedFilterProps) {
    const [selectedValues, setSelectedValues] = React.useState(
        new Set([] as string[])
    );

    React.useEffect(() => {
        if (pValues) {
            setSelectedValues(new Set(pValues));
        }
    }, [pValues]);

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="h-8 border-dashed"
                >
                    <Filter className="mr-2 h-4 w-4" />

                    {title}
                    {selectedValues?.size > 0 && (
                        <>
                            <Separator
                                orientation="vertical"
                                className="mx-2 h-4"
                            />

                            <div className="hidden space-x-1 lg:flex">
                                {options
                                    .filter((option) =>
                                        selectedValues.has(option.value)
                                    )
                                    .map((option) => (
                                        <Badge
                                            variant="secondary"
                                            key={option.value}
                                            className="rounded-sm px-1 font-normal"
                                        >
                                            {option.label}
                                        </Badge>
                                    ))}
                            </div>
                        </>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0" align="start">
                <Command>
                    <CommandInput placeholder={title} />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => {
                                const isSelected = selectedValues.has(
                                    option.value
                                );

                                return (
                                    <CommandItem
                                        key={option.value}
                                        onSelect={() => {
                                            const newValues = new Set(
                                                selectedValues
                                            );
                                            if (isSelected) {
                                                // newValues.delete(option.value)
                                            } else {
                                                newValues.clear();
                                                newValues.add(option.value);
                                            }

                                            setSelectedValues(newValues);

                                            onChange?.(Array.from(newValues));
                                        }}
                                    >
                                        <div
                                            className={cn(
                                                'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                                                isSelected
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'opacity-50 [&_svg]:invisible'
                                            )}
                                        >
                                            <Check className={cn('h-3 w-3')} />
                                        </div>
                                        {option.icon && (
                                            <option.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                                        )}
                                        <span>{option.label}</span>
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
