const express = require('express');
const router = express.Router();
const Report = require('../models/report');
const { isLoggedIn } = require('../middleware');
const wrapAsync = require('../utils/wrapAsync');

router.post('/:targetType/:targetId', isLoggedIn, wrapAsync(async (req, res) => {
    const { targetType, targetId } = req.params;
    const { reason, description } = req.body;

    const newReport = new Report({
        reportedBy: req.user._id,
        targetId,
        targetType,
        reason,
        description
    });

    await newReport.save();

    req.flash("success", "Report submitted. Admin will review it shortly.");

    // --- YE LINE CHANGE KAREIN ---
    // Browser ko wapas pichle page par bhejne ka safe tareeka:
    const redirectUrl = req.get('Referer') || '/pyq';
    res.redirect(redirectUrl);
    // -----------------------------
}));

module.exports = router;