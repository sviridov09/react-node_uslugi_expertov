import { useState } from "react";
import { useParams } from "react-router-dom";
import { servicesContent } from "@/pages/Content";

type Question = {
  id: string;
  text: string;
  options: string[];
};

type ContactMethod = "whatsapp" | "telegram" | "email" | "по телефону";

export default function LegalQuiz() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? servicesContent[serviceId] : null;

  if (!service || !service.quizQuestions?.length) return null;

  const questions: Question[] = service.quizQuestions;
  const CONTACT_STEP = questions.length;
  const TOTAL_STEPS = questions.length + 1;

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contactMethod, setContactMethod] = useState<ContactMethod | null>(null);
  const [contactValue, setContactValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // индикатор отправки

  const progress = ((step + 1) / TOTAL_STEPS) * 100;
  const completed = step > CONTACT_STEP;
  const isContactStep = step === CONTACT_STEP;
  const current = questions[step];

  const selectOption = (opt: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: opt }));
    setStep(step + 1);
  };

  const submitContact = async () => {
    if (!contactMethod || !contactValue.trim()) {
      alert("Пожалуйста, выберите способ связи и введите ваш контакт");
      return;
    }

    const finalAnswers = {
      ...answers,
      contact_method: contactMethod,
      contact_value: contactValue.trim(),
    };

    setAnswers(finalAnswers);
    setIsSubmitting(true);
    isContactStep

    try {
      const response = await fetch(import.meta.env.VITE_API_URL + '/send-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: finalAnswers,
          contactDetail: contactValue.trim(),
          serviceId,
        }),
      });

      const data = await response.json();

      if (data.success) {
        console.log('✅ Заявка успешно отправлена!');
        setStep(step + 1); // только после успеха переходим к "Готово"
      } else {
        alert("Ошибка отправки. Попробуйте позже или свяжитесь по телефону.");
        console.error('Ошибка от сервера:', data);
      }
    } catch (err) {
      alert("Не удалось отправить заявку. Проверьте интернет или попробуйте позже.");
      console.error('Ошибка сети:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const prev = () => {
    if (step > 0) {
      setStep(step - 1);
      if (step === CONTACT_STEP + 1) {
        setContactMethod(null);
        setContactValue("");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white/70 glass rounded-3xl shadow-2xl overflow-hidden">
          {/* progress */}
          <div className="h-2 bg-gray-200/50">
            <div
              className="h-full bg-gradient-to-r from-[#996232] to-[#eb9040] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="p-10">
            {/* Обычные вопросы */}
            {!completed && step < CONTACT_STEP && (
              <>
                <div className="text-center mb-10">
                  <span className="text-sm text-gray-500">
                    Вопрос {step + 1} из {questions.length + 1}
                  </span>
                  <h2 className="mt-4 text-3xl font-bold">{current.text}</h2>
                </div>
                <div className="space-y-4">
                  {current.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => selectOption(opt)}
                      className="w-full p-6 rounded-2xl bg-white/60 hover:shadow-xl transition text-left"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Контактный шаг */}
            {!completed && step === CONTACT_STEP && (
              <>
                <div className="text-center mb-8">
                  <span className="text-sm text-gray-500">
                    Последний шаг
                  </span>
                  <h2 className="mt-4 text-3xl font-bold">
                    Где с вами удобно связаться?
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    ["whatsapp", "WhatsApp"],
                    ["telegram", "Telegram"],
                    ["email", "Email"],
                    ["phone", "Позвонить"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setContactMethod(key as ContactMethod)}
                      className={`p-4 rounded-xl border transition
                        ${contactMethod === key
                          ? "border-[#eb9040] bg-[#eb9040]/10"
                          : "border-gray-200"}
                      `}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {contactMethod && (
                  <input
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
                    placeholder={
                      contactMethod === "email"
                        ? "you@example.com"
                        : contactMethod === "telegram"
                        ? "@username"
                        : "+7 999 123-45-67"
                    }
                    className="w-full p-4 rounded-xl border mb-6 border-gray-300 bg-[#bebebe] text-black placeholder:text-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-100"
                  />
                )}

                <button
                  onClick={submitContact}
                  disabled={!contactMethod || !contactValue.trim() || isSubmitting}
                  className="w-full p-4 rounded-xl bg-gradient-to-r from-[#996232] to-[#eb9040] text-white font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Отправляем..." : "Отправить"}
                </button>
              </>
            )}

            {/* Финальный экран */}
            {completed && (
              <div className="text-center space-y-6">
                <h2 className="text-3xl font-bold">Готово</h2>
                <p className="text-lg text-gray-600">
                  Спасибо! Мы получили вашу заявку и свяжемся с вами в ближайшее время.
                </p>
                
              </div>
            )}

            {/* Кнопка назад */}
            {step > 0 && !completed && (
              <button
                onClick={prev}
                className="mt-6 text-sm text-gray-500 hover:text-[#996232]"
              >
                ← Назад
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}