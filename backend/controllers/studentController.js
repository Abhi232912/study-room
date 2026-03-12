const db = require("../config/db");

exports.getStudents = (req, res) => {

  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.json({
        success:false,
        message:"Database error"
      });
    }

    res.json({
      success:true,
      students: result
    });

  });

};