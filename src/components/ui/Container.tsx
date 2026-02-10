import * as React from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> { }

const Container: React.FC<ContainerProps> = ({
    className,
    children,
    ...props
}) => {
    return (
        <div
            className={cn("container-width w-full", className)}
            {...props}
        >
            {children}
        </div>
    );
};

export default Container;
