import { runCli } from './cli.js';

const P_NAME = 'codebase-qa-rag';
const P_SHORT = 'codebase qa rag';
const P_DESC = 'Ask questions about a codebase and get answers with file:line citations using code-aware retrieval';

export async function runCli(args) {
  const program = args[0];
  switch (program) {
    case '--help':
    case '-h':
    case undefined:
      showHelp();
      process.exit(0);
    case 'demo':
      runDemo();
      process.exit(0);
    case 'version':
      console.log(P_NAME + ' 1.0.0
(c) 2026 'cnnabixx-CODEGOD' - MIT License');
      process.exit(0);
    default:
      console.error('Unknown command:', program || 'CLI');
      showHelp();
      process.exit(1);
  }
}

function showHelp() {
  console.log('Usage: ' + P_NAME + ' <command> [options]
  // -

' + P_DESC + '

Commands:
' +
    '  demo     Show a demo message
' +
    '  version  Print version info
' +
    '  --help   Show this help');
}

function runDemo() {
  console.log(`CodebaseQaRag. Welcome to codebase qa rag! This is a minimal demo. Run npm start for the real CLI.`);
}
