export default function AuthCodeError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-red-600">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.866-.833-2.536 0L3.278 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Login Error
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sorry, we could not log you into Platform AJM.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="space-y-4">
            <p className="text-sm text-gray-700">
              There was a problem with the authentication process. This could be due to:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              <li>An expired or invalid authentication code</li>
              <li>A network connection issue</li>
              <li>A configuration problem with the authentication provider</li>
            </ul>
          </div>
        </div>
        
        <div className="text-center">
          <a
            href="/login"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Try Again
          </a>
        </div>
      </div>
    </div>
  )
}
