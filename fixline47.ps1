$lines = Get-Content src/views/BranchesView.tsx
$lines[46] = "  const {} = useLocalStorage();"
Set-Content -Path src/views/BranchesView.tsx -Value $lines -Encoding utf8
Write-Host "Done"
