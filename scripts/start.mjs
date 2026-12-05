import { spawn } from 'node:child_process';
import path from 'node:path';

const port = process.env.PORT || '5174';
const nextBin = path.resolve('node_modules', 'next', 'dist', 'bin', 'next');

const child = spawn(process.execPath, [nextBin, 'start', '-H', '0.0.0.0', '-p', port], {
  stdio: 'inherit',
});

child.on('exit', (code) => process.exit(code ?? 0));
