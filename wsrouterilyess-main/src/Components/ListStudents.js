import CardStudent from "./CardStudent"

const ListStudents=({students})=>{
    return(
        <div>
            <h1>Students List</h1>
            {
                students.map((el,i,t)=> <CardStudent el={el}/>)
            }
        </div>
    )
}

export default ListStudents