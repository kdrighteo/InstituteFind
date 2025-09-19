#!/bin/bash
# Cleanup script for InstituteFind project
# Removes temporary files, cache, and build artifacts

echo "🔍 Starting project cleanup..."

# Navigate to project root
cd "$(dirname "$0")"

# Remove Python cache files
echo "🧹 Removing Python cache files..."
find . -type f -name "*.py[co]" -delete
find . -type d -name "__pycache__" -exec rm -rf {} +

# Remove temporary files
echo "🗑️  Removing temporary files..."
find . -type f \( -name "*.bak" -o -name "*~" -o -name "*.swp" \) -delete

# Remove build artifacts
echo "🧱 Removing build artifacts..."
rm -rf dist/ build/ *.log

# Clean frontend node_modules if needed
if [ "$1" == "--deep" ]; then
    echo "🧽 Deep cleaning: Removing node_modules..."
    rm -rf frontend/node_modules/
    echo "   Run 'npm install' in the frontend directory to reinstall dependencies."
fi

echo "✅ Cleanup complete!"
echo "   Project size: $(du -sh . | cut -f1)"
echo "   Files remaining: $(find . -type f | wc -l)"
