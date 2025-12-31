"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  FileText,
  Award,
  HardHat,
  Leaf,
  MessageCircle,
  Linkedin,
  Instagram,
} from "lucide-react";

interface ServiceCard {
  id: string;
  title: string;
  icon: React.ReactNode;
  link: string;
}

export default function Main() {
  const words = ["integração", "análise de dados", "mobilidade"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[currentWordIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Digitando
          if (typedText.length < currentWord.length) {
            setTypedText(currentWord.slice(0, typedText.length + 1));
          } else {
            // Palavra completa, aguardar antes de apagar
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          // Apagando
          if (typedText.length > 0) {
            setTypedText(typedText.slice(0, -1));
          } else {
            // Terminou de apagar, próxima palavra
            setIsDeleting(false);
            setCurrentWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentWordIndex]);

  const services: ServiceCard[] = [
    {
      id: "planejamento",
      title: "Planejamento de Produção",
      icon: <TrendingUp className="w-6 h-6" />,
      link: "#planejamento",
    },
    {
      id: "custos",
      title: "Custos e Suprimentos",
      icon: <FileText className="w-6 h-6" />,
      link: "#custos",
    },
    {
      id: "qualidade",
      title: "Controle de Qualidade",
      icon: <Award className="w-6 h-6" />,
      link: "#controle",
    },
    {
      id: "seguranca",
      title: "Segurança do Trabalho",
      icon: <HardHat className="w-6 h-6" />,
      link: "#seguranca",
    },
    {
      id: "meio-ambiente",
      title: "Meio Ambiente",
      icon: <Leaf className="w-6 h-6" />,
      link: "#meio",
    },
  ];

  return (
    <section className="relative min-h-screen bg-[#e8f7f6] overflow-hidden">
      {/* Container principal */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12 pt-6 lg:pb-20 lg:pt-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* COLUNA ESQUERDA - Conteúdo */}
          <div className="space-y-8 order-2 lg:order-1">
            {/* Subtítulo */}
            <p className="text-[#53C3BD] text-sm lg:text-base font-semibold uppercase tracking-wide">
              Plataforma para Gestão de Obras
            </p>

            {/* Título Principal */}
            <h1 className="text-[2.7rem] font-bold leading-tight text-black">
              Potencialize a<br /> gestão da sua obra
              <br /> com{" "}
              <span className="text-[#53C3BD]">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </h1>

            {/* Pergunta */}
            <p className="text-lg  text-black">
              Quais áreas você gostaria de gerenciar na plataforma GescorpGO?
            </p>

            {/* Grid de Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 pt-4">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={service.link}
                  className="group relative bg-white border-2 border-[#53C3BD] rounded-xl p-3
                           hover:bg-[#53C3BD] transition-all duration-300 cursor-pointer
                           shadow-sm hover:shadow-lg"
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="text-[#53C3BD] group-hover:text-white transition-colors duration-300">
                      {service.icon}
                    </div>
                    <p
                      className="text-xs lg:text-sm font-medium text-gray-800
                                group-hover:text-white transition-colors duration-300"
                    >
                      {service.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* COLUNA DIREITA - Imagem com Overlay Animado */}
          <div className="relative lg:pl-8 max-w-lg mx-auto lg:mx-0 order-1 lg:order-2">
            {/* Div de Background Turquesa (ATRÁS) - COM ANIMAÇÃO */}
            <div
              className="absolute -right-3 -bottom-3 lg:-right-4 lg:-bottom-4
             w-full h-full bg-[#53C3BD]
             rounded-tr-[100px] rounded-bl-[100px]
             animate-[slideInRight_1s_ease-out]"
            />

            {/* Container da Imagem (NA FRENTE) */}
            <div className="relative z-10 animate-[slideInRight_1s_ease-out]">
              <div
                className="relative overflow-hidden shadow-2xl
                  rounded-tr-[100px] rounded-bl-[100px]
                  aspect-[4/3] lg:aspect-[4/5]"
              >
                <Image
                  src="/banner.png"
                  alt="Gestão de Obras"
                  width={480}
                  height={640}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>

            {/* Ícones Flutuantes de Redes Sociais */}
            <div
              className="absolute -right-4 lg:right-0 top-1/2 -translate-y-1/2 z-20
                flex flex-col gap-3 lg:gap-4
                opacity-0 animate-[fadeIn_0.5s_ease-out_1s_forwards]"
            >
              <Link
                href="https://api.whatsapp.com/send/?phone=5512988910258&text=Gostaria+de+saber+mais+sobre+os+servi%C3%A7os+da+GescorpGo...&type=phone_number&app_absent=0"
                target="_blank"
                className="bg-white p-2.5 lg:p-3 rounded-full shadow-lg
               hover:scale-110 transition-transform duration-300
               border border-gray-100"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 lg:w-6 lg:h-6 text-[#53C3BD]" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/gescorpgo/"
                target="_blank"
                className="bg-white p-2.5 lg:p-3 rounded-full shadow-lg
               hover:scale-110 transition-transform duration-300
               border border-gray-100"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 lg:w-6 lg:h-6 text-[#53C3BD]" />
              </Link>
              <Link
                href="https://www.instagram.com/gescorpgo"
                target="_blank"
                className="bg-white p-2.5 lg:p-3 rounded-full shadow-lg
               hover:scale-110 transition-transform duration-300
               border border-gray-100"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 lg:w-6 lg:h-6 text-[#53C3BD]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
