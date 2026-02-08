import ControllableStates from '@/components/ItemsCatalog'
import SplitText from '@/components/SplitText';
// import Cards from '@/pages/Catalog'


const NewResidential : React.FC = () => {
  return (
    <>  
    <section className=' md:px-60  items-center  flex flex-col relative  h-[90vh]  z-30  w-full overflow-y-hidden'>
      <div className='w-full items-start gap-y-5 flex flex-col py-20 z-30'>
          <ControllableStates />
        <h1 className=" relative font-evolventaBold md:text-[42px] md:w-[60%] text-[24px] rounded-xl  p-1 leading-[100%] tracking-[0] text-black">
              <SplitText type="words"  textAlign="left" className="inline-block" text="Квартиры в Рязане в новостройках "/>
            </h1>
      </div>
    </section>
    </>
  )
}

export default NewResidential