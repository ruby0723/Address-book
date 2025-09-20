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

 
        var sql = "SELECT * FROM user";

        con.query(sql, function (err, results) {
            if (err) throw err;

            res.send(results);
        });
    });
});

module.exports = router;
