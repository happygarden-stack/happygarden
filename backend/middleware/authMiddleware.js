import { supabase, supabaseAdmin } from '../config/supabase.js';

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7)
      : authHeader;

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    let profile = null;
    try {
      const { data: profData } = await supabaseAdmin
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle();

      profile = profData;
    } catch (err) {
      console.warn('Profile lookup warning in verifyToken:', err.message);
    }

    const userRole = profile?.role || data.user.user_metadata?.role || 'admin';

    req.user = {
      ...data.user,
      ...(profile || {}),
      role: userRole
    };

    next();
  } catch (err) {
    console.error('verifyToken error:', err.message || err);
    return res.status(401).json({ error: 'Authentication failed' });
  }
};

export const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ error: "Forbidden: You don't have permission" });
  }

  next();
};
