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

    con.connect(function(err) {
        if (err) throw err;

        var sql = "DELETE FROM user WHERE name = ?";
        con.query(sql, [req.query.name], function(err, result) {
            if (err) throw err;
            console.log(sql);
            console.log(result);
            console.log(req.query.name);

            res.send("Record deleted successfully");
        });
    });
});

module.exports = router;
