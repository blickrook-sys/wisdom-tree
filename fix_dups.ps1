$content = Get-Content src/components/Icons/BranchIcons.tsx
$seen = @{}
$newLines = @()
$inDuplicate = $false

foreach ($line in $content) {
    if ($line -match "^  '([^']+)': \$\(") {
        $key = $matches[1]
        if ($seen.ContainsKey($key)) {
            $inDuplicate = $true
            continue
        }
        $seen[$key] = $true
    }
    if ($inDuplicate) {
        if ($line.Trim() -eq '),') {
            $inDuplicate = $false
        }
        continue
    }
    $newLines += $line
}

$newLines | Set-Content src/components/Icons/BranchIcons.tsx
Write-Host "Done. Removed duplicate keys."
