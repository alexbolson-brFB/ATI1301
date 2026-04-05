<#
.SYNOPSIS
    Bootstrap FoundLab — Integra a identidade técnica e mandatos da FoundLab em novos projetos.
    
.DESCRIPTION
    Este script copia os arquivos core de identidade (GEMINI.md, Skills, Prompts, Cloud-SDK-Inventory.md)
    do repositório mestre para um diretório de destino especificado.
    
.PARAMETER TargetDir
    O diretório onde os arquivos da FoundLab devem ser integrados.
    
.EXAMPLE
    .\bootstrap-foundlab.ps1 -TargetDir "C:\Users\alexb\Projects\novo-microservico"
#>

param (
    [Parameter(Mandatory=$true)]
    [string]$TargetDir
)

$SourceDir = "D:\Gem CLI"
$FilesToCopy = @(
    "GEMINI.md",
    "ares.md",
    "Cloud-SDK-Inventory.md"
)
$FoldersToCopy = @(
    "Skills",
    "Prompts"
)

# 1. Validar/Criar Diretório de Destino
if (!(Test-Path -Path $TargetDir)) {
    Write-Host "[+] Criando diretório de destino: $TargetDir" -ForegroundColor Cyan
    New-Item -ItemType Directory -Path $TargetDir | Out-Null
}

# 2. Copiar Arquivos Individuais
foreach ($file in $FilesToCopy) {
    $sourcePath = Join-Path $SourceDir $file
    if (Test-Path $sourcePath) {
        Write-Host "[+] Copiando arquivo: $file" -ForegroundColor Green
        Copy-Item -Path $sourcePath -Destination $TargetDir -Force
    } else {
        Write-Warning "[-] Arquivo não encontrado: $file"
    }
}

# 3. Copiar Pastas (Recursivo)
foreach ($folder in $FoldersToCopy) {
    $sourcePath = Join-Path $SourceDir $folder
    $destPath = Join-Path $TargetDir $folder
    if (Test-Path $sourcePath) {
        Write-Host "[+] Copiando pasta: $folder" -ForegroundColor Green
        Copy-Item -Path $sourcePath -Destination $TargetDir -Recurse -Force
    } else {
        Write-Warning "[-] Pasta não encontrada: $folder"
    }
}

Write-Host "`n[✔] Integração FoundLab Concluída no diretório: $TargetDir" -ForegroundColor Yellow
Write-Host "[!] Inicie o Gemini CLI nesta pasta para ativar a persona ARES." -ForegroundColor White
