const categories = [
  { range: "100-199", title: "Информационные ответы" },
  { range: "200-299", title: "Успешные ответы" },
  { range: "300-399", title: "Сообщения о перенаправлении" },
  { range: "400-499", title: "Ошибки клиента" },
  { range: "500-599", title: "Ошибки сервера" },
];

export const StatusCategories = () => {
  return (
    <div id="statuses" className="text-white text-center">

      <h2 className="text-[40px] font-bold font-[Arsenal] mb-[50px]">
        Какие есть статусы?
      </h2>

      <div className="flex flex-col gap-[40px]">

        {categories.map((cat, index) => (
          <div key={index}>

            <div className="flex items-center gap-20">
              
              <div className="px-[25px] py-[20px] bg-[#C83241] rounded-[12px] text-[48px] font-bold font-[Arsenal]">
                {cat.range}
              </div>

              <div className="text-[48px] tracking-[2px] font-[Arsenal] font-thin">
                {cat.title}
              </div>
            </div>

            <div className="w-full h-[2px] bg-[#3A3A3A] mt-6"></div>

          </div>
        ))}

      </div>
    </div>
  );
};