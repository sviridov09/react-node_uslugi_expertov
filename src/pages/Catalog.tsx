// import ControllableStates from '@/components/ItemsCatalog'
import SplitText from '@/components/SplitText';
import CatalogCards from '@/components/CatalogCards';
// import Cards from '@/pages/Catalog'


const NewResidential : React.FC = () => {
  return (
    <>  
    <section className=' md:px-60  items-center  flex flex-col relative z-30  w-full '>
      <div className='w-full items-start gap-y-5 flex flex-col pt-20 z-30'>
          {/* <ControllableStates /> */}
        <h1 className=" relative font-evolventaBold md:text-[42px] md:w-[60%] text-[24px] rounded-xl  p-1 leading-[100%] tracking-[0] text-black">
              <SplitText type="words"  textAlign="left" className="inline-block" text="Квартиры в Рязане в новостройках "/>
            </h1>
      </div>
    </section>
    <section className="md:px-20 lg:px-40 xl:px-60 relative z-10 w-full flex h-full overflow-y-hidden">
      <CatalogCards />
    </section>
    

    </>
  )
}

export default NewResidential