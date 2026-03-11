import MainCarousel from '../../components/Homecarousal/MainCarousal'
import HomeSectionCarousal from '../../components/HomeSectionCarousal/HomeSectionCarousal'
import mensKurtaData from '../../../Datas/mens_kurta'
const Homepage = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      
      {/* Hero Section */}
      <div className="w-full">
         <MainCarousel /> {/*//Barar wala carousal */}
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-10 space-y-12">
        
        <HomeSectionCarousal data={mensKurtaData } sectionName="Mens Kurta" /> {/*//🔥 THIS IS THE CAROUSAL COMPONENT */}
        <HomeSectionCarousal data={mensKurtaData } sectionName="Womens Dress" />
        <HomeSectionCarousal data={mensKurtaData } sectionName="Kids Wear" />
        <HomeSectionCarousal data={mensKurtaData } sectionName="Accessories" />
        <HomeSectionCarousal data={mensKurtaData } sectionName="Footwear" />
        <HomeSectionCarousal data={mensKurtaData } sectionName="Outerwear"   />

      </div>

    </div>
  )
}

export default Homepage