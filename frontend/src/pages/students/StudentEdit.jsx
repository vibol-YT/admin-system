import React, { useEffect, useState } from "react";
import studentService from "@/services/student.service";

export default function StudentEditModal({
  isOpen,
  onClose,
  onSuccess,
  student,
}) {
  const [formData, setFormData] = useState({
    full_name: "",
    sex: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (isOpen && student) {
      setFormData({
        full_name: student.full_name || "",
        sex: student.sex || "",
        status: student.status || "Active",
      });
    }
  }, [isOpen, student]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    onClose();
    setFormData({
      full_name: "",
      sex: "",
      status: "Active",
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!student?.id_student) return; // ✅ safety fix

    try {
      setLoading(true);

      await studentService.update(student.id_student, formData);

      await onSuccess();
      handleClose();
    } catch (error) {
      console.error("Update error:", error);
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

        <h2 className="mb-4 text-xl font-bold">Edit Student</h2>

        <form onSubmit={handleUpdate} className="space-y-4">

          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full rounded-lg border p-2"
            required
          />

          <select
            name="sex"
            value={formData.sex}
            onChange={handleChange}
            className="w-full rounded-lg border p-2"
          >
            <option value="">Select Sex</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-2"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border px-4 py-2"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}