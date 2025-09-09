import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Clock, Route, CheckCircle } from 'lucide-react';

export function CoverageSection() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const regions = [
    {
      id: 'sudeste',
      name: 'Sudeste',
      states: ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Espírito Santo'],
      mainCities: ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Vitória', 'Campinas', 'Santos'],
      averageTime: '1-3 dias',
      color: 'bg-blue-500',
      description: 'Nossa região de maior atuação com infraestrutura completa e equipe dedicada.'
    },
    {
      id: 'sul',
      name: 'Sul',
      states: ['Paraná', 'Santa Catarina', 'Rio Grande do Sul'],
      mainCities: ['Curitiba', 'Porto Alegre', 'Florianópolis', 'Londrina', 'Caxias do Sul'],
      averageTime: '2-4 dias',
      color: 'bg-green-500',
      description: 'Forte presença na região Sul com foco na indústria automotiva e metal-mecânica.'
    },
    {
      id: 'centro-oeste',
      name: 'Centro-Oeste',
      states: ['Goiás', 'Mato Grosso', 'Mato Grosso do Sul', 'Distrito Federal'],
      mainCities: ['Brasília', 'Goiânia', 'Cuiabá', 'Campo Grande', 'Anápolis'],
      averageTime: '3-5 dias',
      color: 'bg-yellow-500',
      description: 'Atendemos o agronegócio e indústrias do Centro-Oeste com rotas otimizadas.'
    },
    {
      id: 'nordeste',
      name: 'Nordeste',
      states: ['Bahia', 'Pernambuco', 'Ceará', 'Paraíba', 'Rio Grande do Norte', 'Alagoas', 'Sergipe', 'Piauí', 'Maranhão'],
      mainCities: ['Salvador', 'Recife', 'Fortaleza', 'João Pessoa', 'Natal', 'Maceió'],
      averageTime: '4-7 dias',
      color: 'bg-orange-500',
      description: 'Expansão contínua no Nordeste com foco nos polos industriais da região.'
    },
    {
      id: 'norte',
      name: 'Norte',
      states: ['Pará', 'Amazonas', 'Acre', 'Rondônia', 'Roraima', 'Amapá', 'Tocantins'],
      mainCities: ['Belém', 'Manaus', 'Rio Branco', 'Porto Velho', 'Palmas'],
      averageTime: '5-10 dias',
      color: 'bg-purple-500',
      description: 'Operações especiais na região Norte com logística diferenciada para a Amazônia.'
    }
  ];

  const coverageStats = [
    { number: '24', label: 'Estados Atendidos', icon: MapPin },
    { number: '150+', label: 'Cidades Principais', icon: Route },
    { number: '98%', label: 'Pontualidade', icon: Clock },
    { number: '5000+', label: 'Rotas Realizadas', icon: CheckCircle }
  ];

  return (
    <section id="cobertura" className="py-24 bg-cwb-gray-light">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-cwb-gray-graphite mb-4">
            <span className="text-cwb-yellow-neon">Cobertura</span> Nacional
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Atendemos todo o território nacional com rotas otimizadas e prazos competitivos
          </p>
        </div>

        {/* Coverage Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {coverageStats.map((stat, index) => (
            <Card key={index} className="text-center bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="p-3 bg-cwb-yellow-neon/20 rounded-xl w-fit mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-cwb-gray-graphite" />
                </div>
                <div className="text-2xl font-bold text-cwb-gray-graphite mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map Placeholder */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-cwb-gray-graphite mb-6 text-center">
              Regiões de Atuação
            </h3>
            
            {/* Simplified Brazil Map Representation */}
            <div className="relative bg-gray-100 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-cwb-yellow-neon mx-auto mb-4" />
                <h4 className="font-semibold text-cwb-gray-graphite mb-2">Mapa Interativo do Brasil</h4>
                <p className="text-gray-600 text-sm">
                  Clique nas regiões abaixo para ver detalhes de cobertura
                </p>
              </div>
              
              {/* Region indicators */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  {regions.map((region) => (
                    <div 
                      key={region.id}
                      className={`${region.color} w-3 h-3 rounded-full cursor-pointer hover:scale-150 transition-transform`}
                      onClick={() => setSelectedRegion(selectedRegion === region.id ? null : region.id)}
                      title={region.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Region Legend */}
            <div className="mt-6 space-y-2">
              <h4 className="font-semibold text-cwb-gray-graphite text-sm">Legenda das Regiões:</h4>
              <div className="flex flex-wrap gap-3">
                {regions.map((region) => (
                  <button
                    key={region.id}
                    onClick={() => setSelectedRegion(selectedRegion === region.id ? null : region.id)}
                    className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs transition-all ${
                      selectedRegion === region.id 
                        ? 'bg-cwb-yellow-neon text-cwb-gray-graphite' 
                        : 'bg-gray-200 text-gray-600 hover:bg-cwb-yellow-neon hover:text-cwb-gray-graphite'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${region.color}`}></div>
                    <span>{region.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Region Details */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-cwb-gray-graphite">
              Detalhes da Cobertura
            </h3>
            
            {selectedRegion ? (
              regions
                .filter(region => region.id === selectedRegion)
                .map(region => (
                  <Card key={region.id} className="bg-white shadow-lg border-l-4 border-l-cwb-yellow-neon">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-bold text-cwb-gray-graphite">{region.name}</h4>
                        <Badge className="bg-cwb-yellow-neon text-cwb-gray-graphite">
                          {region.averageTime}
                        </Badge>
                      </div>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">{region.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <h5 className="font-semibold text-cwb-gray-graphite text-sm mb-2">Estados Atendidos:</h5>
                          <div className="flex flex-wrap gap-2">
                            {region.states.map((state) => (
                              <Badge key={state} variant="secondary" className="text-xs">
                                {state}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="font-semibold text-cwb-gray-graphite text-sm mb-2">Principais Cidades:</h5>
                          <p className="text-gray-600 text-sm">{region.mainCities.join(', ')}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
            ) : (
              <Card className="bg-white shadow-lg">
                <CardContent className="p-6 text-center">
                  <MapPin className="w-12 h-12 text-cwb-yellow-neon mx-auto mb-4" />
                  <h4 className="font-semibold text-cwb-gray-graphite mb-2">
                    Selecione uma Região
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Clique em uma região no mapa ou na legenda para ver informações detalhadas 
                    sobre nossa cobertura, prazo médio de entrega e principais cidades atendidas.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Additional Info */}
            <Card className="bg-cwb-yellow-neon/10 border border-cwb-yellow-neon/30">
              <CardContent className="p-6">
                <h4 className="font-semibold text-cwb-gray-graphite mb-3">
                  Informações Importantes
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-cwb-success flex-shrink-0 mt-0.5" />
                    <span>Prazos podem variar conforme tipo e tamanho da carga</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-cwb-success flex-shrink-0 mt-0.5" />
                    <span>Rotas otimizadas para máxima eficiência e segurança</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-cwb-success flex-shrink-0 mt-0.5" />
                    <span>Acompanhamento em tempo real disponível</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-cwb-success flex-shrink-0 mt-0.5" />
                    <span>Atendemos cidades não listadas sob consulta</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}