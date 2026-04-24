const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost3007',
    user: 'root',
    password: 'senac',
    database: 'clinica_estetica'
});

module.exports = connection;