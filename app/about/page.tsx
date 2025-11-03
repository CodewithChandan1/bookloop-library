export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 mb-8 text-center">About BookHaven</h1>
          
          <div className="prose prose-lg mx-auto">
            <p className="text-xl text-slate-600 mb-8 text-center">
              Your trusted destination for discovering amazing books across all genres since 2020.
            </p>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Story</h2>
                <p className="text-slate-600 mb-4">
                  BookHaven was founded with a simple mission: to make great books accessible to everyone. 
                  We believe in the power of reading to transform lives and connect people across the world.
                </p>
                <p className="text-slate-600">
                  What started as a small local bookstore has grown into a thriving online community 
                  of book lovers, authors, and publishers.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Values</h2>
                <ul className="text-slate-600 space-y-2">
                  <li>• Quality curation of books across all genres</li>
                  <li>• Exceptional customer service</li>
                  <li>• Supporting authors and publishers</li>
                  <li>• Building reading communities</li>
                  <li>• Making reading accessible to all</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Why Choose BookHaven?</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-600 font-bold">10K+</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Books Available</h3>
                  <p className="text-slate-600 text-sm">Wide selection across all genres</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-green-600 font-bold">50K+</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Happy Readers</h3>
                  <p className="text-slate-600 text-sm">Join our community of book lovers</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-purple-600 font-bold">100+</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Authors Featured</h3>
                  <p className="text-slate-600 text-sm">Supporting writers worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}