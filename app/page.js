import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl font-bold text-blue-800 mb-6">Welcome to 50th Fellowship Church</h1>
        
        <p className="text-xl text-gray-700 mb-8">
          A community of faith, hope, and love where everyone is welcome.
          Join us as we grow together in Christ&apos;s love and serve our community.
        </p>
        
        <div className="space-x-4">
          <Link 
            href="/login"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
          >
            Member Login
          </Link>
          
          <Link 
            href="/register" 
            className="inline-block border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg transition duration-300"
          >
            New Member Registration
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Service Times</h2>
          <div className="grid md:grid-cols-3 gap-6 text-gray-700">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-2">Sunday Service</h3>
              <p>9:00 AM - 11:00 AM</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-2">Bible Study</h3>
              <p>Wednesday 7:00 PM - 8:30 PM</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-2">Prayer Meeting</h3>
              <p>Friday 6:30 PM - 8:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
