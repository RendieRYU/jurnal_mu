'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, XCircle, UserPlus, RefreshCw, Eye, EyeOff, Copy } from 'lucide-react'

interface TestUser {
  email: string
  password: string
  fullName: string
  role: 'admin' | 'reviewer' | 'author'
  status?: 'created' | 'failed' | 'pending' | 'exists'
}

const testUsers: TestUser[] = [
  {
    email: 'test.admin.jurnal@gmail.com',
    password: 'Admin123!',
    fullName: 'Admin AJM',
    role: 'admin'
  },
  {
    email: 'test.reviewer.jurnal@gmail.com', 
    password: 'Reviewer123!',
    fullName: 'Reviewer AJM',
    role: 'reviewer'
  },
  {
    email: 'test.author.jurnal@gmail.com',
    password: 'Author123!',
    fullName: 'Author AJM',
    role: 'author'
  }
]

export default function TestUsersPage() {
  const [users, setUsers] = useState<TestUser[]>(testUsers)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info', text: string } | null>(null)
  const [showPasswords, setShowPasswords] = useState(false)
  
  const supabase = createClient()

  // Debug info
  useEffect(() => {
    console.log('🔍 Debug - Current emails:', testUsers.map(u => u.email))
    console.log('🕐 Page loaded at:', new Date().toISOString())
  }, [])

  // Check current user session
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        setMessage({ 
          type: 'info', 
          text: `Anda sedang login sebagai: ${session.user.email}. Logout untuk test akun lain.` 
        })
      }
    }
    checkSession()
  }, [supabase.auth])

  const createUser = async (user: TestUser, index: number) => {
    try {
      console.log(`Mencoba membuat akun: ${user.email}`)
      
      // Coba buat akun dengan sign up
      const { data, error } = await supabase.auth.signUp({
        email: user.email,
        password: user.password,
        options: {
          data: {
            full_name: user.fullName,
            role: user.role
          },
          emailRedirectTo: undefined // Disable email confirmation redirect
        }
      })

      if (error) {
        if (error.message.includes('User already registered')) {
          console.log(`Akun ${user.email} sudah ada, mencoba login untuk verify`)
          // Akun sudah ada, coba test login
          const loginTest = await testUserLogin(user)
          if (loginTest) {
            setUsers(prev => prev.map((u, i) => i === index ? {...u, status: 'exists'} : u))
            return { success: true, message: `${user.email} sudah tersedia` }
          } else {
            setUsers(prev => prev.map((u, i) => i === index ? {...u, status: 'failed'} : u))
            return { success: false, message: `${user.email} ada tapi password tidak cocok` }
          }
        } else {
          console.error(`Error membuat ${user.email}:`, error)
          setUsers(prev => prev.map((u, i) => i === index ? {...u, status: 'failed'} : u))
          return { success: false, message: `Gagal membuat ${user.email}: ${error.message}` }
        }
      }

      if (data.user) {
        console.log(`Berhasil membuat akun: ${user.email}`)
        setUsers(prev => prev.map((u, i) => i === index ? {...u, status: 'created'} : u))
        return { success: true, message: `Berhasil membuat akun ${user.email}` }
      }

      return { success: false, message: `Gagal membuat ${user.email}` }
    } catch (error) {
      console.error(`Error sistem untuk ${user.email}:`, error)
      setUsers(prev => prev.map((u, i) => i === index ? {...u, status: 'failed'} : u))
      return { success: false, message: `Error sistem: ${error}` }
    }
  }

  const testUserLogin = async (user: TestUser) => {
    try {
      // Logout dulu jika ada session
      await supabase.auth.signOut()
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: user.password
      })

      if (error) {
        console.error(`Login test gagal untuk ${user.email}:`, error)
        return false
      }

      if (data.user) {
        console.log(`Login test berhasil untuk ${user.email}`)
        // Logout setelah test
        await supabase.auth.signOut()
        return true
      }
      
      return false
    } catch (error) {
      console.error(`Error login test ${user.email}:`, error)
      return false
    }
  }

  const createAllUsers = async () => {
    setLoading(true)
    setMessage(null)
    let successCount = 0
    let results: string[] = []
    
    // Reset status
    setUsers(prev => prev.map(u => ({...u, status: 'pending'})))

    for (let i = 0; i < users.length; i++) {
      const user = users[i]
      const result = await createUser(user, i)
      if (result.success) successCount++
      results.push(result.message)
      
      // Delay untuk menghindari rate limiting
      if (i < users.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
    }
    
    setMessage({ 
      type: successCount > 0 ? 'success' : 'error', 
      text: `Selesai! ${successCount} dari ${users.length} akun siap digunakan. Detail: ${results.join(', ')}`
    })
    setLoading(false)
  }

  const testLogin = async (user: TestUser) => {
    setLoading(true)
    setMessage(null)
    
    try {
      const success = await testUserLogin(user)
      
      if (success) {
        setMessage({ type: 'success', text: `✅ Login berhasil untuk ${user.email}` })
      } else {
        setMessage({ type: 'error', text: `❌ Login gagal untuk ${user.email}. Coba buat akun dulu.` })
      }
    } catch (error) {
      setMessage({ type: 'error', text: `Error login: ${error}` })
    } finally {
      setLoading(false)
    }
  }

  const copyCredentials = (user: TestUser) => {
    const text = `Email: ${user.email}\nPassword: ${user.password}`
    navigator.clipboard.writeText(text)
    setMessage({ type: 'success', text: `Credentials ${user.email} disalin ke clipboard` })
  }

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'created': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'exists': return <CheckCircle className="h-4 w-4 text-blue-500" />
      case 'failed': return <XCircle className="h-4 w-4 text-red-500" />
      case 'pending': return <RefreshCw className="h-4 w-4 text-yellow-500 animate-spin" />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🧪 Test Users Management</h1>
          <p className="text-gray-600">Kelola akun test untuk development dan testing</p>
          
          {/* Debug Panel */}
          <div className="mt-4 bg-gray-100 border border-gray-300 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">🔍 Debug Info (Check Browser Console):</h3>
            <div className="text-sm text-gray-700 space-y-1">
              <p><strong>Current Emails:</strong> {testUsers.map(u => u.email).join(', ')}</p>
              <p><strong>Expected:</strong> Gmail domains (@gmail.com)</p>
              <p><strong>Version:</strong> {new Date().toISOString()}</p>
            </div>
          </div>
        </div>

        {message && (
          <Alert className={`mb-6 ${
            message.type === 'error' ? 'border-red-200 bg-red-50' : 
            message.type === 'info' ? 'border-blue-200 bg-blue-50' :
            'border-green-200 bg-green-50'
          }`}>
            <AlertDescription className={
              message.type === 'error' ? 'text-red-700' : 
              message.type === 'info' ? 'text-blue-700' :
              'text-green-700'
            }>
              {message.text}
            </AlertDescription>
          </Alert>
        )}

        <div className="mb-6 flex flex-wrap gap-4">
          <Button 
            onClick={createAllUsers} 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            {loading ? 'Membuat/Verifying...' : 'Buat & Verifikasi Semua Akun'}
          </Button>
          
          <Button 
            onClick={() => setShowPasswords(!showPasswords)}
            variant="outline"
          >
            {showPasswords ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {showPasswords ? 'Sembunyikan' : 'Tampilkan'} Password
          </Button>
        </div>

        <div className="grid gap-4">
          {users.map((user, index) => (
            <Card key={user.email} className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      user.role === 'admin' ? 'bg-red-500' :
                      user.role === 'reviewer' ? 'bg-blue-500' : 'bg-green-500'
                    }`} />
                    {user.fullName}
                    {getStatusIcon(user.status)}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    user.role === 'admin' ? 'bg-red-100 text-red-700' :
                    user.role === 'reviewer' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {user.role.toUpperCase()}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email:</p>
                    <p className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Password:</p>
                    <p className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                      {showPasswords ? user.password : '••••••••'}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => testLogin(user)}
                    disabled={loading}
                  >
                    <RefreshCw className="h-4 w-4 mr-1" />
                    Test Login
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => copyCredentials(user)}
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-yellow-800 mb-2">📋 Troubleshooting:</h3>
          <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
            <li><strong>User already registered:</strong> Akun sudah ada, coba login langsung</li>
            <li><strong>Invalid login credentials:</strong> Password salah atau akun belum dibuat</li>
            <li><strong>Email not confirmed:</strong> Untuk development, auto-confirm harus diaktifkan di Supabase</li>
            <li><strong>Login masih gagal:</strong> Periksa console browser (F12) untuk error detail</li>
          </ul>
        </div>

        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="font-semibold text-green-800 mb-2">✅ Quick Test:</h3>
          <ol className="text-sm text-green-700 space-y-1 list-decimal list-inside">
            <li>Klik "Buat & Verifikasi Semua Akun"</li>
            <li>Tunggu sampai selesai (akan ada icon status)</li>
            <li>Klik "Test Login" pada akun admin</li>
            <li>Jika berhasil, akun siap digunakan di halaman login</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
