import React, { useEffect, useState } from "react";
import {
  Users,
  GraduationCap,
  BookOpen,
  School,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import studentService from "@/services/student.service";
import teacherService from "@/services/teacher.service";

export default function Dashboard() {
  const [studentCount, setStudentCount] = useState(0);
  const [teacherCount, setTeacherCount] = useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const studentsRes =
        await studentService.getAll();
      const teachersRes =
        await teacherService.getAll();

      const students =
        studentsRes?.data || studentsRes || [];

      const teachers =
        teachersRes?.data || teachersRes || [];

      setStudentCount(students.length);
      setTeacherCount(teachers.length);
    } catch (error) {
      console.error(error);
    }
  };

  const pieData = [
    {
      name: "Students",
      value: studentCount,
    },
    {
      name: "Teachers",
      value: teacherCount,
    },
  ];

  const monthlyData = [
    { month: "Jan", total: 20 },
    { month: "Feb", total: 30 },
    { month: "Mar", total: 25 },
    { month: "Apr", total: 40 },
    { month: "May", total: 35 },
    { month: "Jun", total: 50 },
  ];

  const cards = [
    {
      title: "Students",
      value: studentCount,
      icon: GraduationCap,
      color: "bg-blue-500",
    },
    {
      title: "Teachers",
      value: teacherCount,
      icon: Users,
      color: "bg-green-500",
    },
    {
      title: "Subjects",
      value: 10,
      icon: BookOpen,
      color: "bg-purple-500",
    },
    {
      title: "Classes",
      value: 8,
      icon: School,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard Overview
        </h1>
        <p className="text-gray-500">
          Welcome back Admin 👋
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl bg-white p-6 shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    {card.value}
                  </h2>
                </div>

                <div
                  className={`${card.color} rounded-lg p-3 text-white`}
                >
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Line Chart */}
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-semibold">
            Monthly Student Growth
          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="total"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-semibold">
            Student vs Teacher
          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >
                <Cell fill="#2563eb" />
                <Cell fill="#16a34a" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-semibold">
            Recent Students
          </h3>

          <div className="space-y-3">
            <div className="border-b pb-2">
              Student A
            </div>
            <div className="border-b pb-2">
              Student B
            </div>
            <div className="border-b pb-2">
              Student C
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-semibold">
            Recent Teachers
          </h3>

          <div className="space-y-3">
            <div className="border-b pb-2">
              Teacher A
            </div>
            <div className="border-b pb-2">
              Teacher B
            </div>
            <div className="border-b pb-2">
              Teacher C
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}