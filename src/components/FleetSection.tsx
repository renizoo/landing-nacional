import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Truck, Weight, Gauge, Calendar, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function FleetSection() {
  const [selectedFilter, setSelectedFilter] = useState('todos');

  const fleetData = [
    {
      id: 1,
      name: 'Cavalo Mecânico Volvo FH',
      category: 'cavalo-mecanico',
      image: 'https://images.unsplash.com/photo-1558618666-fbd659c2cd85?q=80&w=2069&auto=format&fit=crop',
      specs: {
        capacity: '74 toneladas',
        power: '540 CV',
        year: '2023',
        axles: '3 eixos'
      },
      description: 'Cavalo mecânico de alta performance para cargas pesadas, com tecnologia avançada de segurança.',
      features: ['GPS Tracking', 'Freio ABS', 'Suspensão pneumática', 'Cabine leito']
    },
    {
      id: 2,
      name: 'Carreta Prancha Extensiva',
      category: 'carreta',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop',
      specs: {
        capacity: '150 toneladas',
        length: 'Até 30 metros',
        year: '2022',
        axles: '9 eixos'
      },
      description: 'Carreta prancha extensiva para transporte de máquinas industriais e equipamentos de grande porte.',
      features: ['Extensão hidráulica', 'Rampas removíveis', 'Sistema de amarração', 'Piso antiderrapante']
    },
    {
      id: 3,
      name: 'Guincho Pesado Liebherr',
      category: 'guincho',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop',
      specs: {
        capacity: '200 toneladas',
        reach: '60 metros',
        year: '2023',
        type: 'Mobile crane'
      },
      description: 'Guindaste móvel para operações de içamento e movimentação de cargas especiais.',
      features: ['Controle remoto', 'Sistema telescópico', 'Estabilizadores automáticos', 'Cabine climatizada']
    },
    {
      id: 4,
      name: 'Dolly Modular',
      category: 'dolly',
      image: 'https://images.unsplash.com/photo-1596789572351-759b6a7c3632?q=80&w=1974&auto=format&fit=crop',
      specs: {
        capacity: '80 toneladas',
        axles: '4 eixos',
        year: '2023',
        type: 'Modular'
      },
      description: 'Sistema modular para distribuição de peso em cargas indivisíveis de grande porte.',
      features: ['Configuração modular', 'Direção hidráulica', 'Suspensão independente', 'Sistema de travamento']
    },
    {
      id: 5,
      name: 'Caminhão Munk Scania',
      category: 'munck',
      image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?q=80&w=2070&auto=format&fit=crop',
      specs: {
        capacity: '15 toneladas',
        crane: '25 ton.m',
        year: '2022',
        reach: '12 metros'
      },
      description: 'Caminhão munck para operações de carga e descarga em locais de difícil acesso.',
      features: ['Braço articulado', 'Controle remoto', 'Estabilizadores', 'Carroceria basculante']
    },
    {
      id: 6,
      name: 'Carreta Baixa',
      category: 'carreta',
      image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?q=80&w=2070&auto=format&fit=crop',
      specs: {
        capacity: '60 toneladas',
        height: '1.2 metros',
        year: '2023',
        axles: '5 eixos'
      },
      description: 'Carreta baixa para transporte de máquinas com altura limitada e peso elevado.',
      features: ['Baixa altura', 'Rampa hidráulica', 'Piso reforçado', 'Iluminação LED']
    }
  ];

  const filters = [
    { id: 'todos', label: 'Todos os Veículos', count: fleetData.length },
    { id: 'cavalo-mecanico', label: 'Cavalos Mecânicos', count: fleetData.filter(item => item.category === 'cavalo-mecanico').length },
    { id: 'carreta', label: 'Carretas', count: fleetData.filter(item => item.category === 'carreta').length },
    { id: 'guincho', label: 'Guinchos', count: fleetData.filter(item => item.category === 'guincho').length },
    { id: 'dolly', label: 'Dollys', count: fleetData.filter(item => item.category === 'dolly').length },
    { id: 'munck', label: 'Muncks', count: fleetData.filter(item => item.category === 'munck').length },
  ];

  const filteredFleet = selectedFilter === 'todos' 
    ? fleetData 
    : fleetData.filter(item => item.category === selectedFilter);

  return (
    <section id="frota" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-cwb-gray-graphite mb-4">
            Nossa <span className="text-cwb-yellow-neon">Frota Especializada</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Equipamentos modernos e certificados para atender qualquer demanda de transporte pesado
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={selectedFilter === filter.id ? "default" : "outline"}
              onClick={() => setSelectedFilter(filter.id)}
              className={`${
                selectedFilter === filter.id
                  ? 'bg-cwb-yellow-neon text-cwb-gray-graphite hover:bg-white hover:text-cwb-gray-graphite'
                  : 'bg-white text-cwb-gray-graphite border-cwb-gray-graphite hover:bg-cwb-yellow-neon hover:text-cwb-gray-graphite hover:border-cwb-yellow-neon'
              } font-medium`}
            >
              {filter.label}
              <Badge variant="secondary" className="ml-2 bg-white/20">
                {filter.count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Fleet Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFleet.map((vehicle) => (
            <Card key={vehicle.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative">
                <ImageWithFallback
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-cwb-yellow-neon text-cwb-gray-graphite">
                    {vehicle.specs.year}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-cwb-gray-graphite mb-2">{vehicle.name}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{vehicle.description}</p>
                
                {/* Quick Specs */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Weight className="w-4 h-4 text-cwb-yellow-neon" />
                    <span className="text-sm text-gray-600">{vehicle.specs.capacity}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Gauge className="w-4 h-4 text-cwb-yellow-neon" />
                    <span className="text-sm text-gray-600">
                      {vehicle.specs.power || vehicle.specs.reach || vehicle.specs.length}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-cwb-yellow-neon" />
                    <span className="text-sm text-gray-600">{vehicle.specs.axles}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-cwb-yellow-neon" />
                    <span className="text-sm text-gray-600">{vehicle.specs.year}</span>
                  </div>
                </div>

                {/* View Details Button */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-white text-cwb-gray-graphite border border-cwb-gray-graphite hover:bg-cwb-yellow-neon hover:text-cwb-gray-graphite hover:border-cwb-yellow-neon">
                      <Eye className="w-4 h-4 mr-2" />
                      Ver Especificações
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-cwb-gray-graphite">{vehicle.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6">
                      <div className="relative">
                        <ImageWithFallback
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="w-full h-64 object-cover rounded-lg"
                        />
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-cwb-gray-graphite mb-3">Especificações Técnicas</h4>
                          <div className="space-y-2">
                            {Object.entries(vehicle.specs).map(([key, value]) => (
                              <div key={key} className="flex justify-between text-sm">
                                <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                                <span className="font-medium text-cwb-gray-graphite">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-cwb-gray-graphite mb-3">Características</h4>
                          <ul className="space-y-2">
                            {vehicle.features.map((feature, index) => (
                              <li key={index} className="flex items-center space-x-2 text-sm">
                                <div className="w-1.5 h-1.5 bg-cwb-yellow-neon rounded-full flex-shrink-0"></div>
                                <span className="text-gray-600">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 leading-relaxed">{vehicle.description}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-cwb-gray-light rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-cwb-gray-graphite mb-4">
              Precisa de um Equipamento Específico?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nossa frota está em constante atualização. Se você precisa de um equipamento específico 
              que não encontrou aqui, entre em contato conosco.
            </p>
            <Button 
              className="bg-cwb-yellow-neon text-cwb-gray-graphite hover:bg-white hover:text-cwb-gray-graphite font-semibold px-8"
              onClick={() => document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Falar com Especialista
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}