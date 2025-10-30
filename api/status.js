export default async function handler(req, res) {
  const { token } = req.query;
  globalThis.securebox = globalThis.securebox || {};

  if (!globalThis.securebox[token])
    return res.status(404).json({ error: "Token not found" });

  return res.status(200).json(globalThis.securebox[token]);
}
