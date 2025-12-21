'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { MessageCircle, X, Send, Bot, User, Loader, Mic, MicOff, Volume2, VolumeX, Home, Search as SearchIcon, HelpCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioItems } from '@/data/portfolio'
import { projects } from '@/data/projects'
import { events } from '@/data/events'
import { services, products } from '@/data/services'
import { courses } from '@/data/courses'
import { programs } from '@/data/programs'
import { newsItems } from '@/data/news'
import { galleryPhotos } from '@/data/gallery'

interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
}

export default function VoiceChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '👋 Hi! I\'m your AI assistant. I can help you navigate the website, search for content, and answer questions. Try saying "go to services" or "search for AI" or just type your question!',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [speechEnabled, setSpeechEnabled] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<any>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)
  const router = useRouter()
  const pathname = usePathname()

  // Initialize speech recognition with better configuration
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      const SpeechSynthesis = window.speechSynthesis

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition() as any
        
        // Enhanced configuration optimized for Asian/South Asian accents
        recognition.continuous = false
        recognition.interimResults = true // Show interim results for better UX
        
        // Try multiple language variants for better Asian accent recognition
        // en-IN (Indian English) works better for South Asian accents
        // Falls back to en-US if not available
        const preferredLang = 'en-IN' // Better for South Asian accents
        const fallbackLang = 'en-US'
        
        try {
          recognition.lang = preferredLang
        } catch (e) {
          recognition.lang = fallbackLang
        }
        
        recognition.maxAlternatives = 5 // More alternatives for accent variations
        
        // Additional settings for better accuracy
        if ('grammars' in recognition) {
          // Can add custom grammars if needed
        }
        
        let finalTranscript = ''
        let interimTranscript = ''

        recognition.onstart = () => {
          setIsListening(true)
          finalTranscript = ''
          interimTranscript = ''
          addMessage('system', '🎤 Listening... Speak clearly!')
        }

        recognition.onresult = (event: any) => {
          interimTranscript = ''
          finalTranscript = ''

          // Process all results with accent-aware handling
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const result = event.results[i]
            
            // Try to get the best alternative (highest confidence)
            let bestTranscript = result[0].transcript
            let bestConfidence = result[0].confidence || 0
            
            // Check all alternatives for better matches
            for (let j = 0; j < Math.min(result.length, 3); j++) {
              const alt = result[j]
              if (alt.confidence && alt.confidence > bestConfidence) {
                bestTranscript = alt.transcript
                bestConfidence = alt.confidence
              }
            }
            
            if (result.isFinal) {
              finalTranscript += bestTranscript + ' '
            } else {
              interimTranscript += bestTranscript
            }
          }

          // Update input with interim results for real-time feedback
          if (interimTranscript) {
            setInput(interimTranscript)
          }

          // Process final transcript with accent normalization
          if (finalTranscript) {
            let cleanedTranscript = finalTranscript.trim()
            
            // Normalize common accent variations
            cleanedTranscript = normalizeAccentVariations(cleanedTranscript)
            
            setInput(cleanedTranscript)
            setTimeout(() => {
              handleCommand(cleanedTranscript)
            }, 200)
          }
        }

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
          
          let errorMessage = 'Voice recognition error. '
          
          switch (event.error) {
            case 'no-speech':
              errorMessage = 'No speech detected. Please try again and speak clearly.'
              break
            case 'audio-capture':
              errorMessage = 'Microphone not found. Please check your microphone settings.'
              break
            case 'not-allowed':
              errorMessage = 'Microphone permission denied. Please allow microphone access in your browser settings.'
              break
            case 'network':
              errorMessage = 'Network error. Please check your internet connection.'
              break
            case 'aborted':
              // User stopped, don't show error
              return
            default:
              errorMessage += 'You can still type your message.'
          }
          
          addMessage('system', errorMessage)
        }

        recognition.onend = () => {
          setIsListening(false)
          // Auto-restart if it ended unexpectedly (not user-initiated)
          if (finalTranscript === '' && interimTranscript === '') {
            // Only restart if we're still supposed to be listening
            // This prevents infinite loops
          }
        }

        recognition.onnomatch = () => {
          addMessage('system', 'Could not understand. Please try speaking more clearly or type your message.')
        }

        recognitionRef.current = recognition
      } else {
        // Check if browser supports any form of speech recognition
        if (!(window as any).SpeechRecognition && !(window as any).webkitSpeechRecognition) {
          console.warn('Speech recognition not supported in this browser')
        }
      }

      synthRef.current = SpeechSynthesis
    }
  }, [])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addMessage = (role: 'user' | 'assistant' | 'system', content: string) => {
    const message: Message = {
      id: Date.now().toString() + Math.random(),
      role,
      content,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, message])
    return message
  }

  const speak = (text: string) => {
    if (!speechEnabled || !synthRef.current) return

    setIsSpeaking(true)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 0.8

    utterance.onend = () => {
      setIsSpeaking(false)
    }

    utterance.onerror = () => {
      setIsSpeaking(false)
    }

    synthRef.current.speak(utterance)
  }

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  // Normalize common accent variations for better command recognition
  const normalizeAccentVariations = (text: string): string => {
    let normalized = text.toLowerCase()
    
    // Common South Asian accent variations
    const accentMap: Record<string, string> = {
      // Vowel variations
      'serbices': 'services',
      'serbice': 'service',
      'portpholio': 'portfolio',
      'portpholio': 'portfolio',
      'achivements': 'achievements',
      'achivement': 'achievement',
      'partners': 'partners',
      'partnar': 'partner',
      'partnars': 'partners',
      'clients': 'clients',
      'client': 'client',
      'pipeline': 'pipeline',
      'pipelain': 'pipeline',
      'learning': 'learning',
      'larning': 'learning',
      'mission': 'mission',
      'mishun': 'mission',
      'support': 'support',
      'suppart': 'support',
      'about': 'about',
      'abaut': 'about',
      'search': 'search',
      'serch': 'search',
      'find': 'find',
      'faind': 'find',
      'go to': 'go to',
      'go tu': 'go to',
      'open': 'open',
      'opun': 'open',
      'what is': 'what is',
      'what iz': 'what is',
      'whats': 'what is',
      'tell me': 'tell me',
      'tel me': 'tell me',
      'show me': 'show me',
      'sho me': 'show me',
      'dai': 'dai',
      'd a i': 'dai',
      'd-a-i': 'dai',
      'digital': 'digital',
      'dijital': 'digital',
      'artificial': 'artificial',
      'artifishal': 'artificial',
      'intelligence': 'intelligence',
      'inteligence': 'intelligence',
      'hub': 'hub',
      'hab': 'hub',
    }
    
    // Apply accent normalization
    for (const [variation, standard] of Object.entries(accentMap)) {
      const regex = new RegExp(`\\b${variation}\\b`, 'gi')
      normalized = normalized.replace(regex, standard)
    }
    
    // Handle common phonetic variations
    normalized = normalized
      .replace(/\bth\b/gi, 'the') // "th" -> "the"
      .replace(/\bdis\b/gi, 'this') // "dis" -> "this"
      .replace(/\bdat\b/gi, 'that') // "dat" -> "that")
      .replace(/\bwat\b/gi, 'what') // "wat" -> "what"
      .replace(/\bwher\b/gi, 'where') // "wher" -> "where"
      .replace(/\bhow tu\b/gi, 'how to') // "how tu" -> "how to"
      .replace(/\bgo tu\b/gi, 'go to') // "go tu" -> "go to"
    
    return normalized.trim()
  }

  const startListening = async () => {
    // Check for microphone permission first
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: 44100, // Higher sample rate for better quality
        } 
      })
      stream.getTracks().forEach(track => track.stop()) // Stop immediately, we just needed permission
    } catch (error: any) {
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        addMessage('system', '⚠️ Microphone permission denied. Please allow microphone access in your browser settings and try again.')
        return
      } else if (error.name === 'NotFoundError') {
        addMessage('system', '⚠️ No microphone found. Please connect a microphone and try again.')
        return
      }
    }

    if (recognitionRef.current && !isListening) {
      try {
        stopSpeaking()
        setInput('') // Clear input for new recognition
        
        // Reconfigure for better accent recognition
        try {
          recognitionRef.current.lang = 'en-IN' // Indian English for South Asian accents
        } catch (e) {
          recognitionRef.current.lang = 'en-US'
        }
        
        recognitionRef.current.start()
        addMessage('system', '🎤 Listening... Speak clearly and slowly for best results!')
      } catch (error: any) {
        if (error.message?.includes('already started') || error.name === 'InvalidStateError') {
          // Stop and restart
          try {
            recognitionRef.current.stop()
            setTimeout(() => {
              try {
                recognitionRef.current.start()
              } catch (retryError) {
                addMessage('system', 'Could not start voice recognition. Please try again or type your message.')
              }
            }, 300)
          } catch (stopError) {
            addMessage('system', 'Voice recognition is busy. Please wait a moment and try again.')
          }
        } else {
          addMessage('system', 'Could not start voice recognition. Please try typing instead.')
        }
      }
    } else if (!recognitionRef.current) {
      addMessage('system', '⚠️ Voice recognition not available in this browser. Please use Chrome, Edge, or Safari, or type your message.')
    } else if (isListening) {
      addMessage('system', 'Already listening. Speak clearly!')
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  // Comprehensive page routes
  const pageRoutes: Record<string, string> = {
    'home': '/',
    'homepage': '/',
    'main': '/',
    'about': '/about',
    'about dai': '/about',
    'who we are': '/about/who-we-are',
    'why dai': '/about/why-dia',
    'why dia': '/about/why-dia',
    'for whom': '/about/for-whom',
    'how we work': '/about/how-we-work',
    'team': '/about/team',
    'contact': '/about/contact',
    'services': '/services',
    'service': '/services',
    'products': '/services',
    'portfolio': '/portfolio',
    'projects': '/portfolio',
    'achievements': '/achievements',
    'media': '/media-events',
    'events': '/media-events',
    'news': '/media-events',
    'gallery': '/media-events',
    'learning': '/learning',
    'courses': '/learning',
    'training': '/learning',
    'education': '/learning',
    'partners': '/partners',
    'partner': '/partners',
    'collaborate': '/partners/collaborate',
    'collaboration': '/partners/collaborate',
    'clients': '/clients',
    'client': '/clients',
    'pipeline': '/pipeline',
    'innovation': '/pipeline',
    'ideas': '/pipeline',
    'missions': '/missions',
    'mission': '/missions',
    'request': '/request-support',
    'support': '/request-support',
    'request support': '/request-support',
    'help': '/request-support',
    'login': '/login',
    'sign in': '/login',
    'signup': '/signup',
    'sign up': '/signup',
    'register': '/signup',
    'dashboard': '/dashboard',
    'privacy': '/privacy',
    'terms': '/terms',
    'accessibility': '/accessibility',
    'sitemap': '/sitemap',
  }

  // Navigate to page
  const navigateToPage = (query: string): string => {
    const lowerQuery = query.toLowerCase().trim()
    
    // Try exact match first
    if (pageRoutes[lowerQuery]) {
      router.push(pageRoutes[lowerQuery])
      const pageName = lowerQuery.charAt(0).toUpperCase() + lowerQuery.slice(1)
      return `✅ Navigating to ${pageName} page...`
    }

    // Try partial matches
    for (const [key, route] of Object.entries(pageRoutes)) {
      if (lowerQuery.includes(key) || key.includes(lowerQuery)) {
        router.push(route)
        const pageName = key.charAt(0).toUpperCase() + key.slice(1)
        return `✅ Navigating to ${pageName} page...`
      }
    }

    return `❌ I couldn't find a page called "${query}". Available pages: Home, About, Services, Portfolio, Achievements, Media & Events, Learning, Partners, Clients, Pipeline, Missions, Request Support, Login. Say "help" for more options.`
  }

  // Comprehensive search
  const performSearch = (query: string): string => {
    const searchTerm = query.toLowerCase().trim()
    if (!searchTerm) {
      return 'Please tell me what you want to search for.'
    }

    const results: Array<{ title: string; url: string; type: string }> = []

    // Search projects
    projects.forEach(project => {
      if (
        project.title.toLowerCase().includes(searchTerm) ||
        project.description.toLowerCase().includes(searchTerm) ||
        project.partner.toLowerCase().includes(searchTerm) ||
        project.sector.toLowerCase().includes(searchTerm)
      ) {
        results.push({ title: project.title, url: `/portfolio/${project.id}`, type: 'Project' })
      }
    })

    // Search portfolio items
    portfolioItems.forEach(item => {
      if (
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.tag.toLowerCase().includes(searchTerm)
      ) {
        results.push({ title: item.name, url: `/portfolio/${item.id}`, type: 'Product' })
      }
    })

    // Search events
    events.forEach(event => {
      if (
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm)
      ) {
        results.push({ title: event.title, url: `/media-events/events/${event.id}`, type: 'Event' })
      }
    })

    // Search news
    newsItems.forEach(news => {
      if (
        news.title.toLowerCase().includes(searchTerm) ||
        news.content.toLowerCase().includes(searchTerm) ||
        news.category.toLowerCase().includes(searchTerm)
      ) {
        results.push({ title: news.title, url: `/media-events/news/${news.id}`, type: 'News' })
      }
    })

    // Search courses
    courses.forEach(course => {
      if (
        course.title.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm) ||
        course.level.toLowerCase().includes(searchTerm)
      ) {
        results.push({ title: course.title, url: `/learning/courses/${course.id}`, type: 'Course' })
      }
    })

    // Search programs
    programs.forEach(program => {
      if (
        program.title.toLowerCase().includes(searchTerm) ||
        program.description.toLowerCase().includes(searchTerm)
      ) {
        results.push({ title: program.title, url: `/learning/programs/${program.id}`, type: 'Program' })
      }
    })

    // Search services
    const allServices = [...services, ...products]
    allServices.forEach(item => {
      if (
        item.title.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
      ) {
        results.push({ title: item.title, url: `/services`, type: 'Service' })
      }
    })

    if (results.length > 0) {
      const topResult = results[0]
      router.push(topResult.url)
      if (results.length === 1) {
        return `✅ Found: "${topResult.title}". Opening now...`
      }
      return `✅ Found ${results.length} results. Opening "${topResult.title}"... (${results.length - 1} more available)`
    }
    
    return `❌ No results found for "${query}". Try different keywords or say "help" to see what I can do.`
  }

  // Get FAQ response
  const getFAQResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()

    // DAI information
    if (lowerQuery.includes('what is dai') || lowerQuery.includes('what is digital ai hub') || lowerQuery.includes('tell me about dai')) {
      return 'The UNDP Digital & AI Hub (DAI) is a catalytic enabler of digital innovation and responsible AI in Bangladesh. We support government and UNDP projects with technical guidance, capacity building, and digital solutions. Visit the About page to learn more!'
    }

    // Services
    if (lowerQuery.includes('service') && (lowerQuery.includes('offer') || lowerQuery.includes('provide') || lowerQuery.includes('do'))) {
      return 'DAI offers: Advisory & Strategy, Service/System Design, Data Governance & DPI Guidance, AI Pilots/PoCs, Capacity Development, and Monitoring & Assessment. We also provide reusable products. Visit the Services page for details!'
    }

    // Partners
    if (lowerQuery.includes('partner') || lowerQuery.includes('collaborate') || lowerQuery.includes('work with')) {
      return 'We collaborate through MoUs, joint pilots, research initiatives, and capacity building programs. Visit the Partners page to see our current partners and learn how to collaborate!'
    }

    // Learning
    if (lowerQuery.includes('learning') || lowerQuery.includes('course') || lowerQuery.includes('training') || lowerQuery.includes('education')) {
      return 'DAI offers courses, learning programs (bootcamps, masterclasses), and a resources library. Visit the Learning page to explore our Capacity Development as a Service (CDaaS) offerings!'
    }

    // Contact
    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('phone') || lowerQuery.includes('reach')) {
      return 'You can contact DAI at info.bd@undp.org or +880 2 5566 7777. Visit the Contact page for office hours and engagement channels!'
    }

    // Portfolio
    if (lowerQuery.includes('portfolio') || lowerQuery.includes('project') || lowerQuery.includes('work') || lowerQuery.includes('done')) {
      return 'Our portfolio includes projects with government agencies, local government institutions, and partners, plus reusable technical products. Visit the Portfolio page to explore our work!'
    }

    // Pipeline
    if (lowerQuery.includes('idea') || lowerQuery.includes('innovation') || lowerQuery.includes('pipeline') || lowerQuery.includes('submit')) {
      return 'Submit innovation ideas through our Innovation Pipeline page. Your idea will go through review, selection, and potentially pilot phases. Visit the Pipeline page to submit an idea!'
    }

    // Help
    if (lowerQuery.includes('help') || lowerQuery.includes('what can you do') || lowerQuery.includes('capabilities')) {
      return `I can help you with:
• Navigation: "Go to [page]" or "Open [page]"
• Search: "Search for [keyword]" or "Find [something]"
• Information: Ask about DAI, services, partners, etc.
• Current page: "What page am I on?"

Try: "Go to services", "Search for AI", "What is DAI?"`
    }

    // Current page
    if (lowerQuery.includes('what page') || lowerQuery.includes('where am i') || lowerQuery.includes('current page')) {
      const pageName = pathname === '/' ? 'Home' : pathname.split('/').filter(Boolean).join(' ').replace(/-/g, ' ') || 'Unknown'
      return `You are currently on the ${pageName} page.`
    }

    // Stop speaking or listening
    if (lowerQuery.includes('stop')) {
      if (lowerCommand.includes('speak') || lowerQuery.includes('talking') || lowerQuery.includes('quiet')) {
        stopSpeaking()
        return 'Stopped speaking.'
      }
      if (lowerQuery.includes('listen') || isListening) {
        stopListening()
        return 'Stopped listening.'
      }
    }

    return `I can help you navigate the website, search for content, and answer questions about DAI. Try saying:
• "Go to services"
• "Search for AI projects"
• "What is DAI?"
• "Help" for more options`
  }

  // Main command handler with accent-aware processing
  const handleCommand = async (command: string) => {
    if (!command.trim()) return

    // Normalize accent variations before processing
    const normalizedCommand = normalizeAccentVariations(command)
    const lowerCommand = normalizedCommand.toLowerCase().trim()
    
    setIsTyping(true)
    addMessage('user', command) // Show original command to user

    // Small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 300))

    let response = ''

    // Navigation commands
    if (
      lowerCommand.startsWith('go to') ||
      lowerCommand.startsWith('navigate to') ||
      lowerCommand.startsWith('open') ||
      lowerCommand.startsWith('show me') ||
      lowerCommand.startsWith('take me to') ||
      lowerCommand.startsWith('visit') ||
      (lowerCommand.includes('page') && (lowerCommand.includes('go') || lowerCommand.includes('open')))
    ) {
      const pageName = command.replace(/go to|navigate to|open|show me|take me to|visit|page/gi, '').trim()
      response = navigateToPage(pageName || command)
    }
    // Search commands
    else if (
      lowerCommand.startsWith('search for') ||
      lowerCommand.startsWith('find') ||
      lowerCommand.startsWith('look for') ||
      lowerCommand.startsWith('search') ||
      (lowerCommand.includes('search') && lowerCommand.includes('for'))
    ) {
      const searchQuery = command.replace(/search for|find|look for|search/gi, '').trim()
      response = performSearch(searchQuery || command)
    }
    // Form/Request commands
    else if (
      lowerCommand.includes('form') ||
      lowerCommand.includes('request') ||
      (lowerCommand.includes('submit') && lowerCommand.includes('idea'))
    ) {
      if (lowerCommand.includes('support') || lowerCommand.includes('request')) {
        router.push('/request-support')
        response = '✅ Opening the Request Support form. You can fill it out step by step!'
      } else if (lowerCommand.includes('pipeline') || lowerCommand.includes('idea')) {
        router.push('/pipeline')
        response = '✅ Opening the Innovation Pipeline. You can submit your idea there!'
      } else {
        response = 'I can help you with the Request Support form or Innovation Pipeline submission. Which one do you need?'
      }
    }
    // FAQ and general queries
    else {
      response = getFAQResponse(command)
    }

    addMessage('assistant', response)
    speak(response)
    setIsTyping(false)
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping || isListening) return

    const command = input.trim()
    setInput('')
    await handleCommand(command)
  }

  const quickActions = [
    { label: 'Go to Services', command: 'go to services' },
    { label: 'Search for AI', command: 'search for AI' },
    { label: 'Open Portfolio', command: 'go to portfolio' },
    { label: 'What is DAI?', command: 'what is DAI' },
    { label: 'View Learning', command: 'go to learning' },
    { label: 'Request Support', command: 'go to request support' },
  ]

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen)
          stopSpeaking()
          stopListening()
        }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white rounded-full shadow-2xl flex items-center justify-center z-50 hover:scale-110 transition-transform touch-manipulation"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI Assistant"
      >
        {isOpen ? <X size={24} className="sm:w-6 sm:h-6" /> : <MessageCircle size={24} className="sm:w-6 sm:h-6" />}
        {isListening && (
          <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-2 left-2 sm:left-auto sm:right-6 sm:w-96 w-full max-w-[calc(100vw-1rem)] h-[calc(100vh-6rem)] sm:h-[600px] max-h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white p-4 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center relative">
                  <Bot size={20} />
                  {isListening && (
                    <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">AI Assistant</h3>
                  <p className="text-xs text-white/80">
                    {isListening ? '🎤 Listening...' : isSpeaking ? '🔊 Speaking...' : 'Ready to help'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setSpeechEnabled(!speechEnabled)
                    if (speechEnabled) stopSpeaking()
                  }}
                  className="text-white hover:text-gray-200 transition-colors p-1"
                  title={speechEnabled ? 'Disable voice output' : 'Enable voice output'}
                >
                  {speechEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false)
                    stopSpeaking()
                    stopListening()
                  }}
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start space-x-3 ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue'
                        : message.role === 'system'
                        ? 'bg-yellow-100'
                        : 'bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <User className="text-white" size={16} />
                    ) : message.role === 'system' ? (
                      <Mic className="text-yellow-600" size={16} />
                    ) : (
                      <Bot className="text-undp-blue" size={16} />
                    )}
                  </div>
                  <div
                    className={`flex-1 rounded-lg p-3 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white'
                        : message.role === 'system'
                        ? 'bg-yellow-50 text-yellow-800 border border-yellow-200'
                        : 'bg-gray-100 text-text-dark'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 rounded-full flex items-center justify-center">
                    <Bot className="text-undp-blue" size={16} />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <Loader className="animate-spin text-undp-blue" size={16} />
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              {messages.length <= 2 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs text-gray-500 font-semibold flex items-center">
                    <HelpCircle size={12} className="mr-1" />
                    Quick actions:
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {quickActions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleCommand(action.command)}
                        className="text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-text-dark transition-colors border border-gray-200"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-gray-200 space-y-2 bg-gray-50">
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={isListening ? stopListening : startListening}
                  className={`px-3 py-2 rounded-lg transition-all flex-shrink-0 relative ${
                    isListening
                      ? 'bg-red-500 text-white animate-pulse shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 hover:border-undp-blue'
                  }`}
                  title={isListening ? 'Stop listening (or say "stop")' : 'Start voice input (or press and hold)'}
                  disabled={isTyping}
                >
                  {isListening ? (
                    <>
                      <MicOff size={18} />
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-ping" />
                    </>
                  ) : (
                    <Mic size={18} />
                  )}
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type or click mic..."
                  className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 text-sm bg-white border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue"
                  disabled={isTyping || isListening}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSend(e as any)
                    }
                  }}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping || isListening}
                  className="px-4 py-2 bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="flex items-center justify-between px-1">
                <p className="text-xs text-gray-500">
                  💡 Try: "Go to services" • "Search for AI" • "What is DAI?"
                </p>
                {isListening && (
                  <div className="flex items-center space-x-1 text-xs text-red-600 font-semibold">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    Listening...
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
