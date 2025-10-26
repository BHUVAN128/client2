const fs = require('fs');
const { execSync } = require('child_process');

function safeRun(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8' }).trim();
  } catch (e) {
    return `ERROR: ${e.message}`;
  }
}

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const hasYarnLock = fs.existsSync('yarn.lock');
const hasPackageLock = fs.existsSync('package-lock.json');

console.log('=== Project verification report ===');
console.log('cwd:', process.cwd());
console.log('node:', process.version);
console.log('npm:', safeRun('npm -v'));
console.log('yarn:', safeRun('yarn -v'));
console.log('\npackage.json -> name:', pkg.name);
console.log('version:', pkg.version);
console.log('main:', pkg.main);
console.log('scripts:');
Object.entries(pkg.scripts || {}).forEach(([k,v]) => console.log('  ', k, ':', v));
console.log('\ndependencies include expo?:', !!(pkg.dependencies && pkg.dependencies.expo));
console.log('has yarn.lock:', hasYarnLock);
console.log('has package-lock.json:', hasPackageLock);

console.log('\nTop-level dependencies count:', Object.keys(pkg.dependencies || {}).length);
console.log('Top-level devDependencies count:', Object.keys(pkg.devDependencies || {}).length);

console.log('\n=== End report ===');
