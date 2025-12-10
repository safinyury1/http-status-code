export const StatusCode = () => {
  return (
    <div id="what-is" className="flex items-start gap-10 pt-4">
      <div className="flex-1">
        <h1 className="text-[64px] font-bold font-[Alexandria] text-[#C83241] mb-6">
          Статус-код
        </h1>
        <p className="font-[Arsenal] text-[32px] leading-[1.2] text-white">
          — это трёхзначное число, которое сервер отправляет в ответ на запрос клиента (например, браузера) по протоколу HTTP, чтобы сообщить результат обработки запроса: успешно ли он выполнен или возникла ошибка. Он кратко описывает состояние, помогая клиенту понять, какие действия предпринимать дальше, и важен для отладки и SEO сайта. 
        </p>
      </div>
      <div className="flex-1 flex justify-end">
        <div className="relative w-[400px] h-[400px]">
          <img 
            src="/3.png" 
            alt="HTTP иллюстрация"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}