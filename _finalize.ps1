$ErrorActionPreference = "Stop"
$src = "C:\Users\MyBook Hype AMD\Downloads\porto web aing\_draft_raw.docx"
$out = "C:\Users\MyBook Hype AMD\Downloads\draft TA fayed yamani.docx"
$pdf = "C:\Users\MyBook Hype AMD\Downloads\porto web aing\_check.pdf"

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
$doc = $word.Documents.Open($src, $false, $false)

# perbarui seluruh field (dokumentasi Word: 0=update, 1=updateTOC, 2=updateAll)
for ($i = 0; $i -lt 3; $i++) {
    $doc.Fields.Update() | Out-Null
    foreach ($toc in $doc.TablesOfContents) { $toc.Update() | Out-Null }
    foreach ($tof in $doc.TablesOfFigures) { $tof.Update() | Out-Null }
    $doc.Repaginate()
}

$pages = $doc.ComputeStatistics(2)   # wdStatisticPages
Write-Output "PAGES=$pages"

$doc.SaveAs([ref]$out, [ref]16)
$doc.ExportAsFixedFormat($pdf, 17)
$doc.Close([ref]0)
$word.Quit()
[System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
Write-Output "DONE"
