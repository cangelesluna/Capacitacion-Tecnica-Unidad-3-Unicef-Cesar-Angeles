import {useState, React} from 'react'

const Contador = () => {

    const[count,setCount]= useState(0);

  return (
    <div>
        <p>Valor : {count}</p>
        <button onClick={()=>setCount(count+1)}>
            Aumentar 
        </button>
    </div>
  )
}

export default Contador