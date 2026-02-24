import React, { useState } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
  pageTitle?: string;
  description?: string;
  hideDescription?: boolean;
}

const ProblemModal: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  source = "с главной страницы", 
  pageTitle = "Заявка с главной страницы",
  description,
  hideDescription = false
}) => {
  const [formData, setFormData] = useState({ name: '', contact: '', description: description || '' });
  const [errors, setErrors] = useState({ name: '', contact: '', description: '', consent: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [consent, setConsent] = useState(false);

  React.useEffect(() => {
    setFormData(prev => ({
      ...prev,
      description: description || ''
    }));
  }, [description]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = { name: '', contact: '', description: '', consent: '' };
    if (!formData.name.trim()) newErrors.name = 'Имя обязательно';
    if (!formData.contact.trim()) newErrors.contact = 'Телефон или почта обязательны';
    
    if (!hideDescription && !formData.description.trim()) {
      newErrors.description = 'Описание обязательно';
    }
    
    if (!consent) {
      newErrors.consent = 'Необходимо согласие на обработку данных';
    }
    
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
            source, 
            pageTitle,
            consent // ✅ Добавляем согласие в данные
          })
        });
        
        const result = await response.json();
        
        if (result.success) {
          alert('✅ Заявка отправлена на почту!');
          setFormData({ name: '', contact: '', description: '' });
          setConsent(false);
          onClose();
        } else {
          alert('❌ Ошибка отправки. Попробуйте позже.');
        }
      } catch (error) {
        alert('❌ Ошибка соединения с сервером');
        console.error('Ошибка:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div onClick={onClose} className="fixed  inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div onClick={(e) => e.stopPropagation()}  className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20">
        
        <div className="flex justify-between items-center mb-6">
         
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ИМЯ */}
          <div>
            <p className='text-black pb-3'>Укажите ваш телефон или почту и мы отправим вам каталог</p>
            <label className="block text-sm font-medium text-gray-700 mb-2">Имя *</label>
            <input name="name" value={formData.name} onChange={handleChange} disabled={isLoading}
              className="w-full px-4 py-3 border border-gray-300 bg-[#bebebe] text-black rounded-xl placeholder:text-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-100"
              placeholder="Введите ваше имя" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* КОНТАКТ */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Телефон или почта *</label>
            <input name="contact" value={formData.contact} onChange={handleChange} disabled={isLoading}
              className="w-full px-4 py-3 border border-gray-300 bg-[#bebebe] text-black rounded-xl placeholder:text-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-100"
              placeholder="+7 (999) 123-45-67 или email@example.com" />
            {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact}</p>}
          </div>

          {/* ОПЦИОНАЛЬНОЕ описание */}
          {!hideDescription && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Описание проблемы *</label>
              <textarea name="description" rows={4} value={formData.description} onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 border border-gray-300 bg-[#bebebe] text-black rounded-xl placeholder:text-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical transition-all disabled:bg-gray-100"
                placeholder="Подробно опишите вашу проблему..." />
              {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
            </div>
          )}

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

          {/* КНОПКИ */}
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} disabled={isLoading}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-medium disabled:opacity-50">
              Отмена
            </button>
            <button type="submit" disabled={isLoading || !consent}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-500 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center">
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Отправляем...
                </>
              ) : (
                'Отправить заявку'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProblemModal;
