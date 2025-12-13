'use client'

const links = [
  { id: "what-is", text: "Что такое код состояния?" },
  { id: "statuses", text: "Какие есть статусы?" },
  { id: "your-status", text: "Какой ты сегодня статус?" },
  { id: "gallery", text: "Галерея" },
];

export const List = () => {
  const handleClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <nav className="flex justify-center items-center bg-[#C83241]  py-4 px-8  my-[50px]">
      <ul className="flex space-x-16">
        {links.map((link, index) => (
          <li key={index}>
            <button
              onClick={() => handleClick(link.id)}
              className="text-white text-[32px] font-[Arsenal] hover:text-gray-300 transition-colors duration-300 px-4 py-2 rounded-lg"
            >
              {link.text}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}