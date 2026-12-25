const mongoose = require("mongoose");

const resetPasswordSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    otpHash: {
        type: String,
        required: true
    },

    expiresAt: {
        type: Date,
        required: true
    },

    verified: {
        type: Boolean,
        default: false
    },

    attempts: {
        type: Number,
        default: 0
    },

    resetTokenHash: {
        type: String,
        default: null
    },

    resetTokenExpiresAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

resetPasswordSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

module.exports = mongoose.model(
    "ResetPassword",
    resetPasswordSchema
);