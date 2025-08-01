export default function UserProfilePage() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-start space-x-6">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 text-2xl font-bold">AP</span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Andri Pranolo</h1>
            <p className="text-gray-600 mb-1">📧 andri.pranolo@ti.uad.ac.id</p>
            <p className="text-gray-600 mb-1">🏛️ Universitas Ahmad Dahlan</p>
            <p className="text-gray-600 mb-1">📱 +62 812-3456-7890</p>
            <div className="mt-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                ✓ Verified
              </span>
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                User
              </span>
            </div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Edit Profile
          </button>
        </div>
      </div>
      
      {/* Profile Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Informasi Personal</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <div className="text-sm text-gray-900">Andri Pranolo</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NIDN</label>
                <div className="text-sm text-gray-900">0518087403</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="text-sm text-gray-900">andri.pranolo@ti.uad.ac.id</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
                <div className="text-sm text-gray-900">+62 812-3456-7890</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jabatan</label>
                <div className="text-sm text-gray-900">Dosen</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Program Studi</label>
                <div className="text-sm text-gray-900">Teknik Informatika</div>
              </div>
            </div>
            
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Universitas</label>
              <div className="text-sm text-gray-900">Universitas Ahmad Dahlan (UAD)</div>
              <div className="text-xs text-gray-500 mt-1">
                Jl. Prof. Dr. Soepomo, S.H., Warungboto, Umbulharjo, Yogyakarta 55164
              </div>
            </div>
            
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
              <div className="text-sm text-gray-900">
                Dosen Teknik Informatika dengan fokus penelitian pada bidang Machine Learning dan Data Mining. 
                Memiliki pengalaman dalam pengelolaan jurnal ilmiah dan review artikel penelitian.
              </div>
            </div>
          </div>
        </div>
        
        {/* Account Statistics */}
        <div className="space-y-6">
          {/* Account Status */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Status Akun</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Bergabung</span>
                <span className="text-sm text-gray-900">Jan 2023</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Terakhir Login</span>
                <span className="text-sm text-gray-900">Hari ini</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Jurnal Dikelola</span>
                <span className="text-sm text-gray-900">3</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Assessment</span>
                <span className="text-sm text-gray-900">5</span>
              </div>
            </div>
          </div>
          
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Aktivitas Terbaru</h2>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <div className="text-sm text-gray-900">Assessment selesai</div>
                  <div className="text-xs text-gray-500">2 hari lalu</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <div className="text-sm text-gray-900">Jurnal baru ditambahkan</div>
                  <div className="text-xs text-gray-500">5 hari lalu</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <div className="text-sm text-gray-900">Event dihadiri</div>
                  <div className="text-xs text-gray-500">1 minggu lalu</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
            
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                🔒 Ubah Password
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                📧 Update Email
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                🔔 Notifikasi
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                📱 Linked Accounts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
