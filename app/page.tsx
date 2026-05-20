"use client";

import React from "react";
import { motion } from "framer-motion";
import { Share2, Activity, ShieldCheck, HeartPulse } from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* --- HEADER --- */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-blue-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-800 p-2 rounded-lg">
              <Activity className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Gluco Care
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-800 transition">
              Funciones
            </a>
            <a href="#privacy" className="hover:text-blue-800 transition">
              Privacidad
            </a>
          </div>
          <button className="bg-blue-800 text-white px-5 py-2 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-blue-200 transition-all">
            Descargar App
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Hecho con ❤️
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mt-6 leading-tight">
              Controlar tu glucosa nunca fue{" "}
              <span className="text-blue-800">tan fácil.</span>
            </h1>
            <p className="text-lg text-slate-600 mt-6 leading-relaxed max-w-lg">
              Diseñada para la familia. Registra niveles, visualiza tendencias y
              comparte reportes con tu médico en segundos.
            </p>
            <div className="flex gap-4 mt-10">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-14 cursor-pointer hover:scale-105 transition"
              />
            </div>
          </motion.div>

          {/* MOCKUP DEL CELULAR */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-[300px] h-[600px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden">
              {/* Aquí iría el screenshot real de tu app */}
              <Image
                src="/dashboard_patient.png" // <--- Pon aquí el nombre EXACTO de tu imagen en la carpeta public/
                alt="App Screenshot"
                fill // Hace que la imagen ocupe todo el contenedor
                className="object-cover object-top" // Ajusta la imagen sin deformarla
                priority // Carga esta imagen primero para el LCP
              />

              {/* Efecto de 'notch' o cámara arriba (para más realismo) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-b-xl z-10"></div>
            </div>
            {/* Elemento decorativo */}
            <div className="absolute -z-10 w-72 h-72 bg-blue-400/20 blur-3xl rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          </motion.div>
        </div>
      </section>

      {/* --- FEATURES --- */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              ¿Por qué elegir Gluco Care?
            </h2>
            <div className="w-20 h-1 bg-blue-800 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard
              icon={<HeartPulse className="text-blue-800" />}
              title="Registro Intuitivo"
              desc="Anota tus niveles en 2 segundos, antes o después de cada comida."
            />
            <FeatureCard
              icon={<Share2 className="text-blue-800" />}
              title="Comparte en WhatsApp"
              desc="Envía reportes inmediatos a tu médico o familiares con un toque."
            />
            <FeatureCard
              icon={<ShieldCheck className="text-blue-800" />}
              title="Privacidad Total"
              desc="Tus datos de salud están seguros y solo tú decides quién los ve."
            />
          </div>
        </div>
      </section>

      {/* --- PRIVACY SECTION (Obligatorio para Google) --- */}
      <section
        id="privacy"
        className="py-20 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            Política de Privacidad
          </h2>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-slate-600 text-sm leading-relaxed">
            <p className="mb-4">
              <strong>Gluco Care</strong> se compromete a proteger la privacidad
              de sus usuarios. Esta aplicación recopila datos de niveles de
              glucosa ingresados por el usuario y el correo electrónico para la
              sincronización de datos a través de Firebase.
            </p>
            <p className="mb-4">
              No compartimos ni vendemos su información personal con terceros.
              Los datos de salud se utilizan únicamente para generar las
              gráficas y reportes solicitados por el usuario.
            </p>
            <p className="mb-8">
              Para solicitar la eliminación de sus datos, puede contactarnos a:{" "}
              <strong>paalvarador@gmail.com</strong>
            </p>

            {/* --- DATA RETENTION / RETENCIÓN DE DATOS --- */}
            <hr className="border-slate-200 mb-8" />

            <h3 className="text-base font-bold text-slate-900 mb-4 uppercase tracking-wide">
              Retención de Datos / Data Retention
            </h3>

            <p className="mb-4 font-semibold text-slate-700">
              ¿Durante cuánto tiempo conservamos tus datos?
            </p>
            <p className="mb-4">
              Conservamos tus datos personales y de salud durante el tiempo que
              mantengas tu cuenta activa en GlucoCare. Específicamente:
            </p>
            <ul className="list-disc list-outside ml-5 space-y-2 mb-4">
              <li>
                <strong>Datos de salud</strong> (registros de glucosa, presión
                arterial): se conservan mientras la cuenta esté activa. Los
                usuarios con plan gratuito pueden acceder a los últimos 30 días;
                los usuarios con plan Basic tienen acceso a los últimos 30 días
                de historial; los usuarios con plan Premium tienen acceso a
                historial ilimitado. Los datos continúan almacenados en nuestros
                servidores independientemente del plan.
              </li>
              <li>
                <strong>Información de cuenta</strong> (nombre, correo
                electrónico, rol): se conserva mientras la cuenta esté activa.
              </li>
              <li>
                <strong>Citas médicas y medicamentos</strong>: se conservan
                mientras la cuenta esté activa.
              </li>
              <li>
                <strong>Registros de notificaciones</strong>: se eliminan
                automáticamente a los 90 días.
              </li>
            </ul>
            <p className="mb-4">
              <strong>Eliminación de cuenta:</strong> Si decides eliminar tu
              cuenta, todos tus datos personales y de salud serán eliminados de
              nuestros servidores dentro de los 30 días siguientes a la
              solicitud de eliminación. Puedes solicitar la eliminación de tu
              cuenta contactándonos en:{" "}
              <strong>paalvarador@gmail.com</strong>
            </p>
            <p>
              Podemos conservar ciertos datos por períodos adicionales cuando
              sea requerido por la ley aplicable.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-12 text-center text-slate-400 text-sm">
        <p>© 2026 Gluco Care por ARDev EC. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="p-8 rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50 transition-all group">
      <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}
