# Maly lokalni server pro Windows, nevyzaduje instalaci ani prava spravce.
$koren = [IO.Path]::GetFullPath($PSScriptRoot)
$typy = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.json'='application/json'; '.webp'='image/webp'; '.glb'='model/gltf-binary'; '.hdr'='application/octet-stream'; '.bin'='application/octet-stream' }
$l = $null
foreach ($port in 8123..8143) { try { $l = New-Object Net.HttpListener; $l.Prefixes.Add("http://localhost:$port/"); $l.Start(); break } catch { $l = $null } }
if (-not $l) { Write-Host 'Nepodarilo se spustit server.'; exit 1 }
Write-Host "Dum na louce: http://localhost:$port/   (zavrenim okna ukoncis)"
Start-Process "http://localhost:$port/"
while ($l.IsListening) {
  $c = $l.GetContext()
  try {
    $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/'); if (-not $p) { $p = 'index.html' }
    $f = [IO.Path]::GetFullPath((Join-Path $koren $p))
    if ($f.StartsWith($koren + [IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $f -PathType Leaf)) {
      $b = [IO.File]::ReadAllBytes($f); $t = $typy[[IO.Path]::GetExtension($f).ToLower()]; if (-not $t) { $t = 'application/octet-stream' }
      $c.Response.ContentType = $t; $c.Response.ContentLength64 = $b.Length; $c.Response.OutputStream.Write($b, 0, $b.Length)
    } else { $c.Response.StatusCode = 404 }
  } catch { } finally { try { $c.Response.Close() } catch { } }
}
