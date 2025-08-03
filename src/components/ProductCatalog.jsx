import product1 from '../assets/product-1.jpeg'
import product2 from '../assets/product-2.jpeg'
import product3 from '../assets/product-3.jpeg'
import product4 from '../assets/product-4.jpeg'
import product5 from '../assets/product-5.jpeg'
import product6 from '../assets/product-6.jpeg'
import product7 from '../assets/product-7.jpeg'
import product8 from '../assets/product-8.jpeg'
import product9 from '../assets/product-9.jpeg'
import product10 from '../assets/product-10.jpeg'
import product11 from '../assets/product-11.jpeg'
import { useState } from 'react'

const ProductCatalog = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const products = [
    product1,
    product2,
    product3,
    product4,
    product5,
    product6,
    product7,
    product8,
    product9,
    product10,
    product11
  ]

  const openModal = (image) => {
    setSelectedImage(image)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Katalog <span className="text-primary-600">Produk</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Jelajahi beragam produk berkualitas tinggi yang kami sediakan untuk memenuhi kebutuhan bisnis Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div key={index} className="group cursor-pointer" onClick={() => openModal(product)}>
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img
                  src={product}
                  alt={`Product ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Modal Popup */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={closeModal}>
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage}
                alt="Product"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
              >
                <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Butuh Informasi Lebih Lanjut?
            </h3>
            <p className="text-gray-600 mb-6">
              Tim kami siap membantu Anda menemukan produk yang sesuai dengan kebutuhan bisnis Anda. 
              Hubungi kami untuk konsultasi dan penawaran khusus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:021-39701136" className="btn-primary">
                📞 Hubungi Sekarang
              </a>
              <a href="/contact" className="btn-secondary">
                💬 Kirim Pesan
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductCatalog