import { user } from "../../models/user.models.js";
import JWT from "jsonwebtoken";
import bcrypt from 'bcryptjs';
import { asyncHelper } from "../../utils/utils.asyncHandler.js";
import { sendResponce } from "../../utils/utils.responce.js";
//-------------------------------------------------------------------------------
//Refresh token controller
async function refreshApi(req, res) {

    //get cookies clint
    const refreshTokenCookie = req.cookies.refreshToken;

    if (!refreshTokenCookie) {
        return sendResponce(res,
            401,
            false,
            "Plesae login");
    };
    //verify refresh token 
    let decode;
    try {
        decode = JWT.verify(refreshTokenCookie, process.env.REFRESH_SECRET);
    } catch (error) {
        return sendResponce(res, 401, false, "Invalid or expired refresh token, please login again");
    }

    //find user id
    req.userId = decode.userId;
    //get user id
    const userId = req.userId;
    //find user id and token
    const userData = await user.findById(userId)
    //check user and token
    if (!userData || !userData.refreshToken) {
        return sendResponce(
            res,
            401,
            false,
            "Authentication faile");
    };
    // compare token 
    const isMatch = await bcrypt.compare(refreshTokenCookie, userData.refreshToken);
    //check token match
    if (!isMatch) {
        return sendResponce(
            res,
            401,
            false,
            "Session expired, Please login again");
    };
    //Genrate new access token 
    const newAccessToken = JWT.sign(
        {
            userId: userData._id,
            role: userData.role
        },
        process.env.ASSCESS_SECRET,
        { expiresIn: "15m" }
    );
    //Refresh token ratation  new token genrate
    const newRefreshToken = JWT.sign(
        {
            userId: userData._id,
            role: userData.role
        },
        process.env.REFRESH_SECRET,
        { expiresIn: "15d" }
    );
    //convert new refresh token in hash
    const newRefreshTokenHash = await bcrypt.hash(newRefreshToken, 10);

    //------------------------------------------
    //filter upade  in db new token
    const filter = { _id: userId };
    const upadeObj = { $set: { refreshToken: newRefreshTokenHash } };
    //upate
    const refreshTokenUpade = await user.updateOne(filter, upadeObj);
    if (refreshTokenUpade.modifiedCount === 0) {
        return sendResponce(res, 500, false, "Failed to update session, please try again");
    }
    //------------------------------------------------

    //set cookie
    res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "none"
    }).json({
        success: true,
        accessToken: newAccessToken,
        message: 'token refreshed successfully'

    })

}

export const refreshTokenApi = asyncHelper(refreshApi);