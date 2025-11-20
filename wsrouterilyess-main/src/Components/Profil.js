import { useNavigate, useParams } from "react-router-dom"

const Profil=({students})=>{
    const {id} = useParams()

    const navigate = useNavigate()

    const obj = students.find((el,i,t)=> el.id == id)

    return(
        <div>
            <h1>{obj.name}</h1>
            <h2>{obj.age}</h2>
            <h3>{obj.city}</h3>
            <button onClick={()=> navigate('/')}>GO HOME</button>
        </div>
    )
}

export default Profil