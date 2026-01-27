import key from '@/assets/images/index-keys.png?url'
import NumCode from './PhoneNum'
import TextField from '@mui/material/TextField';

const SellType = () => {
    return (
        <div className="flex flex-col justify-center bg-white px-10 py-5 w-full relative rounded-3xl overflow-hidden">
            <img
                src={key}
                alt=""
                className="absolute right-0 top-1/2 -translate-y-1/2 h-full object-contain pointer-events-none"
            />
            <h1 className=" font-evolventaBold text-[#e8a429]">
                Продажа
            </h1>
            <h2 className=" font-evolventaBold text-black">
                Продажа2
            </h2>
            <div className="flex flex-row gap-x-3 py-2">
            <TextField
                id="outlined-basic"
                label="Name"
                 sx={{
                        '& fieldset': { borderRadius: '14px' },
                    }}
            />
            <NumCode />
            <button 
            type='submit'
            className='bg-[#000000] font-evolventaBold rounded-full px-6 py-4 hover:bg-[#e8a429] transition-all duration-500 ml-5'>
                COnsultation</button>
            </div>
            </div>

        )
}

export default SellType