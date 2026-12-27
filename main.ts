const fs = require('fs');
const data = fs.readFileSync(process.argv[2], 'utf8');
const out = [];
for (const line of data.split('\n')) {
  if (!line.trim()) continue;
  try {
    const obj = JSON.parse(line);
    if (obj !== null && typeof obj === 'object' && !Array.isArray(obj)) out.push(line);
  } catch {}
}
process.stdout.write(out.join('\n') + (out.length ? '\n' : ''));
