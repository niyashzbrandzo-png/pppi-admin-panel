import { spawn } from 'node:child_process';
import path from 'node:path';

function resolvePort() {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if ((args[i] === '--port' || args[i] === '-p') && args[i + 1]) {
      return args[i + 1];
    }
    if (args[i].startsWith('--port=')) {
      return args[i].split('=')[1];
    }
  }
  return process.env.PORT || '5174';
}

const port = resolvePort();
const nextBin = path.resolve('node_modules', 'next', 'dist', 'bin', 'next');

const child = spawn(process.execPath, [nextBin, 'start', '-H', '0.0.0.0', '-p', port], {
  stdio: 'inherit',
});

child.on('exit', (code) => process.exit(code ?? 0));
