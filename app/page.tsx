export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4 mb-6">
            <p className="text-yellow-800 font-medium">
              🔓 MODE DEVELOPMENT: Autentikasi dinonaktifkan - akses langsung ke semua halaman
            </p>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Platform Asistensi Jurnal Muhammadiyah (AJM)
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Platform manajemen dan asistensi jurnal ilmiah untuk Perguruan Tinggi Muhammadiyah se-Indonesia
          </p>
          
          {/* Navigation Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <a
              href="/dashboard"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              📊 Dashboard
            </a>
            <a
              href="/user"
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              � Portal User
            </a>
            <a
              href="/test-users"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              🧪 Test Users
            </a>
            <a
              href="/admin"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              ⚙️ Admin
            </a>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              📊 Assessment System
            </h3>
            <p className="text-gray-600">
              Sistem penilaian jurnal berdasarkan standar akreditasi nasional
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              🚀 Development Support
            </h3>
            <p className="text-gray-600">
              Layanan pembinaan dan pengembangan kualitas jurnal ilmiah
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              📚 Resource Center
            </h3>
            <p className="text-gray-600">
              Pusat sumber daya dan panduan pengelolaan jurnal ilmiah
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
