function AboutUsPage() {
  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-indigo-400 to-purple-600">

      <section className="bg-gradient-to-br from-indigo-500/90 to-purple-700/90 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-5 tracking-tight drop-shadow-lg">
          About QuizMaster
        </h1>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed opacity-95">
          Empowering learning through interactive quizzes and assessments. We're
          passionate about making education engaging and accessible for everyone.
        </p>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-12 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Our Story
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-16 leading-relaxed">
            Founded in 2024, QuizMaster began as a simple idea: to make learning
            more interactive and fun. We believe that the best way to learn is
            through practice, and engagement, and immediate feedback. Our platform
            brings together educators and learners in a seamless, intuitive
            environment where knowledge testing becomes an enjoyable experience.
          </p>

          {/* Mission / Vision / Values */}
          <div className="grid gap-10 md:grid-cols-3">
            <div className="bg-white/95 p-10 rounded-2xl shadow-xl border border-indigo-100 hover:-translate-y-2 hover:shadow-2xl transition text-center">
              <div className="text-5xl mb-5 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                🎯
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To democratize quality education by providing accessible,
                interactive quiz platforms that enhance learning outcomes and
                make knowledge assessment enjoyable for everyone.
              </p>
            </div>

            <div className="bg-white/95 p-10 rounded-2xl shadow-xl border border-indigo-100 hover:-translate-y-2 hover:shadow-2xl transition text-center">
              <div className="text-5xl mb-5 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                👁️
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To become the world's leading platform for interactive learning,
                where educators and students connect through engaging,
                personalized quiz experiences that adapt to individual needs.
              </p>
            </div>

            <div className="bg-white/95 p-10 rounded-2xl shadow-xl border border-indigo-100 hover:-translate-y-2 hover:shadow-2xl transition text-center">
              <div className="text-5xl mb-5 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                💡
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Our Values
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Innovation, accessibility, quality education, and community.
                We're committed to continuous improvement and putting our users'
                learning experience at the center of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-700 text-white py-20 px-6 text-center">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-semibold mb-16">Our Impact in Numbers</h2>
          <div className="grid gap-12 md:grid-cols-4">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                5K+
              </div>
              <div className="opacity-90">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                1K+
              </div>
              <div className="opacity-90">Quizzes Created</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                50k+
              </div>
              <div className="opacity-90">Questions Answered</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                500+
              </div>
              <div className="opacity-90">Educators</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-200 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-12 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Meet Our Team
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 hover:shadow-2xl transition">
              <div className="w-24 h-24 mx-auto mb-5 rounded-full flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600">
                MT
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Manoj Thapa</h3>
              <p className="text-indigo-500 mb-3">CEO & Founder</p>
              <p className="text-gray-600">
                Passionate educator with 10+ years of experience in EdTech.
                Believes in the power of technology to transform learning.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 hover:shadow-2xl transition">
              <div className="w-24 h-24 mx-auto mb-5 rounded-full flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600">
                SM
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Sanjay Maharjan</h3>
              <p className="text-indigo-500 mb-3">CTO</p>
              <p className="text-gray-600">
                Full-stack developer and technology enthusiast. Leads our
                technical vision and ensures our platform stays cutting-edge.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 hover:shadow-2xl transition">
              <div className="w-24 h-24 mx-auto mb-5 rounded-full flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600">
                KP
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Kripa Panthi</h3>
              <p className="text-indigo-500 mb-3">Head of Design</p>
              <p className="text-gray-600">
                UX/UI designer focused on creating intuitive, accessible
                interfaces that make learning enjoyable for users of all ages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-semibold mb-8 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Join Our Community
          </h2>
          <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
            Ready to transform your learning experience? Join thousands of
            educators and students who are already using QuizMaster to make
            learning more engaging and effective.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:scale-105 transition">
              <a href="/register">
              Get Started Today
              </a>
            </button>
            <button className="px-6 py-3 border-2 border-indigo-500 text-indigo-500 rounded-lg font-semibold hover:bg-indigo-50 transition">
              <a href="/contactus">
              Contact Us
              </a>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutUsPage;
