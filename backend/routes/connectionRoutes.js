const express = require("express");
const router = express.Router();

const { sendRequest,
  getRequests,
  acceptRequest,
  rejectRequest,getConnections } = require("../controllers/connectionController");

router.post("/connect", sendRequest);

router.get("/requests/:userId", getRequests);
router.get("/connections/:userId", getConnections);
router.post("/accept/:id", acceptRequest);

router.post("/reject/:id", rejectRequest);

module.exports = router;