"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT) || 3001;
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: [
        'http://localhost:3000',
        'https://uslugi-expertov.ru'
    ], // Vite порт
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));
const transporter = nodemailer_1.default.createTransport({
    service: 'yandex',
    auth: {
        user: process.env.MAIL,
        pass: process.env.YANDEX_APP_PASSWORD
    }
});
transporter.verify((error, success) => {
    if (error) {
        console.error('❌ Ошибка подключения к почте:', error.message);
    }
    else {
        console.log('✅ Почта подключена успешно');
    }
});
app.post('/api/send-application', async (req, res) => {
    try {
        const { name, contact, description, source, pageTitle } = req.body;
        console.log('📩 Получена заявка:', { name, contact, source });
        const mailOptions = {
            from: process.env.MAIL,
            to: process.env.MAIL,
            subject: `🌐 Новая заявка: ${source}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb; border-bottom: 3px solid #dbeafe; padding-bottom: 10px;">
            📋 Новая заявка с сайта
          </h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 20px 0;">
            <p><strong>📍 Источник:</strong> <span style="color: #059669;">${pageTitle}</span></p>
          </div>
          <hr style="border: 1px solid #e5e7eb;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold;">👤 Имя:</td><td>${name}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">📱 Контакт:</td><td>${contact}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">💬 Описание:</td><td>${description.replace(/\n/g, '<br>')}</td></tr>
          </table>
          <hr style="border: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 14px; text-align: center;">
            🕒 ${new Date().toLocaleString('ru-RU')}
          </p>
        </div>
      `
        };
        await transporter.sendMail(mailOptions);
        console.log('✅ Заявка отправлена на почту');
        res.json({ success: true, message: 'Заявка отправлена!' });
    }
    catch (error) {
        console.error('❌ Ошибка отправки:', error);
        res.status(500).json({ success: false, message: 'Ошибка отправки заявки' });
    }
});
app.get('/api/test', (req, res) => {
    res.json({ message: 'Сервер работает!', timestamp: new Date().toISOString() });
});
app.post('/api/send-quiz', async (req, res) => {
    try {
        const { answers, contactDetail, serviceId } = req.body;
        if (!answers || !contactDetail || !serviceId) {
            return res.status(400).json({ success: false, message: 'Недостаточно данных' });
        }
        // Преобразуем ответы в красивый вид
        const formatAnswer = (key, value) => {
            const titles = {
                // Покупка
                buy_stage: "Этап покупки",
                buy_type: "Тип жилья",
                buy_budget: "Бюджет",
                buy_rooms: "Кол-во комнат",
                buy_location: "Район/локация",
                buy_timing: "Сроки покупки",
                // Продажа
                sell_stage: "Этап продажи",
                sell_condition: "Состояние квартиры",
                sell_format: "Формат продажи",
                sell_features: "Особенности",
                sell_timing: "Сроки продажи",
                sell_location: "Район объекта",
                // Общая оценка недвижимости (универсальный квиз)
                valuation_purpose: "Для каких целей требуется оценка",
                valuation_object: "Какой объект нужно оценить",
                valuation_ownership: "Статус собственности объекта",
                valuation_timing: "Когда нужен отчёт об оценке",
                valuation_visit: "Требуется ли выезд оценщика",
                // Новостройки
                newbuild_interest: "Что интересует в новостройках",
                newbuild_stage: "Стадия готовности",
                newbuild_class: "Класс жилья",
                newbuild_payment: "Вариант оплаты",
                newbuild_location: "Локация",
                newbuild_area: "Площадь",
                // Сопровождение
                deal_type: "Тип сделки",
                deal_stage: "Этап сделки",
                deal_risks: "Беспокоящие риски",
                deal_counterparty: "Вторая сторона",
                deal_timing: "Сроки завершения",
                // Аренда
                rent_type: "Тип жилья для сдачи",
                rent_condition: "Состояние объекта",
                rent_term: "Срок аренды",
                rent_location: "Район",
                rent_management: "Управление арендой",
                rent_availability: "Готовность к заселению",
                // Оценка для ипотеки
                mortgage_bank: "Банк ипотеки",
                mortgage_object_type: "Объект",
                mortgage_region: "Регион",
                mortgage_visit_needed: "Нужен выезд",
                mortgage_deadline: "Сроки отчёта",
                mortgage_documents_ready: "Документы",
                // Оценка аренды
                rent_valuation_purpose: "Цель оценки аренды",
                rent_valuation_object: "Объект",
                rent_valuation_location: "Регион",
                rent_valuation_timing: "Сроки",
                rent_valuation_docs: "Документы",
                // Оценка для опеки
                guardianship_purpose: "Цель оценки",
                guardianship_object: "Объект",
                guardianship_region: "Регион",
                guardianship_timing: "Сроки",
                guardianship_docs: "Документы",
                // Оценка для суда
                court_purpose: "Цель оценки",
                court_object: "Объект",
                court_region: "Регион",
                court_timing: "Сроки",
                court_docs: "Документы",
                // Техплан / обмер
                techplan_purpose: "Цель техплана",
                techplan_object: "Объект",
                techplan_area: "Площадь",
                techplan_region: "Расположение",
                techplan_timing: "Сроки",
                techplan_docs: "Документы",
                // Межевание
                land_purpose: "Цель межевания",
                land_size: "Площадь участка",
                land_location: "Расположение",
                land_neighbors: "Соседи",
                land_timing: "Сроки",
                land_docs: "Документы",
                // Договор
                dkp_object: "Объект сделки",
                dkp_participants: "Участники",
                dkp_special_conditions: "Особые условия",
                dkp_role: "Ваша роль",
                dkp_timing: "Сроки",
                dkp_docs_ready: "Документы",
                // Юрист
                lawyer_issue: "Проблема",
                lawyer_stage: "Этап",
                lawyer_court: "Суд/орган",
                lawyer_region: "Регион",
                lawyer_timing: "Срочность",
                lawyer_docs: "Документы",
                // Регистрация
                reg_type: "Тип сделки",
                reg_participants: "Участники",
                reg_conditions: "Особые условия",
                reg_method: "Способ подачи",
                reg_timing: "Сроки",
                reg_docs: "Документы",
                contact_method: "Способ связи",
                contact_value: "Контакт",
            };
            const title = titles[key] || key;
            return `<strong>${title}:</strong> ${value}`;
        };
        const answersList = Object.entries(answers)
            .filter(([key]) => !['contact_method', 'contact_value'].includes(key))
            .map(([key, value]) => `<li>${formatAnswer(key, value)}</li>`)
            .join('');
        const serviceTitles = {
            "kak-kupit": "Покупка недвижимости",
            "kak-prodat": "Продажа недвижимости",
            "novostoyki": "Новостройки",
            "soprovozhdenie-sdelok": "Сопровождение сделок",
            "arenda-najm": "Сдать в аренду",
            "otsenka-nedvizhimosti": "Оценка недвижимости",
            "otsenka-dlya-ipoteki": "Оценка для ипотеки",
            "otsenka-arendy": "Оценка аренды",
            "otsenka-dlya-organov-opeki": "Оценка для опеки",
            "otsenka-dlya-suda": "Оценка для суда",
            "obmer-inventariziya": "Технический план / обмер",
            "mezhevanie": "Межевание участка",
            "dogovor-kupli-prodazhi": "Договор купли-продажи",
            "urist-advokat": "Юрист / Адвокат",
            "registraciya-sdelok": "Регистрация сделок",
        };
        const serviceName = serviceTitles[serviceId] || serviceId;
        const mailOptions = {
            from: process.env.MAIL,
            to: process.env.MAIL,
            subject: `🧾 КВИЗ: Заявка — ${serviceName}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; padding: 20px; background: #f9fafb; border-radius: 12px;">
          <h2 style="color: #996232; border-bottom: 4px solid #eb9040; padding-bottom: 12px;">
            🧾 Новая заявка из КВИЗА
          </h2>
          <div style="background: white; padding: 24px; border-radius: 12px; margin: 20px 0; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
            <p><strong>Услуга:</strong> <span style="color: #eb9040; font-size: 1.2em;">${serviceName}</span></p>
            <p><strong>Способ связи:</strong> ${answers.contact_method}</p>
            <p><strong>Контакт:</strong> <span style="color: #059669; font-size: 1.1em;">${contactDetail}</span></p>
          </div>

          <h3 style="color: #444;">Ответы клиента:</h3>
          <ol style="background: white; padding: 20px 30px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            ${answersList}
          </ol>

          <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px;">
            🕒 ${new Date().toLocaleString('ru-RU')}
          </p>
        </div>
      `
        };
        await transporter.sendMail(mailOptions);
        console.log('✅ Квиз-заявка отправлена:', serviceName, contactDetail);
        res.json({ success: true, message: 'Заявка из квиза отправлена!' });
    }
    catch (error) {
        console.error('❌ Ошибка отправки квиза:', error);
        res.status(500).json({ success: false, message: 'Ошибка отправки' });
    }
});
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`📧 Почта: ${process.env.MAIL}`);
});
