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
  console.log('Connected to database.');
});

   var sql = "select * from user";
   con.query(sql, function(err, results) {
    if (err) throw err;
    console.log(results.length)
            res.send(results.length+"");
  });
});

module.exports = router;


