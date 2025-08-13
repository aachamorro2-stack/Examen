import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import axios from "axios";
import Swal from "sweetalert2";

function App() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [materia, setMateria] = useState("");
  const [nota1, setNota1] = useState("");
  const [nota2, setNota2] = useState("");
  const [users, setUsers] = useState([]);
  const [editar, setEditar] = useState(false);
  const [id, setId] = useState("");
  const [pagina, setPagina] = useState("inicio");

  useEffect(() => {
    getAllUsers();
  }, []);

  const calcularPromedio = (n1, n2) => {
    const num1 = parseFloat(n1) || 0;
    const num2 = parseFloat(n2) || 0;
    return ((num1 + num2) / 2).toFixed(2);
  };

  const validarCampos = () => {
    if (!nombre.trim() || !apellido.trim() || !materia.trim() || nota1 === "" || nota2 === "") {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Todos los campos son obligatorios.",
        confirmButtonColor: "#d33",
      });
      return false;
    }

    const n1 = parseFloat(nota1);
    const n2 = parseFloat(nota2);

    if (isNaN(n1) || isNaN(n2) || n1 < 0 || n1 > 20 || n2 < 0 || n2 > 20) {
      Swal.fire({
        icon: "error",
        title: "Notas inválidas",
        text: "Las notas deben ser números entre 0 y 20.",
        confirmButtonColor: "#d33",
      });
      return false;
    }

    return true;
  };

  const Add = (event) => {
    event.preventDefault();
    if (!validarCampos()) return;

    axios.post("http://localhost:3001/create", {
      nombre,
      apellido,
      materia,
      nota_1p: nota1,
      nota_2p: nota2,
      promedio: calcularPromedio(nota1, nota2)
    })
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "¡Registro exitoso!",
          text: "El estudiante se registró correctamente.",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        getAllUsers();
        setPagina("gestion");
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Hubo un error al enviar los datos.",
          confirmButtonColor: "#d33",
        });
      });
  };

  const update = (event) => {
    event.preventDefault();
    if (!validarCampos()) return;

    axios.put("http://localhost:3001/update", {
      id,
      nombre,
      apellido,
      materia,
      nota_1p: nota1,
      nota_2p: nota2,
      promedio: calcularPromedio(nota1, nota2)
    })
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "¡Actualización exitosa!",
          text: "Los datos del estudiante fueron actualizados.",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        getAllUsers();
        setEditar(false);
        setPagina("gestion");
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Error al actualizar los datos.",
          confirmButtonColor: "#d33",
        });
      });
  };

  const getAllUsers = () => {
    axios.get("http://localhost:3001/estudiantes")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  };

  const editarE = (val) => {
    setEditar(true);
    setId(val.id);
    setNombre(val.nombre);
    setApellido(val.apellido);
    setMateria(val.materia);
    setNota1(val.nota_1p);
    setNota2(val.nota_2p);
    setPagina("registro");
  };

  const cancelEdit = () => {
    resetForm();
    setEditar(false);
    setPagina("gestion");
  };

  const resetForm = () => {
    setNombre("");
    setApellido("");
    setMateria("");
    setNota1("");
    setNota2("");
  };

  const deleteUser = (userId) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "¡No podrás revertir esto!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo!'
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:3001/delete/${userId}`)
          .then(() => {
            Swal.fire('¡Eliminado!', 'El estudiante ha sido eliminado.', 'success');
            getAllUsers();
          })
          .catch(() => {
            Swal.fire('Error', 'Hubo un problema al eliminar el estudiante', 'error');
          });
      }
    });
  };

  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand" href="#">Gestión Académica</a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="https://www.espe.edu.ec/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Inicio
                </a>
              </li>
              <li className="nav-item">
                <button className="nav-link btn btn-link text-white" onClick={() => setPagina("registro")}>Registro de Estudiantes</button>
              </li>
              <li className="nav-item">
                <button className="nav-link btn btn-link text-white" onClick={() => setPagina("gestion")}>Gestión de Estudiantes</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        {pagina === "inicio" && <h2>Bienvenido al Sistema de Gestión Académica</h2>}

        {pagina === "registro" && (
  <form onSubmit={editar ? update : Add} className="row g-4 px-4 py-4 bg-info-subtle rounded-3">
    <div className="col-4">
      <label className="form-label">Nombre:</label>
      <input value={nombre} onChange={e => setNombre(e.target.value)} type="text" className="form-control" />
    </div>
    <div className="col-4">
      <label className="form-label">Apellido:</label>
      <input value={apellido} onChange={e => setApellido(e.target.value)} type="text" className="form-control" />
    </div>
    <div className="col-4">
      <label className="form-label">Materia:</label>
      <input value={materia} onChange={e => setMateria(e.target.value)} type="text" className="form-control" />
    </div>
    <div className="col-4">
      <label className="form-label">Nota Primer Parcial:</label>
      <input value={nota1} onChange={e => setNota1(e.target.value)} type="number" step="0.01" min="0" max="20" className="form-control" />
    </div>
    <div className="col-4">
      <label className="form-label">Nota Segundo Parcial:</label>
      <input value={nota2} onChange={e => setNota2(e.target.value)} type="number" step="0.01" min="0" max="20" className="form-control" />
    </div>
    <div className="col-4">
      <label className="form-label">Promedio:</label>
      <input value={calcularPromedio(nota1, nota2)} type="text" className="form-control" readOnly />
    </div>

    <div className="col-4">
      {editar ? (
        <>
          <button type="submit" className="btn btn-primary me-2">Actualizar</button>
          <button type="button" onClick={cancelEdit} className="btn btn-secondary">Cancelar</button>
        </>
      ) : (
        <>
          <button type="submit" className="btn btn-danger me-2">Registrar</button>
          <button type="button" onClick={resetForm} className="btn btn-secondary">Cancelar</button>
        </>
      )}
    </div>
  </form>
)}


        {pagina === "gestion" && (
          <>
            <h2 className="mb-4">Gestión de Estudiantes</h2>
            <table className="table table-striped mt-3">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Materia</th>
                  <th>Nota 1P</th>
                  <th>Nota 2P</th>
                  <th>Promedio</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.nombre}</td>
                    <td>{user.apellido}</td>
                    <td>{user.materia}</td>
                    <td>{user.nota_1p}</td>
                    <td>{user.nota_2p}</td>
                    <td>{user.promedio}</td>
                    <td>
                      <div className="btn-group">
                        <button type="button" onClick={() => editarE(user)} className="btn btn-primary me-2">Editar</button>
                        <button type="button" onClick={() => deleteUser(user.id)} className="btn btn-danger">Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
