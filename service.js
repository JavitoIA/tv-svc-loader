var fs = require('fs');
var probe = '/home/owner/share/tmp/sdk_tools/probe.js';
var svc = '/home/owner/share/tmp/sdk_tools/service.js';
var target = svc;
try { if (fs.statSync(probe)) target = probe; } catch(e) {}
try { delete require.cache[require.resolve(target)]; } catch(e) {}
require(target);
