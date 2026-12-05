// OTP utility (mock implementation — replace with real SMS provider)
const { supabase } = require('../config/supabase');

const configuredExpiryMinutes = Number(process.env.OTP_EXPIRY_MINUTES);
const expiryMinutes = Number.isFinite(configuredExpiryMinutes) && configuredExpiryMinutes > 0
  ? configuredExpiryMinutes
  : 5;

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTP = async (mobile, otp) => {
  // Mock: Log to console. Replace with Twilio/MSG91 in production
  console.log(`📱 OTP for ${mobile}: ${otp}`);
  const { error } = await supabase
    .from('otp_verifications')
    .upsert({
      mobile,
      otp,
      expires_at: new Date(Date.now() + expiryMinutes * 60 * 1000).toISOString(),
    }, { onConflict: 'mobile' });

  if (error) throw error;
  return true;
};

const verifyOTP = async (mobile, otp) => {
  const { data: stored, error } = await supabase
    .from('otp_verifications')
    .select('otp, expires_at')
    .eq('mobile', mobile)
    .maybeSingle();

  if (error) throw error;
  if (!stored) return false;

  if (Date.now() >= new Date(stored.expires_at).getTime()) {
    const { error: deleteError } = await supabase
      .from('otp_verifications')
      .delete()
      .eq('mobile', mobile)
      .eq('expires_at', stored.expires_at);

    if (deleteError) throw deleteError;
    return false;
  }

  if (stored.otp !== otp) return false;

  const { data: consumed, error: consumeError } = await supabase
    .from('otp_verifications')
    .delete()
    .eq('mobile', mobile)
    .eq('otp', stored.otp)
    .eq('expires_at', stored.expires_at)
    .select('mobile')
    .maybeSingle();

  if (consumeError) throw consumeError;
  return Boolean(consumed);
};

module.exports = { generateOTP, sendOTP, verifyOTP };
