import style from "../styles/Punch.module.css"
import PermissionGuard from "../components/PermissionGuard"
import Nav from "../components/Nav"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { FingerprintPattern } from "lucide-react"

export default function Punch() {
    const navigate = useNavigate()
    const [currentUser, setCurrentUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchUser = async () => {
            const userId = localStorage.getItem("userId")

            if (!userId) {
                navigate('/login')
                return
            }

            try {
                const response = await fetch(`http://localhost:3000/users/${userId}`)

                if (!response.ok) {
                    throw new Error("Usuário não encontrado")
                }

                const data = await response.json()
                console.log("Usuário carregado:", data)

                if (!data.user) {
                    throw new Error("Resposta inválida do servidor")
                }

                setCurrentUser(data.user)
            } catch (err) {
                console.error(err)
                localStorage.removeItem("userId")
                alert("Erro ao buscar usuário ou usuário não logado")
                navigate("/login")
            } finally {
                setLoading(false)
            }
        }

        fetchUser()
    }, [navigate])

    if (loading) {
        return (
            <div className={style.background}>
                <p>Carregando...</p>
            </div>)
    }

    return (
        <div className={style.background} >
            <PermissionGuard allowedRoles={'regular'} currentUser={currentUser} >
                <Nav />
                <div className={style.fingerPrintCircle}>
                    <FingerprintPattern size={120} />
                </div>
            </PermissionGuard>
        </div>
    )
}