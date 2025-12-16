const isAuthenticated = (session) => Boolean(session?.userId);

const requireAuthentication = (req, res, next) => {
  const { session } = req;

  if (isAuthenticated(session)) {
    return next();
  }

  return res.redirect('/login');
};

module.exports = {
  isAuthenticated,
  requireAuthentication,
};