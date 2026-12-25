const express = require('express');
const router = express.Router();

const CreateController = require("../controllers/createController");
const ReadController = require("../controllers/readController");
const ResetController = require("../controllers/resetController");
const ForgotController = require("../controllers/forgotController");
const VerifyController = require("../controllers/verifyController");

const rateLimit = require("express-rate-limit");

// login & SignUp routes

router.post("/signup", CreateController.create);

router.post("/login", ReadController.login);


// Forgot , Verify and Reset routes

router.post(
    "/forgot-password",
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 5
    }),
    ForgotController.forgotPassword
);

router.post(
    "/verify-otp",
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 10
    }),
    VerifyController.verifyOTP
);

router.put(
    "/reset-password",
    ResetController.resetPassword
);

module.exports = router;