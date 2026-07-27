import Image from "next/image";

interface Project {
  id: string;
  title: string;
  image: string;
}

const projects: Project[] = [
  { id: "1", title: "Coffee Cup Branding", image: "/item-1.svg" },
  { id: "2", title: "Stationery Set", image: "/item-2.svg" },
  { id: "3", title: "Studio Branding Kit", image: "/item-3.svg" },
  { id: "4", title: "Snack Packaging", image: "/item-4.svg" },
  { id: "5", title: "Ice Cream Tubs", image: "/item-5.svg" },
  { id: "6", title: "Photo Prints", image: "/item-6.svg" },
];

export default function Welcome() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <h1 className="text-3xl font-bold text-[#1e2a5e] sm:text-4xl">
          Welcome to the Inertia Agency
        </h1>
        <p className="mt-6 text-base leading-relaxed text-gray-500 sm:text-lg">
          Inertia was founded to help developers and designers with their projects by
          offering great quality products. By developing a nicely designed, easy to
          customize theme, we strive to offer a good variety of options to anyone without
          spending a lot of time and money.
        </p>
      </div>

      {/* Featured Projects */}
      <div className="bg-[#f4f6fb] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-2xl font-bold text-[#1e2a5e] sm:text-3xl">
            Featured Projects
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative aspect-square overflow-hidden rounded-md"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}