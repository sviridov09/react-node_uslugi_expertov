import key from '@/assets/images/index-keys.png?url'
import NumCode from './PhoneNum'
import TextField from '@mui/material/TextField';

const SellType = () => {
    return (
        <div className="flex flex-col justify-center bg-white px-10 py-5 md:w-full relative rounded-3xl overflow-hidden">
            <img
                src={key}
                alt=""
                className="absolute right-0 md:top-1/2 -translate-y-1/2 md:h-full z-0 object-contain pointer-events-none"
            />
            <h1 className=" text-[2rem]  font-evolventaBold z-10 text-[#e8a429]">
                Помощь с продажей квартиры
            </h1>
            <h3 className=" font-evolventaBold z-10 text-black">
                 Оставьте заявку на нашем сайте и наш специалист с вами свяжется
            </h3>
                        <div className="flex flex-col md:flex-row gap-3 z-10 py-2">
                        <TextField
                            id="outlined-basic"
                            label="Имя"
                             sx={{
                                    '& fieldset': { borderRadius: '14px' },
                                }}
                        />
                        <NumCode
                        
                        
                         />
                        <button 
                        type='submit'
                        className='bg-[#000000] font-evolventaBold rounded-full px-6 py-4 hover:bg-[#e8a429] transition-all duration-500 ml-5'>
                            Оставить заявку</button>
                        </div>
                        </div>

        )
}

export default SellType