const fs = require('fs');

const name = fs.readdirSync('/input')[0];
const lines = fs.readFileSync('/input/' + name, 'utf8').split('\n');
const t = Number(lines[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const s = lines[k];
  let enc = '';
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    enc += (j - i) + s[i];
    i = j;
  }
  out.push(enc);
}
fs.writeFileSync('/output/' + name.replace('.in', '.out'), out.join('\n') + '\n');
