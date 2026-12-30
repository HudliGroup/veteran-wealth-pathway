import {writeFile} from 'node:fs/promises';
await writeFile('dist/lead-config.js',"window.VWP_LEAD_MODE = 'netlify';\n");
