export const StatusCode = () => {
  return (

    <div className="flex flex-col md:flex-row p-4 md:p-10 items-center" id="what-is">

      <div className="w-full md:w-1/2 p-4 md:p-10 bg-gradient-to-l from-[#222] to-[#c83241]">

        <p className="font-[Arsenal] font-thin text-base md:text-xl lg:text-2xl text-justify">

          <span className="font-[Arsenal] font-bold text-xl md:text-2xl lg:text-[32px]">

          Статус-код</span> — это трёхзначное число, которое сервер отправляет в ответ на запрос клиента (например, браузера) по протоколу HTTP, чтобы сообщить результат обработки запроса: успешно ли он выполнен или возникла ошибка. Он кратко описывает состояние, помогая клиенту понять, какие действия предпринимать дальше, и важен для отладки и SEO сайта. </p> 
      
      </div>
      
      <div className="w-full md:w-1/2 flex items-center justify-center">

        <img 
          src="/3.png" 
          alt="HTTP иллюстрация" 
          className="w-full max-w-[400px] h-auto max-h-[300px] object-contain"
        />
        
      </div>
    </div>
  );
}