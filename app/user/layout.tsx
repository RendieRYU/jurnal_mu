export default function UserPortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">MAJU</h1>
        </div>
        
        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <a 
                href="/user" 
                className="flex items-center px-4 py-3 text-blue-600 bg-blue-50 rounded-lg font-medium"
              >
                <span className="mr-3">🏠</span>
                Home
              </a>
            </li>
            <li>
              <a 
                href="/user/profile" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">👤</span>
                Profil
              </a>
            </li>
            <li>
              <a 
                href="/user/jurnal" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">📚</span>
                Jurnal
              </a>
            </li>
            <li>
              <a 
                href="/user/usulan-assessment" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">📊</span>
                Usulan Assessment
              </a>
            </li>
            <li>
              <a 
                href="/user/event" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">📅</span>
                Event
              </a>
            </li>
            <li>
              <a 
                href="/user/doi-xml" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">🔗</span>
                DOI XML
              </a>
            </li>
            <li>
              <a 
                href="/user/support" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">💬</span>
                Support
              </a>
            </li>
            <li>
              <a 
                href="/user/resources" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">📝</span>
                Resources
              </a>
            </li>
            <li>
              <a 
                href="/user/penugasan-reviewer" 
                className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <span className="mr-3">👨‍🏫</span>
                Penugasan Reviewer
              </a>
            </li>
          </ul>
        </nav>
        
        {/* Sign Out */}
        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg w-full">
            <span className="mr-3">🚪</span>
            Sign Out
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 text-white p-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-sm font-medium">PROFILE PAGE</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Andri Pranolo</span>
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-gray-800 text-sm font-bold">AP</span>
              </div>
            </div>
          </div>
        </header>
        
        {/* Content Area */}
        <main className="flex-1 p-6">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 p-4 text-center">
          <p className="text-sm text-gray-500">2020 © Maju Universitas Ahmad Dahlan</p>
        </footer>
      </div>
    </div>
  )
}
