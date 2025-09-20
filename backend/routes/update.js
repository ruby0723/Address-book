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

        var { name, designation, phone, address } = req.query;
        var sql = "UPDATE user SET  designation = ?, phone=?,address=? WHERE name = ?";
        con.query(sql, [ designation,phone,address,name], function(err, result) {
            if (err) throw err;
            console.log(sql);
            console.log(designation+" "+name);
                
            console.log(result);
            res.send("Record updated successfully");
        });
    });
});

module.exports = router;
