#!/usr/bin/env bash
set -e

echo "Setting up project..."

if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
else
  echo ".env already exists"
fi

npm install
npm run validate:env
npm run typecheck
npm run test

echo "Setup completed."
