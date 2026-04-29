const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
  const filePath = path.join(process.cwd(), 'vtu-skip.ps1');
  const content = fs.readFileSync(filePath, 'utf8');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send(content);
};