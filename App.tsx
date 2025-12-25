
import React, { useState, useEffect, useRef } from 'react';
import { ZapIcon, PhoneIcon, ShieldCheckIcon, ClockIcon, MenuIcon } from './components/Icons';
import { getAIConsultation } from './services/gemini';
import { Service, Review, ChatMessage } from './types';

const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Замена проводки',
    description: 'Полная или частичная замена старой алюминиевой проводки на медную по ГОСТу.',
    icon: <ZapIcon />,
    price: 'от 15 000 ₽'
  },
  {
    id: '2',
    title: 'Установка щитков',
    description: 'Сборка и монтаж электрических щитов, установка автоматов и УЗО.',
    icon: <ShieldCheckIcon />,
    price: 'от 3 500 ₽'
  },
  {
    id: '3',
    title: 'Аварийный выезд 24/7',
    description: 'Оперативный поиск и устранение неисправностей, коротких замыканий в любое время.',
    icon: <ClockIcon />,
    price: 'от 2 000 ₽'
  },
  {
    id: '4',
    title: 'Монтаж освещения',
    description: 'Установка люстр, светильников, светодиодной ленты и систем "Умный свет".',
    icon: <ZapIcon />,
    price: 'от 800 ₽'
  }
];

const REVIEWS: Review[] = [
  { id: 1, author: 'Алексей М.', text: 'Мастер приехал через 40 минут после звонка. Быстро нашел КЗ в щитке. Рекомендую!', rating: 5, date: '12.05.2024' },
  { id: 2, author: 'Елена С.', text: 'Делали полную замену проводки в 2-х комнатной квартире. Чисто, аккуратно, по договору.', rating: 5, date: '20.04.2024' },
  { id: 3, author: 'Игорь В.', text: 'Устанавливали розетки и вешали люстры. Все работает отлично. Цены адекватные.', rating: 4, date: '05.06.2024' }
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="text-yellow-500 mb-4 bg-yellow-50 w-12 h-12 flex items-center justify-center rounded-xl">
      {service.icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
    <p className="text-gray-600 mb-4">{service.description}</p>
    <p className="font-semibold text-blue-600">{service.price}</p>
  </div>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Здравствуйте! Я ИИ-консультант ПрофиЭлектро. Чем могу помочь?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsTyping(true);

    const aiResponse = await getAIConsultation(userMsg);
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <ZapIcon />
            </div>
            <span className="text-2xl font-black tracking-tight text-gray-900">ПРОФИ<span className="text-blue-600">ЭЛЕКТРО</span></span>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium">
            <a href="#services" className="hover:text-blue-600 transition-colors">Услуги</a>
            <a href="#about" className="hover:text-blue-600 transition-colors">О нас</a>
            <a href="#reviews" className="hover:text-blue-600 transition-colors">Отзывы</a>
            <a href="#contacts" className="hover:text-blue-600 transition-colors">Контакты</a>
          </nav>

          <div className="flex items-center gap-4">
            <a href="tel:+78125550199" className="hidden lg:flex items-center gap-2 text-gray-900 font-bold">
              <PhoneIcon />
              +7 (812) 555-01-99
            </a>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <MenuIcon />
            </button>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Вызвать мастера
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-br from-blue-50 via-white to-yellow-50">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <ClockIcon /> Аварийный выезд 24/7 по СПб
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight mb-6">
              Профессиональный <br /> 
              <span className="text-blue-600 underline decoration-yellow-400">Электрик в СПб</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-xl">
              Гарантия качества до 5 лет. Лицензия СРО. <br />
              Выезд на дом в течение 45 минут в любой район города. 
              Работаем без выходных и праздников.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all transform hover:-translate-y-1 shadow-xl">
                Узнать стоимость
              </button>
              <a href="tel:+78125550199" className="flex items-center justify-center gap-3 bg-white border-2 border-gray-200 px-8 py-4 rounded-2xl font-bold text-lg hover:border-blue-600 transition-all">
                <PhoneIcon /> Позвонить мастеру
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-8 grayscale opacity-70">
              <div className="text-center">
                <p className="text-2xl font-bold">12+</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider">лет опыта</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">5000+</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider">вызовов</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">100%</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider">гарантия</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <img 
              src="https://picsum.photos/seed/electrician/800/600" 
              alt="Electrician at work" 
              className="rounded-3xl shadow-2xl z-10 relative"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block border border-gray-100">
               <div className="flex items-center gap-4">
                 <div className="bg-green-100 p-3 rounded-full text-green-600">
                   <ShieldCheckIcon />
                 </div>
                 <div>
                   <p className="font-bold text-gray-900">Лицензия подтверждена</p>
                   <p className="text-sm text-gray-500">Работа по договору</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-black mb-4">Наши услуги</h2>
            <p className="text-gray-600 text-lg">Выполняем электромонтажные работы любой сложности — от замены розетки до полной электрификации коттеджа.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Consultant Banner */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-blue-600 rounded-3xl p-8 lg:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold mb-4">Нужна консультация прямо сейчас?</h2>
              <p className="text-blue-100 text-lg">Наш ИИ-помощник подскажет примерную стоимость работ или даст совет по безопасности.</p>
            </div>
            <button 
              onClick={() => setChatOpen(true)}
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black text-lg hover:bg-yellow-400 hover:text-gray-900 transition-all"
            >
              Спросить ИИ-консультанта
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-center mb-16">Отзывы клиентов</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map(review => (
              <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < review.rating ? "opacity-100" : "opacity-30"}>★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold">{review.author}</span>
                  <span className="text-sm text-gray-400">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacts" className="bg-gray-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-2 rounded-lg text-white">
                  <ZapIcon />
                </div>
                <span className="text-2xl font-black tracking-tight">ПРОФИЭЛЕКТРО</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Надежный сервис электромонтажа в Санкт-Петербурге. 
                Работаем официально, чисто и безопасно.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">Услуги</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Замена проводки</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Ремонт щитков</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Установка люстр</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Срочный выезд</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">Контакты</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-2"><PhoneIcon /> +7 (812) 555-01-99</li>
                <li>г. Санкт-Петербург, Московский пр-т, 12</li>
                <li>info@profi-electro-spb.ru</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">Мы работаем</h4>
              <p className="text-gray-400 mb-4">Ежедневно и круглосуточно во всех районах Санкт-Петербурга и Лен. области.</p>
              <div className="flex gap-4">
                <div className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors">VK</div>
                <div className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors">TG</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-10 text-center text-gray-500 text-sm">
            © 2024 ПрофиЭлектро СПб. Все права защищены.
          </div>
        </div>
      </footer>

      {/* AI Chat Widget */}
      {chatOpen && (
        <div className="fixed bottom-4 right-4 w-[90vw] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl z-[100] border border-gray-100 flex flex-col overflow-hidden">
          <div className="bg-blue-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-lg">
                <ZapIcon />
              </div>
              <div>
                <p className="font-bold text-sm">ИИ-Консультант</p>
                <p className="text-[10px] text-blue-100">Онлайн • Ответ за секунды</p>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white/70 hover:text-white">
              ✕
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Введите ваш вопрос..." 
              className="flex-1 px-4 py-2 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button type="submit" className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors">
              <ZapIcon />
            </button>
          </form>
        </div>
      )}

      {/* Floating Call Button for Mobile */}
      {!chatOpen && (
        <a 
          href="tel:+78125550199" 
          className="fixed bottom-6 left-6 right-6 md:hidden bg-blue-600 text-white py-4 rounded-2xl shadow-2xl flex items-center justify-center gap-3 font-bold z-40 animate-pulse"
        >
          <PhoneIcon /> Позвонить мастеру 24/7
        </a>
      )}
      
      {/* Floating Chat Trigger */}
      {!chatOpen && (
        <button 
          onClick={() => setChatOpen(true)}
          className="fixed bottom-24 right-6 md:bottom-6 md:right-6 bg-yellow-400 text-gray-900 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform"
        >
          <ZapIcon />
        </button>
      )}
    </div>
  );
};

export default App;
