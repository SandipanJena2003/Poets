import React, { useState, useEffect } from 'react';
import { Search, Heart, MessageCircle, Share, Edit3, Book, User, Settings, LogOut, Plus, Save, Eye, Trash2, BookOpen, Feather, Menu, X } from 'lucide-react';

// Mock Database
const mockPoems = [
  {
    id: 1,
    title: "Whispers of Dawn",
    body: "In the quiet moments before sunrise,\nWhen the world holds its breath,\nI find poetry in the gentle light\nThat dances through my window.\n\nEach ray tells a story\nOf hopes yet to be born,\nOf dreams that flutter like butterflies\nIn the garden of tomorrow.\n\nThe morning air carries secrets\nOf the night that came before,\nWhile dewdrops hold the promises\nOf what this day has in store.",
    author: "Sarah Chen",
    date: "2024-08-29",
    likes: 24,
    comments: 3,
    snippet: "In the quiet moments before sunrise, When the world holds its breath..."
  },
  {
    id: 2,
    title: "Digital Solitude",
    body: "Screens glow in darkened rooms,\nConnected yet alone,\nWe type our hearts into the void\nAnd wait for echoes to return.\n\nIn pixels and in code we find\nA language for our souls,\nBridge-builders in the space between\nThe real and virtual whole.\n\nOur thumbs dance across glass surfaces\nSearching for human touch,\nIn this digital age of longing\nWe've never needed love so much.",
    author: "Marcus Rivera",
    date: "2024-08-28",
    likes: 18,
    comments: 5,
    snippet: "Screens glow in darkened rooms, Connected yet alone..."
  },
  {
    id: 3,
    title: "Memory's Garden",
    body: "I tend a garden of remembrance\nWhere moments bloom eternal,\nEach petal holds a whispered word,\nEach stem a story's journal.\n\nTime may weather weathered paths,\nBut here the past grows green,\nIn poetry's immortal soil\nWhere love has always been.\n\nThe roses speak of first kisses,\nThe lilacs of childhood dreams,\nWhile forget-me-nots remind us\nNothing is quite as it seems.",
    author: "Elena Vasquez",
    date: "2024-08-27",
    likes: 31,
    comments: 7,
    snippet: "I tend a garden of remembrance Where moments bloom eternal..."
  },
  {
    id: 4,
    title: "City Rain",
    body: "Concrete drinks the falling sky,\nWashing clean the urban pain,\nEach drop a tiny messenger\nFrom heaven to the city's veins.\n\nNeon signs reflect in puddles,\nColors bleeding into night,\nWhile umbrellas dance like flowers\nIn the artificial light.",
    author: "David Park",
    date: "2024-08-26",
    likes: 15,
    comments: 2,
    snippet: "Concrete drinks the falling sky, Washing clean the urban pain..."
  }
];

const mockUser = {
  id: 1,
  name: "Alex Thompson",
  email: "alex@poetryapp.com",
  avatar: "AT"
};

const PoemApp = () => {
  // State Management
  const [currentView, setCurrentView] = useState('home');
  const [selectedPoem, setSelectedPoem] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [poems, setPoems] = useState(mockPoems);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPoems, setFilteredPoems] = useState(mockPoems);
  const [drafts, setDrafts] = useState([]);
  const [currentDraft, setCurrentDraft] = useState({ title: '', body: '' });
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // AI Search Data
  const aiSearchSuggestions = [
    "love and longing", "nature's beauty", "urban solitude", "childhood memories",
    "lost love", "hope and dreams", "seasons changing", "inner peace",
    "heartbreak", "new beginnings", "family bonds", "wanderlust",
    "melancholy", "joy and celebration", "time passing", "friendship"
  ];

  // Enhanced AI Search Functions
  const handleAISearch = async (query) => {
    setIsSearching(true);
    
    // Simulate more realistic AI processing time
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const suggestions = [];
    const lowerQuery = query.toLowerCase();
    
    // Advanced semantic analysis
    const emotionalKeywords = {
      'love': ['romantic poetry', 'heartbreak verses', 'love letters in verse', 'passion and desire', 'eternal bonds'],
      'nature': ['landscape poetry', 'seasonal changes', 'wildlife verses', 'ocean metaphors', 'mountain solitude'],
      'sad': ['melancholic poetry', 'grief and loss', 'emotional healing', 'tears and sorrow', 'lonely nights'],
      'happy': ['celebration poetry', 'uplifting verses', 'positive affirmations', 'joy and laughter', 'bright mornings'],
      'time': ['memories and nostalgia', 'aging and wisdom', 'fleeting moments', 'eternal themes', 'past and future'],
      'life': ['philosophical reflections', 'life lessons', 'human experience', 'existential poetry', 'meaning of life'],
      'dream': ['aspirations and hopes', 'nighttime visions', 'fantasy worlds', 'unconscious thoughts', 'future possibilities'],
      'death': ['mortality themes', 'remembrance poetry', 'life and death cycle', 'grief processing', 'legacy poems'],
      'family': ['childhood memories', 'parental love', 'generational bonds', 'home and belonging', 'family traditions'],
      'friendship': ['companion poems', 'loyalty themes', 'shared experiences', 'support systems', 'lasting bonds']
    };
    
    // Context-aware suggestions
    let foundMatch = false;
    Object.keys(emotionalKeywords).forEach(keyword => {
      if (lowerQuery.includes(keyword)) {
        suggestions.push(...emotionalKeywords[keyword].slice(0, 3));
        foundMatch = true;
      }
    });
    
    // Advanced pattern matching for poetic themes
    if (lowerQuery.match(/\b(rain|storm|weather)\b/)) {
      suggestions.push('weather metaphors', 'storm emotions', 'cleansing rain poetry');
    } else if (lowerQuery.match(/\b(night|dark|shadow)\b/)) {
      suggestions.push('nocturnal themes', 'darkness and light', 'shadow poetry');
    } else if (lowerQuery.match(/\b(sun|light|bright)\b/)) {
      suggestions.push('illumination themes', 'dawn poetry', 'brightness metaphors');
    } else if (lowerQuery.match(/\b(sea|ocean|water)\b/)) {
      suggestions.push('aquatic metaphors', 'depth psychology', 'flowing emotions');
    }
    
    // Fallback to general suggestions if no specific match
    if (!foundMatch && suggestions.length === 0) {
      const contextualSuggestions = aiSearchSuggestions
        .filter(s => {
          const words = lowerQuery.split(' ');
          return words.some(word => word.length > 2 && s.toLowerCase().includes(word));
        })
        .slice(0, 4);
      suggestions.push(...contextualSuggestions);
    }
    
    // Ensure we have enough suggestions
    if (suggestions.length < 4) {
      const randomSuggestions = aiSearchSuggestions
        .filter(s => !suggestions.includes(s))
        .sort(() => Math.random() - 0.5)
        .slice(0, 4 - suggestions.length);
      suggestions.push(...randomSuggestions);
    }
    
    setSearchSuggestions([...new Set(suggestions)].slice(0, 5));
    setIsSearching(false);
  };

  // Advanced AI-Enhanced Search with Multiple Algorithms
  const performAISearch = (query) => {
    if (query.trim() === '') {
      setFilteredPoems(poems);
      return;
    }

    const lowerQuery = query.toLowerCase();
    let results = [];
    let searchResults = [];

    // 1. Exact Match Search (highest priority)
    const exactMatches = poems.filter(poem => 
      poem.title.toLowerCase().includes(lowerQuery) ||
      poem.author.toLowerCase().includes(lowerQuery)
    );
    
    // 2. Content Search
    const contentMatches = poems.filter(poem => 
      poem.body.toLowerCase().includes(lowerQuery)
    );

    // 3. Advanced Semantic Keyword Expansion
    const semanticKeywords = {
      'love': {
        primary: ['heart', 'romance', 'affection', 'beloved', 'passion', 'soul', 'kiss', 'embrace'],
        secondary: ['tender', 'gentle', 'warm', 'close', 'together', 'forever', 'always', 'dear']
      },
      'nature': {
        primary: ['tree', 'flower', 'sky', 'ocean', 'mountain', 'wind', 'rain', 'sun', 'moon', 'star'],
        secondary: ['bloom', 'grow', 'forest', 'river', 'earth', 'season', 'leaf', 'branch', 'garden']
      },
      'sad': {
        primary: ['tears', 'sorrow', 'grief', 'lonely', 'melancholy', 'pain', 'hurt', 'cry'],
        secondary: ['empty', 'lost', 'dark', 'heavy', 'broken', 'ache', 'mourn', 'weep']
      },
      'happy': {
        primary: ['joy', 'smile', 'laughter', 'bright', 'celebration', 'dance', 'sing', 'light'],
        secondary: ['cheerful', 'glad', 'merry', 'pleasant', 'wonderful', 'beautiful', 'golden']
      },
      'time': {
        primary: ['memory', 'past', 'future', 'moment', 'eternity', 'forever', 'yesterday', 'tomorrow'],
        secondary: ['age', 'year', 'day', 'night', 'season', 'clock', 'hour', 'minute', 'second']
      },
      'home': {
        primary: ['family', 'childhood', 'mother', 'father', 'comfort', 'warmth', 'house', 'room'],
        secondary: ['cozy', 'safe', 'peaceful', 'familiar', 'belonging', 'nest', 'shelter']
      },
      'death': {
        primary: ['grave', 'funeral', 'departed', 'memorial', 'cemetery', 'farewell', 'goodbye'],
        secondary: ['silent', 'still', 'cold', 'final', 'eternal', 'rest', 'peace', 'spirit']
      },
      'dream': {
        primary: ['sleep', 'vision', 'imagination', 'fantasy', 'hope', 'aspire', 'wish'],
        secondary: ['cloud', 'float', 'drift', 'soar', 'flight', 'wings', 'magic']
      }
    };

    // 4. Semantic Search Implementation
    const semanticMatches = [];
    Object.keys(semanticKeywords).forEach(category => {
      if (lowerQuery.includes(category)) {
        const primaryWords = semanticKeywords[category].primary;
        const secondaryWords = semanticKeywords[category].secondary;
        
        // Primary semantic matches (higher relevance)
        const primaryMatches = poems.filter(poem => 
          primaryWords.some(keyword => 
            poem.body.toLowerCase().includes(keyword) || 
            poem.title.toLowerCase().includes(keyword)
          )
        );
        
        // Secondary semantic matches (lower relevance)
        const secondaryMatches = poems.filter(poem => 
          secondaryWords.some(keyword => 
            poem.body.toLowerCase().includes(keyword) || 
            poem.title.toLowerCase().includes(keyword)
          )
        );
        
        semanticMatches.push(...primaryMatches, ...secondaryMatches);
      }
    });

    // 5. Emotional Context Analysis
    const emotionalContexts = {
      'positive': ['happy', 'joy', 'love', 'hope', 'bright', 'beautiful', 'wonderful'],
      'negative': ['sad', 'dark', 'pain', 'sorrow', 'lonely', 'grief', 'tears'],
      'contemplative': ['thought', 'mind', 'soul', 'deep', 'reflect', 'wonder', 'meaning'],
      'action': ['dance', 'run', 'fly', 'move', 'walk', 'journey', 'travel']
    };

    const contextMatches = [];
    Object.keys(emotionalContexts).forEach(context => {
      const contextWords = emotionalContexts[context];
      if (contextWords.some(word => lowerQuery.includes(word))) {
        const matches = poems.filter(poem => 
          contextWords.some(word => 
            poem.body.toLowerCase().includes(word) || 
            poem.title.toLowerCase().includes(word)
          )
        );
        contextMatches.push(...matches);
      }
    });

    // 6. Pattern Matching for Poetic Phrases
    const poeticPatterns = [
      { pattern: /\b(whisper|gentle|soft)\b/g, theme: 'gentleness' },
      { pattern: /\b(storm|thunder|lightning)\b/g, theme: 'intensity' },
      { pattern: /\b(dawn|sunrise|morning)\b/g, theme: 'new beginnings' },
      { pattern: /\b(dusk|sunset|evening)\b/g, theme: 'endings' },
      { pattern: /\b(river|stream|flow)\b/g, theme: 'movement' },
      { pattern: /\b(mountain|peak|summit)\b/g, theme: 'aspiration' }
    ];

    const patternMatches = [];
    poeticPatterns.forEach(({ pattern, theme }) => {
      if (pattern.test(lowerQuery)) {
        const matches = poems.filter(poem => 
          pattern.test(poem.body.toLowerCase()) || 
          pattern.test(poem.title.toLowerCase())
        );
        patternMatches.push(...matches);
      }
    });

    // 7. Combine and Rank Results
    const allMatches = [
      ...exactMatches.map(poem => ({ ...poem, relevance: 100 })),
      ...contentMatches.map(poem => ({ ...poem, relevance: 80 })),
      ...semanticMatches.map(poem => ({ ...poem, relevance: 60 })),
      ...contextMatches.map(poem => ({ ...poem, relevance: 50 })),
      ...patternMatches.map(poem => ({ ...poem, relevance: 40 }))
    ];

    // Remove duplicates and sort by relevance
    const uniqueResults = allMatches.reduce((acc, current) => {
      const existing = acc.find(poem => poem.id === current.id);
      if (existing) {
        existing.relevance = Math.max(existing.relevance, current.relevance);
      } else {
        acc.push(current);
      }
      return acc;
    }, []);

    // Sort by relevance and remove relevance property
    results = uniqueResults
      .sort((a, b) => b.relevance - a.relevance)
      .map(({ relevance, ...poem }) => poem);

    // If no matches found, show all poems with a message
    if (results.length === 0) {
      results = poems;
    }

    setFilteredPoems(results);
  };

  // Enhanced Search Input Handler with Real-time AI Processing
  const handleSearchInput = (value) => {
    setSearchQuery(value);
    
    // Debounced AI search for better performance
    if (value.length > 2) {
      setShowSuggestions(true);
      handleAISearch(value);
      
      // Advanced search with slight delay for better UX
      setTimeout(() => {
        performAISearch(value);
      }, 300);
    } else if (value.length === 0) {
      setShowSuggestions(false);
      setSearchSuggestions([]);
      setFilteredPoems(poems);
    } else {
      setShowSuggestions(false);
      setSearchSuggestions([]);
      // Simple search for short queries
      const simpleResults = poems.filter(poem => 
        poem.title.toLowerCase().includes(value.toLowerCase()) ||
        poem.author.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredPoems(simpleResults);
    }
  };

  // Smart Search Analytics (simulated)
  const getSearchInsights = () => {
    if (!searchQuery) return null;
    
    const totalPoems = poems.length;
    const foundPoems = filteredPoems.length;
    const searchEffectiveness = Math.round((foundPoems / totalPoems) * 100);
    
    let searchType = 'keyword';
    if (filteredPoems.length > 0 && filteredPoems.length !== totalPoems) {
      const hasSemanticMatch = Object.keys({
        'love': ['heart', 'romance'], 
        'nature': ['tree', 'flower'], 
        'sad': ['tears', 'sorrow']
      }).some(key => searchQuery.toLowerCase().includes(key));
      
      searchType = hasSemanticMatch ? 'AI-semantic' : 'contextual';
    }
    
    return {
      foundPoems,
      totalPoems,
      effectiveness: searchEffectiveness,
      type: searchType
    };
  };

  // Authentication
  const handleLogin = (email, password) => {
    setIsLoggedIn(true);
    setUser(mockUser);
    setCurrentView('home');
  };

  const handleSignup = (name, email, password) => {
    setIsLoggedIn(true);
    setUser({ ...mockUser, name, email });
    setCurrentView('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentView('home');
  };

  // Poem Actions
  const handleLikePoem = (poemId) => {
    setPoems(prev => prev.map(poem => 
      poem.id === poemId ? { ...poem, likes: poem.likes + 1 } : poem
    ));
  };

  const handlePublishPoem = () => {
    if (currentDraft.title && currentDraft.body) {
      const newPoem = {
        id: Date.now(),
        ...currentDraft,
        author: user?.name || 'Anonymous',
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        comments: 0,
        snippet: currentDraft.body.substring(0, 60) + '...'
      };
      setPoems(prev => [newPoem, ...prev]);
      setCurrentDraft({ title: '', body: '' });
      setDrafts(prev => prev.filter(d => d.id !== 'current'));
      setCurrentView('home');
    }
  };

  const handleSaveDraft = () => {
    if (currentDraft.title || currentDraft.body) {
      const draftId = Date.now();
      setDrafts(prev => [...prev.filter(d => d.id !== draftId), { ...currentDraft, id: draftId, lastSaved: new Date() }]);
    }
  };

  // Auto-save effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if ((currentDraft.title || currentDraft.body) && isLoggedIn) {
        const existingDraftIndex = drafts.findIndex(d => d.id === 'current');
        if (existingDraftIndex >= 0) {
          setDrafts(prev => prev.map(d => 
            d.id === 'current' ? { ...currentDraft, id: 'current', lastSaved: new Date() } : d
          ));
        } else if (currentDraft.title || currentDraft.body) {
          setDrafts(prev => [...prev, { ...currentDraft, id: 'current', lastSaved: new Date() }]);
        }
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentDraft, drafts, isLoggedIn]);

  // Components
  const Header = () => (
    <header className="bg-gradient-to-r from-cream-50 to-lavender-50 border-b border-purple-100 sticky top-0 z-50 backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setCurrentView('home')}
          >
            <div className="p-2 bg-purple-100 rounded-full group-hover:bg-purple-200 transition-colors">
              <Feather className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>Poetica</h1>
              <p className="text-xs text-gray-500 font-light">Where words come alive</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <button 
              onClick={() => setCurrentView('home')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                currentView === 'home' 
                  ? 'text-purple-700 bg-purple-100 shadow-sm' 
                  : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
              }`}
            >
              Discover
            </button>
            {isLoggedIn && (
              <>
                <button 
                  onClick={() => setCurrentView('write')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    currentView === 'write' 
                      ? 'text-purple-700 bg-purple-100 shadow-sm' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  Write
                </button>
                <button 
                  onClick={() => setCurrentView('drafts')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    currentView === 'drafts' 
                      ? 'text-purple-700 bg-purple-100 shadow-sm' 
                      : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  Drafts {drafts.length > 0 && `(${drafts.length})`}
                </button>
              </>
            )}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white text-sm font-semibold">
                    {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                  </span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-800">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setCurrentView('auth')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Join Poetica
              </button>
            )}
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-purple-100 py-4">
            <nav className="flex flex-col space-y-2">
              <button 
                onClick={() => { setCurrentView('home'); setMobileMenuOpen(false); }}
                className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
                  currentView === 'home' ? 'text-purple-700 bg-purple-100' : 'text-gray-600'
                }`}
              >
                Discover Poems
              </button>
              {isLoggedIn && (
                <>
                  <button 
                    onClick={() => { setCurrentView('write'); setMobileMenuOpen(false); }}
                    className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
                      currentView === 'write' ? 'text-purple-700 bg-purple-100' : 'text-gray-600'
                    }`}
                  >
                    Write Poetry
                  </button>
                  <button 
                    onClick={() => { setCurrentView('drafts'); setMobileMenuOpen(false); }}
                    className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
                      currentView === 'drafts' ? 'text-purple-700 bg-purple-100' : 'text-gray-600'
                    }`}
                  >
                    My Drafts {drafts.length > 0 && `(${drafts.length})`}
                  </button>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );

  const AuthForm = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = () => {
      if (isSignUp) {
        handleSignup(formData.name, formData.email, formData.password);
      } else {
        handleLogin(formData.email, formData.password);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full">
          {/* Auth Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/50">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Feather className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                {isSignUp ? 'Join Our Community' : 'Welcome Back'}
              </h2>
              <p className="text-gray-600">
                {isSignUp ? 'Start your poetic journey today' : 'Continue crafting beautiful verses'}
              </p>
            </div>

            <div className="space-y-6">
              {isSignUp && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your full name"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your password"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </div>

            <div className="text-center mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-purple-600 hover:text-purple-700 text-sm font-medium transition-colors"
              >
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Join us"}
              </button>
            </div>
          </div>

          {/* Demo Notice */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 inline-block">
              This is a demo - click any button to continue
            </p>
          </div>
        </div>
      </div>
    );
  };

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-100/50 to-pink-100/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Where Words <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Dance</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              "Poetry is the rhythmical creation of beauty in words." — Edgar Allan Poe
            </p>
            
            {/* AI-Powered Search Bar */}
            <div className="max-w-2xl mx-auto mb-12">
              <div className="relative">
                <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                  <Search className="h-6 w-6" />
                </div>
                <input
                  type="text"
                  placeholder="Search poems by theme, emotion, or phrase... ✨ AI-powered"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  onFocus={() => searchQuery.length > 2 && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="w-full pl-16 pr-6 py-5 text-lg bg-white/80 backdrop-blur-lg border border-white/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent shadow-xl hover:shadow-2xl transition-all duration-300 placeholder-gray-500"
                />
                
                {isSearching && (
                  <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
                  </div>
                )}
                
                {/* Enhanced AI Search Suggestions with Categories */}
                {showSuggestions && searchSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-3 bg-white/95 backdrop-blur-lg border border-white/50 rounded-2xl shadow-2xl z-20 overflow-hidden">
                    <div className="p-4 border-b border-gray-100">
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-purple-600 font-semibold flex items-center">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mr-2 animate-pulse"></div>
                          AI-Powered Suggestions
                        </div>
                        <div className="text-xs text-gray-500 bg-purple-50 px-2 py-1 rounded-full">
                          Semantic Search Active
                        </div>
                      </div>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {searchSuggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            handleSearchInput(suggestion);
                            setShowSuggestions(false);
                          }}
                          className="w-full text-left px-6 py-4 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-700 transition-all duration-200 border-b border-gray-50 last:border-b-0 group"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mr-3 group-hover:from-purple-200 group-hover:to-pink-200 transition-colors">
                                <Search className="h-4 w-4 text-purple-600" />
                              </div>
                              <div>
                                <div className="font-medium">{suggestion}</div>
                                <div className="text-xs text-gray-500 mt-1">
                                  AI-curated theme • Semantic match
                                </div>
                              </div>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                                Search
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                      
                      {/* AI Search Tips */}
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-t border-purple-100">
                        <div className="text-xs text-gray-600 space-y-1">
                          <div className="font-medium text-purple-700 mb-2">💡 AI Search Tips:</div>
                          <div>• Try emotions: "melancholy", "euphoria", "nostalgia"</div>
                          <div>• Use themes: "urban solitude", "childhood memories"</div>
                          <div>• Search concepts: "time passing", "lost love"</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Search Results Info */}
              {searchQuery && (
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 inline-block">
                    {isSearching ? (
                      <span className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600 mr-2"></div>
                        AI is analyzing your search...
                      </span>
                    ) : (
                      <span>
                        Found {filteredPoems.length} poem{filteredPoems.length !== 1 ? 's' : ''} 
                        {filteredPoems.length !== poems.length && (
                          <span className="text-purple-600 font-medium ml-1">✨ AI-enhanced</span>
                        )}
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Poems Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Featured Poetry
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover beautiful verses from our community of poets. Each piece tells a unique story waiting to be explored.
          </p>
        </div>
        
        {filteredPoems.length === 0 ? (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No poems found</h3>
            <p className="text-gray-500 mb-6">Try searching for different themes or keywords</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition-colors"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPoems.map((poem) => (
              <article 
                key={poem.id}
                className="group bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 cursor-pointer transform hover:-translate-y-2 hover:scale-105"
                onClick={() => {
                  setSelectedPoem(poem);
                  setCurrentView('reader');
                }}
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {poem.title}
                  </h3>
                  <p className="text-purple-600 text-sm font-medium mb-4">by {poem.author}</p>
                  <div className="prose prose-sm">
                    <p className="text-gray-700 leading-relaxed italic" style={{ fontFamily: 'Lora, serif' }}>
                      "{poem.snippet}"
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-gray-500">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{poem.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-500">
                      <MessageCircle className="h-4 w-4" />
                      <span className="text-sm">{poem.comments}</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">
                    {poem.date}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const PoemReader = () => {
    const [liked, setLiked] = useState(false);

    const handleLike = () => {
      setLiked(!liked);
      if (!liked) {
        handleLikePoem(selectedPoem.id);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button 
            onClick={() => setCurrentView('home')}
            className="mb-8 flex items-center space-x-2 text-purple-600 hover:text-purple-700 transition-colors group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
            <span>Back to Poems</span>
          </button>

          <article className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
            <header className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                {selectedPoem.title}
              </h1>
              <div className="space-y-2 text-gray-600">
                <p className="text-xl">by <span className="font-semibold text-purple-600">{selectedPoem.author}</span></p>
                <p className="text-sm text-gray-500">{selectedPoem.date}</p>
              </div>
            </header>

            <div className="max-w-3xl mx-auto mb-12">
              <div className="prose prose-xl max-w-none text-center leading-relaxed" style={{ fontFamily: 'Lora, serif' }}>
                <div className="text-gray-800 whitespace-pre-line text-xl md:text-2xl leading-loose">
                  {selectedPoem.body}
                </div>
              </div>
            </div>

            <footer className="pt-8 border-t border-gray-200">
              <div className="flex items-center justify-center space-x-8">
                <button 
                  onClick={handleLike}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-full transition-all duration-200 ${
                    liked 
                      ? 'text-red-600 bg-red-50 shadow-md' 
                      : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  <Heart className={`h-6 w-6 ${liked ? 'fill-current' : ''}`} />
                  <span className="font-medium">{selectedPoem.likes + (liked ? 1 : 0)}</span>
                </button>
                
                <button className="flex items-center space-x-3 px-6 py-3 rounded-full text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200">
                  <MessageCircle className="h-6 w-6" />
                  <span className="font-medium">{selectedPoem.comments}</span>
                </button>
                
                <button className="flex items-center space-x-3 px-6 py-3 rounded-full text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-200">
                  <Share className="h-6 w-6" />
                  <span className="font-medium">Share</span>
                </button>
              </div>
            </footer>
          </article>
        </div>
      </div>
    );
  };

  const WritePoem = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your Creative Sanctuary
          </h1>
          <p className="text-gray-600 text-lg">Let your thoughts flow onto the digital canvas</p>
        </div>

        <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
          <div className="mb-8">
            <input
              type="text"
              placeholder="Untitled Poem"
              value={currentDraft.title}
              onChange={(e) => setCurrentDraft(prev => ({ ...prev, title: e.target.value }))}
              className="w-full text-3xl md:text-4xl font-bold text-gray-800 placeholder-gray-400 border-none outline-none bg-transparent"
              style={{ fontFamily: 'Playfair Display, serif' }}
            />
          </div>

          <div className="mb-8">
            <textarea
              placeholder="Begin your poem here...

Let each line breathe with meaning,
Each word dance with purpose,
Each stanza tell its story..."
              value={currentDraft.body}
              onChange={(e) => setCurrentDraft(prev => ({ ...prev, body: e.target.value }))}
              className="w-full h-96 md:h-[500px] text-xl text-gray-800 placeholder-gray-400 border-none outline-none bg-transparent resize-none leading-relaxed"
              style={{ fontFamily: 'Lora, serif' }}
            />
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-500 flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Auto-saving...</span>
            </div>
            
            <div className="flex space-x-4">
              <button 
                onClick={handleSaveDraft}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Save className="h-5 w-5" />
                <span>Save Draft</span>
              </button>
              
              <button 
                onClick={handlePublishPoem}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                disabled={!currentDraft.title || !currentDraft.body}
              >
                <BookOpen className="h-5 w-5" />
                <span>Publish</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const DraftsPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your Drafts
          </h1>
          <p className="text-gray-600">Works in progress, waiting to be perfected</p>
        </div>
        
        {drafts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Edit3 className="h-10 w-10 text-purple-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">No drafts yet</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Start writing your first poem. Your words have the power to move hearts and touch souls.
            </p>
            <button 
              onClick={() => setCurrentView('write')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Start Writing
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {drafts.map((draft) => (
              <div 
                key={draft.id}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {draft.title || 'Untitled'}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3" style={{ fontFamily: 'Lora, serif' }}>
                  {draft.body.substring(0, 100)}...
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Last saved: {draft.lastSaved ? new Date(draft.lastSaved).toLocaleDateString() : 'Just now'}
                </p>
                
                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      setCurrentDraft({ title: draft.title, body: draft.body });
                      setCurrentView('write');
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-sm font-medium flex-1 justify-center"
                  >
                    <Edit3 className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                  
                  <button 
                    onClick={() => setDrafts(prev => prev.filter(d => d.id !== draft.id))}
                    className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors text-sm font-medium"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-gradient-to-r from-purple-100/50 to-pink-100/50 border-t border-purple-200/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-purple-100 rounded-full">
                <Feather className="h-8 w-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>Poetica</h3>
                <p className="text-sm text-gray-500">Where words come alive</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed max-w-md">
              A sanctuary for poets and poetry lovers. Share your verses, discover new voices, 
              and let your creativity flourish in our community of wordsmiths.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center hover:bg-purple-200 transition-colors cursor-pointer">
                <span className="text-purple-600 font-bold text-sm">f</span>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center hover:bg-purple-200 transition-colors cursor-pointer">
                <span className="text-purple-600 font-bold text-sm">t</span>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center hover:bg-purple-200 transition-colors cursor-pointer">
                <span className="text-purple-600 font-bold text-sm">i</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Community</h4>
            <ul className="space-y-3 text-gray-600">
              <li><a href="#" className="hover:text-purple-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Guidelines</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Legal</h4>
            <ul className="space-y-3 text-gray-600">
              <li><a href="#" className="hover:text-purple-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Help Center</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-purple-200/50 mt-12 pt-8">
          <div className="text-center">
            <p className="text-gray-600 mb-4 text-lg italic" style={{ fontFamily: 'Playfair Display, serif' }}>
              "Poetry is the spontaneous overflow of powerful feelings." — William Wordsworth
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 Poetica. Made with ❤️ for poets everywhere.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );

  // Main Render
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {currentView !== 'auth' && <Header />}
      
      <main className="flex-1">
        {currentView === 'auth' && <AuthForm />}
        {currentView === 'home' && <HomePage />}
        {currentView === 'reader' && selectedPoem && <PoemReader />}
        {currentView === 'write' && isLoggedIn && <WritePoem />}
        {currentView === 'drafts' && isLoggedIn && <DraftsPage />}
        {currentView === 'write' && !isLoggedIn && (
          <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Sign in to start writing</h2>
              <button 
                onClick={() => setCurrentView('auth')}
                className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition-colors"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
        {currentView === 'drafts' && !isLoggedIn && (
          <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Sign in to view your drafts</h2>
              <button 
                onClick={() => setCurrentView('auth')}
                className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition-colors"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </main>
      
      {currentView !== 'auth' && <Footer />}
    </div>
  );
};

export default PoemApp;