'use client'
import { Button } from "../shared/ui";
import { useState, useEffect } from "react";
import Image from "next/image";

const statusOptions = [
  { code: 200, name: "OK", image: "/cats/200.png" },
  { code: 201, name: "Created", image: "/cats/201.png" },
  { code: 202, name: "Accepted", image: "/cats/202.png" },
  { code: 204, name: "No Content", image: "/cats/204.png" },
  { code: 301, name: "Moved", image: "/cats/301.png" },
  { code: 302, name: "Found", image: "/cats/302.png" },
  { code: 304, name: "Not Modified", image: "/cats/304.png" },
  { code: 400, name: "Bad Request", image: "/cats/400.png" },
  { code: 401, name: "Unauthorized", image: "/cats/401.png" },
  { code: 403, name: "Forbidden", image: "/cats/403.png" },
  { code: 404, name: "Not Found", image: "/cats/404.png" },
  { code: 405, name: "Not Allowed", image: "/cats/405.png" },
  { code: 406, name: "Not Acceptable", image: "/cats/406.png" },
  { code: 408, name: "Timeout", image: "/cats/408.png" },
  { code: 409, name: "Conflict", image: "/cats/409.png" },
  { code: 410, name: "Gone", image: "/cats/410.png" },
  { code: 413, name: "Too Large", image: "/cats/413.png" },
  { code: 414, name: "URI Too Long", image: "/cats/414.png" },
  { code: 415, name: "Unsupported Media", image: "/cats/415.png" },
  { code: 418, name: "I'm a teapot", image: "/cats/418.png" },
  { code: 422, name: "Unprocessable", image: "/cats/422.png" },
  { code: 425, name: "Too Early", image: "/cats/425.png" },
  { code: 429, name: "Too Many", image: "/cats/429.png" },
  { code: 451, name: "Unavailable", image: "/cats/451.png" },
  { code: 500, name: "Error", image: "/cats/500.png" },
  { code: 502, name: "Bad Gateway", image: "/cats/502.png" },
  { code: 503, name: "Unavailable", image: "/cats/503.png" },
  { code: 504, name: "Gateway Timeout", image: "/cats/504.png" },
  { code: 507, name: "Insufficient Storage", image: "/cats/507.png" },
  { code: 511, name: "Network Auth Required", image: "/cats/511.png" },
];

const availableStatusOptions = [
 { code: 200, name: "OK", image: "/cats/200.png" },
  { code: 201, name: "Created", image: "/cats/201.png" },
  { code: 202, name: "Accepted", image: "/cats/202.png" },
  { code: 204, name: "No Content", image: "/cats/204.png" },
  { code: 301, name: "Moved", image: "/cats/301.png" },
  { code: 302, name: "Found", image: "/cats/302.png" },
  { code: 304, name: "Not Modified", image: "/cats/304.png" },
  { code: 400, name: "Bad Request", image: "/cats/400.png" },
  { code: 401, name: "Unauthorized", image: "/cats/401.png" },
  { code: 403, name: "Forbidden", image: "/cats/403.png" },
  { code: 404, name: "Not Found", image: "/cats/404.png" },
  { code: 405, name: "Not Allowed", image: "/cats/405.png" },
  { code: 406, name: "Not Acceptable", image: "/cats/406.png" },
  { code: 408, name: "Timeout", image: "/cats/408.png" },
  { code: 409, name: "Conflict", image: "/cats/409.png" },
  { code: 410, name: "Gone", image: "/cats/410.png" },
  { code: 413, name: "Too Large", image: "/cats/413.png" },
  { code: 414, name: "URI Too Long", image: "/cats/414.png" },
  { code: 415, name: "Unsupported Media", image: "/cats/415.png" },
  { code: 418, name: "I'm a teapot", image: "/cats/418.png" },
  { code: 422, name: "Unprocessable", image: "/cats/422.png" },
  { code: 425, name: "Too Early", image: "/cats/425.png" },
  { code: 429, name: "Too Many", image: "/cats/429.png" },
  { code: 451, name: "Unavailable", image: "/cats/451.png" },
  { code: 500, name: "Error", image: "/cats/500.png" },
  { code: 502, name: "Bad Gateway", image: "/cats/502.png" },
  { code: 503, name: "Unavailable", image: "/cats/503.png" },
  { code: 504, name: "Gateway Timeout", image: "/cats/504.png" },
  { code: 507, name: "Insufficient Storage", image: "/cats/507.png" },
  { code: 511, name: "Network Auth Required", image: "/cats/511.png" },
];


const basicStatusOptions = availableStatusOptions.length > 0 
  ? availableStatusOptions 
  : [{ code: 200, name: "OK", image: "/cats/200.png" }];

const statusDescriptions = {
  200: "У тебя всё отлично! День пройдёт продуктивно.",
  201: "Ты создал что-то новое! Продолжай в том же духе.",
  202: "Твои идеи приняты. Жди результатов!",
  204: "Всё чисто и понятно. Ничего лишнего.",
  301: "Ты в процессе изменений. Переходный период!",
  302: "Найден новый путь! Следуй за ним.",
  304: "Всё осталось как было. Стабильность - это хорошо.",
  400: "Что-то пошло не так с запросом. Проверь детали.",
  401: "Тебе нужно авторизоваться. Прояви себя!",
  403: "Доступ запрещён. Может, стоит попробовать другой подход?",
  404: "Чувствуешь себя потерянным? Всё наладится!",
  405: "Этот метод не подходит. Попробуй другой.",
  406: "Твои требования неприемлемы. Будь гибче.",
  408: "Время вышло! Пора отдохнуть.",
  409: "Конфликт интересов. Найди компромисс.",
  410: "Что-то безвозвратно ушло. Прими это.",
  413: "Слишком много информации! Упрости.",
  414: "Слишком длинный путь. Сократи маршрут.",
  415: "Неподдерживаемый формат. Адаптируйся.",
  418: "Ты сегодня особенный и уникальный как чайник!",
  422: "Невозможно обработать. Переосмысли ситуацию.",
  425: "Слишком рано! Дай времени.",
  429: "Слишком много запросов! Сделай паузу.",
  451: "По юридическим причинам недоступно. Соблюдай правила.",
  500: "Внутренняя ошибка. Отдохни и перезагрузись.",
  502: "Проблемы с коммуникацией. Проверь связи!",
  503: "Временно недоступен. Нужен перерыв!",
  504: "Таймаут. Подожди немного.",
  507: "Не хватает ресурсов. Оптимизируй расходы.",
  511: "Требуется сетевая аутентификация. Представься!",
};

export const YourStatus = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [showStatus, setShowStatus] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
    const initialStatus = basicStatusOptions[0]; 
    setCurrentStatus(initialStatus);
    setShowStatus(true);
  }, []);

  const handleSpin = () => {
    if (isSpinning || !isClient || basicStatusOptions.length === 0) return;
    
    setIsSpinning(true);
    setShowStatus(false);
    setImageLoaded(false);
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * basicStatusOptions.length);
      const newStatus = basicStatusOptions[randomIndex];
      setCurrentStatus(newStatus);
      

      const img = new window.Image();
      img.onload = () => {
        setTimeout(() => {
          setIsSpinning(false);
          setShowStatus(true);
          setImageLoaded(true);
        }, 200);
      };
      img.src = newStatus.image;
      
    }, 1800); 
  };

  if (!isClient) {
    return (
      <div id="your-status">
        <h2 className="text-[64px] font-bold font-[Alexandria] text-[#C83241] mb-12">
          Какой твой статус сегодня? Додепни кота сегодня!
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="relative">
            <div className="w-[360px] h-[360px] rounded-full border-[16px] border-[#C83241] flex items-center justify-center bg-gradient-to-b from-[#222222] to-[#111111]">
              <div className="text-[140px] font-bold text-white">?</div>
            </div>
          </div>
          <div className="flex-1 max-w-xl">
            <div className="h-[200px] flex items-center justify-center">
              <div className="text-center">
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="your-status" suppressHydrationWarning>
      <h2 className="text-[64px] font-bold font-[Alexandria] text-[#C83241] mb-12">
        Какой твой статус сегодня? Додепни кота сегодня!
      </h2>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="relative">
          <div className="relative">
            <div className={`
              w-[360px] h-[360px] rounded-full 
              ${isSpinning 
                ? 'animate-spin-fast border-[#C83241]' 
                : 'border-[#C83241]'
              }
              border-[16px] 
              flex items-center justify-center
              bg-gradient-to-b from-[#222222] to-[#111111]
              shadow-2xl overflow-hidden
            `}>
              
              <div className="relative w-full h-full flex items-center justify-center">
                {isSpinning ? (
                  <div className="text-[160px] font-bold text-white animate-pulse">?</div>
                ) : showStatus && currentStatus ? (
                  <div className="relative w-full h-full">
                    {!imageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-[80px] font-bold text-white animate-pulse">...</div>
                      </div>
                    )}
                    <Image
                      src={currentStatus.image}
                      alt={`HTTP ${currentStatus.code} ${currentStatus.name}`}
                      fill
                      className={`object-cover ${imageLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
                      sizes="360px"
                      onLoadingComplete={() => setImageLoaded(true)}
                      priority={currentStatus.code === 200}
                    />
                  </div>
                ) : (
                  // Начальное состояние - "?"
                  <div className="text-[160px] font-bold text-white">?</div>
                )}
              </div>
            </div>
            
            {/* Декоративные элементы */}
            <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#C83241]/10 blur-xl"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#C83241]/10 blur-xl"></div>
          </div>
          
          {/* Индикатор вращения */}
          {isSpinning && (
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-3 bg-[#C83241]/20 px-5 py-2 rounded-full border border-[#C83241]/30">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-[#C83241] rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                  <div className="w-2 h-2 bg-[#C83241] rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                  <div className="w-2 h-2 bg-[#C83241] rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* ПРАВАЯ ЧАСТЬ - ТЕКСТ С НОМЕРОМ СТАТУСА И КНОПКА */}
        <div className="flex-1 max-w-xl">
          {showStatus && currentStatus ? (
            // После остановки - показываем результат
            <>
              {/* Заголовок с номером статуса */}
              <h3 className="text-[48px] font-bold font-[Alexandria] text-white mb-6">
                Твой статус сегодня {currentStatus.code}!
              </h3>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] rounded-[30px] p-8 border-2 border-[#C83241]/40 shadow-xl">
                  <p className="text-[28px] font-[Arsenal] text-white leading-relaxed">
                    {statusDescriptions[currentStatus.code] || "У этого статуса есть своя уникальная история!"}
                  </p>
                </div>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="text-center">
                    <div className="text-[#C83241] text-[32px] font-bold font-[Alexandria]">
                      HTTP {currentStatus.code}
                    </div>
                    <div className="text-white text-[24px] font-[Inter] font-bold">
                      {currentStatus.name}
                    </div>
                  </div>
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C83241] to-transparent"></div>
                </div>
              </div>
            </>
          ) : (
            <div className="h-[200px] flex items-center justify-center">
              <div className="text-center">
              </div>
            </div>
          )}
          
          <div className="mt-10 text-center">
            <Button 
              func={handleSpin} 
              disabled={isSpinning || basicStatusOptions.length === 0}
            >
              <span className="text-[28px] font-bold flex items-center justify-center gap-3">
                {basicStatusOptions.length === 0 ? (
                  "Нет картинок"
                ) : isSpinning ? (
                  <>
                    <span className="animate-spin">⟳</span>
                    Додеп...
                  </>
                ) : (
                  <>
                    Крутить!
                  </>
                )}
              </span>
            </Button>

          </div>
        </div>
      </div>
      
      {basicStatusOptions.length > 0 && (
        <div className="mt-24 pt-12 border-t border-[#C83241]/20">
          <div className="text-center mb-10">
            <h4 className="text-[36px] font-bold font-[Alexandria] text-white mb-3">
              Коллекция HTTP котов
            </h4>
            <p className="text-[22px] font-[Arsenal] text-gray-400">
              {basicStatusOptions.length} уникальных HTTP котов
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {basicStatusOptions.map((status, index) => (
              <div 
                key={index}
                className={`
                  relative aspect-square rounded-2xl overflow-hidden
                  border-2 transition-all duration-300 cursor-pointer
                  group hover:scale-105 hover:z-10
                  ${currentStatus?.code === status.code && showStatus
                    ? 'border-[#C83241] scale-110 shadow-2xl z-20'
                    : 'border-transparent hover:border-[#C83241]/50'
                  }
                `}
                onClick={() => {
                  setCurrentStatus(status);
                  setShowStatus(true);
                  setImageLoaded(false);
                }}
                title={`HTTP ${status.code} - ${status.name}`}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
                <Image
                  src={status.image}
                  alt={`HTTP ${status.code}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 16vw"
                />
                <div className="absolute bottom-2 left-0 right-0 z-20 text-center">
                  <div className="text-[20px] font-bold font-[Alexandria] text-white bg-black/50 px-2 py-1 inline-block rounded-md">
                    {status.code}
                  </div>
                </div>
                
                {currentStatus?.code === status.code && showStatus && (
                  <div className="absolute top-2 right-2 z-30">
                    <div className="w-5 h-5 rounded-full bg-[#C83241] animate-pulse border-2 border-white"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-500 font-[Arsenal] text-lg">
              Кликни на любого кота чтобы увидеть его подробнее
            </p>
          </div>
        </div>
      )}
    </div>
  );
}