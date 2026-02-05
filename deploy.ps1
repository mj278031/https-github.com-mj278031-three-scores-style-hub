# Quick Deployment Helper Script
# This helps you prepare your code for deployment

Write-Host "🚀 Preparing your code for deployment..." -ForegroundColor Green

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "📦 Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git initialized!" -ForegroundColor Green
}

# Add all files
Write-Host "📝 Adding files to Git..." -ForegroundColor Yellow
git add .

# Check if there are changes
$status = git status --porcelain
if ($status) {
    Write-Host "💾 Committing changes..." -ForegroundColor Yellow
    git commit -m "Ready for deployment"
    Write-Host "✅ Changes committed!" -ForegroundColor Green
} else {
    Write-Host "ℹ️  No changes to commit" -ForegroundColor Cyan
}

# Check if remote exists
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host ""
    Write-Host "⚠️  No GitHub remote found!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Go to https://github.com and create a new repository" -ForegroundColor White
    Write-Host "2. Copy the repository URL" -ForegroundColor White
    Write-Host "3. Run: git remote add origin YOUR_REPO_URL" -ForegroundColor White
    Write-Host "4. Run: git push -u origin main" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "✅ Remote repository: $remote" -ForegroundColor Green
    Write-Host ""
    Write-Host "Ready to push! Run:" -ForegroundColor Cyan
    Write-Host "  git push origin main" -ForegroundColor White
}

Write-Host ""
Write-Host "📖 Next: Follow SIMPLE_DEPLOY.md for deployment steps!" -ForegroundColor Green
