// Stands in for a product photo until real images are uploaded.
export default function FishPlate({ nepaliName, size = "md" }: { nepaliName: string; size?: "sm" | "md" | "lg" }) {
  const text = { sm: "text-xs", md: "text-2xl", lg: "text-5xl" }[size];

  return (
    <div className="grid h-full w-full place-items-center bg-stone">
      <span className={`${text} font-medium text-ink/25`}>{nepaliName}</span>
    </div>
  );
}
