import { Link } from 'lucide-react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from './tooltip'
import { toast } from 'sonner'
import { Button, ButtonProps } from '@/components/ui/button'

const TextClipboard = (
    props:
        | { text: string; icon?: React.ReactNode; buttonProps?: ButtonProps }
        | undefined,
) => {
    const { text, icon, buttonProps } = props || {
        text: '',
        icon: <Link className={'w-4 h-4'} />,
        buttonProps: {},
    }
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger>
                    <Button
                        variant={'ghost'}
                        className="h-8 w-8 p-0"
                        {...buttonProps}
                        onClick={() => {
                            navigator.clipboard.writeText(text)
                            toast.success(`Copied ${props?.text} to clipboard`)
                        }}
                    >
                        {icon}

                        <Link className={'w-4 h-4'} />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>{text}</TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}

export default TextClipboard
