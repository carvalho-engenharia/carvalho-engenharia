"use client"

import { Instagram, Mail, Star } from "lucide-react"
import Link from "next/link"

const quickLinks = [
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/documentacao-necessaria", label: "Documentação" },
  { href: "/alvaras-emitidos", label: "Alvarás Emitidos" },
  { href: "/blog", label: "Blog" },
  { href: "/sobre", label: "Empresa" },
  { href: "/#vantagens", label: "Vantagens" },
  { href: "/#contato", label: "Contato" },
]

const socialLinks = [
  { href: "https://www.instagram.com/carvalho.eng", icon: Instagram, label: "Instagram" },
  { href: "mailto:contato@carvalho-engenharia.com", icon: Mail, label: "Email" },
]

const DEFAULT_WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=5562998062169&text=Olá,+Caio!+Acessei+o+site+da+Carvalho+Engenharia+e+preciso+de+ajuda+com+a+regularização+do+meu+imóvel"

// whatsappMessage: mensagem própria da página; sem ela vale a mensagem padrão do site
export function Footer({ whatsappMessage }: { whatsappMessage?: string } = {}) {
  const whatsappUrl = whatsappMessage
    ? `https://api.whatsapp.com/send?phone=5562998062169&text=${encodeURIComponent(whatsappMessage)}`
    : DEFAULT_WHATSAPP_URL
  return (
    <footer className="bg-[#0e1f39] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-0.5 mb-4">
              <span className="font-mono text-lg font-bold text-white tracking-tight">
                Carvalho Engenharia
              </span>
              <span className="w-2.5 h-5 bg-[#5b9dff] animate-[blink_1s_steps(1)_infinite]" aria-hidden="true" />
            </a>
            <p className="text-sm text-white/60">
              Alvarás, regularizações e projetos de engenharia em Goiânia e região.
            </p>
            <p className="text-sm text-white/50 mt-2">
              Edifício Office Flamboyant — Av. Dep. Jamel Cecílio, 3310, Sala 301
            </p>
            <p className="text-sm text-white/50">
              Jardim Goiás — Goiânia/GO
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-sm text-[#5b9dff] hover:text-[#5b9dff]/80 transition-colors"
            >
              <img src="/WhatsApp.svg" alt="" aria-hidden="true" className="h-4 w-4 flex-shrink-0" />
              (62) 99806-2169
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#5b9dff] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#5b9dff] hover:border-[#5b9dff]/50 transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-xs text-white/50 mt-4">contato@carvalho-engenharia.com</p>
            <p className="text-xs text-white/50 mt-1">
              Resp. Técnico: Engº Civil Caio Maracaípe
            </p>
            <p className="text-xs text-white/50">CREA 1017786453D-GO · CNPJ 69.116.621/0001-31</p>
            <a
              href="https://maps.google.com/maps?cid=15465752454159730866"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-xs text-[#5b9dff] hover:text-[#5b9dff]/80 transition-colors"
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              Veja nossas avaliações 5 estrelas no Google
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Carvalho Engenharia. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/politica-de-privacidade"
              className="text-xs text-white/50 hover:text-[#5b9dff] transition-colors"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
