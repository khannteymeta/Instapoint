'use client';

import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAppContext } from '@/contexts/AppContext';
import { CustomAlertDialog } from './CustomAlertDialog';
import { logoutAction } from '@/lib/actions';

export function SiteHeader() {
    const { title, needToLogin } = useAppContext();

    return (
        <>
            <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
                <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
                    <SidebarTrigger className="-ml-1" />
                    <Separator
                        orientation="vertical"
                        className="mx-2 data-[orientation=vertical]:h-4"
                    />
                    <h1 className="text-base font-medium">{title || 'Home'}</h1>
                </div>
            </header>

            <CustomAlertDialog
                open={needToLogin || false}
                onOk={() => {
                    logoutAction();
                }}
                okText="Login"
                title="Session Expired"
                description="Please log in to continue."
            />
        </>
    );
}
