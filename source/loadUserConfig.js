'use strict';

const fs = require('fs');

function loadUserConfig(path) {
  try {
    const parsed = JSON.parse(fs.readFileSync(path, 'utf8'));
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    return parsed;
  } catch {
    return {};
  }
}

module.exports = loadUserConfig;
