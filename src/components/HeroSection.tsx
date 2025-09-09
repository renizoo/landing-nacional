import { Button } from './ui/button';
import { ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop"
          alt="Transporte de cargas pesadas"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-cwb-gray-graphite/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-cwb-yellow-neon/20 border border-cwb-yellow-neon rounded-full mb-6">
            <span className="text-cwb-yellow-neon font-semibold text-sm">
              Especialistas em Cargas Pesadas
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Transporte Especializado em{' '}
            <span className="text-cwb-yellow-neon">Cargas Pesadas</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Tecnologia, segurança e pontualidade em cada operação.<br />
            Cobertura nacional com excelência técnica comprovada.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg"
              className="bg-cwb-yellow-neon text-cwb-gray-graphite hover:bg-white hover:text-cwb-gray-graphite font-semibold px-8 py-3 text-base"
              onClick={() => document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Solicitar Orçamento
            </Button>
            <Button 
              size="lg"
              className="bg-white text-cwb-gray-graphite hover:bg-cwb-yellow-neon hover:text-cwb-gray-graphite border border-white font-semibold px-8 py-3 text-base"
              onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Conhecer Serviços
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-cwb-yellow-neon mb-2">15+</div>
              <div className="text-white/90">Anos de Experiência</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-cwb-yellow-neon mb-2">5000+</div>
              <div className="text-white/90">Transportes Realizados</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-cwb-yellow-neon mb-2">24</div>
              <div className="text-white/90">Estados de Cobertura</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center animate-bounce">
          <span className="text-white/70 text-sm mb-2">Role para baixo</span>
          <ChevronDown className="w-5 h-5 text-cwb-yellow-neon" />
        </div>
      </div>
    </section>
  );
}