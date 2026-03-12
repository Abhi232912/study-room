const db = require("../config/db");

exports.sendRequest = (req, res) => {

  const { sender_id, receiver_id } = req.body;

  const sql =
    "INSERT INTO connection_requests (sender_id, receiver_id) VALUES (?,?)";

  db.query(sql, [sender_id, receiver_id], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({ success: false });
    }

    res.json({
      success: true,
      message: "Request sent"
    });

  });

};

exports.getRequests = (req, res) => {

  const userId = req.params.userId;

  const sql = `
  SELECT cr.id, s.name, s.course
  FROM connection_requests cr
  JOIN students s ON cr.sender_id = s.id
  WHERE cr.receiver_id = ? AND cr.status = 'pending'
  `;

  db.query(sql, [userId], (err, result) => {

    if (err) {
      console.log(err);
      return res.json([]);
    }

    res.json(result);

  });

};

exports.acceptRequest = (req, res) => {

  const requestId = req.params.id;

  const sql =
  "UPDATE connection_requests SET status='accepted' WHERE id=?";

  db.query(sql, [requestId], (err) => {

    if (err) {
      console.log(err);
      return res.json({ success:false });
    }

    res.json({ success:true });

  });

};

exports.rejectRequest = (req, res) => {

  const requestId = req.params.id;

  const sql =
  "UPDATE connection_requests SET status='rejected' WHERE id=?";

  db.query(sql, [requestId], (err) => {

    if (err) {
      console.log(err);
      return res.json({ success:false });
    }

    res.json({ success:true });

  });

};

exports.getConnections = (req, res) => {

  const userId = req.params.userId;

  const sql = `
  SELECT s.id, s.name, s.course
  FROM connection_requests cr
  JOIN students s
  ON (s.id = cr.sender_id OR s.id = cr.receiver_id)
  WHERE (cr.sender_id = ? OR cr.receiver_id = ?)
  AND cr.status = 'accepted'
  AND s.id != ?
  `;

  db.query(sql, [userId, userId, userId], (err, result) => {

    if (err) {
      console.log(err);
      return res.json([]);
    }

    res.json(result);

  });

};