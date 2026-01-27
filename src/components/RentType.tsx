import InputType from './inputType'
import InputType2 from './inputType2'
import InputType3 from './inputType3'
import InputType4 from './inputType4'



const RentType = () => {
    return (
        <>
            <div className='flex flex-col w-full gap-5'>
                        <div className='bg-white px-4 pt-2 rounded-2xl w-full flex flex-col md:flex-row gap-y-2'>
                        <InputType /><div className='border h-full'></div>
                        <InputType2 /><div className='border h-full'></div>
                        <InputType3 /><div className='border h-full'></div>
                        <InputType4 />
                        </div>
                        <div className='flex justify-end'>
                          <button className='bg-[#f5c161] font-evolventaBold rounded-full px-6 py-4 text-black'>Подробнее</button>
                          
                        </div>
                      </div>
        </>
    )
}

export default RentType