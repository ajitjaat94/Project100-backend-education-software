import { user } from "../../models/user.models.js";
import { asyncHelper } from "../../utils/utils.asyncHandler.js";
import { sendResponce } from "../../utils/utils.responce.js";

//--------------------------------------------------------------------------
// Frontend URL - change here if domain changes
const FRONTEND_URL = process.env.FRONTEND_URL || "https://education.ajitonix.com";

//--------------------------------------------------------------------------
// Verify email controller
async function verificationEmailApi(req, res) {
    const verifyToken = req.query.token;

    if (!verifyToken) {
        return sendResponce(res, 400, false, "verification token is required");
    }

    const verify = await user.findOne({ verifyToken });
    if (!verify) {
        return sendResponce(res, 404, false, "invalid verification token");
    }

    verify.isVerified = true;
    verify.verifyToken = null;
    await verify.save();

    return res.send(getVerifiedSuccessPage(FRONTEND_URL));
}

export const verificationEmail = asyncHelper(verificationEmailApi);

//--------------------------------------------------------------------------
// HTML template for the "email verified" success page
function getVerifiedSuccessPage(frontendUrl) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <title>Email Verified</title>
        <style>
            *{
                margin:0;
                padding:0;
                box-sizing:border-box;
                font-family:Arial, Helvetica, sans-serif;
            }

            body{
                display:flex;
                justify-content:center;
                align-items:center;
                height:100vh;
                background:#f4f7fb;
            }

            .card{
                width:420px;
                background:#fff;
                padding:35px;
                border-radius:12px;
                text-align:center;
                box-shadow:0 5px 20px rgba(0,0,0,.15);
            }

            .icon{
                font-size:60px;
                color:#22c55e;
                margin-bottom:15px;
            }

            h2{
                margin-bottom:10px;
                color:#222;
            }

            p{
                color:#555;
                margin-bottom:25px;
                line-height:1.6;
            }

            a{
                display:inline-block;
                padding:12px 25px;
                background:#2563eb;
                color:white;
                text-decoration:none;
                border-radius:8px;
                font-weight:bold;
            }

            a:hover{
                background:#1d4ed8;
            }

            .note{
                margin-top:20px;
                font-size:14px;
                color:#777;
            }
        </style>

        <script>
            setTimeout(() => {
                window.location.href = "${frontendUrl}/login";
            }, 5000);
        </script>

        </head>

        <body>

        <div class="card">

            <div class="icon">✅</div>
            <h2>Email Verified Successfully</h2>
            <p>
                Your account has been verified successfully.
                You can now login and continue using Project100.
            </p>
            <a href="${frontendUrl}/login">
                Go To Login
            </a>

            <div class="note">
                Redirecting automatically in 5 seconds...
            </div>

        </div>

        </body>
        </html>
    `;
}