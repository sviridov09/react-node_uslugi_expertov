import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { useCardsData } from '@/hooks/useCards';
import { transliterate } from '@/transliterate';
import { ImageSlider } from '@/components/ImageSlider'; // Импортируем созданный ранее слайдер
import { 
  ChevronRightIcon, MapPinIcon, KeyIcon, Square3Stack3DIcon, 
  HomeModernIcon, BuildingOffice2Icon, ArrowsPointingOutIcon, 
  ArrowLeftEndOnRectangleIcon, BuildingLibraryIcon, WrenchIcon, SparklesIcon 
} from '@heroicons/react/24/solid';




const HouseBand = () => {
  const { name } = useParams<{ name: string }>();
  const { data: Cards = [] } = useCardsData();
  const navigate = useNavigate();

  const card = Cards.find(c => transliterate(c.name) === name);
  
  if (!card) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Объект не найден</h1>
          <NavLink to="/catalog" className="text-[#f5c161] hover:underline">Вернуться в каталог</NavLink>
        </div>
      </div>
    );
  }

  // Подготовка изображений для слайдера
  const images = Array.isArray(card.img)
    ? card.img.map(img => `/src/assets/object/${img}`)
    : card.img ? [`/src/assets/object/${card.img}`] : ['/placeholder.jpg'];

  const apartments = card.apartments ?? [];

  return (
    <div className='flex w-full flex-col'>
      {/* СЕКЦИЯ СЛАЙДЕРА */}
      <section className="relative w-full h-[75vh] md:h-[80vh]">
        <ImageSlider images={images} alt={card.name} />
      </section>

      <section className="relative flex flex-col w-full z-20 rounded-3xl -mt-5">
        <div className="bg-white/90 flex flex-row backdrop-blur-xl rounded-t-3xl relative shadow-2xl w-full px-10 md:px-60">
          <div className='grid md:grid-cols-5  w-[80%] items-center text-left py-5'>
            <div className='flex flex-col'>
                <p className='text-[#acacac] text-sm'>Стоимость</p>
                <p className='text-l font-evolventaBold'>От {card.price.toLocaleString('ru-RU')} ₽</p>
            </div>
            <div className='flex flex-col'>
                <p className='text-[#acacac] text-sm'>Площадь</p>
                <p className='text-l font-evolventaBold'>От {card.sqrt} м<sup>2</sup></p>
            </div>
            <div className='flex flex-col'>
                <p className='text-[#acacac] text-sm'>Срок сдачи</p>
                <p className='text-l font-evolventaBold'>От {card.date}</p>
            </div>
            <div className='flex flex-col'>
                <p className='text-[#acacac] text-sm'>Застройщик</p>
                <p className='text-l font-evolventaBold'> {card.creator}</p>
            </div>
            <div className='flex flex-col'>
                <p className='text-[#acacac] text-sm'>Местоположение</p>
                <p className='text-l font-evolventaBold'>{card.address}</p>
            </div>
            <div className='absolute md:right-80 right-5 top-1/2 -translate-y-1/2'>
            <button className='max-w-14 max-h-14 p-3 bg-[#c5c5c594] hover:bg-[#000000] rounded-full  text-[black] hover:text-[#ffffff] transition-all duration-300'><MapPinIcon className='w-full h-full' /></button>
            </div> 
            
          </div>
        </div>
        <div className='relative flex flex-col w-full z-20 bg-white px-10 md:px-60 border-t-2 border-[#c5c5c594] py-10'>
          <h1>Description</h1>
          <div className='md:w-3/5 py-10'>
            <div className="prose prose-sm  
                          [&_h1]:mb-4 [&_h1]:mt-3 [&_h1]:text-base [&_h1]:font-normal 
                          [&_span]:text-base [&_span]:font-normal [&_br]:hidden leading-relaxed"
              dangerouslySetInnerHTML={{ __html: card.title || "" }} />
            </div>
            <h1>Параметры</h1>
            <div className='py-5 grid grid-cols-1 md:grid-cols-3 md:w-3/5 gap-x-10 gap-y-8'>

             
              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <Square3Stack3DIcon className='w-full h-full' />
                </div>
                <div className='flex flex-col'>
                  <p className='text-[#8a8989] text-sm'>Площадь</p>
                  <p>{card.sqrt} м<sup>2</sup></p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <KeyIcon className='w-full h-full' />
                </div>
                <div className='flex flex-col'>
                  <p className='text-[#8a8989] text-sm'>Срок сдачи</p>
                  <p>{card.date}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <HomeModernIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Тип дома</p>
                  <p>{card.typeHouse}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <BuildingOffice2Icon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Корпусов</p>
                  <p>{card.korp}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <ArrowsPointingOutIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Высота потолка</p>
                  <p>{card.hight}</p>
                </div>
              </div>
              
              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <ArrowLeftEndOnRectangleIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Парковка</p>
                  <p>{card.parking}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <BuildingLibraryIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Тип недвижимости</p>
                  <p>{card.type?.replace(/,/g, '\n' )}</p>
                </div>
              </div>

               <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <WrenchIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Отделка</p>
                  <p>{card.repair}</p>
                </div>
              </div>


              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <SparklesIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Удобства</p>
                  <p>  {card.amenities?.join('\n')}</p>
                </div>
              </div>




              

            </div>

        </div>


      </section>


      {apartments.length > 0 &&  (
        
        <section className='relative flex flex-col w-full z-20 rounded-3xl -mt-5 md:px-60'> 
        <div className='flex flex-row justify-between w-2/3 py-10'>
          <h2>{ apartments.length} { apartments.length > 2 ? 'объектов' : 'объект'} в этом комплексе</h2>
          <button className='px-5 py-2 rounded-full bg-[#f2f4f7] hover:bg-[#acacac] transition-colors duration-300 hover:text-white active:scale-110'>Смотреть все</button>
        </div>
        <ul className='w-2/3 '>
        {apartments.map((apt) => (
          
          <li 
          key={apt.id}
          onClick={() =>navigate(`/catalog/${transliterate(name || '')}/${transliterate(apt.complexName)}`)}
          className='flex flex-row justify-between bg-[#f2f4f7] px-10 py-6 rounded-3xl cursor-pointer hover:bg-[#e2e2e2] transition-all'>
            <div>{apt.complexRooms}-к квартира</div>
            <div className='flex flex-row gap-x-5 text-[#8f8f8f]'>
              <div>{apt.complexSqrt}м<sup>2</sup></div>
              <div>{apt.complexPrice?.toLocaleString() || 'Цена не указана'} р</div>
            </div>
            <div className='flex flex-row'><ChevronRightIcon className="w-6 h-6" />Подробнее</div>
          </li>
          ))}
        </ul>


      </section>

      )}

      
    </div>
  );
};

export default HouseBand