var p = '/home/owner/share/tmp/sdk_tools/service.js';
try { delete require.cache[require.resolve(p)]; } catch(e) {}
require(p);
