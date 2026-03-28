import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Code Diff Checker | By Sai Rohith T",
  description: "Compare code snippets and visualize differences - Professional code diff tool",
  creator: "Sai Rohith T",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hidden signature in meta tag */}
        <meta name="author" content="Sai Rohith T" />
        {/* Add base tag for GitHub Pages */}
        <base href="/code-diff-checker/" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}



import './globals.css'