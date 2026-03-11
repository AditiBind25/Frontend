import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Search, UserCheck, Ban, Trash2, Mail, MapPin, School, GraduationCap, Shield, User } from 'lucide-react';
import AdminLayout from './AdminLayout';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Table from '../components/shared/Table';
import Button from '../components/shared/Button';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/company/admin/students", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStudents(res.data);
      } catch (err) {
        console.error("Failed to fetch students");
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const handleBlockToggle = async (id, currentStatus) => {
    toast.info("System Restriction: Block/Unblock feature requires backend implementation.");
  };

  const filteredStudents = students.filter(student =>
    student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
              <span className="w-8 h-[2px] bg-indigo-500" />
              Academic Registry
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Student Directory</h2>
            <p className="text-slate-500 font-medium italic mt-2 max-w-lg">Comprehensive database of registered students, academic status, and platform engagement tracking.</p>
          </div>
          <div className="bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
              <GraduationCap size={20} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Total Enrolled</p>
              <p className="text-xl font-black text-slate-900 mt-1">{students.length}</p>
            </div>
          </div>
        </header>

        {/* Operations Bar */}
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="relative flex-1 w-full group">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type="text"
              placeholder="Scan by Name, Email or Technical Skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-12 py-4 rounded-[1.5rem] border-none bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
        </div>

        {/* Table Section */}
        <Table
          headers={[
            { label: 'Student Identity' },
            { label: 'Academic Credentials' },
            { label: 'Network Origin' },
            { label: 'Platform Status' },
            { label: 'Security Actions', className: 'text-right' }
          ]}
          data={filteredStudents}
          loading={loading}
          renderRow={(student) => (
            <tr key={student._id} className="hover:bg-slate-50/50 transition-colors group">
              <td className="px-6 py-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[1.2rem] bg-indigo-50 text-indigo-600 flex items-center justify-center font-black group-hover:scale-110 duration-500 shadow-sm border border-indigo-100/50">
                    {(student.name || '?').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-black text-slate-900 tracking-tight">{student.name}</div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                      <MapPin size={10} /> {student.address || 'Location Unknown'}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    <School size={14} className="text-slate-400" />
                    {student.college || 'N/A'}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                    <GraduationCap size={14} className="text-slate-400" />
                    {student.course || 'N/A'} • Class of {student.year || 'N/A'}
                  </div>
                </div>
              </td>
              <td className="px-6 py-5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 italic">
                  <Mail size={14} className="text-slate-300" />
                  {student.email}
                </div>
              </td>
              <td className="px-6 py-5">
                <Badge
                  variant={student.isBlocked ? 'danger' : 'success'}
                  dot
                  className="font-black uppercase text-[9px] tracking-[0.1em]"
                >
                  {student.isBlocked ? 'Inhibited' : 'Operational'}
                </Badge>
              </td>
              <td className="px-6 py-5 text-right">
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={student.isBlocked ? 'text-emerald-500 p-2' : 'text-orange-400 p-2'}
                    icon={student.isBlocked ? UserCheck : Ban}
                    onClick={() => handleBlockToggle(student._id)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-400 p-2"
                    icon={Trash2}
                    onClick={() => toast.warning("Access Denied: Delete Student feature requires backend implementation.")}
                  />
                </div>
              </td>
            </tr>
          )}
          emptyMessage="No organic student signatures detected."
        />
      </div>
    </AdminLayout>
  );
};

export default ManageStudents;












// // import React, { useState } from "react";

// // function ManageStudents() {
// //   const [students] = useState([
// //     { id: 1, name: "Aditi", email: "aditi@gmail.com" },
// //     { id: 2, name: "Rahul", email: "rahul@gmail.com" },
// //   ]);

// //   // CSS-in-JS styles
// //   const styles = {
// //     container: {
// //       width: "90%",
// //       maxWidth: "900px",
// //       margin: "40px auto",
// //       textAlign: "center",
// //       fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
// //     },
// //     heading: {
// //       marginBottom: "20px",
// //       fontSize: "28px",
// //       color: "#2c3e50",
// //     },
// //     table: {
// //       width: "100%",
// //       marginTop: "20px",
// //       borderCollapse: "collapse",
// //       textAlign: "left",
// //       boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
// //     },
// //     th: {
// //       border: "1px solid #ddd",
// //       padding: "12px 15px",
// //       backgroundColor: "#2980b9",
// //       color: "#fff",
// //       textTransform: "uppercase",
// //     },
// //     td: {
// //       border: "1px solid #ddd",
// //       padding: "12px 15px",
// //     },
// //     trEven: {
// //       backgroundColor: "#f9f9f9",
// //     },
// //     trHover: {
// //       backgroundColor: "#d6eaf8",
// //     },
// //   };

// //   return (
// //     <div style={styles.container}>
// //       <h2 style={styles.heading}>Manage Students</h2>

// //       <table style={styles.table}>
// //         <thead>
// //           <tr>
// //             <th style={styles.th}>ID</th>
// //             <th style={styles.th}>Name</th>
// //             <th style={styles.th}>Email</th>
// //           </tr>
// //         </thead>

// //         <tbody>
// //           {students.map((s, index) => (
// //             <tr
// //               key={s.id}
// //               style={index % 2 === 0 ? styles.trEven : {}}
// //               onMouseEnter={(e) =>
// //                 (e.currentTarget.style.backgroundColor = styles.trHover.backgroundColor)
// //               }
// //               onMouseLeave={(e) =>
// //                 (e.currentTarget.style.backgroundColor =
// //                   index % 2 === 0 ? styles.trEven.backgroundColor : "")
// //               }
// //             >
// //               <td style={styles.td}>{s.id}</td>
// //               <td style={styles.td}>{s.name}</td>
// //               <td style={styles.td}>{s.email}</td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }

// // export default ManageStudents;

// import React, { useState } from 'react';

// const ManageStudents = () => {
//   const [students, setStudents] = useState([
//     { id: 1, name: 'Rahul Patel', email: 'rahul@gmail.com', college: 'GGSIPU', status: 'Active' },
//     { id: 2, name: 'Sneh Shah', email: 'sneh@yahoo.com', college: 'DDU', status: 'Active' },
//   ]);

//   const removeStudent = (id) => {
//     if(window.confirm("Are you sure?")) {
//       setStudents(students.filter(s => s.id !== id));
//     }
//   };

//   return (
//     <div className="p-8">
//       <h2 className="text-2xl font-bold mb-6">Manage Registered Students</h2>
//       <div className="bg-white rounded-xl shadow-md overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gray-50">
//             <tr className="text-left text-gray-600">
//               <th className="p-4">Name</th>
//               <th className="p-4">College</th>
//               <th className="p-4">Status</th>
//               <th className="p-4">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {students.map(student => (
//               <tr key={student.id} className="border-t">
//                 <td className="p-4">
//                   <div className="font-bold">{student.name}</div>
//                   <div className="text-xs text-gray-400">{student.email}</div>
//                 </td>
//                 <td className="p-4">{student.college}</td>
//                 <td className="p-4"><span className="text-green-600 font-bold">{student.status}</span></td>
//                 <td className="p-4">
//                   <button onClick={() => removeStudent(student.id)} className="text-red-500 hover:underline">Remove</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ManageStudents;


