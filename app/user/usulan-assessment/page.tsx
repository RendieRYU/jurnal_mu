export default function UsulanAssessmentPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Usulan Assessment</h1>
          <p className="text-gray-600">Kelola pengajuan assessment jurnal Anda</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          + Usulan Baru
        </button>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 text-lg">📝</span>
            </div>
            <div className="ml-3">
              <div className="text-lg font-semibold text-gray-800">5</div>
              <div className="text-xs text-gray-600">Total Usulan</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <span className="text-yellow-600 text-lg">⏳</span>
            </div>
            <div className="ml-3">
              <div className="text-lg font-semibold text-gray-800">2</div>
              <div className="text-xs text-gray-600">Pending</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 text-lg">✅</span>
            </div>
            <div className="ml-3">
              <div className="text-lg font-semibold text-gray-800">2</div>
              <div className="text-xs text-gray-600">Selesai</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-red-600 text-lg">❌</span>
            </div>
            <div className="ml-3">
              <div className="text-lg font-semibold text-gray-800">1</div>
              <div className="text-xs text-gray-600">Ditolak</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Filter & Search */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Cari usulan assessment..." 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            <option>Semua Status</option>
            <option>Draft</option>
            <option>Submitted</option>
            <option>Reviewed</option>
            <option>Approved</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            <option>Semua Tahun</option>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
          </select>
        </div>
      </div>
      
      {/* Assessment List */}
      <div className="space-y-4">
        {/* Assessment 1 - Completed */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">Assessment Jurnal Teknologi Informasi</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Selesai
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  Assessment untuk akreditasi jurnal TI Vol. 12 No. 3
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>📅 Diajukan: 15 Des 2023</span>
                  <span>✅ Selesai: 20 Jan 2024</span>
                  <span>👨‍💼 Reviewer: Dr. Ahmad</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Lihat Hasil
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Detail
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">85</div>
                <div className="text-xs text-gray-600">Total Score</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">A</div>
                <div className="text-xs text-gray-600">Grade</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">SINTA 3</div>
                <div className="text-xs text-gray-600">Rekomendasi</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-800">36 hari</div>
                <div className="text-xs text-gray-600">Durasi</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Assessment 2 - In Progress */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">Assessment Jurnal Pendidikan</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    Review
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  Assessment untuk peningkatan akreditasi jurnal pendidikan
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>📅 Diajukan: 10 Jan 2024</span>
                  <span>⏳ Estimasi: 25 Feb 2024</span>
                  <span>👨‍💼 Reviewer: Prof. Sari</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Tracking
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Detail
                </button>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Progress Assessment</span>
                <span className="text-sm text-gray-800">65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{width: '65%'}}></div>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                Tahap: Review Kriteria Pengelolaan Jurnal
              </div>
            </div>
          </div>
        </div>
        
        {/* Assessment 3 - Pending */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">Assessment Jurnal Ekonomi</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Submitted
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  Usulan assessment untuk jurnal ekonomi baru
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>📅 Diajukan: 28 Jan 2024</span>
                  <span>⏳ Menunggu assignment reviewer</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Edit
                </button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Detail
                </button>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-600 mb-1">Status: Menunggu penunjukan reviewer</div>
              <div className="text-xs text-gray-500">
                Usulan sedang dalam antrian dan akan segera diproses oleh tim review
              </div>
            </div>
          </div>
        </div>
        
        {/* Assessment 4 - Rejected */}
        <div className="bg-white rounded-lg shadow-sm border border-red-200">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">Assessment Jurnal Teknik</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    Ditolak
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  Assessment untuk jurnal teknik yang belum memenuhi syarat
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>📅 Diajukan: 5 Des 2023</span>
                  <span>❌ Ditolak: 15 Des 2023</span>
                  <span>👨‍💼 Reviewer: Dr. Budi</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Lihat Feedback
                </button>
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-xs font-medium">
                  Ajukan Ulang
                </button>
              </div>
            </div>
            
            <div className="pt-4 border-t border-red-200">
              <div className="text-sm text-red-600 mb-1">Alasan penolakan:</div>
              <div className="text-xs text-gray-600">
                Jurnal belum memenuhi standar minimal untuk assessment. Perlu perbaikan pada aspek editorial board dan konsistensi publikasi.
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
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
