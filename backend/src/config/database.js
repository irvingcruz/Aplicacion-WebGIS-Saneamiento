const { Pool } = require('pg')
const pool = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: 'postgres123',
    database: 'demo',
    port: '5432'
})

pool.on('connect', () => {
    console.log("Base de datos PostgreSQL conectado")
})

module.exports = {
    query: (text, params) => pool.query(text, params)
}