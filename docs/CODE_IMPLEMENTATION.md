# 🚀 IMPLEMENTASI KODE KUNCI - SUPABASE & NEXT.JS

## 1. 🔗 Konfigurasi Supabase Client

### **Client-side Supabase Client**
```typescript
// lib/supabase/client.ts
import { createBrowserSupabaseClient } from '@supabase/auth-helpers-nextjs'
import { Database } from '@/types/database'

export const createClient = () => 
  createBrowserSupabaseClient<Database>()

// Alternative method
export const supabase = createBrowserSupabaseClient<Database>({
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
  supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
})
```

### **Server-side Supabase Client**
```typescript
// lib/supabase/server.ts
import { createServerSupabaseClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { Database } from '@/types/database'

export const createServerClient = () => 
  createServerSupabaseClient<Database>({
    cookies,
  })

// For API routes
export const createRouteHandlerClient = () =>
  createServerSupabaseClient<Database>({
    cookies,
  })
```

### **Middleware for Auth**
```typescript
// middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Database } from '@/types/database'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient<Database>({ req, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Protected routes
  const protectedPaths = ['/dashboard', '/admin', '/user', '/reviewer']
  const isProtectedPath = protectedPaths.some(path => 
    req.nextUrl.pathname.startsWith(path)
  )

  if (isProtectedPath && !session) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Role-based access control
  if (session) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, university_id')
      .eq('user_id', session.user.id)
      .single()

    // Admin-only routes
    if (req.nextUrl.pathname.startsWith('/admin')) {
      if (!profile || !['super_admin', 'admin_kampus'].includes(profile.role)) {
        return NextResponse.redirect(new URL('/dashboard', req.url))
      }
    }

    // Super admin only routes
    if (req.nextUrl.pathname.startsWith('/admin/universities') || 
        req.nextUrl.pathname.startsWith('/admin/subject-areas')) {
      if (!profile || profile.role !== 'super_admin') {
        return NextResponse.redirect(new URL('/admin/dashboard', req.url))
      }
    }
  }

  return res
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
```

---

## 2. 🔐 Authentication Implementation

### **Auth Provider**
```typescript
// components/providers/AuthProvider.tsx
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database'

type Profile = Database['public']['Tables']['profiles']['Row']

interface AuthContextType {
  user: User | null
  session: Session | null
  profile: Profile | null
  loading: boolean
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  
  const supabase = createClient()

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single()
      
      if (error) throw error
      setProfile(data)
    } catch (error) {
      console.error('Error fetching profile:', error)
      setProfile(null)
    }
  }

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id)
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Error signing out:', error)
    }
  }

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          await fetchProfile(session.user.id)
        } else {
          setProfile(null)
        }
        
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{
      user,
      session,
      profile,
      loading,
      signOut,
      refreshProfile
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
```

### **SSO Login Implementation**
```typescript
// components/auth/SSOButtons.tsx
'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Icons } from '@/components/ui/icons'

export function SSOButtons() {
  const [loading, setLoading] = useState<string | null>(null)
  const supabase = createClient()

  const handleOAuthLogin = async (provider: 'google' | 'microsoft') => {
    try {
      setLoading(provider)
      
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      })

      if (error) throw error
    } catch (error) {
      console.error(`Error with ${provider} login:`, error)
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      <Button
        variant="outline"
        onClick={() => handleOAuthLogin('google')}
        disabled={loading === 'google'}
        className="w-full"
      >
        {loading === 'google' ? (
          <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Icons.google className="mr-2 h-4 w-4" />
        )}
        Continue with Google
      </Button>
      
      <Button
        variant="outline"
        onClick={() => handleOAuthLogin('microsoft')}
        disabled={loading === 'microsoft'}
        className="w-full"
      >
        {loading === 'microsoft' ? (
          <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Icons.microsoft className="mr-2 h-4 w-4" />
        )}
        Continue with Microsoft
      </Button>
    </div>
  )
}
```

### **Auth Callback Handler**
```typescript
// app/auth/callback/route.ts
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import type { Database } from '@/types/database'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  if (code) {
    const supabase = createRouteHandlerClient<Database>({ cookies })
    
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error && data.user) {
      // Check if profile exists, create if not
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', data.user.id)
        .single()

      if (!existingProfile) {
        // Create profile for new user
        await supabase
          .from('profiles')
          .insert({
            user_id: data.user.id,
            email: data.user.email!,
            full_name: data.user.user_metadata?.full_name || data.user.email!,
            role: 'user', // Default role
            avatar_url: data.user.user_metadata?.avatar_url,
          })
      }

      // Redirect to dashboard
      return NextResponse.redirect(new URL('/dashboard', requestUrl.origin))
    }
  }

  // Return the user to an error page with instructions
  return NextResponse.redirect(new URL('/auth/auth-code-error', requestUrl.origin))
}
```

---

## 3. 📊 Data Fetching Patterns

### **Custom Hooks for Data Fetching**
```typescript
// lib/hooks/useJournals.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/components/providers/AuthProvider'
import type { Database } from '@/types/database'

type Journal = Database['public']['Tables']['journals']['Row']
type JournalInsert = Database['public']['Tables']['journals']['Insert']
type JournalUpdate = Database['public']['Tables']['journals']['Update']

export function useJournals() {
  const { profile } = useAuth()
  const supabase = createClient()
  
  return useQuery({
    queryKey: ['journals', profile?.role, profile?.university_id],
    queryFn: async () => {
      let query = supabase
        .from('journals')
        .select(`
          *,
          universities (name, short_name),
          subject_areas (name),
          profiles!journals_editor_in_chief_id_fkey (full_name)
        `)

      // Apply role-based filtering
      if (profile?.role === 'admin_kampus') {
        query = query.eq('university_id', profile.university_id)
      } else if (profile?.role === 'user') {
        // Get only journals user manages
        query = supabase
          .from('journal_managers')
          .select(`
            journals (
              *,
              universities (name, short_name),
              subject_areas (name),
              profiles!journals_editor_in_chief_id_fkey (full_name)
            )
          `)
          .eq('user_id', profile.id)
          .eq('is_active', true)
      }

      const { data, error } = await query

      if (error) throw error
      return data
    },
    enabled: !!profile,
  })
}

export function useCreateJournal() {
  const queryClient = useQueryClient()
  const supabase = createClient()
  
  return useMutation({
    mutationFn: async (journalData: JournalInsert) => {
      const { data, error } = await supabase
        .from('journals')
        .insert(journalData)
        .select()
        .single()
      
      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journals'] })
    },
  })
}

export function useUpdateJournal() {
  const queryClient = useQueryClient()
  const supabase = createClient()
  
  return useMutation({
    mutationFn: async ({ id, ...updateData }: JournalUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('journals')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()
      
      if (error) throw error
      return data
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['journals'] })
      queryClient.invalidateQueries({ queryKey: ['journal', data.id] })
    },
  })
}
```

### **Real-time Subscriptions**
```typescript
// lib/hooks/useRealtimeJournals.ts
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/components/providers/AuthProvider'
import type { Database } from '@/types/database'

type Journal = Database['public']['Tables']['journals']['Row']

export function useRealtimeJournals() {
  const [journals, setJournals] = useState<Journal[]>([])
  const { profile } = useAuth()
  const supabase = createClient()

  useEffect(() => {
    if (!profile) return

    // Initial fetch
    const fetchJournals = async () => {
      let query = supabase.from('journals').select('*')
      
      if (profile.role === 'admin_kampus') {
        query = query.eq('university_id', profile.university_id)
      }
      
      const { data } = await query
      if (data) setJournals(data)
    }

    fetchJournals()

    // Set up real-time subscription
    const subscription = supabase
      .channel('journals_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'journals',
          filter: profile.role === 'admin_kampus' 
            ? `university_id=eq.${profile.university_id}` 
            : undefined
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setJournals(prev => [...prev, payload.new as Journal])
          } else if (payload.eventType === 'UPDATE') {
            setJournals(prev => 
              prev.map(journal => 
                journal.id === payload.new.id ? payload.new as Journal : journal
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setJournals(prev => 
              prev.filter(journal => journal.id !== payload.old.id)
            )
          }
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [profile])

  return journals
}
```

---

## 4. 📁 File Upload Implementation

### **File Upload Hook**
```typescript
// lib/hooks/useUpload.ts
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface UploadOptions {
  bucket: string
  folder?: string
  maxSizeMB?: number
  allowedTypes?: string[]
}

export function useUpload() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const supabase = createClient()

  const uploadFile = async (
    file: File, 
    options: UploadOptions
  ): Promise<{ url: string; path: string }> => {
    try {
      setUploading(true)
      setProgress(0)

      // Validate file size
      if (options.maxSizeMB && file.size > options.maxSizeMB * 1024 * 1024) {
        throw new Error(`File size must be less than ${options.maxSizeMB}MB`)
      }

      // Validate file type
      if (options.allowedTypes && !options.allowedTypes.includes(file.type)) {
        throw new Error(`File type ${file.type} is not allowed`)
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = options.folder ? `${options.folder}/${fileName}` : fileName

      // Upload file
      const { data, error } = await supabase.storage
        .from(options.bucket)
        .upload(filePath, file, {
          onUploadProgress: (progress) => {
            setProgress((progress.loaded / progress.total) * 100)
          }
        })

      if (error) throw error

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(options.bucket)
        .getPublicUrl(data.path)

      return {
        url: publicUrl,
        path: data.path
      }
    } catch (error) {
      throw error
    } finally {
      setUploading(false)
      setProgress(0)
    }
  }

  const deleteFile = async (bucket: string, path: string) => {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path])
    
    if (error) throw error
  }

  return {
    uploadFile,
    deleteFile,
    uploading,
    progress
  }
}
```

### **File Upload Component**
```typescript
// components/forms/FileUpload.tsx
'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { useUpload } from '@/lib/hooks/useUpload'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Icons } from '@/components/ui/icons'

interface FileUploadProps {
  bucket: string
  folder?: string
  maxSizeMB?: number
  allowedTypes?: string[]
  multiple?: boolean
  onUploadComplete: (files: { url: string; path: string; name: string }[]) => void
  onUploadError: (error: string) => void
}

export function FileUpload({
  bucket,
  folder,
  maxSizeMB = 10,
  allowedTypes = ['image/*', 'application/pdf', '.doc,.docx'],
  multiple = false,
  onUploadComplete,
  onUploadError
}: FileUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([])
  const { uploadFile, uploading, progress } = useUpload()

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    try {
      const uploadPromises = acceptedFiles.map(async (file) => {
        const result = await uploadFile(file, {
          bucket,
          folder,
          maxSizeMB,
          allowedTypes
        })
        return {
          ...result,
          name: file.name
        }
      })

      const results = await Promise.all(uploadPromises)
      setUploadedFiles(prev => [...prev, ...results])
      onUploadComplete(results)
    } catch (error) {
      onUploadError(error instanceof Error ? error.message : 'Upload failed')
    }
  }, [uploadFile, bucket, folder, maxSizeMB, allowedTypes, onUploadComplete, onUploadError])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple,
    accept: allowedTypes.reduce((acc, type) => ({ ...acc, [type]: [] }), {})
  })

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-gray-400'}
          ${uploading ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input {...getInputProps()} />
        <Icons.upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
        {isDragActive ? (
          <p>Drop the files here...</p>
        ) : (
          <div>
            <p>Drag & drop files here, or click to select</p>
            <p className="text-sm text-gray-500 mt-1">
              Max size: {maxSizeMB}MB
            </p>
          </div>
        )}
      </div>

      {uploading && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Uploading...</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>
      )}

      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium">Uploaded Files:</h4>
          {uploadedFiles.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm">{file.name}</span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => window.open(file.url, '_blank')}
              >
                <Icons.externalLink className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```

---

## 5. 🎨 Component Examples

### **Journal Form Component**
```typescript
// components/forms/JournalForm.tsx
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateJournal, useUpdateJournal } from '@/lib/hooks/useJournals'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { FileUpload } from './FileUpload'

const journalSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  issn_print: z.string().optional(),
  issn_online: z.string().optional(),
  description: z.string().optional(),
  website_url: z.string().url('Invalid URL').optional(),
  email: z.string().email('Invalid email').optional(),
  frequency_per_year: z.number().min(1).max(12),
  first_published_year: z.number().min(1900).max(new Date().getFullYear()),
  subject_area_id: z.string().uuid('Please select a subject area'),
  sinta_rank: z.number().min(1).max(6).optional(),
})

type JournalFormData = z.infer<typeof journalSchema>

interface JournalFormProps {
  initialData?: Partial<JournalFormData>
  journalId?: string
  onSuccess?: () => void
}

export function JournalForm({ initialData, journalId, onSuccess }: JournalFormProps) {
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null)
  const createJournal = useCreateJournal()
  const updateJournal = useUpdateJournal()

  const form = useForm<JournalFormData>({
    resolver: zodResolver(journalSchema),
    defaultValues: initialData || {
      frequency_per_year: 2,
      first_published_year: new Date().getFullYear()
    }
  })

  const onSubmit = async (data: JournalFormData) => {
    try {
      const journalData = {
        ...data,
        cover_image_url: coverImageUrl,
      }

      if (journalId) {
        await updateJournal.mutateAsync({ id: journalId, ...journalData })
      } else {
        await createJournal.mutateAsync(journalData)
      }

      onSuccess?.()
    } catch (error) {
      console.error('Error saving journal:', error)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Journal Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter journal title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="issn_print"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ISSN Print</FormLabel>
                <FormControl>
                  <Input placeholder="0000-0000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="issn_online"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ISSN Online</FormLabel>
                <FormControl>
                  <Input placeholder="0000-0000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Journal description..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Cover Image</h3>
          <FileUpload
            bucket="journal-covers"
            folder="covers"
            maxSizeMB={5}
            allowedTypes={['image/*']}
            onUploadComplete={(files) => setCoverImageUrl(files[0]?.url)}
            onUploadError={(error) => console.error('Upload error:', error)}
          />
        </div>

        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={createJournal.isPending || updateJournal.isPending}
          >
            {createJournal.isPending || updateJournal.isPending ? 'Saving...' : 'Save Journal'}
          </Button>
        </div>
      </form>
    </Form>
  )
}
```

Ini adalah implementasi inti untuk platform AJM. Dokumentasi lengkap mencakup arsitektur database, struktur proyek, workflow pengguna, dan kode implementasi kunci menggunakan Next.js dan Supabase.
