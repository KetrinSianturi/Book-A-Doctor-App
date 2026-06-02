const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  getAllUsersControllers,
  getAllDoctorsControllers,
  getStatusApproveController,
  getStatusRejectController,
  displayAllAppointmentController,
  deleteDoctorController,
  deleteUserController,
  deleteAppointmentController
} = require("../controllers/adminC");

const router = express.Router();

router.get("/getallusers", authMiddleware, getAllUsersControllers);

router.get("/getalldoctors", authMiddleware, getAllDoctorsControllers);

router.post("/getapprove", authMiddleware, getStatusApproveController);

router.post("/getreject", authMiddleware, getStatusRejectController);

router.get('/getallAppointmentsAdmin', authMiddleware, displayAllAppointmentController)

router.delete('/deleteDoctor/:doctorId', authMiddleware, deleteDoctorController)

router.delete('/appointment/:appointmentId', authMiddleware, deleteAppointmentController)

router.delete('/deleteUser/:userId', authMiddleware, deleteUserController)

module.exports = router;
