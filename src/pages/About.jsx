import { Helmet } from 'react-helmet-async'

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - PT. Samudra Tinggi Nusantara</title>
        <meta 
          name="description" 
          content="Tentang PT. Samudra Tinggi Nusantara - Perusahaan perdagangan besar yang berdiri sejak 2017." 
        />
      </Helmet>

      <div className="bg-gradient-to-br from-primary-50 via-white to-primary-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tentang <span className="text-primary-600">Perusahaan Kami</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              PT. Samudra Tinggi Nusantara telah menjadi mitra terpercaya dalam 
              perdagangan besar sejak tahun 2017
            </p>
          </div>

          {/* Company Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern office building"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Profil Perusahaan</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  <strong>PT. Samudra Tinggi Nusantara</strong> adalah perusahaan perdagangan besar 
                  yang telah beroperasi sejak tahun 2017. Kami berkomitmen untuk menyediakan 
                  produk berkualitas tinggi dengan layanan terbaik.
                </p>
                <p>
                  Dengan pengalaman lebih dari 7 tahun di industri perdagangan, kami telah 
                  membangun jaringan distribusi yang luas dan kuat di seluruh Indonesia.
                </p>
                <p>
                  Kantor pusat kami berlokasi strategis di Jakarta Selatan, memungkinkan 
                  kami untuk melayani klien di seluruh Indonesia dengan efisien.
                </p>
              </div>
            </div>
          </div>

          {/* Business Areas */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Bidang <span className="text-primary-600">Usaha</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card p-8 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Pakaian</h3>
                <p className="text-gray-600">
                  Distribusi berbagai jenis pakaian fashion dengan kualitas terbaik 
                  untuk memenuhi kebutuhan pasar retail.
                </p>
              </div>

              <div className="card p-8 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Sepatu</h3>
                <p className="text-gray-600">
                  Menyediakan berbagai model sepatu berkualitas dari brand ternama 
                  untuk segala usia dan kebutuhan.
                </p>
              </div>

              <div className="card p-8 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Elektronik Rumah Tangga</h3>
                <p className="text-gray-600">
                  Distributor peralatan elektronik rumah tangga modern dengan 
                  teknologi terdepan dan garansi resmi.
                </p>
              </div>
            </div>
          </div>

          {/* Company Stats */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-8 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">2017</div>
                <div className="text-primary-100">Tahun Berdiri</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">7+</div>
                <div className="text-primary-100">Tahun Pengalaman</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">500+</div>
                <div className="text-primary-100">Mitra Bisnis</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">1000+</div>
                <div className="text-primary-100">Produk Tersedia</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default About