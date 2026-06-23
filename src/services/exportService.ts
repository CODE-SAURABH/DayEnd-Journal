import type { ExportPayload } from '../types/appData'
import { formatLongDate } from '../utils/date'

function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

export const exportService = {
  exportJson(payload: ExportPayload): void {
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    downloadBlob(blob, `dayend-journal-${payload.exportedAt.slice(0, 10)}.json`)
  },
  async exportXlsx(payload: ExportPayload): Promise<void> {
    const XLSX = await import('xlsx')
    const workbook = XLSX.utils.book_new()
    const entriesSheet = XLSX.utils.json_to_sheet(
      payload.journalEntries.map((entry) => ({
        date: entry.date,
        moodScore: entry.values.moodScore,
        focusScore: entry.values.focusScore,
        screenTimeHours: entry.values.screenTimeHours,
        dayWord: entry.values.dayWord,
        biggestWin: entry.values.biggestWin,
        learnedToday: entry.values.learnedToday,
        feelTomorrow: entry.values.feelTomorrow,
      })),
    )
    const reflectionsSheet = XLSX.utils.json_to_sheet(payload.weeklyReflections)
    XLSX.utils.book_append_sheet(workbook, entriesSheet, 'Entries')
    XLSX.utils.book_append_sheet(workbook, reflectionsSheet, 'Weekly Reflections')
    XLSX.writeFile(workbook, `dayend-journal-${payload.exportedAt.slice(0, 10)}.xlsx`)
  },
  async exportPdf(payload: ExportPayload): Promise<void> {
    const { jsPDF } = await import('jspdf')
    const document = new jsPDF()
    let y = 20
    document.setFontSize(18)
    document.text('DayEnd Journal Export', 14, y)
    y += 12

    payload.journalEntries.slice(0, 12).forEach((entry) => {
      document.setFontSize(12)
      document.text(`${formatLongDate(entry.date)}  Mood ${entry.values.moodScore}/10`, 14, y)
      y += 7
      const body = `${entry.values.biggestWin} | ${entry.values.learnedToday} | Tomorrow: ${entry.values.feelTomorrow}`
      const lines = document.splitTextToSize(body, 180)
      document.setFontSize(10)
      document.text(lines, 14, y)
      y += lines.length * 5 + 5

      if (y > 260) {
        document.addPage()
        y = 20
      }
    })

    document.save(`dayend-journal-${payload.exportedAt.slice(0, 10)}.pdf`)
  },
}
