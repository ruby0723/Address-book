var express = require('express');
var mysql = require('mysql2');
var router = express.Router();

router.get('/', function(req, res) {
    var con = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '12345678',
        database: 'address_book'
    });

    con.connect(function (err) {
        if (err) throw err;

        var { username, password } = req.query;
        var sql = "SELECT * FROM registration WHERE username = ? AND password = ?";

        con.query(sql, [username, password], function (err, results) {
            if (err) throw err;

            if (results.length > 0) {
                res.send('{"valid":"true"}');
            } else {
                res.send('{"valid":"false"}');
            }
        });
    });
});

module.exports = router;
