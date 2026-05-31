import React, { useEffect, useState } from "react";
import teacherService from "@/services/teacher.service";

export default function TeacherEdit({ isOpen, onClose, onSuccess, teacher }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    sex: "",
    subject: "",
    email: "",
    status: "Active",
  });

  useEffect(() => {
    if (teacher) {
      setFormData(teacher);
    }
  }, [teacher]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await teacherService.update(teacher.id_teacher, formData);
      await onSuccess();

      onClose();

    } catch (err) {
      console.error(err);
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">

        <h2 className="text-xl font-bold mb-3">Edit Teacher</h2>

        <form onSubmit={handleUpdate} className="space-y-3">

          <input name="full_name" value={formData.full_name} onChange={handleChange} className="border p-2 w-full" />
          <input name="sex" value={formData.sex} onChange={handleChange} className="border p-2 w-full" />
          <input name="subject" value={formData.subject} onChange={handleChange} className="border p-2 w-full" />
          <input name="email" value={formData.email} onChange={handleChange} className="border p-2 w-full" />

          <button className="bg-blue-600 text-white px-4 py-2 w-full">
            {loading ? "Updating..." : "Update"}
          </button>

        </form>

      </div>
    </div>
  );
}