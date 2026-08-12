import { useEffect } from "react"


export function EventDemo(){
    
    function handleClick(id, name, price, e){
        console.log(`ID: ${id}, Name: ${name}, Price: ${price}, ClientX: ${e.clinetX}`)
    }

    useEffect(()=>{
        
    }, [])

    return (
        <div className="container-fluid">
            <button onClick={(e)=> handleClick(1, "TV", 45000, e)}>Insert</button>
        </div>
    )
}