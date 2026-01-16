import Image from "next/image";
import Link from "next/link";
import { FaCalendarDays } from "react-icons/fa6";
import { FaArrowDown } from "react-icons/fa6";

export default function Home() {
  return (
    <section className=" lg:grid lg:h-screen lg:place-content-center">
      <div className="mx-auto w-screen max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-prose text-center">
          <div className="flex mb-4 gap-3 items-center bg-white rounded-full py-3 px-4">
            <Image
              src="/2_Logo_Bulle.png"
              width={50}
              height={50}
              alt=""
              className="w-10 h-10"
            />
            <p className="uppercase text-black font-semibold text-sm">
              Créer un site web <span className="underline">vraiment</span>{" "}
              Unique
            </p>
          </div>
          <h1 className="max-w-3xl text-3xl font-bold text-white sm:text-4xl">
            Votre <span className="text-[#71ddae]">site</span> doit{" "}
            <span className="text-[#71ddae]">donner envie</span> de{" "}
            <span className="text-[#71ddae]">rester</span>, pas de{" "}
            <span className="text-[#71ddae] line-through decoration-background">
              revenir
            </span>{" "}
            <span className="line-through decoration-background">en</span>{" "}
            <span className="text-[#71ddae] line-through decoration-background">
              arrière
            </span>
            .
          </h1>

          <p className="mt-4 text-base text-pretty text-white/80 sm:text-lg/relaxed">
            Design moderne, SEO solide, Suivi complet: On construit un site qui
            retient vos visieurs et vous apporte des résultat.
          </p>

          <div className="mt-4 w-full flex flex-col  sm:flex-row justify-center gap-4 sm:mt-6">
            <Link
              className=" inline-flex items-center justify-center gap-3 rounded-xl bg-[#71ddae] px-5 py-3 font-extrabold text-black  "
              href="#"
            >
              <FaCalendarDays />
              Prendre RDV
            </Link>

            <Link
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#71ddae] px-5 py-3 font-medium text-[#71ddae] shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-900"
              href="#"
            >
              Découvrir nos projets
              <FaArrowDown />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
