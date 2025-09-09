import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle, Shield, Clock, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutSection() {
  const features = [
    {
      icon: Shield,
      title: 'Segurança Certificada',
      description: 'Certificações ANTT e seguros completos para todas as operações'
    },
    {
      icon: Clock,
      title: 'Pontualidade',
      description: 'Compromisso com prazos e transparência total no acompanhamento'
    },
    {
      icon: Users,
      title: 'Equipe Especializada',
      description: 'Profissionais qualificados em transporte de cargas especiais'
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Column */}
          <div>
            <Badge variant="secondary" className="mb-6 bg-cwb-yellow-neon/20 text-cwb-gray-graphite border-0">
              Sobre a CWB Nacional Cargas
            </Badge>
            
            <h2 className="text-3xl md:text-4xl font-bold text-cwb-gray-graphite mb-6 leading-tight">
              Especialistas em Transporte de{' '}
              <span className="text-cwb-yellow-neon">Cargas Pesadas</span>
            </h2>
            
            <div className="space-y-4 mb-8 text-gray-600">
              <p className="leading-relaxed">
                A <strong>CWB Nacional Cargas</strong> é o novo braço especializado da consolidada 
                CWB Same Day, focado exclusivamente no transporte de cargas pesadas e equipamentos 
                industriais. Com mais de 15 anos de expertise no setor logístico, expandimos nossa 
                atuação para atender a crescente demanda por soluções especializadas.
              </p>
              
              <p className="leading-relaxed">
                Nossa missão é oferecer transporte seguro, tecnológico e pontual, combinando a 
                tradição e confiabilidade da CWB com tecnologia de ponta e uma equipe altamente 
                qualificada para operações complexas.
              </p>
              
              <p className="leading-relaxed">
                Atendemos indústrias metalúrgicas, petroquímicas, de máquinas pesadas e projetos 
                especiais, garantindo que cada carga chegue ao destino com total segurança e no 
                prazo acordado.
              </p>
            </div>

            {/* Features */}
            <div className="grid gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 p-2 bg-cwb-yellow-neon/20 rounded-lg">
                    <feature.icon className="w-5 h-5 text-cwb-gray-graphite" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-cwb-gray-graphite mb-1">{feature.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              className="bg-white text-cwb-gray-graphite border border-cwb-gray-graphite hover:bg-cwb-yellow-neon hover:text-cwb-gray-graphite hover:border-cwb-yellow-neon"
              onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Conheça Nossa História Completa
            </Button>
          </div>

          {/* Image Column */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1558618666-fbd659c2cd85?q=80&w=2069&auto=format&fit=crop"
                alt="Equipe CWB Nacional Cargas trabalhando em operação de carga pesada"
                className="w-full h-[500px] object-cover"
              />
              
              {/* Stats Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cwb-gray-graphite">15+</div>
                    <div className="text-xs text-gray-600">Anos</div>
                  </div>
                  <div className="text-center border-x border-gray-200">
                    <div className="text-2xl font-bold text-cwb-gray-graphite">5000+</div>
                    <div className="text-xs text-gray-600">Transportes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cwb-gray-graphite">24</div>
                    <div className="text-xs text-gray-600">Estados</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-cwb-yellow-neon/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cwb-yellow-neon/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}