#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createDoodleHootServer, SERVER_NAME, SERVER_VERSION } from './server.js';

const args = process.argv.slice(2);

if (args.includes('--version') || args.includes('-v')) {
  process.stdout.write(`${SERVER_NAME} ${SERVER_VERSION}\n`);
  process.exit(0);
}

if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(
    [
      `${SERVER_NAME} v${SERVER_VERSION}`,
      'MCP server to search 100+ free step-by-step kids drawing lessons (ages 4-12) in EN, ZH, JA, ES.',
      '',
      'Usage:',
      '  npx -y @doodlehoot/mcp',
      '',
      'Website: https://doodlehoot.com/en',
      'Repository: https://github.com/DoodleHoot/doodlehoot-mcp',
      '',
    ].join('\n'),
  );
  process.exit(0);
}

async function main() {
  const server = createDoodleHootServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  process.stderr.write(`Fatal error starting ${SERVER_NAME}: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
