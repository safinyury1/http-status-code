const categories = [
  { range: "100-199", title: "Информационные ответы" },
  { range: "200-299", title: "Успешные ответы" },
  { range: "300-399", title: "Сообщения о перенаправлении" },
  { range: "400-499", title: "Ошибки клиента" },
  { range: "500-599", title: "Ошибки сервера" },
];

export const StatusCategories = () => {
  return (
    <div id="statuses">
      <h2 className="text-[64px] font-bold font-[Alexandria] text-[#C83241] mb-12">
        Какие есть статусы?
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat, index) => (
          <div 
            key={index}
            className="bg-gradient-to-b from-[#222222] to-[#333333] rounded-[50px] p-6 text-center min-h-[200px] flex flex-col justify-center items-center border-2 border-transparent hover:border-[#C83241] transition-all"
          >
            <div className="text-[48px] font-bold font-[Alexandria] text-white mb-2">
              {cat.range}
            </div>
            <div className="text-[24px] font-[Inter] font-bold text-[#C83241]">
              {cat.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}