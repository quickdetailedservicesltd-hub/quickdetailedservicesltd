import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import Navigation from '@/components/Navigation'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Quick Detailed Services Ltd | HR, Outsourcing & Payroll Solutions in Rwanda' },
      { name: 'description', content: 'QDS provides professional HR, staff outsourcing, payroll management, training, and cleaning services in Rwanda and across East Africa.' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-white text-gray-900">
        <Navigation />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
