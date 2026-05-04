"use client";

import { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiUser, FiMail, FiPhone, FiShield, FiDollarSign, FiX } from "react-icons/fi";

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "manager" | "chef" | "delivery" | "cashier";
  salary?: number;
  status: "active" | "inactive";
  joinedDate: string;
  avatar?: string;
}

export default function AdminStaff() {
  const [showForm, setShowForm] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [filter, setFilter] = useState("all");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "cashier",
    salary: "",
    status: "active",
  });

  // Mock data - Replace with API call
  useEffect(() => {
    setStaff([
      {
        id: "1",
        name: "Admin User",
        email: "admin@dayandnight.com",
        phone: "+92 300 1234567",
        role: "admin",
        salary: 50000,
        status: "active",
        joinedDate: "2023-01-15",
      },
      {
        id: "2",
        name: "Ali Hassan",
        email: "ali@dayandnight.com",
        phone: "+92 301 2345678",
        role: "manager",
        salary: 40000,
        status: "active",
        joinedDate: "2023-03-20",
      },
      {
        id: "3",
        name: "Muhammad Ahmed",
        email: "ahmed@dayandnight.com",
        phone: "+92 302 3456789",
        role: "chef",
        salary: 35000,
        status: "active",
        joinedDate: "2023-06-10",
      },
      {
        id: "4",
        name: "Kashif Khan",
        email: "kashif@dayandnight.com",
        phone: "+92 303 4567890",
        role: "delivery",
        salary: 25000,
        status: "active",
        joinedDate: "2023-08-05",
      },
      {
        id: "5",
        name: "Sara Ahmed",
        email: "sara@dayandnight.com",
        phone: "+92 304 5678901",
        role: "cashier",
        salary: 25000,
        status: "inactive",
        joinedDate: "2023-09-15",
      },
    ]);
  }, []);

  const filteredStaff = filter === "all" ? staff : staff.filter(s => s.status === filter);

  const handleSubmit = () => {
    if (editingStaff) {
      // Update existing
      setStaff(staff.map(s => s.id === editingStaff.id ? {
        ...s,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role as any,
        salary: parseInt(formData.salary) || 0,
        status: formData.status as any,
      } : s));
    } else {
      // Add new
      const newStaff: StaffMember = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role as any,
        salary: parseInt(formData.salary) || 0,
        status: formData.status as any,
        joinedDate: new Date().toISOString(),
      };
      setStaff([...staff, newStaff]);
    }
    resetForm();
  };

  const handleEdit = (member: StaffMember) => {
    setEditingStaff(member);
    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      role: member.role,
      salary: member.salary?.toString() || "",
      status: member.status,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this staff member?")) {
      setStaff(staff.filter(s => s.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "cashier",
      salary: "",
      status: "active",
    });
    setEditingStaff(null);
    setShowForm(false);
  };

  const getRoleColor = (role: string) => {
    const colors: any = {
      admin: "bg-purple-100 text-purple-700 border-purple-300",
      manager: "bg-blue-100 text-blue-700 border-blue-300",
      chef: "bg-orange-100 text-orange-700 border-orange-300",
      delivery: "bg-green-100 text-green-700 border-green-300",
      cashier: "bg-pink-100 text-pink-700 border-pink-300",
    };
    return colors[role] || "bg-gray-100 text-gray-700";
  };

  const getRoleIcon = (role: string) => {
    const icons: any = {
      admin: FiShield,
      manager: FiUser,
      chef: FiUser,
      delivery: FiUser,
      cashier: FiDollarSign,
    };
    return icons[role] || FiUser;
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold text-gray-800">Staff Management</h2>
          <p className="text-gray-600 mt-1">Manage your restaurant team</p>
        </div>
        
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center"
        >
          <FiPlus className="w-5 h-5 mr-2" />
          Add Staff Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-600 mb-1">Total Staff</p>
          <p className="text-3xl font-bold text-gray-800">{staff.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-600 mb-1">Active</p>
          <p className="text-3xl font-bold text-green-600">{staff.filter(s => s.status === "active").length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-600 mb-1">Inactive</p>
          <p className="text-3xl font-bold text-gray-600">{staff.filter(s => s.status === "inactive").length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-600 mb-1">Monthly Payroll</p>
          <p className="text-3xl font-bold text-primary-600">Rs. {(staff.reduce((sum, s) => sum + (s.salary || 0), 0) / 1000).toFixed(0)}k</p>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="flex gap-2">
          {[
            { value: "all", label: "All Staff" },
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === item.value
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.map((member) => {
          const RoleIcon = getRoleIcon(member.role);
          
          return (
            <div key={member.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{member.name}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full border ${getRoleColor(member.role)}`}>
                      {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                    </span>
                  </div>
                </div>
                
                <span className={`px-2 py-1 text-xs rounded-full ${
                  member.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                }`}>
                  {member.status === "active" ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <FiMail className="w-4 h-4 mr-2" />
                  {member.email}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FiPhone className="w-4 h-4 mr-2" />
                  {member.phone}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FiDollarSign className="w-4 h-4 mr-2" />
                  Salary: Rs. {member.salary?.toLocaleString()}/month
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FiUser className="w-4 h-4 mr-2" />
                  Joined: {new Date(member.joinedDate).toLocaleDateString()}
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <button
                  onClick={() => handleEdit(member)}
                  className="flex-1 btn-outline text-sm py-2 flex items-center justify-center"
                >
                  <FiEdit2 className="w-4 h-4 mr-1" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(member.id)}
                  className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 text-sm py-2 rounded-lg transition-colors flex items-center justify-center"
                >
                  <FiTrash2 className="w-4 h-4 mr-1" />
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-xl font-heading font-bold">
                {editingStaff ? "Edit Staff Member" : "Add New Staff Member"}
              </h3>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-gray-600"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., Muhammad Ahmed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., ahmed@dayandnight.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., +92 300 1234567"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                    <option value="chef">Chef</option>
                    <option value="delivery">Delivery</option>
                    <option value="cashier">Cashier</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Salary (Rs.)
                </label>
                <input
                  type="number"
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., 30000"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-4">
              <button onClick={handleSubmit} className="flex-1 btn-primary">
                {editingStaff ? "Update Staff" : "Add Staff"}
              </button>
              <button onClick={resetForm} className="flex-1 btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
