interface Props {
  phoneNumber: string; // e.g., "2348012345678"
  message?: string;
}

export default function WhatsAppOrderButton({
  phoneNumber,
  message = "Hello! I would like to place an order.",
}: Props) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-yellow-500 text-white font-semibold px-6 py-3 rounded-md hover:bg-yellow-600 transition"
    >
      Order
    </a>
  );
}
