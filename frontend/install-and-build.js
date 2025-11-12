#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Setting up project...');

try {
  // First try to install pnpm via npm
  console.log('Installing pnpm via npm...');
  execSync('npm install -g pnpm', { stdio: 'inherit' });
  
  // Check if pnpm is available
  execSync('pnpm --version', { stdio: 'inherit' });
  
  // Install dependencies
  console.log('Installing dependencies with pnpm...');
  execSync('pnpm install', { stdio: 'inherit' });
  
  // Build the project
  console.log('Building project...');
  execSync('pnpm run build', { stdio: 'inherit' });
  
  console.log('✅ Project built successfully!');
} catch (error) {
  console.log('❌ pnpm failed, trying with npm...');
  
  try {
    // Remove pnpm-lock.yaml to avoid conflicts
    if (fs.existsSync('pnpm-lock.yaml')) {
      fs.unlinkSync('pnpm-lock.yaml');
      console.log('Removed pnpm-lock.yaml');
    }
    
    // Install with npm
    console.log('Installing dependencies with npm...');
    execSync('npm install', { stdio: 'inherit' });
    
    // Build with npm
    console.log('Building project with npm...');
    execSync('npm run build', { stdio: 'inherit' });
    
    console.log('✅ Project built successfully with npm!');
  } catch (npmError) {
    console.error('❌ Both pnpm and npm failed:', npmError.message);
    process.exit(1);
  }
}