import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="ml-3">
                <span className="text-xl font-bold">PT. Samudra Tinggi Nusantara</span>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Perusahaan perdagangan besar yang bergerak di bidang pakaian, sepatu, 
              dan peralatan elektronik rumah tangga sejak tahun 2017.
            </p>
            <div className="text-gray-300">
              <p className="mb-1">📞 021-39701136</p>
              <p>📧 info@samudratingginus.co.id</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Alamat Kantor</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Office Tower Eightyeight@Kasablanka<br />
              Lt.9 Unit 9A<br />
              Jl. Casablanka kav. 88<br />
              Menteng Dalam, Tebet<br />
              Jakarta Selatan 12870
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 PT. Samudra Tinggi Nusantara. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer