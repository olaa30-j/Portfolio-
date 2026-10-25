import { auth } from '@/auth'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  return (
    <div>
      <h1>لوحة التحكم</h1>
      <p>أهلاً {session.user.name}</p>
    </div>
  )
}