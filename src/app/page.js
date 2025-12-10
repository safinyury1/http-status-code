'use client'
import { Header } from "../../widgets/header";
import { List } from "../../widgets/list";
import { StatusCode } from "../../widgets/status-code";
import { StatusCategories } from "../../widgets/status-categories";
import { YourStatus } from "../../widgets/your-status";
import { Footer } from "../../widgets/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Логотип и навигация */}
      <div className="px-10 py-7">
        <Header />
        <List />
      </div>
      
      <main className="flex-grow px-10">
        {/* Секция 1 Что такое код состояния */}
        <section id="what-is" className="mb-20 pt-20 -mt-20">
          <StatusCode />
        </section>
        
        {/* Секция 2 Какие есть статусы */}
        <section id="statuses" className="mb-20 pt-20 -mt-20">
          <StatusCategories />
        </section>
        
        {/* Секция 3 Какой твой статус сегодня */}
        <section id="your-status" className="mb-20 pt-20 -mt-20">
          <YourStatus />
        </section>
      </main>
      
      {/* Фут */}
      <Footer />
    </div>
  );
}