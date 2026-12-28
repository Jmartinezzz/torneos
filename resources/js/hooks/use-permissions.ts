import { usePage } from '@inertiajs/react';

type PageProps = {
    auth: {
        user: {
            permissions?: string[];
            roles?: string[];
        };
    };
};

export function usePermissions() {
    const { auth } = usePage<PageProps>().props;

    const permissions = auth?.user.permissions ?? [];
    const roles = auth?.user.roles ?? [];

    const can = (permission: string): boolean => permissions.includes(permission);
    const canAny = (list: string[]) => list.some(can);

    const hasRole = (role: string): boolean =>
        roles.includes(role);

    return { can, canAny, hasRole };
}