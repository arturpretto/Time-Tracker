import { useNavigate } from "react-router-dom"
import style from "../styles/Nav.module.css"

export default function Nav() {
    const navigate = useNavigate()

    const signOut = () => {
        localStorage.setItem("userId", "")
        navigate("/")
    }

    return (
        <header className={style.header}>
            <div className={style.homeContainer}>
                <button onClick={() => navigate('/home')}>INÍCIO</button>
            </div>
            <div className={style.pointsContainer}>
                <button onClick={() => navigate('/ponto')}>PONTO</button>
            </div>
            <div className={style.signoutContainer}>
                <button onClick={signOut} className={style.signOutButton}>SAIR</button>
            </div>
        </header>
    )
}