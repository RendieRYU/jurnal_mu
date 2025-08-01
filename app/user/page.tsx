export default function UserHomePage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">WELCOME, ANDRI PRANOLO</h1>
        <p className="text-gray-600">Selamat datang di Portal AJM - Platform Asistensi Jurnal Muhammadiyah</p>
      </div>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 text-xl">📚</span>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">3</h3>
              <p className="text-sm text-gray-600">Jurnal Aktif</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 text-xl">📊</span>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">2</h3>
              <p className="text-sm text-gray-600">Assessment</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 text-xl">📅</span>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">1</h3>
              <p className="text-sm text-gray-600">Event</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-orange-600 text-xl">💬</span>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">0</h3>
              <p className="text-sm text-gray-600">Support Aktif</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Journals */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">Jurnal Terbaru</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-800">Jurnal Teknologi Informasi</h3>
                  <p className="text-xs text-gray-600">Status: Aktif • Volume 12, No. 3</p>
                  <p className="text-xs text-gray-500 mt-1">Diperbarui 2 hari yang lalu</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-800">Jurnal Pendidikan</h3>
                  <p className="text-xs text-gray-600">Status: Review • Volume 8, No. 2</p>
                  <p className="text-xs text-gray-500 mt-1">Diperbarui 5 hari yang lalu</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-800">Jurnal Ekonomi</h3>
                  <p className="text-xs text-gray-600">Status: Aktif • Volume 15, No. 1</p>
                  <p className="text-xs text-gray-500 mt-1">Diperbarui 1 minggu yang lalu</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <a href="/user/jurnal" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                Lihat semua jurnal →
              </a>
            </div>
          </div>
        </div>
        
        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">Aktivitas Terbaru</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-800">Assessment Jurnal TI Selesai</h3>
                  <p className="text-xs text-gray-600">Hasil: Grade A - 85 poin</p>
                  <p className="text-xs text-gray-500 mt-1">2 hari yang lalu</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs">📊</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-800">Usulan Assessment Baru</h3>
                  <p className="text-xs text-gray-600">Jurnal Pendidikan Vol. 8 No. 2</p>
                  <p className="text-xs text-gray-500 mt-1">5 hari yang lalu</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 text-xs">📅</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-800">Event Webinar Terdaftar</h3>
                  <p className="text-xs text-gray-600">Pengelolaan Jurnal Modern</p>
                  <p className="text-xs text-gray-500 mt-1">1 minggu yang lalu</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <a href="/user/activity" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                Lihat semua aktivitas →
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a 
            href="/user/jurnal/new" 
            className="flex flex-col items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <span className="text-2xl mb-2">📚</span>
            <span className="text-sm font-medium text-gray-800">Tambah Jurnal</span>
          </a>
          
          <a 
            href="/user/usulan-assessment/new" 
            className="flex flex-col items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
          >
            <span className="text-2xl mb-2">📊</span>
            <span className="text-sm font-medium text-gray-800">Usulan Assessment</span>
          </a>
          
          <a 
            href="/user/support/new" 
            className="flex flex-col items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
          >
            <span className="text-2xl mb-2">💬</span>
            <span className="text-sm font-medium text-gray-800">Butuh Bantuan</span>
          </a>
          
          <a 
            href="/user/resources" 
            className="flex flex-col items-center p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
          >
            <span className="text-2xl mb-2">📝</span>
            <span className="text-sm font-medium text-gray-800">Panduan</span>
          </a>
        </div>
      </div>
    </div>
  )
}
