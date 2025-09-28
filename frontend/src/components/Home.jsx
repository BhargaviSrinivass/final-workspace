import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  const features = [
    {
      icon: "👥",
      title: "Real-Time Collaboration",
      description: "Multi-user editing, presence indicators, instant updates with voice/video/text chat integration"
    },
    {
      icon: "∞",
      title: "Infinite Canvas",
      description: "Seamless zooming, panning, and layering with unlimited objects and scaling"
    },
    {
      icon: "🤖",
      title: "AI-Driven Diagram Generation",
      description: "Auto-suggestions, context-aware enhancements, and intelligent shape recognition"
    },
    {
      icon: "✍️",
      title: "Handwriting & Shape Recognition",
      description: "Converts scribbles into polished text and diagrams with natural inputs"
    },
    {
      icon: "🧠",
      title: "AI Brainstorming & Mind Mapping",
      description: "Topic suggestion, idea expansion, clustering, and visual organization using generative AI"
    },
    {
      icon: "📚",
      title: "Templates Library",
      description: "Pre-built templates for org charts, mind maps, Kanban boards, sprints, and process flows"
    },
    {
      icon: "🔌",
      title: "Advanced Integrations",
      description: "Syncs with Slack, Teams, Zoom, Jira, Trello, Google Workspace, and cloud storage"
    },
    {
      icon: "🕰️",
      title: "Version History & Undo/Redo",
      description: "Full document history for collaborative editing with easy rollbacks and change tracking"
    },
    {
      icon: "📊",
      title: "Interactive Widgets",
      description: "Polls, votes, sticky notes, timers, tags, attachments, and embedded media"
    },
    {
      icon: "📎",
      title: "Rich Media Support",
      description: "Drag-and-drop for images, videos, PDFs, code snippets, and live embeds"
    },
    {
      icon: "✏️",
      title: "AI Writing & Summarization",
      description: "Automatic document generation, summarization, and meeting notes"
    },
    {
      icon: "🔐",
      title: "Access Control & Permissions",
      description: "Role-based sharing, workspace management, and granular privacy settings"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-4xl">W</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">WeaveSpace</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            The ultimate collaborative workspace where ideas come to life. AI-powered tools meet 
            infinite canvas creativity for teams that want to achieve more together.
          </p>
          <div className="space-x-4 mb-16">
            <Link
              to="/signup"
              className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-800 transition duration-200 font-medium text-lg shadow-lg hover:shadow-xl"
            >
              Start Creating Free
            </Link>
            <Link
              to="/about"
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-white hover:border-gray-400 transition duration-200 font-medium text-lg"
            >
              See How It Works
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to <span className="bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">Collaborate Better</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Powerful features designed to transform how your team works together
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-100 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your Collaboration?
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of teams already using WeaveSpace to streamline their workflow and boost productivity.
          </p>
          <div className="space-x-4">
            <Link
              to="/signup"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition duration-200 font-medium text-lg"
            >
              Sign Up Free
            </Link>
            <Link
              to="/login"
              className="border border-white text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-200 font-medium text-lg"
            >
              Existing Account
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">50K+</div>
              <div className="text-gray-600 text-sm">Active Teams</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">99.9%</div>
              <div className="text-gray-600 text-sm">Uptime</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">24/7</div>
              <div className="text-gray-600 text-sm">AI Support</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">50+</div>
              <div className="text-gray-600 text-sm">Integrations</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home