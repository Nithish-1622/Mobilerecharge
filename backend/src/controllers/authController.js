import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { client, verifySid } from '../config/twilio.js';

/**
 * Send OTP via Twilio Verify
 * POST /api/auth/send-otp
 * @param {string} mobile - 10 digit mobile number
 */
export const sendOtp = async (req, res) => {
  try {
    const { mobile } = req.body;

    // Validate mobile number
    if (!mobile || !/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mobile number. Please provide a 10-digit number.'
      });
    }

    // Send OTP using Twilio Verify API
    const verification = await client.verify.v2
      .services(verifySid)
      .verifications
      .create({
        to: `+91${mobile}`,
        channel: 'sms'
      });

    console.log(`✅ OTP sent to +91${mobile} - Status: ${verification.status}`);

    res.status(200).json({
      success: true,
      message: 'OTP sent successfully',
      status: verification.status
    });

  } catch (error) {
    console.error('❌ Send OTP Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to send OTP. Please try again.'
    });
  }
};

/**
 * Verify OTP via Twilio Verify
 * POST /api/auth/verify-otp
 * @param {string} mobile - 10 digit mobile number
 * @param {string} otp - 6 digit OTP code
 */
export const verifyOtp = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    // Validate inputs
    if (!mobile || !/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mobile number'
      });
    }

    if (!otp || !/^[0-9]{6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP. Please provide a 6-digit code.'
      });
    }

    // Verify OTP using Twilio Verify API
    const verificationCheck = await client.verify.v2
      .services(verifySid)
      .verificationChecks
      .create({
        to: `+91${mobile}`,
        code: otp
      });

    console.log(`🔍 OTP Verification for +91${mobile} - Status: ${verificationCheck.status}`);

    // Check if OTP is approved
    if (verificationCheck.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP. Please try again.'
      });
    }

    // OTP verified successfully - Create or get user
    let user = await User.findOne({ mobile });

    if (!user) {
      user = await User.create({ mobile });
      console.log(`✅ New user created: ${mobile}`);
    } else {
      console.log(`✅ Existing user logged in: ${mobile}`);
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user._id, 
        mobile: user.mobile 
      },
      process.env.JWT_SECRET || 'your-secret-key-change-this',
      { expiresIn: '30d' }
    );

    // Return success response matching frontend contract
    res.status(200).json({
      success: true,
      token,
      user: {
        mobile: user.mobile
      }
    });

  } catch (error) {
    console.error('❌ Verify OTP Error:', error.message);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to verify OTP. Please try again.'
    });
  }
};
