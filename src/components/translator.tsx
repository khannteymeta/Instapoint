import React from "react";

interface TransProps {
    children: React.ReactNode;
}

export const Trans = ({ children }: TransProps) => {
    return <>{children}</>;
};

export const useTranslation = () => {
    const translate = (key: string) => {
        // Implement your translation logic here
        return key;
    };

    return { t: translate };
};