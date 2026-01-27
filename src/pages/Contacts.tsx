import React from 'react';
import ContForm from "@/components/ModalTXTForm"
import { useState } from 'react';

const ContactsPage: React.FC = () => {
    const [isContOpen, setIsContOpen] = useState(false);
  const contacts = [
    {
      name: 'Рязанское отделение',
      address: 'г. Рязань, улица Грибоедова, д. 22, корп. 1',
      phone: '8 (800) 700 84 24',
      email: 'zakon-ip@yandex.ru',
      time: 'Пн-Пт: 9:00-18:00'
    },
    {
      name: 'Московское отделение',
      address: 'г. Москва, ул. Днепропетровская, д.2',
      phone: '8 (800) 700 84 24',
      email: 'zakon-ip@yandex.ru',
      time: 'Пн-Пт: 10:00-19:00'
    },
    {
      name: 'Краснодарское отделение',
      address: ' Краснодарский край,Темрюкский район, станица Старотитаровская, ул. Коммунистическая, дом 29',
      phone: '8 (800) 700 84 24',
      email: 'zakon-ip@yandex.ru',
      time: 'Пн-Пт: 10:00-19:00'
    },
    {
      name: 'Темрюкское отделение',
      address: 'город Темрюк, ул. Ленина 100',
      phone: '8 (800) 700 84 24',
      email: 'zakon-ip@yandex.ru',
      time: 'Пн-Пт: 10:00-19:00'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero секция */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#996232] to-[#eb9040] text-white py-24 px-4 md:px-8">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-evolventaBold drop-shadow-lg">
            Контакты
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto opacity-95 drop-shadow-md">
            Найдите ближайший офис или свяжитесь с нами удобным способом
          </p>
        </div>
      </section>
        <ContForm 
                      isOpen={isContOpen}
                      onClose={() => setIsContOpen(false)}
                      source="со страницы контактов"
                      pageTitle="Заявка со страницы контактов"
                    />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Контакты */}
        <section className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-20">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="group bg-[#f5f5f593] glass backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-white/50 hover:border-blue-200"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-[#996232] to-[#eb9040] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-evolventaBold">
                {contact.name}
              </h3>
              
              <div className="space-y-4 text-gray-700">
                <p className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 3.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span>{contact.address}</span>
                </p>
                
                <a href={`tel:${contact.phone.replace(/\D/g, '')}`} className="flex items-center gap-3 hover:text-blue-600 transition-colors font-semibold">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  {contact.phone}
                </a>
                
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-blue-600 transition-colors">
                  <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  {contact.email}
                </a>
                
                <p className="flex items-center gap-3 text-sm opacity-80">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  {contact.time}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Карта */}
        <section className="bg-[#f5f5f593] glass backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-evolventaBold">
                Где нас найти
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Наши офисы расположены в самых удобных районах города. 
                Бесплатная парковка рядом с каждым офисом.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-2 p-4 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl">
                  <span className="text-2xl font-bold text-blue-600">🚗</span>
                  <span className="font-semibold text-gray-900">Парковка</span>
                  <span className="text-sm text-gray-600">Бесплатно у входа</span>
                </div>
                <div className="flex flex-col space-y-2 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
                  <span className="text-2xl font-bold text-purple-600">♿</span>
                  <span className="font-semibold text-gray-900">Доступность</span>
                  <span className="text-sm text-gray-600">Для маломобильных</span>
                </div>
              </div>
            </div>
            
            {/* Карта */}
            <div className="lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200 h-96 flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-r from-[#996232] to-[#eb9040] animate-pulse flex items-center justify-center">
                <div className="text-center text-white/80">
                  <svg className="w-16 h-16 mx-auto mb-4 opacity-70" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-lg font-semibold">Интерактивная карта</p>
                  <p className="text-sm opacity-75 mt-1">Yandex Maps / Google Maps</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 text-center">
          <div className="bg-gradient-to-r from-[#996232] to-[#eb9040] rounded-3xl p-12  glass text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-evolventaBold">
              Готовы начать?
            </h2>
            <p className="text-xl opacity-95 mb-8 max-w-2xl mx-auto">
              Свяжитесь с нами прямо сейчас — консультация бесплатная!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel: +79105002010"
                className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                📞 Позвонить
              </a>
              <button
                onClick={() => setIsContOpen(true)}
               className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white border-2 border-white/50 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all duration-300">
                ✉️ Написать
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactsPage;
