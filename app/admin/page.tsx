"use client"

import type React from "react"

import { useState } from "react"
import { BarChart3, FileText, Users, Mail, LogOut } from "lucide-react"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginData, setLoginData] = useState({ email: "", password: "" })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement actual authentication with backend
    if (loginData.email && loginData.password) {
      setIsAuthenticated(true)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center p-4">
        <div className="bg-background rounded-xl shadow-lg p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-foreground mb-2 text-center">Admin Dashboard</h1>
          <p className="text-muted-foreground text-center mb-8">Masuk untuk mengelola konten</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="admin@gawaimutu.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Masuk
            </button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-6">
            Demo: Gunakan email dan password apapun untuk masuk
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          {[
            { id: "overview", label: "Overview", icon: BarChart3 },
            { id: "blog", label: "Blog", icon: FileText },
            { id: "team", label: "Tim", icon: Users },
            { id: "messages", label: "Pesan", icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? "text-primary border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-foreground">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: "Total Blog Posts", value: "15", icon: FileText },
                { label: "Team Members", value: "8", icon: Users },
                { label: "Messages", value: "42", icon: Mail },
                { label: "Products", value: "6", icon: BarChart3 },
              ].map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="bg-card rounded-xl border border-border p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm">{stat.label}</p>
                        <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                      </div>
                      <Icon className="text-primary/20" size={40} />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Recent Activity */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Aktivitas Terbaru</h3>
              <div className="space-y-4">
                {[
                  { action: "Blog post published", time: "2 jam lalu" },
                  { action: "New message received", time: "5 jam lalu" },
                  { action: "Team member updated", time: "1 hari lalu" },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-3 border-b border-border last:border-0"
                  >
                    <p className="text-foreground">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Blog Tab */}
        {activeTab === "blog" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Kelola Blog</h2>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Tambah Artikel
              </button>
            </div>

            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Judul</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Kategori</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { title: "Panduan Transformasi Digital", category: "Digital", status: "Published" },
                    { title: "Best Practices Web Development", category: "Development", status: "Published" },
                    { title: "Keamanan Data Online", category: "Security", status: "Draft" },
                  ].map((post, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-foreground">{post.title}</td>
                      <td className="px-6 py-4 text-muted-foreground">{post.category}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            post.status === "Published"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm space-x-2">
                        <button className="text-primary hover:text-primary/80 transition-colors">Edit</button>
                        <button className="text-destructive hover:text-destructive/80 transition-colors">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Team Tab */}
        {activeTab === "team" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Kelola Tim</h2>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Tambah Anggota
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Ahmad Wijaya", position: "Backend Developer" },
                { name: "Dita Kusuma", position: "Frontend Developer" },
                { name: "Budi Santoso", position: "Project Manager" },
              ].map((member, index) => (
                <div key={index} className="bg-card rounded-xl border border-border p-6">
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{member.position}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 text-sm bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors">
                      Edit
                    </button>
                    <button className="flex-1 px-3 py-2 text-sm bg-destructive/10 text-destructive rounded hover:bg-destructive/20 transition-colors">
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === "messages" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Pesan Masuk</h2>

            <div className="space-y-4">
              {[
                {
                  name: "John Doe",
                  email: "john@example.com",
                  subject: "Inquiry tentang Web Development",
                  status: "new",
                },
                {
                  name: "Jane Smith",
                  email: "jane@example.com",
                  subject: "Pertanyaan tentang Mobile App",
                  status: "read",
                },
                {
                  name: "Bob Johnson",
                  email: "bob@example.com",
                  subject: "Proposal Kerjasama",
                  status: "replied",
                },
              ].map((message, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{message.name}</h3>
                      <p className="text-sm text-muted-foreground">{message.email}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        message.status === "new"
                          ? "bg-blue-100 text-blue-800"
                          : message.status === "read"
                            ? "bg-gray-100 text-gray-800"
                            : "bg-green-100 text-green-800"
                      }`}
                    >
                      {message.status === "new" ? "Baru" : message.status === "read" ? "Dibaca" : "Dibalas"}
                    </span>
                  </div>
                  <p className="text-foreground mb-4">{message.subject}</p>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-sm bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors">
                      Lihat Detail
                    </button>
                    <button className="px-4 py-2 text-sm bg-muted text-foreground rounded hover:bg-muted/80 transition-colors">
                      Balas
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
