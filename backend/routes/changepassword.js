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

        var { oldPassword, newPassword } = req.query;
        var sql = "SELECT * FROM user WHERE password = ?";
        con.query(sql, [oldPassword], function(err, result) {
            if (err) throw err;

            if (result.length > 0) {
                var updateSql = "UPDATE user SET password = ? WHERE name = ?";
                con.query(updateSql, [newPassword, oldPassword], function(err, result) {
                    if (err) throw err;
                    console.log(sql);
                    console.log(result);
                    console.log(req.query);

                    res.send("Password updated successfully");
                });
            } else {
                res.send("Old password is incorrect");
            }
        });
    });
});

module.exports = router;