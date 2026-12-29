$ErrorActionPreference = 'Stop'
$source = Get-Content -Raw -Encoding UTF8 'elements.js'
$rows = [regex]::Matches($source, "(?m)^\s*\[(\d+),\s*'([^']+)',\s*'([^']+)',\s*[^,]+,\s*'([^']+)',\s*\d+,\s*\d+,\s*'([^']+)'")
$assetDir = Join-Path (Get-Location) 'assets/elements'
$photoSymbols = @('H', 'Hg', 'Br', 'S')

foreach ($row in $rows) {
  $number = [int]$row.Groups[1].Value
  $symbol = $row.Groups[2].Value
  $name = [System.Security.SecurityElement]::Escape($row.Groups[3].Value)
  $phase = $row.Groups[4].Value
  $category = $row.Groups[5].Value
  if ($photoSymbols -contains $symbol) { continue }

  $c1 = '#dce5ec'
  $c2 = '#647687'
  if ($phase -eq 'gas') { $c1 = '#b8e8ff'; $c2 = '#397aa5' }
  if ($phase -eq 'liquid') { $c1 = '#4b241b'; $c2 = '#a94720' }
  if ($category -eq 'Nonmetal') { $c1 = '#efd469'; $c2 = '#9b7122' }
  if ($category -eq 'Metalloid') { $c1 = '#aab8c4'; $c2 = '#485564' }
  if ($category -eq 'Alkali Metal') { $c1 = '#dfe9f0'; $c2 = '#687987' }
  if ($category -eq 'Noble Gas') { $c1 = '#d7caff'; $c2 = '#745da7' }
  if ($symbol -eq 'Au') { $c1 = '#ffe98b'; $c2 = '#ac7710' }
  if ($symbol -eq 'Cu') { $c1 = '#f2a07c'; $c2 = '#843b20' }
  if ($symbol -eq 'Ag') { $c1 = '#ffffff'; $c2 = '#8795a1' }
  if ($symbol -eq 'Fe') { $c1 = '#c8d1d7'; $c2 = '#44535e' }
  if ($symbol -eq 'C') { $c1 = '#9ca8b4'; $c2 = '#222a33' }
  if ($number -ge 93) { $c1 = '#c3b6ff'; $c2 = '#45377a' }

  if ($phase -eq 'gas') {
    $specimen = @"
    <ellipse cx="100" cy="83" rx="76" ry="33" fill="$c2" opacity=".3"/>
    <rect x="25" y="60" width="150" height="46" rx="23" fill="#d9f4ff10" stroke="#d9f4ff88" stroke-width="3"/>
    <rect x="31" y="66" width="138" height="34" rx="17" fill="url(#sample)" opacity=".86"/>
    <path d="M47 75h89" stroke="#ffffff88" stroke-width="5" stroke-linecap="round"/>
    <rect x="17" y="55" width="14" height="56" rx="3" fill="#526372"/><rect x="169" y="55" width="14" height="56" rx="3" fill="#526372"/>
"@
  } elseif ($phase -eq 'liquid') {
    $specimen = @"
    <ellipse cx="100" cy="105" rx="72" ry="31" fill="$c2" opacity=".27"/>
    <path d="M35 83 Q100 58 165 83 L156 105 Q100 135 44 105Z" fill="url(#sample)" stroke="#ffffff88" stroke-width="2"/>
    <ellipse cx="100" cy="82" rx="65" ry="22" fill="$c1" stroke="#ffffffaa" stroke-width="2"/>
    <ellipse cx="79" cy="77" rx="22" ry="5" fill="#ffffff99"/>
"@
  } elseif ($category -eq 'Alkali Metal' -or $number -ge 93) {
    $specimen = @"
    <ellipse cx="100" cy="126" rx="48" ry="12" fill="#cfeaff24"/>
    <rect x="64" y="24" width="72" height="105" rx="15" fill="#e7f7ff0b" stroke="#d5edff9c" stroke-width="3"/>
    <path d="M72 98l22-30 36 8 4 35-45 7z" fill="url(#sample)" stroke="#ffffff88" stroke-width="2"/>
    <path d="M74 41v55" stroke="#ffffff99" stroke-width="5" stroke-linecap="round"/>
    <rect x="60" y="17" width="80" height="13" rx="4" fill="#647687"/>
"@
  } elseif ($category -eq 'Nonmetal' -or $category -eq 'Metalloid') {
    $specimen = @"
    <ellipse cx="100" cy="127" rx="64" ry="13" fill="$c1" opacity=".2"/>
    <polygon points="100,24 140,59 131,116 76,125 58,66" fill="url(#sample)" stroke="#ffffff9c" stroke-width="2"/>
    <path d="M100 24l2 58 38-23M58 66l44 16-26 43M102 82l29 34" fill="#ffffff28" stroke="#ffffff4d" stroke-width="1.5"/>
    <polygon points="44,89 65,75 77,120 51,124" fill="$c2" opacity=".9"/>
"@
  } else {
    $specimen = @"
    <ellipse cx="100" cy="127" rx="68" ry="13" fill="$c1" opacity=".2"/>
    <polygon points="45,55 132,42 160,75 76,94" fill="$c1" stroke="#ffffffaa" stroke-width="2"/>
    <polygon points="45,55 76,94 76,124 43,87" fill="url(#sample)" stroke="#ffffff55" stroke-width="2"/>
    <polygon points="76,94 160,75 157,108 76,124" fill="$c2" stroke="#ffffff77" stroke-width="2"/>
    <path d="M67 62l60-9" stroke="#ffffffb0" stroke-width="4" stroke-linecap="round"/>
"@
  }

  $svg = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 156" role="img" aria-label="$name specimen, element $symbol">
  <defs>
    <radialGradient id="bg"><stop stop-color="#172334"/><stop offset="1" stop-color="#030508"/></radialGradient>
    <linearGradient id="sample" x1="0" y1="0" x2="1" y2="1"><stop stop-color="$c1"/><stop offset="1" stop-color="$c2"/></linearGradient>
  </defs>
  <rect width="200" height="156" fill="url(#bg)"/>
  $specimen
</svg>
"@
  $path = Join-Path $assetDir "$symbol.svg"
  Set-Content -LiteralPath $path -Value $svg -Encoding UTF8
}

Write-Output "Generated $($rows.Count - $photoSymbols.Count) specimen SVGs in $assetDir"
