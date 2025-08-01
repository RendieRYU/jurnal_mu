export default function UserJurnalPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Jurnal Saya</h1>
          <p className="text-gray-600">Kelola jurnal ilmiah yang Anda miliki</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          + Tambah Jurnal
        </button>
      </div>
      
      {/* Filter & Search */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Cari jurnal..." 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            <option>Semua Status</option>
            <option>Aktif</option>
            <option>Review</option>
            <option>Nonaktif</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            <option>Semua Bidang</option>
            <option>Teknologi</option>
            <option>Pendidikan</option>
            <option>Ekonomi</option>
          </select>
        </div>
      </div>
      
      {/* Journals List */}
      <div className="space-y-4">
        {/* Journal 1 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="text-lg font-semibold text-gray-800">Jurnal Teknologi Informasi</h2>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Aktif
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  Jurnal ilmiah yang membahas perkembangan teknologi informasi dan komputer
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>📅 Vol. 12, No. 3 (2024)</span>
                  <span>📧 jti@uad.ac.id</span>
                  <span>🌐 jti.uad.ac.id</span>
                  <span>📊 SINTA 3</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Edit
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Detail
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">24</div>
                <div className="text-xs text-gray-600">Artikel</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">156</div>
                <div className="text-xs text-gray-600">Sitasi</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">8.5</div>
                <div className="text-xs text-gray-600">H-Index</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">85</div>
                <div className="text-xs text-gray-600">Score</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Journal 2 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="text-lg font-semibold text-gray-800">Jurnal Pendidikan</h2>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    Review
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  Publikasi penelitian dan inovasi dalam bidang pendidikan
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>📅 Vol. 8, No. 2 (2024)</span>
                  <span>📧 jpend@uad.ac.id</span>
                  <span>🌐 jpend.uad.ac.id</span>
                  <span>📊 SINTA 4</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Edit
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Detail
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">18</div>
                <div className="text-xs text-gray-600">Artikel</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">89</div>
                <div className="text-xs text-gray-600">Sitasi</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">6.2</div>
                <div className="text-xs text-gray-600">H-Index</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">72</div>
                <div className="text-xs text-gray-600">Score</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Journal 3 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="text-lg font-semibold text-gray-800">Jurnal Ekonomi</h2>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Aktif
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  Jurnal yang fokus pada penelitian ekonomi dan manajemen
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>📅 Vol. 15, No. 1 (2024)</span>
                  <span>📧 jekon@uad.ac.id</span>
                  <span>🌐 jekon.uad.ac.id</span>
                  <span>📊 SINTA 3</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Edit
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Detail
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">31</div>
                <div className="text-xs text-gray-600">Artikel</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">203</div>
                <div className="text-xs text-gray-600">Sitasi</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">9.1</div>
                <div className="text-xs text-gray-600">H-Index</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">88</div>
                <div className="text-xs text-gray-600">Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Pagination */}
      <div className="mt-6 flex justify-center">
        <div className="flex items-center space-x-1">
          <button className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700">
            Previous
          </button>
          <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded">
            1
          </button>
          <button className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700">
            2
          </button>
          <button className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700">
            3
          </button>
          <button className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
