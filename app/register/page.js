"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(16); // 6 steps → 16% each
  const [formData, setFormData] = useState({
    full_name: "",
    dob: "",
    gender: "",
    marital_status: "",
    nationality: "",
    national_id: "",
    phone: "",
    email: "",
    county: "",
    address: "",
    landmark: "",
    kin_name: "",
    kin_phone: "",
    kin_relationship: "",
    salvation_date: "",
    is_baptised: "No",
    baptism_date: "",
    prev_church: "",
    join_date: "",
    gifts: "",
    ministries: "",
    discipleship: "",
    service_time: "",
    cell_group: "",
    mentor: "",
    spouse_name: "",
    children: "",
    occupation: "",
    employer: "",
    work_address: "",
    education: "",
    skills: "",
    password: "",
    membership_status: "Active",
    consent_photos: "Yes",
    notes: ""
  });

  const router = useRouter();

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validate each step
  const validateStep = () => {
    switch (step) {
      case 1:
        return formData.full_name && formData.dob && formData.gender && formData.marital_status && formData.nationality && formData.national_id;
      case 2:
        return formData.phone && formData.email && formData.county && formData.address;
      case 3:
        return formData.salvation_date && formData.is_baptised;
      case 4:
        if (formData.marital_status === "Married") {
          return formData.spouse_name && formData.kin_name && formData.kin_phone;
        }
        return formData.kin_name && formData.kin_phone;
      case 5:
        return formData.occupation && formData.education;
      case 6:
        return formData.password;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep()) {
      alert("Please fill all required fields before proceeding.");
      return;
    }
    if (step < 6) {
      setStep(step + 1);
      setProgress(progress + 16);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setProgress(progress - 16);
    }
  };

  // Prepare data for Supabase: convert empty dates to null
  const prepareData = (data) => ({
    ...data,
    dob: data.dob || null,
    salvation_date: data.salvation_date || null,
    baptism_date: data.is_baptised === "Yes" ? data.baptism_date || null : null,
    join_date: data.join_date || null
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if email already exists
    const { data: existingUser } = await supabase
      .from("members")
      .select("id")
      .eq("email", formData.email)
      .single();

    if (existingUser) {
      alert("User already registered with this email.");
      return;
    }

    const { error } = await supabase
      .from("members")
      .insert([prepareData(formData)]);

    if (error) {
      alert("Error saving data: " + error.message);
    } else {
      alert("Registration successful! Redirecting to login...");
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block text-blue-600 hover:text-blue-500 mb-4">
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Membership Registration</h1>
          <p className="mt-2 text-gray-600">
            Please fill in your details to register as a member of 50th Fellowship Church
          </p>
        </div>
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-center mb-4">Church Member Registration</h1>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
            <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Step 1: Personal Information</h2>
                <label>Full Name *</label>
                <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} className="input" required />

                <label>Date of Birth *</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="input" required />

                <label>Gender *</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="input" required>
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>

                <label>Marital Status *</label>
                <select name="marital_status" value={formData.marital_status} onChange={handleChange} className="input" required>
                  <option value="">Select...</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Widowed">Widowed</option>
                  <option value="Divorced">Divorced</option>
                </select>

                <label>Nationality *</label>
                <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} className="input" required />

                <label>National ID Number *</label>
                <input type="text" name="national_id" value={formData.national_id} onChange={handleChange} className="input" required />
              </div>
            )}

            {/* Step 2: Contact Info */}
            {step === 2 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Step 2: Contact Details</h2>
                <label>Phone Number *</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="input" required />

                <label>Email Address *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="input" required />

                <label>County *</label>
                <input type="text" name="county" value={formData.county} onChange={handleChange} className="input" required />

                <label>Physical Address *</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} className="input" required />

                <label>Nearest Landmark / Stage</label>
                <input type="text" name="landmark" value={formData.landmark} onChange={handleChange} className="input" />
              </div>
            )}

            {/* Step 3: Spiritual Info */}
            {step === 3 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Step 3: Spiritual Information</h2>
                <label>Date of Salvation *</label>
                <input type="date" name="salvation_date" value={formData.salvation_date} onChange={handleChange} className="input" required />

                <label>Are you Baptised? *</label>
                <select name="is_baptised" value={formData.is_baptised} onChange={handleChange} className="input" required>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>

                {formData.is_baptised === "Yes" && (
                  <>
                    <label>Date of Baptism</label>
                    <input type="date" name="baptism_date" value={formData.baptism_date} onChange={handleChange} className="input" />
                  </>
                )}

                <label>Previous Church Affiliation</label>
                <input type="text" name="prev_church" value={formData.prev_church} onChange={handleChange} className="input" />

                <label>Date Joined Current Church</label>
                <input type="date" name="join_date" value={formData.join_date} onChange={handleChange} className="input" />

                <label>Spiritual Gifts</label>
                <input type="text" name="gifts" value={formData.gifts} onChange={handleChange} className="input" />

                <label>Ministries Involved</label>
                <input type="text" name="ministries" value={formData.ministries} onChange={handleChange} className="input" />

                <label>Discipleship Level</label>
                <select name="discipleship" value={formData.discipleship} onChange={handleChange} className="input">
                  <option value="">Select...</option>
                  <option value="New Believer">New Believer</option>
                  <option value="Growing">Growing</option>
                  <option value="Mature">Mature</option>
                  <option value="Leader">Leader</option>
                </select>

                <label>Preferred Service Time</label>
                <select name="service_time" value={formData.service_time} onChange={handleChange} className="input">
                  <option value="">Select...</option>
                  <option value="1st Service">1st Service</option>
                  <option value="2nd Service">2nd Service</option>
                  <option value="Evening Service">Evening Service</option>
                </select>

                <label>Home Cell Group</label>
                <input type="text" name="cell_group" value={formData.cell_group} onChange={handleChange} className="input" />

                <label>Mentor / Discipler Name</label>
                <input type="text" name="mentor" value={formData.mentor} onChange={handleChange} className="input" />
              </div>
            )}

            {/* Step 4: Family Info */}
            {step === 4 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Step 4: Family Information</h2>
                {formData.marital_status === "Married" && (
                  <>
                    <label>Spouse Name *</label>
                    <input type="text" name="spouse_name" value={formData.spouse_name} onChange={handleChange} className="input" required />

                    <label>Children Names & Ages</label>
                    <input type="text" name="children" value={formData.children} onChange={handleChange} className="input" />
                  </>
                )}

                <label>Next of Kin Name *</label>
                <input type="text" name="kin_name" value={formData.kin_name} onChange={handleChange} className="input" required />

                <label>Next of Kin Phone *</label>
                <input type="text" name="kin_phone" value={formData.kin_phone} onChange={handleChange} className="input" required />

                <label>Relationship to Next of Kin</label>
                <input type="text" name="kin_relationship" value={formData.kin_relationship} onChange={handleChange} className="input" />
              </div>
            )}

            {/* Step 5: Professional & Educational */}
            {step === 5 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Step 5: Professional & Educational</h2>
                <label>Occupation *</label>
                <input type="text" name="occupation" value={formData.occupation} onChange={handleChange} className="input" required />

                <label>Employer</label>
                <input type="text" name="employer" value={formData.employer} onChange={handleChange} className="input" />

                <label>Work Address</label>
                <input type="text" name="work_address" value={formData.work_address} onChange={handleChange} className="input" />

                <label>Highest Level of Education *</label>
                <input type="text" name="education" value={formData.education} onChange={handleChange} className="input" required />

                <label>Skills or Talents</label>
                <input type="text" name="skills" value={formData.skills} onChange={handleChange} className="input" />
              </div>
            )}

            {/* Step 6: Account Creation */}
            {step === 6 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Step 6: Account Creation</h2>
                <label>Password *</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className="input" required />
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              {step > 1 && (
                <button type="button" onClick={handleBack} className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm">
                  Back
                </button>
              )}
              {step < 6 && (
                <button type="button" onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm ml-auto">
                  Next
                </button>
              )}
              {step === 6 && (
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm ml-auto">
                  Submit
                </button>
              )}
            </div>
          </form>
          <p className="mt-4 text-center">
            already have an account?{" "}
            <span className="text-blue-600 hover:underline cursor-pointer" onClick={() => router.push("/login")}>
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
