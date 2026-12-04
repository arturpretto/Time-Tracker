import style from "../styles/PermissionBlock.module.css"

export default function PermissionGuard({ allowedRoles, currentUser, children }) {
    const id = localStorage.getItem("userId")
    if (id) return children

    if (!currentUser) {
        return (
            <div className={style.background}>
                <h1>ACESSO NÃO AUTORIZADO</h1>
            </div>
        )
    }

    if (currentUser.roles?.includes('admin')) {
        return children
    }

    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]
    const hasPermission = currentUser.roles?.some(role => roles.includes(role))

    if (!hasPermission) {
        return (
            <div className={style.background}>
                <h1>ACESSO NÃO AUTORIZADO</h1>
            </div>
        )
    }
    return children
}