'use client'
import { Header } from "../../widgets/header";
import { List } from "../../widgets/list";
import { StatusCode } from "../../widgets/status-code";
import { StatusCategories } from "../../widgets/status-categories";
import { YourStatus } from "../../widgets/your-status";
import { Footer } from "../../widgets/footer";
import { Gallery } from "../../widgets/gallery";

export default function Home() {
  return (
        <div>
          
        <div className="mx-[20%] mt-[50px] md:mx-[10%] sm:mx-[5%] xs:mx-0"><Header /></div>

        <List />
        <div className="mx-[20%] md:mx-[10%] sm:mx-[5%] xs:mx-0 px-4">
          <StatusCode />
          <StatusCategories />
          <YourStatus />
		  <Gallery />
        </div>
       <Footer />
</div>
  );
}