export default async function handler(req, res) {
  const { token } = req.query;
  globalThis.securebox = globalThis.securebox || {};

  if (!token || !globalThis.securebox[token]) {
    return res.status(404).json({ error: 'missing or invalid token' });
  }

  return res.json(globalThis.securebox[token]);
}
