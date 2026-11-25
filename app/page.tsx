import Layout from "./components/Layout";
import MenuItem from "./components/MenuItem";
import { menuItems } from "./data/menu";
import Image from "next/image";

export default function Home() {
  return (
    <Layout>
      <header className=" h-4/5 bg-black">
        <div className=" flex justify-between py-10 px-5">
          <div>
            <span className="text-xs text-yellow-700">Welcome To </span>
            <h1 className="text-3xl font-bold mb-2 text-red-100">
              {" "}
              Walex Kitchen
            </h1>
            <p className="text-gray mb-4">
              Delicious food delivered fast. Check our menu below!
            </p>
          </div>
          <Image
            src="/images/jollofrice.jpg"
            alt="Delicious freshly baked pizza"
            width={500}
            height={500}
            className="h-37.5 w-75 rounded-full"
          />
        </div>
      </header>
      <h1 className="text-center my-5 text-xl text-yellow-600 underline">
        Our Menu
      </h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </section>
    </Layout>
  );
}
