import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import ProductCatalog from '../components/ProductCatalog'
import Features from '../components/Features'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>PT. Samudra Tinggi Nusantara - Perdagangan Besar</title>
        <meta 
          name="description" 
          content="PT. Samudra Tinggi Nusantara adalah perusahaan perdagangan besar yang bergerak di bidang pakaian, sepatu, dan peralatan elektronik rumah tangga sejak 2017." 
        />
        <meta name="keywords" content="perdagangan besar, pakaian, sepatu, elektronik rumah tangga, wholesale" />
      </Helmet>
      
      <Hero />
      <Features />
      <ProductCatalog />
    </>
  )
}

export default Home