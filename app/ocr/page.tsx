"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Upload,
  FileImage,
  ScanLine,
  Clock,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Eye,
  Trash2,
  FileText,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const scanHistory = [
  {
    id: "1",
    fileName: "invoice-tech-supplies.jpg",
    uploadedAt: "2024-01-15 10:30",
    status: "completed",
    confidence: 94,
    extractedInvoice: "INV-2024-78542",
    importedAs: "INV-2024-156",
  },
  {
    id: "2",
    fileName: "receipt-electronics.png",
    uploadedAt: "2024-01-14 15:45",
    status: "completed",
    confidence: 87,
    extractedInvoice: "RCP-45678",
    importedAs: null,
  },
  {
    id: "3",
    fileName: "supplier-invoice.pdf",
    uploadedAt: "2024-01-14 09:20",
    status: "failed",
    confidence: 0,
    extractedInvoice: null,
    importedAs: null,
    error: "Unable to process PDF. Please upload an image file.",
  },
  {
    id: "4",
    fileName: "monthly-statement.jpg",
    uploadedAt: "2024-01-13 14:00",
    status: "processing",
    confidence: 0,
    extractedInvoice: null,
    importedAs: null,
  },
]

const statusConfig = {
  pending: { icon: Clock, color: "text-muted-foreground", bgColor: "bg-muted/50" },
  processing: { icon: ScanLine, color: "text-primary", bgColor: "bg-primary/10" },
  completed: { icon: CheckCircle, color: "text-success", bgColor: "bg-success/10" },
  failed: { icon: XCircle, color: "text-destructive", bgColor: "bg-destructive/10" },
  imported: { icon: FileText, color: "text-accent", bgColor: "bg-accent/10" },
}

export default function OCRPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<number | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleUpload(files[0])
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleUpload(files[0])
    }
  }

  const handleUpload = (file: File) => {
    console.log("Uploading:", file.name)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null || prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setUploadProgress(null), 1000)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  return (
    <MainLayout title="AI Invoice OCR" subtitle="Extract invoice data automatically using AI">
      {/* Upload Zone */}
      <div
        className={cn(
          "mb-8 rounded-xl border-2 border-dashed p-12 text-center transition-colors",
          isDragging ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/50",
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="mx-auto w-full max-w-md">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Upload className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-card-foreground mb-2">Upload Invoice Image</h3>
          <p className="text-muted-foreground mb-4">
            Drag and drop an invoice image or click to browse.
            <br />
            Supported formats: JPG, PNG, WEBP
          </p>

          {uploadProgress !== null ? (
            <div className="space-y-2">
              <Progress value={uploadProgress} className="h-2" />
              <p className="text-sm text-muted-foreground">
                {uploadProgress < 100 ? "Uploading..." : "Processing with AI..."}
              </p>
            </div>
          ) : (
            <div className="flex justify-center gap-3">
              <label>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                <Button asChild>
                  <span>
                    <FileImage className="mr-2 h-4 w-4" />
                    Browse Files
                  </span>
                </Button>
              </label>
            </div>
          )}
        </div>
      </div>

      {/* How It Works */}
      <div className="mb-8 rounded-xl border border-border bg-card p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">How It Works</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              1
            </div>
            <div>
              <p className="font-medium text-card-foreground">Upload</p>
              <p className="text-sm text-muted-foreground">Upload invoice photo or screenshot</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              2
            </div>
            <div>
              <p className="font-medium text-card-foreground">AI Extract</p>
              <p className="text-sm text-muted-foreground">AI reads and extracts all data</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              3
            </div>
            <div>
              <p className="font-medium text-card-foreground">Review</p>
              <p className="text-sm text-muted-foreground">Verify and correct if needed</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              4
            </div>
            <div>
              <p className="font-medium text-card-foreground">Import</p>
              <p className="text-sm text-muted-foreground">Save directly to database</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scan History */}
      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-4">
          <h3 className="font-semibold text-card-foreground">Scan History</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead>File</TableHead>
              <TableHead>Uploaded</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead>Extracted Invoice</TableHead>
              <TableHead>Imported As</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scanHistory.map((scan) => {
              const config = statusConfig[scan.status as keyof typeof statusConfig]
              const StatusIcon = config.icon

              return (
                <TableRow key={scan.id} className="border-border">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                        <FileImage className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <span className="font-medium">{scan.fileName}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{scan.uploadedAt}</TableCell>
                  <TableCell>
                    <div className={cn("inline-flex items-center gap-2 rounded-lg px-2 py-1", config.bgColor)}>
                      <StatusIcon className={cn("h-4 w-4", config.color)} />
                      <span className={cn("text-sm font-medium capitalize", config.color)}>{scan.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {scan.status === "completed" && (
                      <div className="flex items-center gap-2">
                        <Progress
                          value={scan.confidence}
                          className={cn(
                            "h-2 w-16",
                            scan.confidence >= 90
                              ? "[&>div]:bg-success"
                              : scan.confidence >= 70
                                ? "[&>div]:bg-warning"
                                : "[&>div]:bg-destructive",
                          )}
                        />
                        <span
                          className={cn(
                            "text-sm font-medium",
                            scan.confidence >= 90
                              ? "text-success"
                              : scan.confidence >= 70
                                ? "text-warning"
                                : "text-destructive",
                          )}
                        >
                          {scan.confidence}%
                        </span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {scan.extractedInvoice && <span className="font-mono text-sm">{scan.extractedInvoice}</span>}
                  </TableCell>
                  <TableCell>
                    {scan.importedAs ? (
                      <Link
                        href={`/sales/invoices/${scan.id}`}
                        className="text-primary hover:underline font-mono text-sm"
                      >
                        {scan.importedAs}
                      </Link>
                    ) : scan.status === "completed" ? (
                      <Badge variant="outline" className="text-muted-foreground">
                        Not imported
                      </Badge>
                    ) : null}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/ocr/${scan.id}`}>
                            <Eye className="mr-2 h-4 w-4" /> View Results
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </MainLayout>
  )
}
