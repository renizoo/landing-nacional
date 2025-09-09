import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Truck, Package, Route, MapPin, ArrowRight } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: Package,
      title: 'Máquinas Industriais',
      description: 'Transporte especializado de equipamentos industriais pesados com total segurança e precisão técnica.',
      features: ['Equipamentos até 150 toneladas', 'Escolta especializada', 'Seguro total da carga'],
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
    },
    {
      icon: Truck,
      title: 'Cargas Indivisíveis',
      description: 'Soluções para cargas que não podem ser desmontadas, com planejamento de rota e documentação completa.',
      features: ['Análise de viabilidade', 'Licenças especiais', 'Acompanhamento 24/7'],
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
    },
    {
      icon: Route,
      title: 'Logística Integrada',
      description: 'Gerenciamento completo da cadeia logística, desde coleta até entrega, com controle total do processo.',
      features: ['Gestão de estoque', 'Rastreamento em tempo real', 'Relatórios detalhados'],
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600',
    },
    {
      icon: MapPin,
      title: 'Transporte Interestadual',
      description: 'Cobertura nacional para transporte de cargas pesadas entre todos os estados brasileiros.',
      features: ['Cobertura em 24 estados', 'Prazos otimizados', 'Frota própria certificada'],
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600',
    },
  ];

  const workProcess = [
    {
      step: '01',
      title: 'Análise da Demanda',
      description: 'Avaliação técnica da carga, peso, dimensões e requisitos especiais.',
    },
    {
      step: '02', 
      title: 'Planejamento de Rota',
      description: 'Definição da melhor rota considerando infraestrutura e regulamentações.',
    },
    {
      step: '03',
      title: 'Execução Monitorada',
      description: 'Transporte com acompanhamento em tempo real e equipe especializada.',
    },
    {
      step: '04',
      title: 'Entrega Segura',
      description: 'Finalização com conferência completa e documentação de entrega.',
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-cwb-gray-light">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-cwb-gray-graphite mb-4">
            Nossos Serviços <span className="text-cwb-yellow-neon">Especializados</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Soluções completas para cada tipo de carga, com expertise técnica e segurança garantida
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <Card key={index} className={`${service.color} border-2 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl bg-white shadow-sm flex-shrink-0`}>
                    <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-cwb-gray-graphite mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    
                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-cwb-yellow-neon rounded-full flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      variant="ghost" 
                      className="p-0 h-auto text-cwb-gray-graphite hover:text-cwb-gray-graphite font-semibold"
                    >
                      Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Work Process */}
        <div className="bg-white rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-cwb-gray-graphite mb-4">
              Como <span className="text-cwb-yellow-neon">Trabalhamos</span>
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nosso processo estruturado garante eficiência e segurança em cada etapa da operação
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workProcess.map((process, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-16 h-16 mx-auto bg-cwb-yellow-neon rounded-full flex items-center justify-center font-bold text-cwb-gray-graphite text-lg mb-4">
                    {process.step}
                  </div>
                  {index < workProcess.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-200">
                      <div className="w-0 h-full bg-cwb-yellow-neon transition-all duration-1000 group-hover:w-full"></div>
                    </div>
                  )}
                </div>
                <h4 className="text-lg font-semibold text-cwb-gray-graphite mb-2">{process.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}