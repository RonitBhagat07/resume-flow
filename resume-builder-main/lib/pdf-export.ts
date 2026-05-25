import html2pdf from 'html2pdf.js'

export async function exportResumeToPDF(resumeTitle: string, elementId: string = 'resume-preview') {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error('Resume preview element not found')
    }

    const opt = {
      margin: 10,
      filename: `${resumeTitle || 'resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
    }

    await html2pdf().set(opt).from(element).save()
    return { success: true }
  } catch (error) {
    console.error('PDF export failed:', error)
    throw error
  }
}
