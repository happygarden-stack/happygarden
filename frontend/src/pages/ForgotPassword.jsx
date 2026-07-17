import { useState } from "react";
import { Link } from "react-router-dom";
import { apiClient } from "../utils/api";
import logo from "../assets/image_a9e5cd.jpg";

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1=email, 2=code+new password
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await apiClient.requestPasswordReset(email);
      setSuccess("If this email is registered, a 6-digit reset code has been sent.");
      setStep(2);
    } catch (err) {
      setError(err.message || "Failed to send reset code");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      await apiClient.completePasswordReset(email, code, newPassword);
      setSuccess("Password reset successful! You can now login with your new password.");
      setStep(3);
    } catch (err) {
      setError(err.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-black/60 backdrop-blur-xl border border-gold/20 rounded-3xl p-10 shadow-[0_0_40px_rgba(212,175,55,0.15)]">
        <img
          src={logo}
          alt="Happy Garden Logo"
          className="w-24 h-24 rounded-full mx-auto border border-gold/40 shadow-[0_0_25px_rgba(212,175,55,0.4)]"
        />

        <h1 className="text-center text-3xl text-gold font-serif mt-6 tracking-widest">
          {step === 1 ? "Forgot Password" : step === 2 ? "Reset Password" : "Done!"}
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          {step === 1
            ? "Enter your email to receive a reset code"
            : step === 2
            ? "Check your email for the 6-digit code"
            : "Your password has been updated"}
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-center text-red-400 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-lg bg-green-500/10 border border-green-500/30 p-3 text-center text-green-400 text-sm">
            {success}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleSendCode} className="space-y-5">
            <input
              type="email"
              placeholder="Your Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-full px-6 py-3 text-white outline-none focus:border-gold transition"
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gold text-black rounded-full py-3 uppercase tracking-widest font-semibold hover:bg-yellow-400 transition shadow-[0_0_20px_rgba(212,175,55,0.4)] ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Sending..." : "Send Reset Code"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword} className="space-y-5">
            <input
              type="text"
              placeholder="6-digit code from email"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              maxLength={6}
              className="w-full bg-black/40 border border-gray-700 rounded-full px-6 py-3 text-white outline-none focus:border-gold transition text-center text-2xl tracking-[8px]"
            />

            <input
              type="password"
              placeholder="New password (min 6 characters)"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-full px-6 py-3 text-white outline-none focus:border-gold transition"
            />

            <input
              type="password"
              placeholder="Confirm new password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-full px-6 py-3 text-white outline-none focus:border-gold transition"
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gold text-black rounded-full py-3 uppercase tracking-widest font-semibold hover:bg-yellow-400 transition shadow-[0_0_20px_rgba(212,175,55,0.4)] ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="text-center">
            <Link
              to="/login"
              className="inline-block bg-gold text-black rounded-full px-8 py-3 uppercase tracking-widest font-semibold hover:bg-yellow-400 transition shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              Go to Login
            </Link>
          </div>
        )}

        <div className="mt-6 text-center text-gray-400">
          <p>
            Remember your password?
            <Link to="/login" className="text-gold ml-2 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}