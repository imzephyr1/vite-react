// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import React, { useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import './index.css';

const EducationalPortal = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [userRole, setUserRole] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    uniqueId: "",
    password: "",
    confirmPassword: "",
    role: "student"
  });

  // Mock data for dashboards (same as your original code)
  const studentData = {
    profile: {
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      mobile: "9876543210",
      aadhaar: "XXXX-XXXX-1234",
      course: "B.Tech Computer Science",
      semester: "6th",
      institution: "Delhi Technological University"
    },
    testScores: [
      { subject: "Mathematics", score: 85, max: 100 },
      { subject: "Physics", score: 78, max: 100 },
      { subject: "Programming", score: 92, max: 100 },
      { subject: "Database", score: 88, max: 100 }
    ],
    performanceTrend: [
      { month: "Jan", score: 75 },
      { month: "Feb", score: 78 },
      { month: "Mar", score: 82 },
      { month: "Apr", score: 85 },
      { month: "May", score: 88 },
      { month: "Jun", score: 90 }
    ],
    certificates: [
      "Python Programming Certificate",
      "Web Development Bootcamp",
      "Data Science Fundamentals"
    ]
  };

  const teacherData = {
    profile: {
      name: "Dr. Priya Singh",
      email: "priya.singh@example.com",
      mobile: "8765432109",
      aparId: "TECH-789456",
      department: "Computer Science",
      designation: "Associate Professor",
      qualifications: "Ph.D in Computer Science, M.Tech, B.Tech"
    },
    timetable: [
      { day: "Monday", time: "9:00-10:00", subject: "Data Structures", class: "CS-3A" },
      { day: "Tuesday", time: "11:00-12:00", subject: "Algorithms", class: "CS-3B" },
      { day: "Wednesday", time: "2:00-4:00", subject: "Lab Session", class: "CS-3 Lab" },
      { day: "Thursday", time: "10:00-11:00", subject: "Theory of Computation", class: "CS-4A" },
      { day: "Friday", time: "3:00-4:00", subject: "Seminar", class: "CS-4B" }
    ],
    research: [
      "Machine Learning Applications in Healthcare",
      "Optimization Algorithms for Big Data",
      "AI-based Educational Tools"
    ]
  };

  const instituteData = {
    profile: {
      name: "Delhi Technological University",
      email: "admin@dtu.ac.in",
      mobile: "011-27597000",
      aisheCode: "ENG-07531",
      address: "Shahbad Daulatpur, Main Bawana Road, Delhi - 110042",
      type: "State University",
      established: "1941"
    },
    branches: [
      { name: "Computer Engineering", students: 450, faculty: 25 },
      { name: "Electrical Engineering", students: 380, faculty: 20 },
      { name: "Mechanical Engineering", students: 420, faculty: 22 },
      { name: "Civil Engineering", students: 350, faculty: 18 }
    ],
    nirfRanking: 46,
    atRiskStudents: 35
  };

  const governmentData = {
    stats: {
      totalStudents: 15420,
      totalTeachers: 875,
      totalInstitutes: 24,
      averagePerformance: 78.5
    },
    institutePerformance: [
      { name: "DTU", performance: 92, students: 1650 },
      { name: "NSUT", performance: 89, students: 1420 },
      { name: "IITD", performance: 95, students: 1850 },
      { name: "JNU", performance: 85, students: 1320 },
      { name: "DU", performance: 88, students: 2100 }
    ]
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (formData.uniqueId && formData.password) {
      setIsLoggedIn(true);
      setUserRole(formData.role);
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    alert("Registration successful! Please login with your credentials.");
    setActiveTab("login");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole("");
    setFormData({
      fullName: "",
      mobile: "",
      email: "",
      uniqueId: "",
      password: "",
      confirmPassword: "",
      role: "student"
    });
  };

  const getUniqueIdLabel = () => {
    switch (formData.role) {
      case "student": return "Aadhaar Number";
      case "teacher": return "APAR ID";
      case "institute": return "AISHE Code";
      case "government": return "Government ID";
      default: return "Unique ID";
    }
  };

  const getUniqueIdPlaceholder = () => {
    switch (formData.role) {
      case "student": return "XXXX-XXXX-XXXX";
      case "teacher": return "TECH-XXXXXX";
      case "institute": return "ENG-XXXXX";
      case "government": return "GOV-XXXXXX";
      default: return "Your unique ID";
    }
  };

  
  // Render login/signup form

  const renderAuthForm = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          
          <h2 className="mx-auto text-2xl font-bold text-center text-gray-800 mb-6">
            {activeTab === "login" ? "Login to Education Portal" : "Create an Account"}
          </h2>
          
          <div className="flex border-b border-gray-200 mb-6">
            <button
              className={`py-2 px-4 font-medium ${activeTab === "login" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            
            <button
              className={`py-2 px-4 font-medium ${activeTab === "signup" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>
          </div>
        
          <form onSubmit={activeTab === "login" ? handleLogin : handleSignup}>
            <div className="space-y-4">
              {activeTab === "signup" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                      <option value="institute">Institute</option>
                      <option value="government">Government Admin</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {getUniqueIdLabel()}
                </label>
                <input
                  type="text"
                  name="uniqueId"
                  value={formData.uniqueId}
                  onChange={handleInputChange}
                  placeholder={getUniqueIdPlaceholder()}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              {activeTab === "signup" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              )}
            </div>
            
            <button
              type="submit"
              className="w-full mt-6 py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {activeTab === "login" ? "Login" : "Create Account"}
            </button>
          </form>
          
          {activeTab === "login" && (
            <p className="mt-4 text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <button
                className="text-blue-600 hover:underline"
                onClick={() => setActiveTab("signup")}
              >
                Sign up here
              </button>
            </p>
          )}
        </div>
      </div>
    );
  };

  // Render student dashboard
  const renderStudentDashboard = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">Student Dashboard</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Profile Information</h2>
              <div className="space-y-2">
                <p><span className="font-medium">Name:</span> {studentData.profile.name}</p>
                <p><span className="font-medium">Email:</span> {studentData.profile.email}</p>
                <p><span className="font-medium">Mobile:</span> {studentData.profile.mobile}</p>
                <p><span className="font-medium">Aadhaar:</span> {studentData.profile.aadhaar}</p>
                <p><span className="font-medium">Course:</span> {studentData.profile.course}</p>
                <p><span className="font-medium">Semester:</span> {studentData.profile.semester}</p>
                <p><span className="font-medium">Institution:</span> {studentData.profile.institution}</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Test Scores</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={studentData.testScores}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="score" fill="#8884d8" name="Score" />
                  <Bar dataKey="max" fill="#82ca9d" name="Max Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Performance Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={studentData.performanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="score" stroke="#8884d8" activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Certificates & Achievements</h2>
              <ul className="space-y-2">
                {studentData.certificates.map((cert, index) => (
                  <li key={index} className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Career Map</h2>
            <div className="flex justify-between items-center py-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <p className="font-medium">Complete Degree</p>
                <p className="text-sm text-gray-600">Expected Dec 2023</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <p className="font-medium">Internship</p>
                <p className="text-sm text-gray-600">Jan-Apr 2024</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <p className="font-medium">Job Placement</p>
                <p className="text-sm text-gray-600">May 2024</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-gray-600 font-bold">4</span>
                </div>
                <p className="font-medium">Higher Studies</p>
                <p className="text-sm text-gray-600">Future Option</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  // Render teacher dashboard
  const renderTeacherDashboard = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">Teacher Dashboard</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Profile Information</h2>
              <div className="space-y-2">
                <p><span className="font-medium">Name:</span> {teacherData.profile.name}</p>
                <p><span className="font-medium">Email:</span> {teacherData.profile.email}</p>
                <p><span className="font-medium">Mobile:</span> {teacherData.profile.mobile}</p>
                <p><span className="font-medium">APAR ID:</span> {teacherData.profile.aparId}</p>
                <p><span className="font-medium">Department:</span> {teacherData.profile.department}</p>
                <p><span className="font-medium">Designation:</span> {teacherData.profile.designation}</p>
                <p><span className="font-medium">Qualifications:</span> {teacherData.profile.qualifications}</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Class Timetable</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Day</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {teacherData.timetable.map((slot, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{slot.day}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{slot.time}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{slot.subject}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{slot.class}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Research Papers & Projects</h2>
              <ul className="space-y-3">
                {teacherData.research.map((project, index) => (
                  <li key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                    <h3 className="font-medium">{project}</h3>
                    <p className="text-sm text-gray-600">Status: Ongoing</p>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Professional Development</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">Upcoming Workshops</h3>
                  <p className="text-sm text-gray-600">AI in Education - Oct 15, 2023</p>
                </div>
                <div>
                  <h3 className="font-medium">Completed Certifications</h3>
                  <p className="text-sm text-gray-600">Advanced Pedagogical Methods (2022)</p>
                </div>
                <div>
                  <h3 className="font-medium">Student Feedback</h3>
                  <div className="flex items-center">
                    <span className="text-yellow-400">★★★★☆</span>
                    <span className="ml-2 text-sm text-gray-600">4.2/5 from 48 reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  // Render institute dashboard
  const renderInstituteDashboard = () => {
    const branchColors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
    
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">Institute Dashboard</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Institute Profile</h2>
              <div className="space-y-2">
                <p><span className="font-medium">Name:</span> {instituteData.profile.name}</p>
                <p><span className="font-medium">Email:</span> {instituteData.profile.email}</p>
                <p><span className="font-medium">Mobile:</span> {instituteData.profile.mobile}</p>
                <p><span className="font-medium">AISHE Code:</span> {instituteData.profile.aisheCode}</p>
                <p><span className="font-medium">Address:</span> {instituteData.profile.address}</p>
                <p><span className="font-medium">Type:</span> {instituteData.profile.type}</p>
                <p><span className="font-medium">Established:</span> {instituteData.profile.established}</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Branch Statistics</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={instituteData.branches}
                    dataKey="students"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {instituteData.branches.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={branchColors[index % branchColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Key Metrics</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">NIRF Ranking</h3>
                  <p className="text-2xl font-bold text-blue-600">#{instituteData.nirfRanking}</p>
                </div>
                <div>
                  <h3 className="font-medium">At-Risk Students</h3>
                  <p className="text-2xl font-bold text-red-600">{instituteData.atRiskStudents}</p>
                  <p className="text-sm text-gray-600">Students needing academic support</p>
                </div>
                <div>
                  <h3 className="font-medium">Government Schemes</h3>
                  <ul className="text-sm list-disc list-inside">
                    <li>PM Scholarship Scheme</li>
                    <li>Technical Education Quality Improvement</li>
                    <li>Research and Innovation Grant</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Student Reviews & Feedback</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <p className="font-medium">Excellent faculty and infrastructure</p>
                  <p className="text-sm text-gray-600">- Computer Science Student</p>
                  <div className="flex text-yellow-400">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  </div>
                </div>
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <p className="font-medium">Good placement opportunities</p>
                  <p className="text-sm text-gray-600">- Electrical Engineering Student</p>
                  <div className="flex text-yellow-400">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>☆</span>
                  </div>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4 py-2">
                  <p className="font-medium">Library resources could be improved</p>
                  <p className="text-sm text-gray-600">- Mechanical Engineering Student</p>
                  <div className="flex text-yellow-400">
                    <span>★</span><span>★</span><span>★</span><span>☆</span><span>☆</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  // Render government dashboard
  const renderGovernmentDashboard = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">Government Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800">Total Students</h3>
              <p className="text-3xl font-bold text-blue-600">{governmentData.stats.totalStudents.toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800">Total Teachers</h3>
              <p className="text-3xl font-bold text-green-600">{governmentData.stats.totalTeachers.toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800">Total Institutes</h3>
              <p className="text-3xl font-bold text-purple-600">{governmentData.stats.totalInstitutes}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800">Avg Performance</h3>
              <p className="text-3xl font-bold text-orange-600">{governmentData.stats.averagePerformance}%</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Institute Performance Comparison</h2>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={governmentData.institutePerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="performance" fill="#8884d8" name="Performance Score" />
                <Bar dataKey="students" fill="#82ca9d" name="Number of Students" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Regional Statistics</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Institutes</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">North</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">8</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">5,240</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">82%</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">South</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">6</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4,180</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">85%</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">East</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">5</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">3,450</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">76%</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">West</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">5</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2,550</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">79%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Scheme Utilization</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">PM Scholarship Scheme</h3>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-sm text-gray-600">75% utilization (1,125 of 1,500 students)</p>
                </div>
                <div>
                  <h3 className="font-medium">Technical Education Quality Improvement</h3>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '62%' }}></div>
                  </div>
                  <p className="text-sm text-gray-600">62% utilization (15 of 24 institutes)</p>
                </div>
                <div>
                  <h3 className="font-medium">Research and Innovation Grant</h3>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                  <p className="text-sm text-gray-600">45% utilization (₹22.5M of ₹50M)</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  // Main render function
  if (!isLoggedIn) {
    return renderAuthForm();
  }

  switch (userRole) {
    case "student":
      return renderStudentDashboard();
    case "teacher":
      return renderTeacherDashboard();
    case "institute":
      return renderInstituteDashboard();
    case "government":
      return renderGovernmentDashboard();
    default:
      return renderAuthForm();
  }
};

export default EducationalPortal;
