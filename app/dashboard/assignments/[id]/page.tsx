'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Users, FileText, CheckCircle, Clock, Building2, MessageSquare, Upload, Download, Edit, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

// Mock data - replace with API call
const getAssignment = (id: string) => {
  return {
    id: id,
    title: 'LGI Digital Transformation Support',
    client: 'Local Government Division',
    status: 'in-progress',
    progress: 65,
    focal: 'John Doe',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    description: 'Comprehensive digital transformation initiative for local government institutions, including policy research, system integration, and capacity building.',
    problem: 'Local government institutions need digital transformation support to modernize service delivery and improve citizen engagement.',
    approach: 'Multi-phase approach starting with needs assessment, followed by system design, pilot implementation, and comprehensive training.',
    outputs: [
      'Digital service delivery framework',
      'Integrated system with BIDA OSS',
      'Trained government officials',
      'Policy recommendations document',
    ],
    results: 'Improved service delivery efficiency by 40%, reduced processing time by 50%, and increased citizen satisfaction.',
    partners: ['BIDA', 'Local Government Division', 'UNDP'],
    milestones: [
      { id: '1', title: 'Needs Assessment', status: 'completed', dueDate: '2024-02-15', completedDate: '2024-02-10' },
      { id: '2', title: 'System Design', status: 'completed', dueDate: '2024-03-30', completedDate: '2024-03-25' },
      { id: '3', title: 'Pilot Implementation', status: 'in-progress', dueDate: '2024-05-15', completedDate: null },
      { id: '4', title: 'Training & Handover', status: 'pending', dueDate: '2024-06-30', completedDate: null },
    ],
    blockers: [],
    nextSteps: ['Complete pilot testing', 'Prepare training materials', 'Schedule stakeholder review'],
    documents: [
      { id: '1', name: 'Needs Assessment Report.pdf', type: 'PDF', uploadedDate: '2024-02-10', size: '2.4 MB' },
      { id: '2', name: 'System Architecture Diagram.pdf', type: 'PDF', uploadedDate: '2024-03-25', size: '1.8 MB' },
      { id: '3', name: 'Pilot Test Results.docx', type: 'DOCX', uploadedDate: '2024-12-10', size: '856 KB' },
    ],
    comments: [
      { id: '1', author: 'John Doe', content: 'Pilot testing is progressing well. Initial feedback from users is positive.', date: '2024-12-08', role: 'Focal' },
      { id: '2', author: 'Jane Smith', content: 'Great progress! Let\'s schedule a review meeting next week.', date: '2024-12-09', role: 'Manager' },
    ],
  }
}

export default function AssignmentDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  const [assignment, setAssignment] = useState(getAssignment(id || '1'))
  const [newComment, setNewComment] = useState('')

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      router.push('/login')
    }
  }, [router])

  const handleAddComment = () => {
    if (!newComment.trim()) return
    // In real app, send to API
    const comment = {
      id: Date.now().toString(),
      author: 'Current User',
      content: newComment,
      date: new Date().toISOString().split('T')[0],
      role: 'User',
    }
    setAssignment({
      ...assignment,
      comments: [...assignment.comments, comment],
    })
    setNewComment('')
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-5xl mx-auto">
        <Link href="/dashboard/assignments" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Assignments
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="card-modern mb-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    assignment.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                    assignment.status === 'completed' ? 'bg-green-100 text-green-700' :
                    assignment.status === 'planning' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {assignment.status.replace('-', ' ')}
                  </span>
                  <span className="text-sm text-gray-600">
                    {assignment.progress}% Complete
                  </span>
                </div>
                <h1 className="font-header text-3xl font-extrabold text-undp-dark-blue mb-4">
                  {assignment.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-dark">
                  <div className="flex items-center space-x-1">
                    <Building2 size={16} />
                    <span>{assignment.client}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users size={16} />
                    <span>Focal: {assignment.focal}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>
                      {format(new Date(assignment.startDate), 'MMM d')} - {format(new Date(assignment.endDate), 'MMM d, yyyy')}
                    </span>
                  </div>
                </div>
              </div>
              <button className="btn-secondary inline-flex items-center">
                <Edit className="mr-2" size={18} />
                Edit
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-text-dark">Overall Progress</span>
                <span className="text-sm font-bold text-undp-blue">{assignment.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-undp-blue to-undp-dark-blue h-3 rounded-full transition-all"
                  style={{ width: `${assignment.progress}%` }}
                />
              </div>
            </div>

            <p className="text-text-dark leading-relaxed">{assignment.description}</p>
          </div>

          {/* Problem, Approach, Outputs, Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="card-modern">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-3">Problem</h2>
              <p className="text-text-dark text-sm">{assignment.problem}</p>
            </div>
            <div className="card-modern">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-3">Approach</h2>
              <p className="text-text-dark text-sm">{assignment.approach}</p>
            </div>
            <div className="card-modern">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-3">Outputs</h2>
              <ul className="space-y-2">
                {assignment.outputs.map((output, idx) => (
                  <li key={idx} className="flex items-start text-sm text-text-dark">
                    <CheckCircle className="text-green-600 mr-2 mt-0.5 flex-shrink-0" size={16} />
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-modern">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-3">Results</h2>
              <p className="text-text-dark text-sm">{assignment.results}</p>
            </div>
          </div>

          {/* Milestones */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <Clock className="mr-2" size={24} />
              Milestones
            </h2>
            <div className="space-y-4">
              {assignment.milestones.map((milestone, index) => (
                <div key={milestone.id} className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    milestone.status === 'completed' ? 'bg-green-100' :
                    milestone.status === 'in-progress' ? 'bg-blue-100' :
                    'bg-gray-100'
                  }`}>
                    {milestone.status === 'completed' ? (
                      <CheckCircle className="text-green-600" size={20} />
                    ) : milestone.status === 'in-progress' ? (
                      <Clock className="text-blue-600" size={20} />
                    ) : (
                      <div className="w-4 h-4 border-2 border-gray-400 rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-semibold ${
                        milestone.status === 'completed' ? 'line-through text-gray-500' : 'text-text-dark'
                      }`}>
                        {milestone.title}
                      </h3>
                      <span className="text-xs text-gray-600">
                        Due: {format(new Date(milestone.dueDate), 'MMM d, yyyy')}
                      </span>
                    </div>
                    {milestone.completedDate && (
                      <p className="text-xs text-green-600">
                        Completed: {format(new Date(milestone.completedDate), 'MMM d, yyyy')}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="card-modern mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue flex items-center">
                <FileText className="mr-2" size={24} />
                Documents
              </h2>
              <button className="btn-secondary text-sm py-2 inline-flex items-center">
                <Upload className="mr-2" size={16} />
                Upload
              </button>
            </div>
            <div className="space-y-3">
              {assignment.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg hover:from-undp-blue/10 hover:to-undp-dark-blue/10 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="text-undp-blue" size={20} />
                    <div>
                      <p className="font-semibold text-sm text-text-dark">{doc.name}</p>
                      <p className="text-xs text-gray-600">
                        {doc.type} • {doc.size} • {format(new Date(doc.uploadedDate), 'MMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                  <button className="text-undp-blue hover:text-undp-dark-blue">
                    <Download size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div className="card-modern">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <MessageSquare className="mr-2" size={24} />
              Comments & Updates
            </h2>
            <div className="space-y-4 mb-6">
              {assignment.comments.map((comment) => (
                <div key={comment.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-sm text-text-dark">{comment.author}</span>
                      <span className="text-xs text-gray-500">{comment.role}</span>
                    </div>
                    <span className="text-xs text-gray-500">{format(new Date(comment.date), 'MMM d, yyyy')}</span>
                  </div>
                  <p className="text-sm text-text-dark">{comment.content}</p>
                </div>
              ))}
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue"
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
              />
              <button onClick={handleAddComment} className="btn-primary px-6">
                <Send className="mr-2" size={18} />
                Send
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

