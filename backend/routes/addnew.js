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

        var sql = "INSERT INTO user (name, designation, phone, address) VALUES (?, ?, ?, ?)";
        con.query(sql, [req.query.name, req.query.designation, req.query.phone, req.query.address], function (err, result) {
            if (err) throw err;
            res.send("Record added sucessfully" );
        });
    });
});

module.exports = router;
