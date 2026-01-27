// components/ModalSwiper.tsx
import React, { useState } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
  pageTitle?: string;
}

const ModalSwiper: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  source = "с главной страницы", 
  pageTitle = "Заявка с главной страницы"
}) => {
  const [activeTab, setActiveTab] = useState<'call' | 'form'>('call');
  const [formData, setFormData] = useState({ name: '', contact: '' });
  const [errors, setErrors] = useState({ name: '', contact: '', consent: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [consent, setConsent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = { name: '', contact: '', consent: '' };
    if (!formData.name.trim()) newErrors.name = 'Имя обязательно';
    if (!formData.contact.trim()) newErrors.contact = 'Телефон или почта обязательны';
    if (!consent) newErrors.consent = 'Необходимо согласие на обработку данных';
    
    setErrors(newErrors);
    return Object.values(newErrors).every(error => !error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      try {
        const response = await fetch(import.meta.env.VITE_API_URL + '/send-application', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            ...formData, 
            description: `Заявка через форму "${pageTitle}"`,
            source, 
            pageTitle,
            consent // ✅ Добавляем согласие в данные
          })
        });
        
        const result = await response.json();
        
        if (result.success) {
          alert('✅ Заявка отправлена на почту!');
          setFormData({ name: '', contact: '' });
          setConsent(false);
          setActiveTab('call'); // Возвращаемся на "Позвонить"
        } else {
          alert('❌ Ошибка отправки. Попробуйте позже.');
        }
      } catch (error) {
        alert('❌ Ошибка соединения с сервером');
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border glass bg-[#c7c4c446]">
        
        {/* Заголовок */}
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={onClose}
            className="text-[#c7c4c4] hover:text-gray-700 text-2xl font-bold p-2 hover:bg-gray-100 rounded-full transition-all"
            disabled={isLoading}
          >
            ×
          </button>
        </div>

        {/* Табы */}
        <div className="flex bg-white/20 backdrop-blur-sm rounded-2xl p-1 mb-6 shadow-xl mx-2">
          <button
            onClick={() => setActiveTab('call')}
            className={`flex-1 py-4 px-6 font-semibold text-sm transition-all rounded-xl ${
              activeTab === 'call'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-gray-700 hover:bg-white/50 hover:shadow-md'
            }`}
          >
            📞 Позвонить
          </button>
          <button
            onClick={() => setActiveTab('form')}
            className={`flex-1 py-4 px-6 font-semibold text-sm transition-all rounded-xl ${
              activeTab === 'form'
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25'
                : 'text-gray-700 hover:bg-white/50 hover:shadow-md'
            }`}
          >
            Запросить звонок
          </button>
        </div>

        {/* Контент */}
        <div className="space-y-6">
          {activeTab === 'call' ? (
            /* ТАБ 1: ПОЗВОНИТЬ */
            <div className="text-center py-8">
              <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Позвоните сейчас!</h3>
              
              <a
                href="tel:+79105002010"
                className="block w-full max-w-xs mx-auto px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all"
              >
                Позвонить
              </a>
            </div>
          ) : (
            /* ТАБ 2: ПРОСТАЯ ФОРМА */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Имя *</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full placeholder:text-[#c7c4c4] px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-100"
                  placeholder="Введите ваше имя"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Телефон *</label>
                <input
                  name="contact"
                  type="tel"
                  value={formData.contact}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full placeholder:text-[#c7c4c4] px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-100"
                  placeholder="+7 (999) 123-45-67"
                />
                {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact}</p>}
              </div>

              {/* ✅ ГАЛОЧКА СОГЛАСИЯ */}
              <div className="pt-2">
                <label className="flex items-start cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (errors.consent) {
                        setErrors(prev => ({ ...prev, consent: '' }));
                      }
                    }}
                    disabled={isLoading}
                    className="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded disabled:opacity-50"
                  />
                  <span className="ml-3 text-sm text-gray-700 leading-6 select-none group-hover:text-gray-900 transition-colors">
                    Согласен на обработку персональных данных
                  </span>
                </label>
                {errors.consent && (
                  <p className="text-red-500 text-sm mt-1 ml-8">{errors.consent}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || !consent}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-500 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Отправляем...
                  </>
                ) : (
                  'Отправить заявку'
                )}
              </button>
            </form>
          )}
        </div>

        {/* Кнопка закрытия */}
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-2 text-sm text-[#c7c4c4] hover:text-gray-700 transition-colors"
          disabled={isLoading}
        >
          Закрыть
        </button>
      </div>
    </div>
  );
};

export default ModalSwiper;
