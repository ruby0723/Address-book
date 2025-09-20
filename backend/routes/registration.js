var express= require ('express');
var mysql=require('mysql2');
var router = express.Router();

router.get('/',function(req,res){

    var con =mysql.createConnection({
        host:'localhost',
        user:'root',
        password:'12345678',
        database:'address_book'
    });

    con.connect(function (err) {
        if (err) throw err;

        var sql = "INSERT INTO registration (name, username, email, password, confirmpassword) VALUES (?, ?, ?, ?, ?)";
        con.query(sql, [req.query.name, req.query.username, req.query.email, req.query.password, req.query.confirmpassword], function (err, result) {
            if (err) throw err;
            res.send("Number of records inserted: " + result.affectedRows);
        });
    });
});

module.exports = router;
