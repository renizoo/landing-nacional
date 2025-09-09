import { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Carlos Eduardo Silva',
      position: 'Gerente de Logística',
      company: 'Metalúrgica Industrial do Brasil',
      content: 'A CWB Nacional Cargas superou nossas expectativas no transporte de uma prensa de 80 toneladas. Todo o processo foi conduzido com extremo profissionalismo, desde o planejamento da rota até a entrega final. A equipe é realmente especializada.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop&crop=face',
      projectType: 'Transporte de Máquina Industrial'
    },
    {
      id: 2,
      name: 'Ana Beatriz Santos',
      position: 'Coordenadora de Compras',
      company: 'Construções Pesadas Ltda',
      content: 'Trabalho com logística há 15 anos e posso afirmar que a CWB Nacional é uma das melhores transportadoras de cargas pesadas que já contratei. Pontualidade, segurança e transparência total. Recomendo sem hesitação.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b829?q=80&w=200&auto=format&fit=crop&crop=face',
      projectType: 'Logística de Projeto'
    },
    {
      id: 3,
      name: 'Roberto Mendes',
      position: 'Diretor de Operações',
      company: 'Petroquímica do Nordeste',
      content: 'O transporte de nossos equipamentos petroquímicos do Porto de Santos até Camaçari foi executado de forma impecável. A CWB Nacional demonstrou conhecimento técnico excepcional e cuidado especial com cargas sensíveis.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop&crop=face',
      projectType: 'Carga Indivisível'
    },
    {
      id: 4,
      name: 'Marina Costa',
      position: 'Engenheira de Projetos',
      company: 'Siderúrgica Nacional',
      content: 'A complexidade do nosso projeto exigia uma transportadora com experiência comprovada. A CWB Nacional não só atendeu nossas expectativas como ofereceu soluções que otimizaram nosso cronograma e reduziram custos.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop&crop=face',
      projectType: 'Transporte Especializado'
    },
    {
      id: 5,
      name: 'João Pedro Lima',
      position: 'Gerente Industrial',
      company: 'Máquinas Agricolas do Sul',
      content: 'Precisávamos transportar colheitadeiras de grande porte para diferentes estados. A CWB Nacional coordenou toda a operação com maestria, desde a documentação até a entrega final. Parceria de confiança.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop&crop=face',
      projectType: 'Equipamentos Agrícolas'
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, testimonials.length]);

  const goToNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-24 bg-cwb-gray-graphite text-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            O que Nossos <span className="text-cwb-yellow-neon">Clientes</span> Dizem
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Confiança conquistada através de resultados excepcionais em cada projeto
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 text-white">
                    <CardContent className="p-8 md:p-12">
                      <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
                        {/* Client Image */}
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-20 h-20 rounded-full object-cover border-4 border-cwb-yellow-neon/30"
                            />
                            <div className="absolute -top-2 -right-2 bg-cwb-yellow-neon rounded-full p-1">
                              <Quote className="w-4 h-4 text-cwb-gray-graphite" />
                            </div>
                          </div>
                        </div>

                        {/* Testimonial Content */}
                        <div className="flex-1">
                          {/* Stars */}
                          <div className="flex mb-4">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 text-cwb-yellow-neon fill-current" />
                            ))}
                          </div>

                          {/* Quote */}
                          <blockquote className="text-lg md:text-xl leading-relaxed mb-6 font-medium text-white/90">
                            "{testimonial.content}"
                          </blockquote>

                          {/* Client Info */}
                          <div className="space-y-2">
                            <div className="font-bold text-cwb-yellow-neon text-lg">
                              {testimonial.name}
                            </div>
                            <div className="text-white/70">
                              {testimonial.position} • {testimonial.company}
                            </div>
                            <div className="inline-block bg-cwb-yellow-neon/20 text-cwb-yellow-neon px-3 py-1 rounded-full text-sm font-medium">
                              {testimonial.projectType}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white border-white/20 z-10"
            onClick={goToPrevious}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white border-white/20 z-10"
            onClick={goToNext}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial 
                  ? 'bg-cwb-yellow-neon' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Auto-play Toggle */}
        <div className="text-center mt-6">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-white/60 hover:text-white/80 text-sm transition-colors"
          >
            {isAutoPlaying ? 'Pausar' : 'Reproduzir'} rotação automática
          </button>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center">
          <div>
            <div className="text-3xl font-bold text-cwb-yellow-neon mb-2">98%</div>
            <div className="text-white/70 text-sm">Satisfação do Cliente</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-cwb-yellow-neon mb-2">5000+</div>
            <div className="text-white/70 text-sm">Projetos Entregues</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-cwb-yellow-neon mb-2">15+</div>
            <div className="text-white/70 text-sm">Anos de Experiência</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-cwb-yellow-neon mb-2">0</div>
            <div className="text-white/70 text-sm">Acidentes Graves</div>
          </div>
        </div>
      </div>
    </section>
  );
}