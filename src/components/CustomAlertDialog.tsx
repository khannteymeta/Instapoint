import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export function CustomAlertDialog({
    onOk,
    onCancel,
    open,
    setOpen,
    title = 'Are you sure?',
    description = 'This action cannot be undone. This will permanently delete your account and remove your data from our servers.',
    okText = 'Continue',
    cancelText = 'Cancel',
}: {
    onOk: () => void;
    onCancel?: () => void;
    open: boolean;
    setOpen?: (open: boolean) => void;
    title?: string;
    description?: string;
    okText?: string;
    cancelText?: string;
}) {
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {description}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    {onCancel && (
                        <AlertDialogCancel onClick={onCancel}>
                            {cancelText || 'Cancel'}
                        </AlertDialogCancel>
                    )}
                    <AlertDialogAction onClick={onOk}>
                        {okText || 'OK'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
