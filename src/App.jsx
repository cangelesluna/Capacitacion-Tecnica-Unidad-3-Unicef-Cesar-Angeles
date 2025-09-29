import { React, useState } from 'react';
import ListaPersona from './Componentes/ListaPersona/ListaPersona.jsx';

function App() {
  const [listaPersonas, setListaPersonas] = useState([
    { id: 1, name: 'Marias Lopez', age: 22, description: ' Estudiante' },
    { id: 2, name: 'Carlos Perez', age: 25, description: ' Autodidacta' },
    { id: 3, name: 'Ana Torres', age: 20, description: ' Postulante' },
    { id: 4, name: 'Luis Garcia', age: 23, description: ' Comunitaria' },
  ]);

  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const agregarAlumno = (e) => {
    e.preventDefault();

    const nuevoAlumno = {
      id: listaPersonas.length + 1,
      name: nombre,
      age: edad,
      description: descripcion,
    };

    setListaPersonas([...listaPersonas, nuevoAlumno]);
    setNombre('');
    setEdad('');
    setDescripcion('');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-6 space-y-6">
      <form onSubmit={agregarAlumno} className="bg-white p-6 rounded-lg shadow-lg space-y-4 w-full max-w-lg">
        <h2 className="text-xl font-semibold text-center text-gray-700">Agregar Alumno</h2>
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="number"
            placeholder="Edad"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-500 text-white p-3 rounded-lg font-semibold hover:bg-indigo-600 transition duration-300"
        >
          Agregar Alumno
        </button>
      </form>

      <div className="w-full max-w-lg">
        <ListaPersona lista={listaPersonas} />
      </div>
    </div>
  );
}

export default App;



