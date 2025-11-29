import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contador de Visitas - Teste Vercel + Render',
  description: 'Projeto teste simples com frontend no Vercel e backend no Render',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}

