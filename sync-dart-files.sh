#!/bin/bash

# Sync Dart files from parent directory to website public folder
echo "🔄 Syncing Dart lesson files..."

# Copy all .dart files from parent directory
cp ../*.dart public/

# Count files
FILE_COUNT=$(ls -1 public/*.dart | wc -l | xargs)

echo "✅ Copied $FILE_COUNT Dart files to public folder"
echo "📝 Files are now accessible to the website"

# Optional: Add to git
read -p "Do you want to commit these changes? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]
then
    git add public/*.dart
    git commit -m "Update Dart lesson files"
    echo "✅ Changes committed"
    
    read -p "Push to GitHub? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]
    then
        git push origin main
        echo "✅ Pushed to GitHub"
    fi
fi

echo "🎉 Done!"
