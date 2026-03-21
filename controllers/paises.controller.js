import { pool } from "../config/dataBase.js";
import Cursor from "pg-cursor";


const registrarAccion = async (client, nombre, accion) => {
  await client.query(
    `INSERT INTO paises_data_web(nombre_pais, accion)
     VALUES($1, $2)
     ON CONFLICT (nombre_pais)
     DO UPDATE SET accion = EXCLUDED.accion`,
    [nombre, accion]
  );
};

/* -------------- GET CON CURSOR ------------- */
export const getPaises = async (req, res) => {
  const client = await pool.connect();

  try {
    const limit = parseInt(req.query.limit) || 5;

    const query = `
      SELECT 
        p.nombre,
        p.continente,
        p.poblacion,
        pib.pib_2019,
        pib.pib_2020
      FROM paises p
      JOIN paises_pib pib ON p.nombre = pib.nombre
    `;

    const cursor = client.query(new Cursor(query));

    cursor.read(limit, (err, rows) => {
      cursor.close(() => client.release()); // cerrar cursor y liberar cliente

      if (err) {
        console.error("ERROR GET:", err);
        return res.status(500).json({ error: err.message });
      }

      res.json(rows);
    });

  } catch (error) {
    client.release();
    console.error("ERROR GENERAL GET:", error);
    res.status(500).json({ error: error.message });
  }
};

/* ---------- POST --------- */
export const createPais = async (req, res) => {
  const client = await pool.connect();

  try {
    const { nombre, continente, poblacion, pib_2019, pib_2020 } = req.body;

    // Validación básica
    if (!nombre || !continente || isNaN(poblacion) || isNaN(pib_2019) || isNaN(pib_2020)) {
      client.release();
      return res.status(400).json({ error: "Datos incompletos o inválidos" });
    }

    await client.query("BEGIN");

    // insertar en paises
    await client.query(
      `INSERT INTO paises(nombre, continente, poblacion)
       VALUES($1,$2,$3)`,
      [nombre, continente, poblacion]
    );

    // insertar en paises_pib
    await client.query(
      `INSERT INTO paises_pib(nombre, pib_2019, pib_2020)
       VALUES($1,$2,$3)`,
      [nombre, pib_2019, pib_2020]
    );
    // registrar acción 1 = agregado
    await registrarAccion(client, nombre, 1);
    await client.query("COMMIT");
    res.json({ message: "País creado correctamente" });

  } catch (error) {
    await client.query("ROLLBACK");
    console.error("ERROR POST:", error);
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
};
/* ------- DELETE ------- */
export const deletePais = async (req, res) => {
  const client = await pool.connect();

  try {
    const { nombre } = req.params;
    if (!nombre) {
      client.release();
      return res.status(400).json({ error: "Debe especificar un país" });
    }

    await client.query("BEGIN");
    // verificar existencia
    const result = await client.query(
      "SELECT nombre FROM paises WHERE nombre=$1",
      [nombre]
    );

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      client.release();
      return res.status(404).json({ error: "País no encontrado" });
    }
    // eliminar de paises_pib y paises
    await client.query("DELETE FROM paises_pib WHERE nombre=$1", [nombre]);
    await client.query("DELETE FROM paises WHERE nombre=$1", [nombre]);
    await registrarAccion(client, nombre, 0);     // registrar acción 0 = eliminado
    await client.query("COMMIT");
    res.json({ message: "País eliminado correctamente" });

  } catch (error) {
    await client.query("ROLLBACK");
    console.error("ERROR DELETE:", error);
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
};