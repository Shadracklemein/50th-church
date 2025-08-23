"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [member, setMember] = useState(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Check auth and fetch member data
  useEffect(() => {
    const checkAuth = async () => {
      try {
        console.log('Checking authentication status...');
        // Get the current session
        const { data: { session }, error } = await supabase.auth.getSession();
        
        console.log('Session data:', { session, error });
        
        if (error || !session) {
          console.log('No valid session, redirecting to login');
          router.push('/login');
          return;
        }

        // Fetch member data
        const { data: memberData, error: memberError } = await supabase
          .from('members')
          .select('*')
          .eq('email', session.user.email)
          .single();

        if (memberError || !memberData) {
          console.error('Member data not found');
          await supabase.auth.signOut();
          router.push('/login');
          return;
        }

        setMember(memberData);
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/login');
      }
    };

    checkAuth();

    // Set up auth state change listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        router.push('/login');
      }
    });

    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, [router]);

  if (!member) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col h-screen">
        <div className="p-6 text-xl font-bold border-b">
          <h1>Welcome, {member?.first_name || 'Member'}</h1>
        </div>
        <div className="p-4 border-b">
          <p className="text-sm text-gray-600">{member?.email}</p>
        </div>
        <nav className="p-6 flex-1">
          <ul className="space-y-4">
            <li>
              <button
                onClick={() => setShowOverlay(true)}
                className="w-full text-left hover:text-blue-600"
              >
                Profile
              </button>
            </li>
            <li>
              <span className="text-gray-400 cursor-not-allowed">Events (Coming Soon)</span>
            </li>
            <li>
              <span className="text-gray-400 cursor-not-allowed">Prayer Requests (Coming Soon)</span>
            </li>
          </ul>
        </nav>
        <div className="p-6 border-t mt-auto">
          <button
            onClick={handleLogout}
            disabled={isLoading}
            className={`w-full py-2 px-4 rounded-md ${
              isLoading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {isLoading ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 p-6">
        {/* Top Nav */}
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Welcome, {member.full_name?.split(" ")[0] || 'Member'}</h1>
        </header>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Profile Overview</h2>
            <p><strong>Full Name:</strong> {member.full_name}</p>
            <p><strong>Email:</strong> {member.email}</p>
            <p><strong>Phone:</strong> {member.phone}</p>
            <button
              onClick={() => setShowOverlay(true)}
              className="mt-4 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              View More
            </button>
          </div>

          {/* Placeholder cards */}
          <div className="bg-white shadow rounded-lg p-6 flex flex-col justify-center items-center text-gray-400">
            <p>Events</p>
            <p>Coming Soon</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 flex flex-col justify-center items-center text-gray-400">
            <p>Prayer Requests</p>
            <p>Coming Soon</p>
          </div>
        </div>
      </div>

      {/* Overlay Modal */}
      {showOverlay && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white w-11/12 md:w-2/3 lg:w-1/2 p-6 rounded-lg overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-bold mb-4">Full Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <p><strong>Full Name:</strong> {member.full_name}</p>
              <p><strong>DOB:</strong> {member.dob || "N/A"}</p>
              <p><strong>Gender:</strong> {member.gender}</p>
              <p><strong>Marital Status:</strong> {member.marital_status}</p>
              <p><strong>Nationality:</strong> {member.nationality}</p>
              <p><strong>National ID:</strong> {member.national_id}</p>
              <p><strong>Phone:</strong> {member.phone}</p>
              <p><strong>Email:</strong> {member.email}</p>
              <p><strong>County:</strong> {member.county}</p>
              <p><strong>Address:</strong> {member.address}</p>
              <p><strong>Kin Name:</strong> {member.kin_name}</p>
              <p><strong>Kin Phone:</strong> {member.kin_phone}</p>
              <p><strong>Kin Relationship:</strong> {member.kin_relationship}</p>
              <p><strong>Salvation Date:</strong> {member.salvation_date || "N/A"}</p>
              <p><strong>Baptised:</strong> {member.is_baptised}</p>
              <p><strong>Baptism Date:</strong> {member.baptism_date || "N/A"}</p>
              <p><strong>Previous Church:</strong> {member.prev_church}</p>
              <p><strong>Join Date:</strong> {member.join_date || "N/A"}</p>
              <p><strong>Gifts:</strong> {member.gifts}</p>
              <p><strong>Ministries:</strong> {member.ministries}</p>
              <p><strong>Discipleship:</strong> {member.discipleship}</p>
              <p><strong>Service Time:</strong> {member.service_time}</p>
              <p><strong>Cell Group:</strong> {member.cell_group}</p>
              <p><strong>Mentor:</strong> {member.mentor}</p>
              <p><strong>Occupation:</strong> {member.occupation}</p>
              <p><strong>Employer:</strong> {member.employer}</p>
              <p><strong>Work Address:</strong> {member.work_address}</p>
              <p><strong>Education:</strong> {member.education}</p>
              <p><strong>Skills:</strong> {member.skills}</p>
              <p><strong>Notes:</strong> {member.notes}</p>
            </div>
            <button
              onClick={() => setShowOverlay(false)}
              className="mt-6 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
