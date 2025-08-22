function UnAuthHomePage() {
  return (
        <div className="min-h-screen bg-blue-50">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100"></div>
                <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
                <div className="absolute top-40 right-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{animationDelay: '4s'}}></div>
                
                <div className="relative max-w-7xl mx-auto px-6 py-20">
                    <div className="text-center">
                        <h1 className="text-6xl md:text-7xl font-bold text-indigo-600 mb-6 leading-tight">
                            Master Your
                            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Knowledge
                            </span>
                        </h1>
                        <p className="text-xl text-indigo-500 mb-10 max-w-3xl mx-auto leading-relaxed">
                            Discover the ultimate quiz platform where learning meets fun. Challenge yourself, compete with friends, and unlock your potential with our interactive question sets.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                            <button className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-2xl hover:shadow-indigo-500/25">
                                Get Started Free
                            </button>
                            <button className="bg-white/80 backdrop-blur-sm text-indigo-600 px-10 py-4 rounded-2xl font-bold text-lg border-2 border-indigo-200 hover:border-indigo-300 hover:bg-white transition-all duration-200 shadow-xl">
                                Learn More
                            </button>
                        </div>

                        {/* Feature Highlights */}
                        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            <div className="flex items-center justify-center space-x-3 bg-white/60 backdrop-blur-sm rounded-2xl py-4 px-6 shadow-lg">
                                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <span className="text-indigo-600 font-semibold">Instant Results</span>
                            </div>
                            
                            <div className="flex items-center justify-center space-x-3 bg-white/60 backdrop-blur-sm rounded-2xl py-4 px-6 shadow-lg">
                                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <span className="text-purple-600 font-semibold">Multiple Categories</span>
                            </div>
                            
                            <div className="flex items-center justify-center space-x-3 bg-white/60 backdrop-blur-sm rounded-2xl py-4 px-6 shadow-lg">
                                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <span className="text-green-600 font-semibold">Progress Tracking</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-indigo-600 mb-6">
                        Why Choose QuizMaster?
                    </h2>
                    <p className="text-xl text-indigo-500 max-w-3xl mx-auto">
                        Experience the next generation of interactive learning with features designed to make studying engaging and effective.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left side - Features */}
                    <div className="space-y-8">
                        <div className="flex items-start space-x-6">
                            <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-indigo-600 mb-3">Real-time Scoring</h3>
                                <p className="text-indigo-500 text-lg leading-relaxed">
                                    Get instant feedback on your performance with our advanced scoring system that tracks your progress in real-time.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-6">
                            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-purple-600 mb-3">Diverse Topics</h3>
                                <p className="text-purple-500 text-lg leading-relaxed">
                                    Explore quizzes across countless subjects from science and history to pop culture and technology.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-6">
                            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
                                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-green-600 mb-3">Community Challenges</h3>
                                <p className="text-green-500 text-lg leading-relaxed">
                                    Join weekly challenges and compete with friends to see who can achieve the highest scores.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Visual Element */}
                    <div className="relative">
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-12 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-white rounded-2xl p-8 transform -rotate-3">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-indigo-600 mb-4">Ready to Start?</h3>
                                    <p className="text-indigo-500 mb-6">Join thousands of learners already improving their knowledge every day.</p>
                                    <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors duration-200 w-full">
                                        Join Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call to Action Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready to Test Your Knowledge?
                    </h2>
                    <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
                        Join our community of learners and start your journey to becoming a quiz master today.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <button className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-2xl">
                            Sign Up Free
                        </button>
                        <button className="bg-transparent text-white px-10 py-4 rounded-2xl font-bold text-lg border-2 border-white hover:bg-white hover:text-indigo-600 transition-all duration-200">
                            Watch Demo
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Features */}
            <div className="bg-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center group">
                            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors duration-200">
                                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-indigo-600 mb-2">Quick Setup</h3>
                            <p className="text-indigo-500">Get started in under 2 minutes</p>
                        </div>

                        <div className="text-center group">
                            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors duration-200">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-purple-600 mb-2">Loved by Users</h3>
                            <p className="text-purple-500">4.9/5 star rating from community</p>
                        </div>

                        <div className="text-center group">
                            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors duration-200">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-green-600 mb-2">Proven Results</h3>
                            <p className="text-green-500">95% improvement in learning</p>
                        </div>

                        <div className="text-center group">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors duration-200">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-blue-600 mb-2">Secure & Safe</h3>
                            <p className="text-blue-500">Your data is always protected</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-indigo-600 mb-4">What Our Users Say</h2>
                        <p className="text-xl text-indigo-500">Join thousands of satisfied learners</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                                    <span className="text-indigo-600 font-bold text-lg">A</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-indigo-600">Alex Thompson</h4>
                                    <p className="text-indigo-400 text-sm">Student</p>
                                </div>
                            </div>
                            <p className="text-indigo-500 italic leading-relaxed">
                                "QuizMaster transformed how I study. The interactive questions keep me engaged and I've improved my grades significantly!"
                            </p>
                            <div className="flex text-yellow-400 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                                    <span className="text-purple-600 font-bold text-lg">S</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-purple-600">Sarah Johnson</h4>
                                    <p className="text-purple-400 text-sm">Teacher</p>
                                </div>
                            </div>
                            <p className="text-purple-500 italic leading-relaxed">
                                "I use QuizMaster for my classroom. Students love the competitive element and it makes learning so much more fun!"
                            </p>
                            <div className="flex text-yellow-400 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                    <span className="text-green-600 font-bold text-lg">M</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-green-600">Mike Chen</h4>
                                    <p className="text-green-400 text-sm">Professional</p>
                                </div>
                            </div>
                            <p className="text-green-500 italic leading-relaxed">
                                "Perfect for professional development. The variety of topics helps me stay sharp across different domains."
                            </p>
                            <div className="flex text-yellow-400 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UnAuthHomePage;