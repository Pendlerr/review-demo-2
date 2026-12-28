'use strict';

const loadUserConfig = require('./loadUserConfig');

const path = process.argv[2] || '';
const config = loadUserConfig(path);

console.log(`已加载配置项数量: ${Object.keys(config).length}`);
