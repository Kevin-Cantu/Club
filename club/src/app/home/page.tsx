import Header from "./Header";
import CategoryCard from "../reutilizableComponents/CategoryCard";

export default function HomeMobile() {
  return (
    <main className="w-full h-[100dvh] bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white overflow-hidden">
      {/* Header */}
      <Header />

      {/* Contenedor de tarjetas */}
      <section className="flex flex-col h-[calc(100dvh-4rem)] gap-1 ">
        <CategoryCard
          full
          title="Productos individuales"
          description="Elige tu favorito"
          imageSrc = "/productos.jpg"
          className="flex-1 "
        />
        <CategoryCard
          full
          title="Combos"
          description="Ahorra con combos armados"
          imageSrc="/combos.jpg"
          className="flex-1"
        />
        <CategoryCard
          full
          title="Bebidas especiales"
          description="Preparaciones refrescantes"
          imageSrc="/bebidas.jpg"
          className="flex-1"
        />
        <CategoryCard
          full
          title="Polvos"
          description="Listos para mezclar"
          imageSrc="/polvos.webp"
          className="flex-1"
        />
      </section>
    </main>
  );
}
