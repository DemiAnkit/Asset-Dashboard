# Git Setup Guide 🚀

## Files Created

✅ `.gitignore` - Prevents unnecessary files from being committed  
✅ `.gitattributes` - Ensures consistent line endings  
✅ `.env.example` - Template for environment variables  

---

## What Gets Ignored? 🚫

### Node Modules & Dependencies
- `/node_modules` - All npm packages (largest folder!)
- `/.pnp` and `.pnp.js` - Yarn PnP files
- `package-lock.json` / `yarn.lock` (optional, see below)

### Build Files
- `/.next/` - Next.js build output
- `/out/` - Static export output
- `/build` - Production builds
- `*.tsbuildinfo` - TypeScript build info

### Environment Variables
- `.env` - Never commit secrets!
- `.env*.local` - Local environment files
- `.env.development.local`
- `.env.production.local`

### IDE/Editor Files
- `.vscode/` - VS Code settings
- `.idea/` - WebStorm/IntelliJ
- `*.iml`, `*.iws`, `*.ipr`

### System Files
- `.DS_Store` - macOS
- `Thumbs.db` - Windows
- `Desktop.ini` - Windows

### Backup Files
- `*.backup.*` - Like your `page.backup.tsx`
- `*.old`, `*.bak`
- `tmp_rovodev_*` - Temporary test files

### Logs
- `*.log`
- `npm-debug.log*`
- `yarn-error.log*`

---

## Initial Git Setup

### 1. Initialize Git Repository
```bash
cd asset-dashboard
git init
```

### 2. Check What Will Be Committed
```bash
git status
```

You should see:
- ✅ Source files (`.tsx`, `.ts`, `.css`)
- ✅ Configuration files (`package.json`, `tsconfig.json`)
- ✅ `.gitignore`, `.gitattributes`
- ❌ `node_modules/` (ignored)
- ❌ `.next/` (ignored)
- ❌ `*.backup.*` (ignored)

### 3. Stage All Files
```bash
git add .
```

### 4. Create Initial Commit
```bash
git commit -m "Initial commit: Clean modular asset dashboard"
```

---

## Connecting to GitHub

### Option 1: New Repository (Recommended)

1. **Create new repo on GitHub** (don't initialize with README)
   - Go to https://github.com/new
   - Name: `asset-dashboard` or your choice
   - Keep it **empty** (no README, .gitignore, or license)

2. **Connect local to remote**
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Option 2: Existing Repository

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## Common Git Commands

### Check Status
```bash
git status
```

### Add Files
```bash
# Add all changes
git add .

# Add specific file
git add components/assets/AssetCard.tsx
```

### Commit Changes
```bash
git commit -m "Add feature: item quantity tracking"
```

### Push to GitHub
```bash
git push
```

### Pull Latest Changes
```bash
git pull
```

### View History
```bash
git log --oneline
```

### Create Branch
```bash
git checkout -b feature/new-feature
```

### Switch Branches
```bash
git checkout main
```

---

## Recommended First Commits

After initial setup, consider these organized commits:

```bash
# 1. Initial structure
git add .
git commit -m "Initial commit: Project structure and components"

# 2. If you make changes
git add components/assets/
git commit -m "feat: Add asset tracking components"

# 3. Documentation
git add *.md
git commit -m "docs: Add project documentation"

# 4. Push everything
git push -u origin main
```

---

## What Should You Commit? ✅

### Always Commit:
- ✅ Source code (`.ts`, `.tsx`, `.js`, `.jsx`)
- ✅ Stylesheets (`.css`, `.scss`)
- ✅ Configuration files (`package.json`, `tsconfig.json`, `next.config.js`)
- ✅ Documentation (`.md` files)
- ✅ `.gitignore` and `.gitattributes`
- ✅ `.env.example` (template without secrets)
- ✅ Public assets (images, fonts in `/public`)

### Never Commit:
- ❌ `node_modules/`
- ❌ `.next/` or `/out/`
- ❌ `.env` or `.env.local` (contains secrets!)
- ❌ Backup files (`*.backup.*`, `*.old`)
- ❌ IDE settings (`.vscode/`, `.idea/`)
- ❌ System files (`.DS_Store`, `Thumbs.db`)
- ❌ Log files (`*.log`)
- ❌ Temporary test files (`tmp_rovodev_*`)

### Optional (Your Choice):
- 🤔 `package-lock.json` - Commit if working in team
- 🤔 `yarn.lock` - Commit if using Yarn
- 🤔 `.vscode/settings.json` - Team preferences

---

## Commit Message Guidelines

### Format
```
<type>: <description>

[optional body]
[optional footer]
```

### Types
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Formatting, missing semicolons, etc.
- `refactor:` - Code restructuring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### Examples
```bash
git commit -m "feat: Add individual item tracking to assets"
git commit -m "fix: Correct weight calculation for grams"
git commit -m "docs: Update README with new structure"
git commit -m "refactor: Split page.tsx into modular components"
git commit -m "style: Format code with prettier"
git commit -m "chore: Update dependencies"
```

---

## .gitignore Highlights

### Already Configured:
```gitignore
# Dependencies
node_modules/           # ~500MB saved!

# Build output  
.next/                  # ~100MB saved!

# Environment
.env                    # Security!
.env*.local

# Backups
*.backup.*              # Your backup files
*.old

# IDE
.vscode/
.idea/

# System
.DS_Store
Thumbs.db

# Temp files
tmp_rovodev_*           # Test files
```

---

## Environment Variables Setup

### 1. Copy Example File
```bash
cp .env.example .env.local
```

### 2. Add Your Secrets
Edit `.env.local`:
```env
GOLD_PRICE_API_KEY=your_actual_key_here
DATABASE_URL=your_database_url
```

### 3. Use in Code
```typescript
const apiKey = process.env.GOLD_PRICE_API_KEY;
```

### 4. NEVER Commit `.env.local`!
It's already in `.gitignore` ✅

---

## Verifying Ignored Files

### Check what's tracked
```bash
git ls-files
```

### Check what's ignored
```bash
git status --ignored
```

### Test before committing
```bash
git add --dry-run .
```

---

## Repository Size Optimization

### With proper .gitignore:
- ✅ Repository: ~5-10 MB
- ✅ Clone time: Seconds
- ✅ Easy to share

### Without .gitignore:
- ❌ Repository: 500+ MB
- ❌ Clone time: Minutes
- ❌ Slow operations

---

## Branch Strategy (Recommended)

```bash
main            # Production-ready code
├── develop     # Development branch
│   ├── feature/asset-import
│   ├── feature/price-alerts
│   └── fix/calculation-bug
```

### Creating feature branches:
```bash
git checkout -b feature/new-feature
# Make changes
git add .
git commit -m "feat: Add new feature"
git push -u origin feature/new-feature
# Create Pull Request on GitHub
```

---

## Troubleshooting

### Remove already committed node_modules
```bash
git rm -r --cached node_modules
git commit -m "chore: Remove node_modules from tracking"
```

### Remove .next folder
```bash
git rm -r --cached .next
git commit -m "chore: Remove .next from tracking"
```

### Start fresh (if needed)
```bash
rm -rf .git
git init
git add .
git commit -m "Initial commit: Fresh start"
```

---

## GitHub Actions (Optional)

Create `.github/workflows/ci.yml` for automatic testing:
```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
```

---

## Quick Reference Card

```bash
# Daily workflow
git status                 # Check changes
git add .                  # Stage all
git commit -m "message"    # Commit
git push                   # Push to GitHub

# Branching
git checkout -b new-feature
git checkout main
git merge new-feature

# Undo changes
git checkout -- file.tsx   # Discard changes
git reset HEAD file.tsx    # Unstage file
git reset --soft HEAD~1    # Undo last commit

# Remote
git remote -v              # Show remotes
git fetch origin           # Fetch updates
git pull                   # Pull and merge
```

---

## Repository is Ready! 🎉

Your project is now properly configured for Git and GitHub:
- ✅ `.gitignore` prevents bloat
- ✅ `.gitattributes` ensures consistency
- ✅ `.env.example` documents configuration
- ✅ Clean, professional structure
- ✅ Ready for collaboration

**Happy coding and committing! 🚀**
