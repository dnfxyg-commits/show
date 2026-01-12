# Deploy to GitHub Script
# Usage: Run this script in PowerShell

Write-Host "=== Deploy to GitHub Script ===" -ForegroundColor Green
Write-Host ""

# Check if Git is available
Write-Host "Checking if Git is available..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "Git version: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "Error: Cannot find Git command. Please make sure Git is installed and in PATH." -ForegroundColor Red
    Write-Host "Please restart PowerShell or Command Prompt and try again." -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Step 1: Check if Git repository is initialized
Write-Host "Step 1: Checking Git repository status..." -ForegroundColor Yellow
if (Test-Path .git) {
    Write-Host "Git repository already initialized" -ForegroundColor Green
} else {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "Git repository initialized" -ForegroundColor Green
}

Write-Host ""

# Step 2: Check Git configuration
Write-Host "Step 2: Checking Git user configuration..." -ForegroundColor Yellow
$userName = git config user.name
$userEmail = git config user.email

if (-not $userName -or -not $userEmail) {
    Write-Host "Warning: Git user information not configured" -ForegroundColor Yellow
    Write-Host "Please run the following commands to configure (optional, recommended for first use):" -ForegroundColor Yellow
    Write-Host "  git config --global user.name `"Your Name`"" -ForegroundColor Cyan
    Write-Host "  git config --global user.email `"Your Email`"" -ForegroundColor Cyan
} else {
    Write-Host "Git user: $userName <$userEmail>" -ForegroundColor Green
}

Write-Host ""

# Step 3: Add files
Write-Host "Step 3: Adding files to Git staging area..." -ForegroundColor Yellow
git add .
Write-Host "Files added to staging area" -ForegroundColor Green

Write-Host ""

# Step 4: Show status
Write-Host "Step 4: Checking files to be committed..." -ForegroundColor Yellow
git status --short

Write-Host ""
Write-Host "Please check the file list above to confirm the files to commit are correct." -ForegroundColor Yellow
Write-Host ""

# Step 5: Create commit (if not yet committed)
Write-Host "Step 5: Checking if commits exist..." -ForegroundColor Yellow
$commitCount = git rev-list --count HEAD 2>$null
if ($LASTEXITCODE -ne 0 -or $commitCount -eq 0) {
    Write-Host "Creating initial commit..." -ForegroundColor Yellow
    git commit -m "Initial commit: 铏规ˉ浣庣┖缁忔祹灞曡锤涓績椤圭洰"
    Write-Host "Initial commit created" -ForegroundColor Green
} else {
    Write-Host "Repository already has commits (total: $commitCount)" -ForegroundColor Green
    Write-Host "To create a new commit, run manually: git commit -m `"Commit message`"" -ForegroundColor Yellow
}

Write-Host ""

# Step 6: Remote repository configuration
Write-Host "Step 6: Checking remote repository configuration..." -ForegroundColor Yellow
$remoteUrl = git config --get remote.origin.url

if ($remoteUrl) {
    Write-Host "Current remote repository: $remoteUrl" -ForegroundColor Green
    Write-Host ""
    Write-Host "To change remote repository, run:" -ForegroundColor Yellow
    Write-Host "  git remote remove origin" -ForegroundColor Cyan
    Write-Host "  git remote add origin https://github.com/USERNAME/REPO.git" -ForegroundColor Cyan
} else {
    Write-Host "Remote repository not configured" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please create a repository on GitHub first, then run:" -ForegroundColor Yellow
    Write-Host "  git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Example:" -ForegroundColor Yellow
    Write-Host "  git remote add origin https://github.com/username/myshow.git" -ForegroundColor Cyan
}

Write-Host ""

# Step 7: Push instructions
Write-Host "=== Next Steps ===" -ForegroundColor Green
Write-Host ""
Write-Host "1. Create a new repository on GitHub (if not already created)" -ForegroundColor Yellow
Write-Host "   Visit: https://github.com/new" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Add remote repository (if not already added):" -ForegroundColor Yellow
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Push code to GitHub:" -ForegroundColor Yellow
Write-Host "   git branch -M main" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "Note: If prompted for password, use GitHub Personal Access Token (not account password)" -ForegroundColor Yellow
Write-Host "Generate Token: https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host ""

Write-Host "Script completed!" -ForegroundColor Green
