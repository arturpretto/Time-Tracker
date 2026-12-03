export default function PermissionGuard({ allowedRoles, currentUser, children }) {
    if (currentUser.roles.includes('admin')) return children;
    if (!currentUser || !allowedRoles.includes(currentUser.roles.some(role => allowedRoles.includes(role)))) return null
    return children
}