'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Plus, Edit, Trash2, Save, X, Upload, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '../../../contexts/AuthContext'
import PrivateRoute from '../../../components/PrivateRoute'
import Image from 'next/image'
interface Blog {
  _id: string
  type: string
  date: string
  image: string
  description: string
}

export default function BlogsPage() {
  const { loading: authLoading } = useAuth()

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <PrivateRoute>
      <BlogsContent />
    </PrivateRoute>
  )
}

function BlogsContent() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const searchParams = useSearchParams()

  const [newBlog, setNewBlog] = useState({
    type: '',
    image: '',
    description: ''
  })

  const fetchBlogs = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/blogs')
      const data = await response.json()
      if (data.success) {
        setBlogs(data.data)
      }
    } catch (error) {
      console.error('Error fetching blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  useEffect(() => {
    const editId = searchParams.get('edit')
    if (editId) {
      const blogToEdit = blogs.find(blog => blog._id === editId)
      if (blogToEdit) {
        setEditingBlog(blogToEdit)
      }
    }
  }, [searchParams, blogs])

  const handleImageUpload = async (file: File, isEditing: boolean = false) => {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('image', file)

      console.log('📤 Uploading image...', file.name)

      // Use the dedicated image upload endpoint
      const response = await fetch('http://localhost:5001/api/blogs/upload-image', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      console.log('📥 Upload response:', data)

      if (data.success) {
        if (isEditing && editingBlog) {
          setEditingBlog({ ...editingBlog, image: data.imageUrl })
        } else {
          setNewBlog({ ...newBlog, image: data.imageUrl })
        }
        alert('✅ Image uploaded successfully!')
      } else {
        alert(data.error || '❌ Failed to upload image')
      }
    } catch (error) {
      console.error('❌ Upload error:', error)
      alert('❌ Network error: Failed to upload image')
    } finally {
      setUploading(false)
    }
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>, isEditing: boolean = false) => {
    const file = event.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }

      handleImageUpload(file, isEditing)
    }
  }

  const handleAddBlog = async () => {
    if (!newBlog.image) {
      alert('Please upload an image first')
      return
    }
    if (!newBlog.type || !newBlog.description) {
      alert('Please fill all fields')
      return
    }

    try {
      console.log('Creating blog with data:', newBlog)

      const response = await fetch('http://localhost:5001/api/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: newBlog.type,
          description: newBlog.description,
          image: newBlog.image
        }),
      })

      const data = await response.json()

      console.log('Blog creation response:', data)

      if (data.success) {
        setBlogs([...blogs, data.data])
        setIsAdding(false)
        setNewBlog({ type: '', image: '', description: '' })
        alert('Blog created successfully!')
        fetchBlogs()
      } else {
        alert(data.error || 'Failed to create blog')
      }
    } catch (error) {
      console.error('Error creating blog:', error)
      alert('Network error: Failed to create blog')
    }
  }

  const handleUpdateBlog = async () => {
    if (!editingBlog) return
    if (!editingBlog.image) {
      alert('Please upload an image')
      return
    }

    try {
      const response = await fetch(`http://localhost:5001/api/blogs/${editingBlog._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editingBlog),
      })

      const data = await response.json()

      if (data.success) {
        setBlogs(blogs.map(blog => blog._id === editingBlog._id ? data.data : blog))
        setEditingBlog(null)
        alert('Blog updated successfully!')
        fetchBlogs()
      } else {
        alert(data.error || 'Failed to update blog')
      }
    } catch (error) {
      console.error('Error updating blog:', error)
      alert('Network error: Failed to update blog')
    }
  }

  const handleDeleteBlog = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      try {
        const response = await fetch(`http://localhost:5001/api/blogs/${id}`, {
          method: 'DELETE'
        })
        const data = await response.json()
        if (data.success) {
          setBlogs(blogs.filter(blog => blog._id !== id))
          alert('Blog deleted successfully!')
        }
      } catch (error) {
        console.error('Error deleting blog:', error)
        alert('Failed to delete blog')
      }
    }
  }

  const removeImage = (isEditing: boolean = false) => {
    if (isEditing && editingBlog) {
      setEditingBlog({ ...editingBlog, image: '' })
    } else {
      setNewBlog({ ...newBlog, image: '' })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blogs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/admin-dashboard" className="flex items-center text-gray-600 hover:text-gray-900 mr-4">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Blog Management</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Blog Form */}
        {isAdding && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add New Blog</h3>
              <button 
                onClick={() => setIsAdding(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {/* Image Upload Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Image
                </label>
                {!newBlog.image ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition-colors"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={(e) => handleFileSelect(e, false)}
                      accept="image/*"
                      className="hidden"
                    />
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Click to upload image</p>
                    <p className="text-sm text-gray-500">PNG, JPG, GIF up to 5MB</p>
                  </div>
                ) : (
                  <div className="relative">
<Image 
  src={`http://localhost:5001${newBlog.image}`} 
  alt="Preview" 
  width={400} // Adjust as needed
  height={192} // h-48 = 192px (12rem * 16px)
  className="w-full h-48 object-cover rounded-lg"
  priority={false} // Optional: set to true if it's above the fold
/>
                    <button
                      onClick={() => removeImage(false)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {uploading && (
                  <p className="text-blue-600 text-sm mt-2">Uploading image...</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Type
                </label>
                <input
                  type="text"
                  value={newBlog.type}
                  onChange={(e) => setNewBlog({...newBlog, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Technology, Design, Marketing"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newBlog.description}
                  onChange={(e) => setNewBlog({...newBlog, description: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter blog description..."
                />
              </div>
              <button
                onClick={handleAddBlog}
                disabled={uploading}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4 mr-2" />
                {uploading ? 'Uploading...' : 'Save Blog'}
              </button>
            </div>
          </div>
        )}

        {/* Edit Blog Form */}
        {editingBlog && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Edit Blog</h3>
              <button 
                onClick={() => setEditingBlog(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {/* Image Upload Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Image
                </label>
                {!editingBlog.image ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition-colors"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={(e) => handleFileSelect(e, true)}
                      accept="image/*"
                      className="hidden"
                    />
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Click to upload image</p>
                    <p className="text-sm text-gray-500">PNG, JPG, GIF up to 5MB</p>
                  </div>
                ) : (
                  <div className="relative">
<Image 
  src={`http://localhost:5001${editingBlog.image}`} 
  alt="Preview" 
  width={400} 
  height={192} // h-48 = 192px
  className="w-full h-48 object-cover rounded-lg"
/>
                    
                    <button
                      onClick={() => removeImage(true)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {uploading && (
                  <p className="text-blue-600 text-sm mt-2">Uploading image...</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Type
                </label>
                <input
                  type="text"
                  value={editingBlog.type}
                  onChange={(e) => setEditingBlog({...editingBlog, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={editingBlog.description}
                  onChange={(e) => setEditingBlog({...editingBlog, description: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={handleUpdateBlog}
                disabled={uploading}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4 mr-2" />
                {uploading ? 'Uploading...' : 'Update Blog'}
              </button>
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">All Blogs ({blogs.length})</h2>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Blog
          </button>
        </div>

        {/* Blogs Grid */}
        {blogs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No blogs yet</h3>
            <p className="text-gray-500 mb-6">Get started by creating your first blog post.</p>
            <button 
              onClick={() => setIsAdding(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center mx-auto"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Blog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div key={blog._id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                {blog.image ? (
<Image 
  src={`http://localhost:5001${blog.image}`} 
  alt={blog.description}
  width={400}
  height={192} // h-48 = 192px
  className="w-full h-48 object-cover"
/>
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {blog.type}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(blog.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4">{blog.description}</p>
                  <div className="flex justify-end space-x-2">
                    <button 
                      onClick={() => setEditingBlog(blog)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteBlog(blog._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}