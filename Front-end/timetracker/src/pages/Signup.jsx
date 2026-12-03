import { useRef } from "react"
import style from "../styles/Sign.module.css"
import { useNavigate, Link } from "react-router-dom"

export default function Landing() {
    const navigate = useNavigate()
    const name = useRef()
    const email = useRef()
    const password = useRef()
    const cnpj = useRef()

    const handleSignup = async (e) => {
        e.preventDefault()

        if (!name.current.value || !email.current.value || !password.current.value) {
            alert("Preencha todos os campos!")
            return
        }

        try {
            const response = await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.current.value,
                    email: email.current.value,
                    password: password.current.value,
                    cnpj: cnpj.current.value
                })
            })

            const data = await response.json()

            if (response.ok) {
                navigate("/login")
            } else {
                alert(data.message || "Não foi possível criar a conta")
            }
        } catch (err) {
            console.error(err)
            alert("Erro de conexão com o servidor")
        }
    }

    return (
        <div className={style.background}>
            <div className={style.signupBox}>
                <h1>CADASTRAR</h1>
                <form className={style.signForm}>
                    <input type="text" placeholder="Nome..." className={style.signInput} ref={name} />
                    <input type="text" placeholder="E-mail..." className={style.signInput} ref={email} />
                    <input type="text" placeholder="CNPJ..." maxLength="18" inputMode="numeric" className={style.signInput} ref={cnpj} />
                    <input type="password" placeholder="Senha..." className={style.signInput} ref={password} />
                    <button type="submit" className={style.formBtn} onClick={handleSignup}>CADASTRAR</button>
                    <p>Já possui conta? <Link to="/login">Entrar</Link></p>
                </form>
            </div>
        </div>
    )
}