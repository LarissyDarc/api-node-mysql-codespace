const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost3006',
    user: 'root',
    password: '2409',
    database: 'clinica_estetica'
});

module.exports = connection;