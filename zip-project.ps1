# zip-project.ps1
# Clean up old zip files first
if (Test-Path "race-cars-frontend.zip") {
    Remove-Item "race-cars-frontend.zip" -Force
}

# Compress the project structure excluding node_modules, dist, and zip/git files
Write-Host "Creating zip archive of the project..."
Get-ChildItem -Path . -Exclude "node_modules", "dist", "*.zip", ".git", ".gitignore" | Compress-Archive -DestinationPath "race-cars-frontend.zip" -Force
Write-Host "Zip archive created successfully: race-cars-frontend.zip"
