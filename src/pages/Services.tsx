// Данные по услугам с дополнительным контентом
import LegalQuiz from '@/components/Qwiz';
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { useState, useEffect } from 'react';
import SplitText from '@/components/SplitText';
import FadeContent from '@/components/FadeContent'
import {servicesContent} from '@/pages/Content';
import ModalTab from '@/components/ModalTXTForm'






import { useParams } from "react-router-dom";
// import type { Url } from 'url';

const ServicePage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);
  const service = serviceId ? servicesContent[serviceId] : null;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableServiceName, setTableServiceName] = useState('');
  const [isMainModalOpen, setIsMainModalOpen] = useState(false);


  if (!service) {
    return <div>Услуга не найдена</div>;
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((i) =>
        i + 1 < service.description.length ? i + 1 : 0
      );
    }, 5000); // каждые 3 секунды

    return () => clearInterval(interval);
  }, [service.description.length]);



  return (
    <div className="w-full  bg-white text-white relative ">
                <ModalTab   
                  isOpen={isMainModalOpen}
                  onClose={() => setIsMainModalOpen(false)}
                  source="со страницы услуги"
                  pageTitle={`Заявка с ${service.title}`}
                />
        
      <section className=" max-h-screen px-5 py-16 justify-center flex flex-col md:flex-row relative gap-y-9  md:h-[60vh] z-30 text-black">
        <img
          src={service.img}
          alt=""
          className=" absolute md:hidden object-cover w-full h-full  z-10  inset-0"
        />
        <img
          src={service.imgDesk}
          alt=""
          className=" fixed fixed-bg hidden md:block z-10 inset-0"
        />
                <div className='w-full gap-y-3 flex flex-col md:w-1/2  md:items-center'>
                    <h1 className="relative z-30  font-evolventaBold md:text-4xl text-[32px] md:text-center  leading-[100%] tracking-[0]  ">
                       <SplitText type="words"  textAlign="left" className="inline-block" text={service.title}/>
                    </h1>
                    {/* Мобильная версия с анимацией */}
                <div className="flex flex-col md:hidden relative h-[100px]">
                  {service.description.map((desc, index) => (
                    <p
                      key={index}
                      className={` z-30 md:text-center text-[16px] transition-opacity duration-500  absolute w-full ${
                        index === currentIndex ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {desc}
                    </p>
                  ))}
                </div>

                {/* Десктопная версия: показываем все пункты */}
                <div className="hidden md:flex flex-col h-1/2 pl-20 items-center align-middle justify-center">
                  {service.description.map(
                    (desc, index) =>
                      index === currentIndex && (
                        <p
                          key={index}
                          className="relative z-30 md:text-left text-[20px] font-semibold"
                        >
                          {desc}
                        </p>
                      )
                  )}
                </div>
                </div>
                <div className='flex flex-col gap-y-4 md:w-1/2  md:flex-col md:items-left justify-end align-bottom gap-x-5 '>
                    <button 
                    onClick={() => setIsMainModalOpen(true)}
                    className='z-30 text-white rounded-full text-center md:w-3/12 px-8 py-3 bg-[#99623267] hover:scale-110 transition duration-500 glass'>Задать вопрос</button>
                    <a 
                      href="tel: +79105002010"
                      className='z-30 rounded-full px-8 py-3 text-center md:w-3/12 text-black hover:scale-110 transition duration-500 glass inline-block'
                    >
                      Позвонить
                    </a>
                </div>
                
      </section>

      {service.description2 &&
        <section className='text-black justify-center px-5 flex flex-col py-16 bg-white gap-y-8 relative z-30'>
            <h2 className='text-[20px] text-center' >  <SplitText type="words"  textAlign="left" className="inline-block" text={service.description2} /></h2>
            {service.words && (
              <div className="flex flex-col gap-y-5 md:w-1/2 md:mx-auto md:flex-wrap md:justify-center">
                {service.words.map((word, index) => (
                  <FadeContent
                    key={index}
                    blur={false}
                    duration={500}
                    easing="ease-out"
                    initialOpacity={0}
                    delay={index * 500} // задержка увеличивается на 300мс для каждого элемента
                  >
                    <div className="bg-[#99623285] text-gray-800 text-center px-3 py-5 rounded-r-full rounded-b-full shadow-2xl mr-2 mb-2">
                      {word}
                    </div>
                  </FadeContent>
                ))}
              </div>
            )}
                

      </section>}

        <section className="px-5 py-16 bg-white text-black relative z-40">
          <LegalQuiz />
        </section>



        
          {service.table && (
        <section className="px-5 py-12 text-black bg-white z-40 relative">
          <h2 className="text-center text-[22px] mb-6 font-evolventaBold">{service.table.header}</h2>

         

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-gray-100">
                  {service.table.rows[0].map((col, idx) => (
                    <th key={idx} className="border border-gray-300 px-4 py-3 font-semibold">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {service.table.rows.slice(1).map((row, rIndex) => (
                  <tr 
                    key={rIndex}
                    onClick={() => {
                if (selectedRowIndex === rIndex) {
                  setSelectedRowIndex(null); // Снимаем выбор
                } else {
                  setSelectedRowIndex(rIndex); // Выбираем строку
                }
              }}
                    className={`
                      cursor-pointer transition-all duration-200 hover:bg-gray-100
                      ${selectedRowIndex === rIndex 
                        ? 'bg-blue-200 border-l-4 border-blue-500 shadow-lg' 
                        : rIndex % 2 === 0 ? 'bg-white' : 'even:bg-gray-50'
                      }
                    `}
                  >
                    {row.map((cell, cIndex) => (
                      <td 
                        key={cIndex} 
                        className={`border border-gray-300 px-4 py-3 relative ${
                          // ✅ Ячейки выбранной строки тоже выделяются
                          selectedRowIndex === rIndex ? 'font-semibold text-blue-900' : ''
                        }`}
                      >
                        {cell}
                        {selectedRowIndex === rIndex && cIndex === row.length - 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // ✅ Сохраняем название услуги из row[0]
                        setTableServiceName(row[0]); // "СОПРОВОЖДЕНИЕ СДЕЛКИ"
                        setIsModalOpen(true);
                      }}
                      className="absolute right-[100%] md:top-1/2  -translate-y-1/2 
                                bg-gradient-to-r from-blue-500 to-blue-600 text-white 
                                px-4 py-2 rounded-full text-sm font-medium
                                shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-blue-700
                                transition-all duration-200 transform hover:scale-105
                                whitespace-nowrap z-10"
                    >
                      Оставить заявку
                    </button>
                  )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ModalTab
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            source="заявка с таблицы"
           pageTitle={`Таблица на странице ${service.title}`}
            description={tableServiceName}
            hideDescription={true}
          />
        </section>
      )}
        
        {service.text &&
          <section className="px-5 py-16 bg-white text-black relative z-30">
          <h1 className='pb-10 md:text-center text-[2rem]'> {service.title2} </h1>
          <div className='glass md:px-20 md:py-10 px-10 py-5'>
            <div className="prose max-w-full break-word whitespace-normal md:text-center">
              <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                {service.text}
              </ReactMarkdown>
           </div>
         </div>
       </section>    }
        

    </div>
  );
};

export default ServicePage;
