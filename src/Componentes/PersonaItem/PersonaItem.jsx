import React from 'react'

const PersonaItem = (props) => {
  return (
    <div> 
        <div className='p-5 bg-gradient-to-br from whiteto-gray-50 rounded-xl shadow-sm hover:shadow-li border border-gray-200'>
            <h2 className= 'text-xl text-blue-600 mb-2'>Nombre: {props.name}</h2>
            <p className= 'text-gray-600 mb-1'>edad: {props.age}</p>
            <p className='text-gray-500 text-sm'>description: {props.description}</p>
        </div>
    </div>
  )
}

export default PersonaItem