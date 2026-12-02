$root = 'C:\Users\emreu\.gemini\antigravity\scratch\cazzy\site'
$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, 4173)
$listener.Start()
Write-Output 'CAZZY boutique preview listening on http://127.0.0.1:4173/'

$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.png'  = 'image/png'
    '.svg'  = 'image/svg+xml'
    '.json' = 'application/json; charset=utf-8'
}

while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
        $stream = $client.GetStream()
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
        $requestLine = $reader.ReadLine()
        while ($true) {
            $line = $reader.ReadLine()
            if ([string]::IsNullOrEmpty($line)) { break }
        }
        if ($requestLine -match '^(?:GET|HEAD)\s+([^\s\?]+)') {
            $reqPath = [Uri]::UnescapeDataString($matches[1]).TrimStart('/')
            if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = 'index.html' }
            $safePath = Join-Path $root ($reqPath -replace '/', '\')
            $fullPath = [System.IO.Path]::GetFullPath($safePath)

            if ($fullPath.StartsWith($root) -and (Test-Path $fullPath -PathType Leaf)) {
                $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
                $ct = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
                $body = [System.IO.File]::ReadAllBytes($fullPath)
                $header = "HTTP/1.1 200 OK`r`nContent-Type: $ct`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
                $hBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
                $stream.Write($hBytes, 0, $hBytes.Length)
                if ($requestLine -notmatch '^HEAD\s') {
                    $stream.Write($body, 0, $body.Length)
                }
            } else {
                $body = [System.Text.Encoding]::UTF8.GetBytes('Not Found')
                $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
                $hBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
                $stream.Write($hBytes, 0, $hBytes.Length)
                $stream.Write($body, 0, $body.Length)
            }
        }
    } catch {
        # Ignore client disconnects
    } finally {
        $client.Close()
    }
}
