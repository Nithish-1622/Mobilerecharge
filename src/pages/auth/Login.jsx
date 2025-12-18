import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Smartphone, ArrowRight } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import { sendOtp } from '../../services/api';

const Login = () => {
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSendOTP = async () => {
    if (mobile.length !== 10) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await sendOtp(mobile);
      if (response.success) {
        navigate('/otp', { state: { mobile } });
      }
    } catch (err) {
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 bg-gradient-neon rounded-full flex items-center justify-center">
              <Smartphone className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold gradient-text mb-2">RechargeX</h1>
          <p className="text-gray-400">Your Digital Recharge Partner</p>
        </div>

        <Card glow>
          <h2 className="text-2xl font-bold text-white mb-6">Login</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  maxLength="10"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, ''));
                    setError('');
                  }}
                  placeholder="Enter 10 digit mobile number"
                  className="input-field pl-12"
                  disabled={loading}
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  +91
                </div>
              </div>
            </div>

            <Button
              fullWidth
              onClick={handleSendOTP}
              disabled={mobile.length !== 10 || loading}
              icon={loading ? null : ArrowRight}
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </Button>

            <p className="text-xs text-gray-400 text-center">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Powered by cutting-edge technology
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
