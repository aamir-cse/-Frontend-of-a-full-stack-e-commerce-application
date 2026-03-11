const HomeSectionCard = ({product}) => {
  return (
    <div className=' cursor-pointer flex flex-col items-center background-white rounded-lg shadow-lg overflow-hidden w-[15rem] mx-3 border border-black'>
      
      <div className="h-[13rem] w-[10rem]">
        <img 
           className='Object-cover Object-top w-full h-full'
           src={product.image} alt="section-card"
        />
      </div>

      <div className='p-4'>
        <h1 className='text-lg font-medium text-grey-900'>{product.title}</h1>
        <p className='mt-2 text-sm text-grey-500'>Brand: {product.brand}</p>
      </div>

    </div>
  )
}

export default HomeSectionCard