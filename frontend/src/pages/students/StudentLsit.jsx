import React, { useEffect, useState } from "react";
import { Search, Plus, Edit, Trash2 } from "lucide-react";
import studentService from "@/services/student.service";
import StudentCreate from "./StudentCreate";
import StudentEditModal from "./StudentEdit";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);

      const res = await studentService.getAll();
      const data = res?.data || res || [];

      setStudents(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (!id) return;

      await studentService.remove(id);

      setCurrentPage(1);
      fetchStudents();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // Pagination Logic
  const indexOfLastStudent = currentPage * itemsPerPage;
  const indexOfFirstStudent =
    indexOfLastStudent - itemsPerPage;

  const currentStudents = students.slice(
    indexOfFirstStudent,
    indexOfLastStudent
  );

  const totalPages = Math.ceil(
    students.length / itemsPerPage
  );

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Student Management
          </h1>
          <p className="text-gray-500">
            Manage student information
          </p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Student
        </button>
      </div>

      {/* SEARCH */}
      <div className="rounded-lg bg-white p-4 shadow">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search student..."
            className="w-full rounded-lg border py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-lg bg-white shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">
                No
              </th>

              <th className="px-6 py-3 text-left">
                Full Name
              </th>

              <th className="px-6 py-3 text-left">
                Sex
              </th>

              <th className="px-6 py-3 text-left">
                Status
              </th>

              <th className="px-6 py-3 text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="py-6 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : currentStudents.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="py-6 text-center"
                >
                  No students found
                </td>
              </tr>
            ) : (
              currentStudents.map(
                (student, index) => (
                  <tr
                    key={
                      student.id_student ||
                      index
                    }
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      {indexOfFirstStudent +
                        index +
                        1}
                    </td>

                    <td className="px-6 py-4 font-medium">
                      {student.full_name}
                    </td>

                    <td className="px-6 py-4">
                      {student.sex}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm ${
                          student.status ===
                          "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">

                        {/* EDIT */}
                        <button
                          onClick={() => {
                            setSelectedStudent(
                              student
                            );
                            setEditOpen(true);
                          }}
                          className="rounded bg-yellow-100 p-2 text-yellow-600 hover:bg-yellow-200"
                        >
                          <Edit size={16} />
                        </button>

                        {/* DELETE */}
                        <button
                          onClick={() => {
                            const id =
                              student.id_student;

                            if (!id) {
                              console.error(
                                "Missing student ID:",
                                student
                              );
                              return;
                            }

                            if (
                              window.confirm(
                                "Delete student?"
                              )
                            ) {
                              handleDelete(id);
                            }
                          }}
                          className="rounded bg-red-100 p-2 text-red-600 hover:bg-red-200"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {!loading && students.length > 0 && (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

          <p className="text-sm text-gray-500">
            Showing {indexOfFirstStudent + 1} -{" "}
            {Math.min(
              indexOfLastStudent,
              students.length
            )}{" "}
            of {students.length} students
          </p>

          <div className="flex gap-2">

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(
                  currentPage - 1
                )
              }
              className="rounded border px-3 py-2 disabled:opacity-50"
            >
              Previous
            </button>

            {[...Array(totalPages)].map(
              (_, index) => (
                <button
                  key={index}
                  onClick={() =>
                    setCurrentPage(
                      index + 1
                    )
                  }
                  className={`rounded px-3 py-2 ${
                    currentPage ===
                    index + 1
                      ? "bg-blue-600 text-white"
                      : "border"
                  }`}
                >
                  {index + 1}
                </button>
              )
            )}

            <button
              disabled={
                currentPage === totalPages
              }
              onClick={() =>
                setCurrentPage(
                  currentPage + 1
                )
              }
              className="rounded border px-3 py-2 disabled:opacity-50"
            >
              Next
            </button>

          </div>
        </div>
      )}

      {/* CREATE MODAL */}
      {openModal && (
        <StudentCreate
          isOpen={openModal}
          onClose={() =>
            setOpenModal(false)
          }
          onSuccess={fetchStudents}
        />
      )}

      {/* EDIT MODAL */}
      {editOpen && (
        <StudentEditModal
          isOpen={editOpen}
          onClose={() =>
            setEditOpen(false)
          }
          onSuccess={fetchStudents}
          student={selectedStudent}
        />
      )}
    </div>
  );
}