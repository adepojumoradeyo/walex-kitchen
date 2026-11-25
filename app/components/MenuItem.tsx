import Image from "next/image";
import { MenuItem as MenuItemType } from "../data/menu";
import WhatsAppOrderButton from "../components/WhatsAppOrderButton";

interface Props {
  item: MenuItemType;
}

export default function MenuItem({ item }: Props) {
  return (
    <>
      <div className="border border-orange-950 rounded-lg p-4 ">
        <Image
          src={item.image}
          alt={item.name}
          width={500}
          height={200}
          className="rounded-md object-cover"
        />
        <h3 className="text-xl text-gray-50 font-bold mt-2">{item.name}</h3>
        <p className="text-sm text-gray-200">{item.description}</p>
        <p className="mt-2 font-bold text-gray-50">{item.price}</p>
        <div className="text-center mt-3">
          <WhatsAppOrderButton phoneNumber="2348060072118" />
        </div>
      </div>
    </>
  );
}
