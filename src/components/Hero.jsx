import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 text-white py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Mitra Terpercaya dalam{' '}
              <span className="text-primary-200">Perdagangan Besar</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 leading-relaxed">
              PT. Samudra Tinggi Nusantara melayani kebutuhan bisnis Anda dengan 
              produk berkualitas tinggi sejak 2017
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/about" className="btn-primary bg-white text-primary-700 hover:bg-gray-100">
                Tentang Kami
              </Link>
              <Link to="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-700">
                Hubungi Kami
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Modern business warehouse"
              className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute -bottom-6 -left-6 bg-white text-primary-700 p-6 rounded-xl shadow-xl">
              <div className="text-3xl font-bold">7+</div>
              <div className="text-sm font-medium">Tahun Pengalaman</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero