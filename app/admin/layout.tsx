'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { isAdminLoggedIn } from '@/lib/adminUtils'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    // Only protect routes that are not the login page
    if (pathname !== '/admin/login' && !isAdminLoggedIn()) {
      router.push('/admin/login')
    }
  }, [pathname, router])

  return <>{children}</>
}

