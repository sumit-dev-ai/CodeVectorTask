import mysql from "mysql2/promise"
import { env } from "./env.js"

export const db = mysql.createPool({
  port :env.dbPort,  
  host: env.dbHost,
  user: env.dbUser,
  password: env.dbPassword,
  database: env.dbName,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export const testDbConnection = async () => {
    const connection = await db.getConnection()

    try {
        await connection.ping();
        console.log("Database is running succesfully on port ",env.dbPort)
    } finally{
        connection.release();
    }
}