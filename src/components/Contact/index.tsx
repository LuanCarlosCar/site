"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  Linkedin,
} from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  interests: string[];
}

const areas = [
  "Planejamento de Produção",
  "Custos e Suprimentos",
  "Controle de Qualidade",
  "Segurança do Trabalho",
  "Meio Ambiente",
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>();

  const formatPhoneNumber = (value: string) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, "");

    // Formata de acordo com o tamanho
    if (numbers.length <= 10) {
      // Formato: (12) 3456-7890
      return numbers
        .replace(/^(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    } else {
      // Formato: (12) 98765-4321
      return numbers
        .replace(/^(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2")
        .slice(0, 15); // Limita a 15 caracteres: (12) 98765-4321
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setValue("phone", formatted);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      // Simular envio (substituir pela sua API)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Form data:", data);

      toast.success("Mensagem enviada com sucesso!", {
        description: "Entraremos em contato em breve.",
        duration: 5000,
      });

      reset();
    } catch (error) {
      toast.error("Erro ao enviar mensagem", {
        description: "Por favor, tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contato" className="relative bg-[#e8f7f6] py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">


        {/* Grid 2 Colunas */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* COLUNA ESQUERDA - Informações de Contato */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-black mb-4">
                Fale conosco
              </h3>
              <p className="text-gray-700 text-base lg:text-lg leading-relaxed">
                Estamos prontos para ajudar você a transformar a gestão da sua
                obra. Entre em contato e descubra como o GescorpGO pode
                potencializar seus resultados.
              </p>
            </div>

            {/* Informações de Contato */}
            <div className="space-y-6">
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4"
              >
                <div className="bg-white p-3 rounded-full shadow-md">
                  <Linkedin className="w-6 h-6 text-[#53C3BD]" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">LinkedIn</h4>
                  <a
                    href="https://www.linkedin.com/company/gescorpgo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-[#53C3BD] transition-colors"
                  >
                    /company/gescorpgo
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4"
              >
                <div className="bg-white p-3 rounded-full shadow-md">
                  <Mail className="w-6 h-6 text-[#53C3BD]" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Email</h4>
                  <a
                    href="mailto:comercial@gescorpgo.com.br"
                    className="text-gray-600 hover:text-[#53C3BD] transition-colors"
                  >
                    comercial@gescorpgo.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4"
              >
                <div className="bg-white p-3 rounded-full shadow-md">
                  <Phone className="w-6 h-6 text-[#53C3BD]" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Telefone</h4>
                  <a
                    href="tel:+5512988910258"
                    className="text-gray-600 hover:text-[#53C3BD] transition-colors"
                  >
                    (12) 98318-0048
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4"
              >
                <div className="bg-white p-3 rounded-full shadow-md">
                  <Clock className="w-6 h-6 text-[#53C3BD]" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">
                    Horário de Atendimento
                  </h4>
                  <p className="text-gray-600">
                    Segunda a Sexta: 8h às 18h
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Card de Destaque */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-[#53C3BD]"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#53C3BD] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-black mb-2">
                    Resposta Rápida
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Nossa equipe retorna seu contato em até 24 horas úteis.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* COLUNA DIREITA - Formulário */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-[#53C3BD] p-6 lg:p-6 rounded-2xl shadow-xl"
            >
              <div className="space-y-4">
                {/* Nome */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-white mb-1.5"
                  >
                    Nome completo *
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name", {
                      required: "Nome é obrigatório",
                      minLength: {
                        value: 3,
                        message: "Nome deve ter no mínimo 3 caracteres",
                      },
                    })}
                    className={`w-full px-4 py-2.5 rounded-lg bg-white border-2
                      ${errors.name ? "border-red-500" : "border-white"}
                      focus:border-[#42a39d] focus:outline-none
                      text-gray-900 placeholder-gray-400
                      transition-colors duration-200`}
                    placeholder="Digite seu nome completo"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-100">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white mb-1.5"
                  >
                    E-mail *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "E-mail é obrigatório",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "E-mail inválido",
                      },
                    })}
                    className={`w-full px-4 py-2.5 rounded-lg bg-white border-2
                      ${errors.email ? "border-red-500" : "border-white"}
                      focus:border-[#42a39d] focus:outline-none
                      text-gray-900 placeholder-gray-400
                      transition-colors duration-200`}
                    placeholder="seu@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-100">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Telefone e Empresa - Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-white mb-1.5"
                    >
                      Telefone *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register("phone", {
                        required: "Telefone é obrigatório",
                        pattern: {
                          value: /^[0-9()\s-]+$/,
                          message: "Telefone inválido",
                        },
                        onChange: handlePhoneChange,
                      })}
                      className={`w-full px-4 py-2.5 rounded-lg bg-white border-2
                        ${errors.phone ? "border-red-500" : "border-white"}
                        focus:border-[#42a39d] focus:outline-none
                        text-gray-900 placeholder-gray-400
                        transition-colors duration-200`}
                      placeholder="(00) 00000-0000"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-100">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-white mb-1.5"
                    >
                      Empresa
                    </label>
                    <input
                      id="company"
                      type="text"
                      {...register("company")}
                      className="w-full px-4 py-2.5 rounded-lg bg-white border-2 border-white
                        focus:border-[#42a39d] focus:outline-none
                        text-gray-900 placeholder-gray-400
                        transition-colors duration-200"
                      placeholder="Nome da empresa"
                    />
                  </div>
                </div>

                {/* Áreas de Interesse */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Áreas de interesse
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {areas.map((area) => (
                      <label
                        key={area}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          value={area}
                          {...register("interests")}
                          className="w-5 h-5 rounded border-2 border-white bg-white
                            text-[#53C3BD] focus:ring-2 focus:ring-[#42a39d]
                            cursor-pointer transition-all"
                        />
                        <span className="text-sm text-white group-hover:text-gray-100 transition-colors">
                          {area}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mensagem */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-white mb-1.5"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    {...register("message", {
                      required: "Mensagem é obrigatória",
                      minLength: {
                        value: 10,
                        message: "Mensagem deve ter no mínimo 10 caracteres",
                      },
                    })}
                    className={`w-full px-4 py-2.5 rounded-lg bg-white border-2
                      ${errors.message ? "border-red-500" : "border-white"}
                      focus:border-[#42a39d] focus:outline-none
                      text-gray-900 placeholder-gray-400
                      transition-colors duration-200 resize-none`}
                    placeholder="Conte-nos sobre seu projeto ou dúvida..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-100">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Botão Submit */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-black text-white py-3 px-6 rounded-lg
                    font-semibold text-base
                    hover:bg-[#42a39d] transition-colors duration-300
                    disabled:opacity-50 disabled:cursor-not-allowed
                    flex items-center justify-center gap-2
                    shadow-lg hover:shadow-xl cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensagem
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-white text-center mt-3">
                  Seus dados estão protegidos e não serão compartilhados.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
