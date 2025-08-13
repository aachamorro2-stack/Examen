import express from 'express';
import mysql from 'mysql';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

// Conexión a la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  port: 3306, 
  user: 'root',
  password: '',
  database: 'registro_estudiantes', // Tu base de datos
});

// Crear 
app.post("/create", (req, res) => {
    const { nombre, apellido, materia, nota_1p, nota_2p, promedio } = req.body;

    const consulta = `
      INSERT INTO estudiantes (nombre, apellido, materia, nota_1p, nota_2p, promedio) 
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    db.query(consulta, [nombre, apellido, materia, nota_1p, nota_2p, promedio], (error) => {
        if (error) {
            console.log('Error al insertar el estudiante:', error);
            res.status(500).send('Error al insertar el estudiante');
        } else {
            console.log('Estudiante registrado correctamente');
            res.send('Estudiante registrado correctamente');
        }
    });
});

// Actualizar 
app.put("/update", (req, res) => {
    const { id, nombre, apellido, materia, nota_1p, nota_2p, promedio } = req.body;

    const consulta = `
      UPDATE estudiantes 
      SET nombre = ?, apellido = ?, materia = ?, nota_1p = ?, nota_2p = ?, promedio = ? 
      WHERE id = ?
    `;
    db.query(consulta, [nombre, apellido, materia, nota_1p, nota_2p, promedio, id], (error) => {
        if (error) {
            console.log('Error al actualizar el estudiante:', error);
            res.status(500).send('Error al actualizar el estudiante');
        } else {
            console.log('Estudiante actualizado correctamente');
            res.send('Estudiante actualizado correctamente');
        }
    });
});

// Consulta
app.get("/estudiantes", (req, res) => {
    const consulta = 'SELECT * FROM estudiantes';
    db.query(consulta, (error, resultados) => {
        if (error) {
            console.log('Error al obtener los estudiantes:', error);
            res.status(500).send('Error al obtener los estudiantes');
        } else {
            res.json(resultados);
        }
    });
});

// Eliminar estudiante
app.delete("/delete/:id", (req, res) => {
    const id = req.params.id;
    const consulta = 'DELETE FROM estudiantes WHERE id = ?';
    db.query(consulta, [id], (error) => {
        if (error) {
            console.log('Error al eliminar el estudiante:', error);
            res.status(500).send('Error al eliminar el estudiante');
        } else {
            console.log('Estudiante eliminado correctamente');
            res.send('Estudiante eliminado correctamente');
        }
    });
});

app.listen(3001, () => {
    console.log('Servidor ejecutándose en el puerto 3001');
});
