"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { SubjectCard } from "@/components/SubjectCard";
import { Plus, X, Trash2, BookOpen } from "lucide-react";

export default function SubjectsPage() {
  const { subjects, attendance, addSubject, deleteSubject, updateSubject } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [professor, setProfessor] = useState("");
  const [requiredPercentage, setRequiredPercentage] = useState(75);

  const resetForm = () => {
    setName("");
    setCode("");
    setProfessor("");
    setRequiredPercentage(75);
    setEditingId(null);
  };

  const handleOpenModal = (subject?: typeof subjects[0]) => {
    if (subject) {
      setEditingId(subject.id);
      setName(subject.name);
      setCode(subject.code);
      setProfessor(subject.professor);
      setRequiredPercentage(subject.requiredPercentage || 75);
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code) return;

    if (editingId) {
      updateSubject(editingId, { name, code, professor, requiredPercentage });
    } else {
      addSubject({ name, code, professor, requiredPercentage, color: "#6366f1" });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-[var(--card-bg)] p-6 rounded-2xl border border-[var(--border-color)]">
        <div>
          <h1 className="text-2xl font-black mb-1">Subjects Management</h1>
          <p className="text-sm text-gray-500">Add or edit your course details</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Add Subject</span>
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map(sub => (
          <div key={sub.id} className="relative group">
            <SubjectCard subject={sub} records={attendance} onClick={() => handleOpenModal(sub)} />
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={(e) => { e.stopPropagation(); deleteSubject(sub.id); }}
                className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                title="Delete Subject"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {subjects.length === 0 && (
        <div className="text-center py-20 text-gray-500 bg-[var(--card-bg)] rounded-3xl border border-dashed border-[var(--border-color)]">
          <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No subjects added yet. Add one to get started.</p>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-[var(--card-bg)] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-[var(--border-color)]">
              <h2 className="text-xl font-bold">{editingId ? 'Edit Subject' : 'Add New Subject'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 bg-gray-100 dark:bg-gray-800 p-1.5 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Subject Name *</label>
                <input 
                  autoFocus
                  required
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  className="w-full border border-[var(--border-color)] bg-transparent rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" 
                  placeholder="e.g. Data Structures"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Subject Code *</label>
                <input 
                  required
                  value={code} 
                  onChange={e => setCode(e.target.value)}
                  className="w-full border border-[var(--border-color)] bg-transparent rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none uppercase" 
                  placeholder="e.g. CS301"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Professor Name</label>
                <input 
                  value={professor} 
                  onChange={e => setProfessor(e.target.value)}
                  className="w-full border border-[var(--border-color)] bg-transparent rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" 
                  placeholder="e.g. Dr. Sharma"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Required Attendance (%)</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="50" max="100" 
                    value={requiredPercentage} 
                    onChange={e => setRequiredPercentage(Number(e.target.value))}
                    className="flex-1 accent-indigo-600"
                  />
                  <span className="font-bold w-12 text-right">{requiredPercentage}%</span>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 font-medium rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition shadow-md">
                  {editingId ? 'Save Changes' : 'Add Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
