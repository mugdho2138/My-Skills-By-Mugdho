// Starts n8n-MCP (stdio) with n8n keys read from the workspace .env, so keys never live in Claude config.
// Used by the project .mcp.json. Without keys it still starts, in docs-only mode.
// Never write to stdout here: stdout is the MCP channel.
import { spawn } from 'node:child_process';
import { loadEnv } from './lib.mjs';

loadEnv();
const env = { ...process.env, MCP_MODE: 'stdio', LOG_LEVEL: 'error', DISABLE_CONSOLE_OUTPUT: 'true' };
for (const k of ['N8N_API_URL', 'N8N_API_KEY', 'N8N_MCP_ACCESS_TOKEN']) if (!env[k]) delete env[k];

const child = spawn('npx', ['-y', `n8n-mcp@${process.env.N8N_MCP_VERSION || '2.94.3'}`], {
  stdio: 'inherit',
  env,
  shell: process.platform === 'win32',
});
child.on('exit', (code) => process.exit(code ?? 0));
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => child.kill(sig));
