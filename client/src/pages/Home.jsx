// import React from 'react'
// import Navbar from '../components/Navbar'
// import { motion } from "motion/react"
// import img from "../assets/img1.png"
// import Footer from '../components/Footer'
// import { useNavigate } from 'react-router-dom'

// function Home() {
//   const navigate = useNavigate()
//   return (
//     <div className='min-h-screen overflow-hidden bg-white text-black'>
//       <Navbar />
//       {/* top */}
//       <section className='max-w-7xl mx-auto px-8 pt-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center'>
//         <div>
//           <motion.div
//             initial={{ opacity: 0, x: -60 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             whileHover={{ rotateX: 6, rotateY: -6 }}
//             className="transform-gpu"
//             style={{ transformStyle: "preserve-3d" }}
//           >
//             <motion.h1 className="text-5xl lg:text-6xl font-extrabold leading-tight
//               bg-gradient-to-br from-black/90 via-black/60 to-black/90
//               bg-clip-text text-transparent"
//               whileHover={{ y: -4 }}
//               style={{
//                 transform: "translateZ(40px)",
//                 textShadow: "0 18px 40px rgba(0,0,0,0.25)",
//               }}
//             >
//               Create Smart <br /> AI Notes in Seconds


//             </motion.h1>

//             <motion.p whileHover={{ y: -2 }}
//               className=' mt-6 max-w-xl text-lg
//               bg-gradient-to-br from-gray-700 via-gray-500/80 to-gray-700
//               bg-clip-text text-transparent'
//               style={{
//                 transform: "translateZ(40px)",
//                 textShadow: "0 18px 40px rgba(0,0,0,0.25)",
//               }}
//             >
//               Generate exam-focused notes, project documentation,
//               flow diagrams and revision-ready content using AI —
//               faster, cleaner and smarter.

//             </motion.p>
            

//           </motion.div>

//           <motion.button
//             onClick={()=>navigate("/notes")}
//               whileHover={{
//                 scale: 1.07
//               }}
//               whileTap={{ scale: 0.97 }}
              
//               className='mt-10 px-10 py-3 rounded-xl
//                           flex items-center gap-3
//                           bg-gradient-to-br from-black/90 via-black/80 to-black/90
//                           border border-white/10
//                           text-white font-semibold text-lg
//                           shadow-[0_25px_60px_rgba(0,0,0,0.7)]'>
              
//               Get Started


//             </motion.button>
//         </div>


//         <motion.div 
//          initial={{ opacity: 0, x: 60 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.7 }}
//           whileHover={{
//             y: -12,
//             rotateX: 8,
//             rotateY: -8,
//             scale: 1.05,
//           }}
//           className="transform-gpu"
//           style={{ transformStyle: "preserve-3d" }}
//         >
//           <div className='overflow-hidden'>
//             <img src={img} alt="img" 
//               style={{ transform: "translateZ(35px)" }} />

//           </div>

//         </motion.div>

//       </section>

//       {/* bottom */}
//       <section className='max-w-6xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-4 gap-10'>
//         <Feature icon="📘" title="Exam Notes" des="High-yield exam-oriented notes with revision points."/>
//         <Feature icon="📂" title="Project Notes" des="Well-structured content for assignments and projects." />
//         <Feature icon="📊" title="Diagrams" des="Auto-generated visual diagrams for clarity." />
//         <Feature icon="⬇️" title="PDF Download" des="Download clean, printable PDFs instantly." />

//       </section>
//       <Footer/>

//     </div>
//   )
// }

// function Feature({icon , title , des}){
//     return(
//         <motion.div 
//         whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.05 }}
//        transition={{ type: "spring", stiffness: 200, damping: 18 }}
//         className='relative rounded-2xl p-6
//         bg-gradient-to-br from-black/90 via-black/80 to-black/90
//         backdrop-blur-2xl
//         border border-white/10
//         shadow-[0_30px_80px_rgba(0,0,0,0.7)]
//         text-white'
//          style={{ transformStyle: "preserve-3d" }}
//         >
         
//             <div className='relative z-10' style={{ transform: "translateZ(30px)" }}>
//                  <div className="text-4xl mb-3">{icon}</div>
//         <h3 className="text-lg font-semibold mb-2">{title}</h3>
//         <p className="text-gray-300 text-sm leading-relaxed">{des}</p>

//             </div>
          


//         </motion.div>
//     )
// }

// export default Home


import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getDashboardStats } from "../services/api";
import Navbar from "../components/Navbar";


function Home() {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);

  const [stats, setStats] = useState({
    totalNotes: 0,
    totalQuizzes: 0,
    credits: 0,
    weakTopicsCount: 0,
    recentNotes: [],
    latestWeakTopics: {},
    userName: "User",
  });

  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchStats = async () => {
    try {
      const res = await getDashboardStats();
      console.log("Dashboard Response:", res);

      if (res?.success) {
        setStats(res.stats);
      } else {
        console.log("Dashboard stats not found");
      }
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchStats();
}, []);

  const weakTopicsArray = Object.entries(stats.latestWeakTopics || {});

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f3f3f4] flex items-center justify-center">
        <div className="text-xl font-semibold text-gray-700">
          Loading dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f3f4] px-6 py-6">
      {/* Top Navbar */}
      {/* <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="rounded-[28px] bg-[#151515]/95 border border-white/10 px-8 py-5 shadow-[0_25px_70px_rgba(0,0,0,0.35)] flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg font-bold shadow-lg">
            ✨
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">ExamNotes AI</h1>
            <p className="text-sm text-gray-400">
              Personalized learning dashboard
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-5 py-3 rounded-full bg-white/10 border border-white/15 text-white flex items-center gap-3 shadow">
            <span className="text-blue-400 text-lg">💠</span>
            <span className="font-semibold">{stats.credits}</span>
            <button
              onClick={() => navigate("/pricing")}
              className="h-7 w-7 rounded-full bg-white text-black text-sm font-bold hover:scale-105 transition"
            >
              +
            </button>
          </div>

          <div className="h-12 w-12 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center text-lg">
            {stats.userName?.charAt(0)?.toUpperCase() || userData?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
        </div>
      </motion.header> */}

      <Navbar />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
        {/* Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-1 rounded-[28px] bg-[#161616]/95 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] h-fit"
        >
          <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>

          <div className="space-y-3">
            <button
              onClick={() => navigate("/notes")}
              className="w-full text-left px-4 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow hover:scale-[1.01] transition"
            >
              ➕ New Notes
            </button>

            <button
              onClick={() => navigate("/history")}
              className="w-full text-left px-4 py-3 rounded-2xl bg-white/10 text-white hover:bg-white/15 transition"
            >
              📚 Notes History
            </button>

            <button
              onClick={() => navigate("/pricing")}
              className="w-full text-left px-4 py-3 rounded-2xl bg-white/10 text-white hover:bg-white/15 transition"
            >
              💳 Add Credits
            </button>
          </div>

          <div className="mt-8 rounded-2xl bg-white/5 border border-white/10 p-4">
            <p className="text-sm text-gray-400 mb-2">Welcome back</p>
            <h3 className="text-lg font-semibold text-white">
              {stats.userName || userData?.name || "User"}
            </h3>
            <p className="text-sm text-gray-400 mt-2">
              Continue your exam preparation with smart notes and quizzes.
            </p>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Welcome Banner */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-[28px] bg-white/90 border border-gray-200 px-8 py-8 shadow-[0_15px_45px_rgba(0,0,0,0.08)]"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
              Track Your Learning,
              <br />
              Build Better Notes
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl">
              View your total notes, quiz performance, weak topics, and quickly start a new note generation flow.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/notes")}
                className="px-6 py-3 rounded-2xl bg-[#1a1a1a] text-white font-semibold shadow-[0_20px_45px_rgba(0,0,0,0.2)] hover:scale-[1.01] transition"
              >
                Get Started
              </button>

              <button
                onClick={() => navigate("/history")}
                className="px-6 py-3 rounded-2xl bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200 transition"
              >
                View History
              </button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <StatCard title="Notes Generated" value={stats.totalNotes} icon="📘" color="indigo" />
            <StatCard title="Quiz Attempts" value={stats.totalQuizzes} icon="🧠" color="green" />
            <StatCard title="Credits Left" value={stats.credits} icon="💠" color="blue" />
            <StatCard title="Weak Topics" value={stats.weakTopicsCount} icon="⚠️" color="rose" />
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Recent Notes */}
            <div className="rounded-[28px] bg-[#171717]/95 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-white">Recent Notes</h3>
                <button
                  onClick={() => navigate("/history")}
                  className="text-sm text-indigo-300 hover:text-indigo-200"
                >
                  View all
                </button>
              </div>

              {stats.recentNotes?.length > 0 ? (
                <div className="space-y-3">
                  {stats.recentNotes.map((note) => (
                    <div
                      key={note._id}
                      className="rounded-2xl bg-white/5 border border-white/10 px-4 py-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-semibold text-white">{note.topic}</p>
                        <p className="text-sm text-gray-400">
                          {new Date(note.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <button
                        onClick={() => navigate("/history")}
                        className="px-4 py-2 rounded-xl bg-white/10 text-white hover:bg-white/15 transition"
                      >
                        Open
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No notes generated yet.</p>
              )}
            </div>

            {/* Weak Topics */}
            <div className="rounded-[28px] bg-[#171717]/95 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
              <h3 className="text-xl font-bold text-white mb-5">Latest Weak Topics</h3>

              {weakTopicsArray.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    {weakTopicsArray.map(([topic, count]) => (
                      <div
                        key={topic}
                        className="px-4 py-2 rounded-full bg-red-500/10 border border-red-400/20 text-red-300 text-sm font-medium"
                      >
                        {topic} • {count} mistake{count > 1 ? "s" : ""}
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <p className="text-gray-300 leading-relaxed">
                      Revise these areas first to improve your next quiz score. Focus on concepts, definitions, and repeated mistakes.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-green-500/10 border border-green-400/20 p-4">
                  <p className="text-green-300 font-medium">
                    Great! No weak topics detected in your latest quiz.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const styles = {
    indigo: "from-indigo-50 to-indigo-100 text-indigo-700 border-indigo-100",
    green: "from-green-50 to-green-100 text-green-700 border-green-100",
    blue: "from-blue-50 to-blue-100 text-blue-700 border-blue-100",
    rose: "from-rose-50 to-rose-100 text-rose-700 border-rose-100",
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-[24px] bg-gradient-to-br ${styles[color]} border p-5 shadow-[0_12px_30px_rgba(0,0,0,0.08)]`}
    >
      <div className="text-2xl">{icon}</div>
      <p className="text-sm mt-3 opacity-80">{title}</p>
      <h2 className="text-4xl font-extrabold mt-2">{value}</h2>
    </motion.div>
  );
}

export default Home;