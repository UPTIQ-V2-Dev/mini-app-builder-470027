const { execSync } = require('child_process');
const fs = require('fs');

console.log('Setting up project using npm as fallback...');

try {
  // Remove pnpm-lock.yaml to avoid conflicts
  if (fs.existsSync('pnpm-lock.yaml')) {
    fs.unlinkSync('pnpm-lock.yaml');
    console.log('✅ Removed pnpm-lock.yaml');
  }

  // Use npm install
  console.log('📦 Installing dependencies with npm...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed');

  // Build project
  console.log('🏗️ Building project...');
  execSync('npm run build', { stdio: 'inherit' });
  console.log('🎉 Project built successfully!');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  
  console.log('\n🛠️ Try these manual commands:');
  console.log('rm pnpm-lock.yaml');
  console.log('npm install');
  console.log('npm run build');
}