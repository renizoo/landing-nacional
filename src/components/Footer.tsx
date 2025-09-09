import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Truck, MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { label: 'Máquinas Industriais', href: '#servicos' },
    { label: 'Cargas Indivisíveis', href: '#servicos' },
    { label: 'Logística Integrada', href: '#servicos' },
    { label: 'Transporte Interestadual', href: '#servicos' },
  ];

  const companyLinks = [
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Nossa Frota', href: '#frota' },
    { label: 'Cobertura Nacional', href: '#cobertura' },
    { label: 'Cases de Sucesso', href: '#cases' },
  ];

  const legalLinks = [
    { label: 'Política de Privacidade', href: '#' },
    { label: 'Termos de Uso', href: '#' },
    { label: 'LGPD', href: '#' },
    { label: 'Certificações', href: '#' },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ];

  return (
    <footer className="bg-cwb-gray-graphite text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 lg:px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">
              Fique por dentro das <span className="text-cwb-yellow-neon">novidades</span>
            </h3>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Receba atualizações sobre novos serviços, dicas de logística industrial 
              e conteúdo exclusivo sobre transporte de cargas pesadas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-cwb-yellow-neon"
              />
              <Button className="bg-cwb-yellow-neon text-cwb-gray-graphite hover:bg-white hover:text-cwb-gray-graphite font-semibold px-6">
                Inscrever
              </Button>
            </div>
            <p className="text-white/60 text-xs mt-3">
              Não fazemos spam. Você pode cancelar a inscrição a qualquer momento.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 lg:px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-cwb-yellow-neon rounded-lg">
                <Truck className="h-6 w-6 text-cwb-gray-graphite" />
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">CWB Nacional</div>
                <div className="text-cwb-yellow-neon text-sm leading-tight">CARGAS</div>
              </div>
            </div>
            
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Especialistas em transporte de cargas pesadas com tecnologia, 
              segurança e pontualidade. Parte do grupo CWB Same Day, 
              referência em logística há mais de 15 anos.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-white/80">
                <MapPin className="w-4 h-4 text-cwb-yellow-neon flex-shrink-0" />
                <span>São Paulo, SP - Cobertura Nacional</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-white/80">
                <Phone className="w-4 h-4 text-cwb-yellow-neon flex-shrink-0" />
                <span>(11) 99999-0000</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-white/80">
                <Mail className="w-4 h-4 text-cwb-yellow-neon flex-shrink-0" />
                <span>comercial@cwbnacional.com.br</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-white/80">
                <Clock className="w-4 h-4 text-cwb-yellow-neon flex-shrink-0" />
                <span>24h/dia, 7 dias por semana</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 bg-white/10 hover:bg-cwb-yellow-neon rounded-lg transition-colors group"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-white group-hover:text-cwb-gray-graphite transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-cwb-yellow-neon">Serviços</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-cwb-yellow-neon transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-cwb-yellow-neon">Empresa</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-cwb-yellow-neon transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-cwb-yellow-neon">Legal & Suporte</h4>
            <ul className="space-y-3 mb-6">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-cwb-yellow-neon transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Certifications */}
            <div className="bg-white/5 rounded-lg p-4">
              <h5 className="font-semibold text-sm mb-3 text-cwb-yellow-neon">Certificações</h5>
              <div className="space-y-2 text-xs text-white/70">
                <div>ANTT - Certificado</div>
                <div>ISO 9001:2015</div>
                <div>SASSMAQ - Qualificação</div>
                <div>Seguro Carga Total</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 lg:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-white/60 text-sm text-center md:text-left">
            <p>
              © {currentYear} CWB Nacional Cargas. Todos os direitos reservados.
            </p>
            <p className="mt-1">
              CNPJ: 00.000.000/0001-00 | Inscrição Estadual: 000.000.000.000
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-white/60">
            <span>Desenvolvido por CWB Tech</span>
            <span>•</span>
            <a 
              href="#" 
              className="hover:text-cwb-yellow-neon transition-colors"
            >
              Portal do Cliente
            </a>
            <span>•</span>
            <a 
              href="#" 
              className="hover:text-cwb-yellow-neon transition-colors"
            >
              Rastrear Carga
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}