import { useState, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { markdownToPlainText } from '@/lib/utils'
import { Copy, Download, FileText, Sparkles } from 'lucide-react'

function App() {
  const [markdown, setMarkdown] = useState<string>(`# Welcome to MD2PDF! 🎉

This tool helps you convert **Markdown** to formatted text for 11 Labs and other text-to-speech services.

## How to Use

1. **Paste** your Markdown content in the left panel
2. **Preview** the formatted result in the right panel
3. **Copy** as plain text or **export** as PDF

### Features

- ✨ Live Markdown preview
- 📋 Copy as plain text (strips Markdown syntax)
- 📄 Export as beautifully formatted PDF
- 🎨 Clean, modern UI with dark mode support

### Example Content

Here's some **bold text**, *italic text*, and \`code\`.

> This is a blockquote. Perfect for highlighting important information.

\`\`\`javascript
// Code blocks work too!
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

#### Lists

- First item
- Second item
- Third item

1. Numbered item
2. Another one
3. And another

---

**Ready?** Clear this text and paste your own Markdown content!
`)
  const [copied, setCopied] = useState(false)
  const [exporting, setExporting] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  const handleCopyPlainText = async () => {
    const plainText = markdownToPlainText(markdown)
    await navigator.clipboard.writeText(plainText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExportPDF = async () => {
    if (!previewRef.current) return

    setExporting(true)
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = canvas.width
      const imgHeight = canvas.height
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
      const imgX = (pdfWidth - imgWidth * ratio) / 2
      const imgY = 10

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio)
      pdf.save('formatted-document.pdf')
    } catch (error) {
      console.error('Error exporting PDF:', error)
      alert('Failed to export PDF. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  const handleClear = () => {
    setMarkdown('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight">MD2PDF</h1>
          </div>
          <p className="text-muted-foreground">
            Convert Markdown to formatted text for 11 Labs and text-to-speech services
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          <Button onClick={handleCopyPlainText} variant="default" size="lg">
            <Copy className="mr-2 h-4 w-4" />
            {copied ? 'Copied!' : 'Copy Plain Text'}
          </Button>
          <Button
            onClick={handleExportPDF}
            variant="secondary"
            size="lg"
            disabled={exporting}
          >
            <Download className="mr-2 h-4 w-4" />
            {exporting ? 'Exporting...' : 'Export PDF'}
          </Button>
          <Button onClick={handleClear} variant="outline" size="lg">
            <FileText className="mr-2 h-4 w-4" />
            Clear
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Panel */}
          <Card>
            <CardHeader>
              <CardTitle>Markdown Input</CardTitle>
              <CardDescription>
                Paste your Markdown content here
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                placeholder="Paste your Markdown here..."
                className="min-h-[600px] font-mono text-sm"
              />
            </CardContent>
          </Card>

          {/* Preview Panel */}
          <Card>
            <CardHeader>
              <CardTitle>Formatted Preview</CardTitle>
              <CardDescription>
                See how your content will look
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                ref={previewRef}
                className="min-h-[600px] prose prose-slate dark:prose-invert max-w-none p-6 bg-white dark:bg-slate-900 rounded-lg border"
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {markdown}
                </ReactMarkdown>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Built with Bun, React, and Shadcn UI</p>
        </div>
      </div>
    </div>
  )
}

export default App
