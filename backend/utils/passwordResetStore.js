/**
 * In-memory store for password reset codes.
 * Codes expire after 10 minutes.
 * In production, consider using a database table.
 */

const resetCodes = new Map();

const CODE_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes

export const PasswordResetStore = {
  /**
   * Store a reset code for a given email
   */
  set(email, code) {
    resetCodes.set(email.toLowerCase(), {
      code,
      expiresAt: Date.now() + CODE_EXPIRY_MS
    });
  },

  /**
   * Verify a code for a given email
   * @returns {boolean} true if code is valid and not expired
   */
  verify(email, code) {
    const entry = resetCodes.get(email.toLowerCase());
    if (!entry) return false;
    if (Date.now() > entry.expiresAt) {
      resetCodes.delete(email.toLowerCase());
      return false;
    }
    return entry.code === code;
  },

  /**
   * Remove a code after successful reset
   */
  remove(email) {
    resetCodes.delete(email.toLowerCase());
  }
};