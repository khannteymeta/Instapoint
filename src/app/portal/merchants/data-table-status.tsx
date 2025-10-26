import { Badge } from '@/components/ui/badge'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/components/translator'

import { useMemo } from 'react'

interface DataTableRowActionsProps<TData> {
    defaultValue: string
    onChange: (value: string) => void
    row?: TData
}

export function DataTableStatus<TData>({
    defaultValue,
    onChange,
    disabled,
}: DataTableRowActionsProps<TData> & { disabled?: boolean }) {
    const { t } = useTranslation()
    const allStatuses = useMemo(() => {
        return [
            {
                id: 1,
                value: 'pending',
                label: t(`Pending`),
                className: '!bg-slate-500 text-white',
            },
            {
                id: 2,
                value: 'processing',
                label: t(`Processing`),
                className: '!bg-yellow-500 text-white',
            },
            {
                id: 3,
                value: 'completed',
                label: t(`Completed`),
                excludes: ['pending', 'cancelled', 'processing'],
                className: '!bg-green-500 text-white',
            },
            {
                id: 4,
                value: 'cancelled',
                label: t(`Cancelled`),
                className: '!bg-red-500 text-white',
                excludes: ['pending', 'completed', 'processing'],
            },
        ]
    }, [t])

    const currentStatus = useMemo(() => {
        return allStatuses.find(
            (item) => item.value === defaultValue.toLowerCase(),
        )
    }, [defaultValue, allStatuses])

    const statuses = useMemo(() => {
        let result = allStatuses.reduce(
            (acc, item) => {
                const a = item.value !== defaultValue.toLowerCase()
                if (a) {
                    return [...acc, item]
                }

                return acc
            },
            [] as typeof allStatuses,
        )

        result = result.filter((item) => {
            if (currentStatus?.excludes) {
                return !currentStatus.excludes.includes(item.value)
            }
            return true
        })

        return result
    }, [currentStatus])

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger className="" disabled={disabled}>
                    <Badge
                        className={cn(
                            currentStatus?.className,
                            !disabled && `hover:${currentStatus?.className}`,
                        )}
                    >
                        {currentStatus?.label}
                    </Badge>
                </DropdownMenuTrigger>
                {statuses.length > 0 && (
                    <DropdownMenuContent className="">
                        {statuses.map((item) => (
                            <DropdownMenuItem
                                key={item.id}
                                onClick={() => onChange(item.value)}
                            >
                                {item.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                )}
            </DropdownMenu>
        </>
    )
}
