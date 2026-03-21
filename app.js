require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function insertarTarea(titulo, descripcion) {
  const consulta = 'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2)';
  const valores = [titulo, descripcion];

  try {
    const resultado = await pool.query(consulta, valores);
    console.log(
      `Tarea "${titulo}" insertada con éxito. Filas afectadas: ${resultado.rowCount}.`
    );
  } catch (error) {
    console.error('Error al insertar la tarea:', error.message);
  }
}

async function actualizarTarea(id, nuevoTitulo, nuevaDescripcion) {
  const consulta =
    'UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3';
  const valores = [nuevoTitulo, nuevaDescripcion, id];

  try {
    const resultado = await pool.query(consulta, valores);

    if (resultado.rowCount === 0) {
      console.log(`No existe una tarea con ID ${id}. Nada fue actualizado.`);
      return;
    }

    console.log(
      `Tarea con ID ${id} actualizada. Filas afectadas: ${resultado.rowCount}.`
    );
  } catch (error) {
    console.error('Error al actualizar la tarea:', error.message);
  }
}

async function eliminarTarea(id) {
  const consulta = 'DELETE FROM tareas WHERE id = $1';
  const valores = [id];

  try {
    const resultado = await pool.query(consulta, valores);

    if (resultado.rowCount === 0) {
      console.log(`No existe una tarea con ID ${id}. Nada fue eliminado.`);
      return;
    }

    console.log(
      `Tarea con ID ${id} eliminada. Filas afectadas: ${resultado.rowCount}.`
    );
  } catch (error) {
    console.error('Error al eliminar la tarea:', error.message);
  }
}

async function main() {
  try {
    await insertarTarea('Nueva Tarea', 'Descripción de la nueva tarea.');
    await actualizarTarea(
      1,
      'Aprender PostgreSQL',
      'Completar todos los ejercicios de la guía de base de datos.'
    );
    await eliminarTarea(2);
  } catch (error) {
    console.error('Error en la ejecución principal:', error.message);
  } finally {
    await pool.end();
    console.log('Conexión cerrada.');
  }
}

main();