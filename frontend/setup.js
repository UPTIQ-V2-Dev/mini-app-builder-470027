const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing pnpm ENOENT error and setting up project...');

function runCommand(command, description) {
  console.log(`\n📦 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit', cwd: __dirname });
    return true;
  } catch (error) {
    console.error(`❌ Failed: ${error.message}`);
    return false;
  }
}

// Method 1: Try to install pnpm globally
console.log('\n🔄 Method 1: Installing pnpm globally...');
if (runCommand('npm install -g pnpm', 'Installing pnpm via npm')) {
  console.log('✅ pnpm installed successfully');
  
  // Check pnpm version
  if (runCommand('pnpm --version', 'Checking pnpm version')) {
    console.log('✅ pnpm is working');
    
    // Install dependencies with pnpm
    if (runCommand('pnpm install', 'Installing dependencies with pnpm')) {
      console.log('✅ Dependencies installed with pnpm');
      
      // Build with pnpm
      if (runCommand('pnpm run build', 'Building project with pnpm')) {
        console.log('🎉 Project built successfully with pnpm!');
        process.exit(0);
      }
    }
  }
}

console.log('\n🔄 Method 2: Fallback to npm...');

// Method 2: Remove pnpm-lock.yaml and use npm
try {
  if (fs.existsSync('pnpm-lock.yaml')) {
    fs.unlinkSync('pnpm-lock.yaml');
    console.log('✅ Removed pnpm-lock.yaml');
  }
} catch (error) {
  console.log('⚠️  Could not remove pnpm-lock.yaml:', error.message);
}

// Install with npm
if (runCommand('npm install', 'Installing dependencies with npm')) {
  console.log('✅ Dependencies installed with npm');
  
  // Build with npm
  if (runCommand('npm run build', 'Building project with npm')) {
    console.log('🎉 Project built successfully with npm!');
    process.exit(0);
  }
}

console.error('❌ Both pnpm and npm methods failed. Please check the error messages above.');
console.log('\n📋 Manual steps to try:');
console.log('1. npm install -g pnpm');
console.log('2. pnpm install');  
console.log('3. pnpm run build');
console.log('\nOR');
console.log('1. rm pnpm-lock.yaml');
console.log('2. npm install');
console.log('3. npm run build');

process.exit(1);