'use client'
import { Button } from "../shared/ui";
import { useState, useEffect } from "react";
import Image from "next/image";

const basicStatusOptions = [
  { code: 100, name: "Continue", image: "https://http.cat/100" },
  { code: 101, name: "Switching Protocols", image: "https://http.cat/101" },
  { code: 102, name: "Processing", image: "https://http.cat/102" },
  { code: 103, name: "Early Hints", image: "https://http.cat/103" },
  { code: 200, name: "OK", image: "https://http.cat/200" },
  { code: 201, name: "Created", image: "https://http.cat/201" },
  { code: 202, name: "Accepted", image: "https://http.cat/202" },
  { code: 203, name: "Non-Authoritative Information", image: "https://http.cat/203" },
  { code: 204, name: "No Content", image: "https://http.cat/204" },
  { code: 205, name: "Reset Content", image: "https://http.cat/205" },
  { code: 206, name: "Partial Content", image: "https://http.cat/206" },
  { code: 207, name: "Multi-Status", image: "https://http.cat/207" },
  { code: 208, name: "Already Reported", image: "https://http.cat/208" },
  { code: 214, name: "Transformation Applied", image: "https://http.cat/214" },
  { code: 226, name: "IM Used", image: "https://http.cat/226" },
  { code: 300, name: "Multiple Choices", image: "https://http.cat/300" },
  { code: 301, name: "Moved Permanently", image: "https://http.cat/301" },
  { code: 302, name: "Found", image: "https://http.cat/302" },
  { code: 303, name: "See Other", image: "https://http.cat/303" },
  { code: 304, name: "Not Modified", image: "https://http.cat/304" },
  { code: 305, name: "Use Proxy", image: "https://http.cat/305" },
  { code: 307, name: "Temporary Redirect", image: "https://http.cat/307" },
  { code: 308, name: "Permanent Redirect", image: "https://http.cat/308" },
  { code: 400, name: "Bad Request", image: "https://http.cat/400" },
  { code: 401, name: "Unauthorized", image: "https://http.cat/401" },
  { code: 402, name: "Payment Required", image: "https://http.cat/402" },
  { code: 403, name: "Forbidden", image: "https://http.cat/403" },
  { code: 404, name: "Not Found", image: "https://http.cat/404" },
  { code: 405, name: "Method Not Allowed", image: "https://http.cat/405" },
  { code: 406, name: "Not Acceptable", image: "https://http.cat/406" },
  { code: 407, name: "Proxy Authentication Required", image: "https://http.cat/407" },
  { code: 408, name: "Request Timeout", image: "https://http.cat/408" },
  { code: 409, name: "Conflict", image: "https://http.cat/409" },
  { code: 410, name: "Gone", image: "https://http.cat/410" },
  { code: 411, name: "Length Required", image: "https://http.cat/411" },
  { code: 412, name: "Precondition Failed", image: "https://http.cat/412" },
  { code: 413, name: "Payload Too Large", image: "https://http.cat/413" },
  { code: 414, name: "URI Too Long", image: "https://http.cat/414" },
  { code: 415, name: "Unsupported Media Type", image: "https://http.cat/415" },
  { code: 416, name: "Range Not Satisfiable", image: "https://http.cat/416" },
  { code: 417, name: "Expectation Failed", image: "https://http.cat/417" },
  { code: 418, name: "I'm a teapot", image: "https://http.cat/418" },
  { code: 419, name: "Authentication Timeout", image: "https://http.cat/419" },
  { code: 420, name: "Enhance Your Calm", image: "https://http.cat/420" },
  { code: 421, name: "Misdirected Request", image: "https://http.cat/421" },
  { code: 422, name: "Unprocessable Entity", image: "https://http.cat/422" },
  { code: 423, name: "Locked", image: "https://http.cat/423" },
  { code: 424, name: "Failed Dependency", image: "https://http.cat/424" },
  { code: 425, name: "Too Early", image: "https://http.cat/425" },
  { code: 426, name: "Upgrade Required", image: "https://http.cat/426" },
  { code: 428, name: "Precondition Required", image: "https://http.cat/428" },
  { code: 429, name: "Too Many Requests", image: "https://http.cat/429" },
  { code: 431, name: "Request Header Fields Too Large", image: "https://http.cat/431" },
  { code: 444, name: "No Response", image: "https://http.cat/444" },
  { code: 450, name: "Blocked by Windows Parental Controls", image: "https://http.cat/450" },
  { code: 451, name: "Unavailable For Legal Reasons", image: "https://http.cat/451" },
  { code: 495, name: "SSL Certificate Error", image: "https://http.cat/495" },
  { code: 496, name: "SSL Certificate Required", image: "https://http.cat/496" },
  { code: 497, name: "HTTP Request Sent to HTTPS Port", image: "https://http.cat/497" },
  { code: 498, name: "Token expired/invalid", image: "https://http.cat/498" },
  { code: 499, name: "Client Closed Request", image: "https://http.cat/499" },
  { code: 500, name: "Internal Server Error", image: "https://http.cat/500" },
  { code: 501, name: "Not Implemented", image: "https://http.cat/501" },
  { code: 502, name: "Bad Gateway", image: "https://http.cat/502" },
  { code: 503, name: "Service Unavailable", image: "https://http.cat/503" },
  { code: 504, name: "Gateway Timeout", image: "https://http.cat/504" },
  { code: 506, name: "Variant Also Negotiates", image: "https://http.cat/506" },
  { code: 507, name: "Insufficient Storage", image: "https://http.cat/507" },
  { code: 508, name: "Loop Detected", image: "https://http.cat/508" },
  { code: 509, name: "Bandwidth Limit Exceeded", image: "https://http.cat/509" },
  { code: 510, name: "Not Extended", image: "https://http.cat/510" },
  { code: 511, name: "Network Authentication Required", image: "https://http.cat/511" },
  { code: 521, name: "Web Server Is Down", image: "https://http.cat/521" },
  { code: 522, name: "Connection Timed Out", image: "https://http.cat/522" },
  { code: 523, name: "Origin Is Unreachable", image: "https://http.cat/523" },
  { code: 525, name: "SSL Handshake Failed", image: "https://http.cat/525" },
  { code: 530, name: "Site Frozen", image: "https://http.cat/530" },
  { code: 599, name: "Network connect timeout error", image: "https://http.cat/599" },
];

const statusDescriptions = {
  100: "Продолжай, я слушаю! Ты на правильном пути.",
  101: "Переключаюсь на новый протокол. Готов к изменениям!",
  102: "Идёт обработка. Подожди немного.",
  103: "Ранние подсказки: всё будет хорошо!",
  200: "Всё отлично! Запрос выполнен успешно.",
  201: "Создано! Ты сделал что-то новое.",
  202: "Принято. Запрос в обработке.",
  203: "Информация поступила, но нужна проверка.",
  204: "Контента нет, но всё хорошо!",
  205: "Контент сброшен. Начни с чистого листа!",
  206: "Частичный контент получен. Постепенный прогресс!",
  207: "Мульти-статус: разные части требуют разного внимания.",
  208: "Уже сообщалось. Не повторяйся!",
  214: "Преобразование применено. Данные изменены.",
  226: "IM использован. Ты эффективен!",
  300: "Множественный выбор. Решай!",
  301: "Постоянно перемещено. Старый путь больше не работает.",
  302: "Найдено! Но это временное местоположение.",
  303: "Смотри в другом месте. Новые возможности ждут!",
  304: "Не изменено. Всё как было.",
  305: "Используй прокси. Иногда нужны посредники.",
  307: "Временное перенаправление. Это не навсегда!",
  308: "Постоянное перенаправление. Новый путь установлен.",
  400: "Плохой запрос. Что-то не так с синтаксисом.",
  401: "Не авторизован. Покажи свои права!",
  402: "Требуется оплата. Цени свои ресурсы.",
  403: "Запрещено. Доступ закрыт!",
  404: "Не найдено. Искомое пропало...",
  405: "Метод не разрешён. Попробуй другой подход.",
  406: "Не приемлемо. Требования не совпадают.",
  407: "Требуется аутентификация прокси. Проверь доверенных лиц.",
  408: "Таймаут запроса. Время вышло!",
  409: "Конфликт. Противоречивые данные.",
  410: "Ушло навсегда. Больше не вернётся.",
  411: "Требуется длина. Определи свои границы.",
  412: "Предварительное условие не выполнено. Проверь требования.",
  413: "Слишком большой объём данных. Уменьши нагрузку.",
  414: "URI слишком длинный. Сократи путь.",
  415: "Неподдерживаемый тип медиа. Нужен другой формат.",
  416: "Диапазон не удовлетворим. Уточни свои ожидания.",
  417: "Ожидание не оправдалось. Реальность отличается.",
  418: "Я чайник! Сервер отказывается заваривать кофе.",
  419: "Таймаут аутентификации. Слишком долго думал.",
  420: "Успокойся! Слишком много запросов.",
  421: "Неправильно направленный запрос. Не туда смотришь!",
  422: "Необрабатываемая сущность. Семантическая ошибка.",
  423: "Заблокировано. Нужно разобраться с ограничениями.",
  424: "Зависимость не выполнена. Проверь связи.",
  425: "Слишком рано. Подожди немного.",
  426: "Требуется обновление. Пора на новый уровень!",
  428: "Требуется предварительное условие. Подготовься лучше.",
  429: "Слишком много запросов. Остановись!",
  431: "Заголовки слишком большие. Упрости запрос.",
  444: "Нет ответа. Сервер молчит.",
  450: "Заблокировано родительским контролем. Слишком защищаешься!",
  451: "Недоступно по юридическим причинам. Правовые ограничения.",
  495: "Ошибка SSL сертификата. Проблемы с шифрованием.",
  496: "Требуется SSL сертификат. Безопасность прежде всего.",
  497: "HTTP запрос отправлен на HTTPS порт. Неправильный протокол!",
  498: "Токен устарел/недействителен. Обнови авторизацию.",
  499: "Клиент закрыл запрос. Ты передумал?",
  500: "Внутренняя ошибка сервера. Что-то сломалось внутри.",
  501: "Не реализовано. Идея есть, но исполнения нет.",
  502: "Плохой шлюз. Проблемы с прокси.",
  503: "Сервис недоступен. На обслуживании.",
  504: "Таймаут шлюза. Прокси не отвечает.",
  506: "Вариант также ведёт переговоры. Слишком много опций!",
  507: "Недостаточно памяти. Место закончилось.",
  508: "Обнаружена петля. Ты ходишь по кругу!",
  509: "Превышен лимит пропускной способности. Слишком много нагрузки.",
  510: "Не расширено. Нужны дополнительные настройки.",
  511: "Требуется сетевая аутентификация. Подключись к сети.",
  521: "Веб-сервер не работает. Время техобслуживания!",
  522: "Таймаут соединения. Связь прервана.",
  523: "Источник недостижим. Цель исчезла?",
  525: "SSL рукопожатие не удалось. Доверие не установлено.",
  530: "Сайт заморожен. Всё остановилось.",
  599: "Таймаут подключения сети. Нет связи с миром.",
};

const VISIBLE_SLOTS = 5;
const BASE_INTERVAL = 120;

export const YourStatus = () => {
  const [slots, setSlots] = useState([]);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [bounce, setBounce] = useState(false);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    setSlots(
      Array.from({ length: VISIBLE_SLOTS }, () =>
        basicStatusOptions[Math.floor(Math.random() * basicStatusOptions.length)]
      )
    );
  }, []);

  const handleSpin = () => {
    if (isRolling) return;

    setIsRolling(true);
    setCurrentStatus(null);
    setBounce(false);
    setConfetti(false);

    let tick = 0;
    const maxTicks = 30 + Math.floor(Math.random() * 10);
    let intervalTime = BASE_INTERVAL;

    const spin = () => {
      tick++;

      setSlots(prev => [
        basicStatusOptions[Math.floor(Math.random() * basicStatusOptions.length)],
        ...prev.slice(0, VISIBLE_SLOTS - 1),
      ]);

      if (tick > maxTicks * 0.6) intervalTime += 35;

      if (tick >= maxTicks) {
        const final =
          basicStatusOptions[Math.floor(Math.random() * basicStatusOptions.length)];

        setSlots(prev => {
          const copy = [...prev];
          copy[2] = final;
          return copy;
        });

        setCurrentStatus(final);
        setIsRolling(false);

        setBounce(true);
        setConfetti(true);

        setTimeout(() => setBounce(false), 600);
        setTimeout(() => setConfetti(false), 2200);
        return;
      }

      setTimeout(spin, intervalTime);
    };

    spin();
  };

  return (
    <>
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
          {Array.from({ length: 120 }).map((_, i) => (
            <span
              key={i}
              className="absolute top-[-20px] w-2 h-5 animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: `hsl(${Math.random() * 360}, 85%, 60%)`,
                animationDelay: `${Math.random() * 0.6}s`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>
      )}


      <div className="mt-20 text-center text-white font-[Arsenal]" id="your-status">

        <h2 className="text-[40px] font-bold mb-[50px]">
          Какой твой статус сегодня? Додепни кота сегодня!
        </h2>
	  
        <div className="relative mb-20">
          <div className="flex justify-center gap-16 items-end">
            {slots.map((slot, index) => {
              const isCenter = index === 2;
              const isNear = index === 1 || index === 3;

              return (
                <div
                  key={index}
                  className={`
                    relative rounded-3xl border-2 bg-black overflow-hidden
                    transition-all duration-500 ease-out
                    ${isCenter ? "z-20" : "z-10"}
                    ${
                      isCenter
                        ? `w-[520px] h-[560px] border-red-500
                           ${bounce ? "animate-bounce-center" : ""}`
                        : isNear
                        ? "w-[360px] h-[400px] border-gray-500 opacity-55"
                        : "w-[360px] h-[400px] border-gray-700 opacity-30"
                    }
                  `}
                >
                  <div
                    className={`relative w-full ${
                      isCenter ? "h-[430px]" : "h-[300px]"
                    }`}
                  >
                    <Image
                      src={slot.image}
                      alt={`HTTP ${slot.code}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  <div
                    className={`py-4 font-bold ${
                      isCenter ? "text-4xl" : "text-3xl"
                    }`}
                  >
                    {slot.code}
                  </div>
                </div>
              );
            })}
          </div>
        </div>


        {currentStatus && !isRolling && (
          <div className="mb-12 space-y-4">
            <div className="text-5xl font-bold">
              HTTP {currentStatus.code}
            </div>
            <div className="text-3xl opacity-80 max-w-xl mx-auto">
              {statusDescriptions[currentStatus.code] ||
                "Этот статус сегодня про тебя."}
            </div>
          </div>
        )}

        <Button func={handleSpin} disabled={isRolling}>
          {isRolling ? "Определяем статус…" : "Определить статус"}
        </Button>
      </div>

      <style jsx>{`
        @keyframes bounceCenter {
          0% { transform: translateY(0) scale(1); }
          35% { transform: translateY(-28px) scale(1.08); }
          70% { transform: translateY(0) scale(1); }
          100% { transform: translateY(-6px) scale(1.03); }
        }

        .animate-bounce-center {
          animation: bounceCenter 0.6s ease-out;
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(-30px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }

        .animate-confetti {
          animation: confettiFall 2.2s cubic-bezier(.2,.6,.3,1) forwards;
        }
      `}</style>
    </>
  );
};
