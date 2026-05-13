Write-Host "Setting up project..."

if (-Not (Test-Path ".env")) {
  Copy-Item ".env.example" ".env"
  Write-Host "Created .env from .env.example"
} else {
  Write-Host ".env already exists"
}

npm install
npm run validate:env
npm run typecheck
npm run test

Write-Host "Setup completed."
