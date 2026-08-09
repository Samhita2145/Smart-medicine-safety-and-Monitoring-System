const { readJson } = require('../utils/fileHandler');

function login(req, res) {
  const { username, password } = req.body;
  const users = readJson('users.json', []);
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ ok: false, message: 'Invalid credentials' });
  // In a real app return JWT — here we return user info and a simple token (not secure)
  return res.json({ ok: true, user: { id: user.id, username: user.username, role: user.role }, token: 'demo-token' });
}

module.exports = { login };
