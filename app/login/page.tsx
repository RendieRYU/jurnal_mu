import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import LoginForm from '@/components/auth/LoginForm'

export default async function LoginPage() {
  const supabase = await createClient()
  
  const { data, error } = await supabase.auth.getUser()
  
  if (data?.user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-emerald-50 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Platform AJM
          </h1>
          <p className="text-gray-600">
            Asistensi Jurnal Muhammadiyah
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Sistem manajemen jurnal ilmiah untuk PTM se-Indonesia
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <LoginForm />
        </div>
        
        <div className="text-center text-sm text-gray-500">
          <p>© 2024 Platform AJM. Untuk Perguruan Tinggi Muhammadiyah</p>
        </div>
      </div>
    </div>
  )
}
