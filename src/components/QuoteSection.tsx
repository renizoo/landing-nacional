import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Clock, Phone, Mail, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function QuoteSection() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    tipoCarga: '',
    pesoEstimado: '',
    origem: '',
    destino: '',
    prazo: '',
    observacoes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success('Solicitação enviada com sucesso! Entraremos em contato em até 2 horas úteis.');
    
    // Reset form
    setFormData({
      nome: '',
      empresa: '',
      email: '',
      telefone: '',
      tipoCarga: '',
      pesoEstimado: '',
      origem: '',
      destino: '',
      prazo: '',
      observacoes: '',
    });

    setIsSubmitting(false);
  };

  const cargoTypes = [
    'Máquinas Industriais',
    'Equipamentos Pesados',
    'Cargas Indivisíveis',
    'Estruturas Metálicas',
    'Equipamentos Agrícolas',
    'Outros'
  ];

  const weightRanges = [
    'Até 10 toneladas',
    '10 - 30 toneladas',
    '30 - 50 toneladas',
    '50 - 100 toneladas',
    'Acima de 100 toneladas'
  ];

  const timeframes = [
    'Urgente (até 48h)',
    'Normal (3-7 dias)',
    'Programado (8-15 dias)',
    'A combinar'
  ];

  return (
    <section id="formulario" className="py-24 bg-cwb-yellow-neon/10">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-cwb-gray-graphite mb-4">
              Solicite seu <span className="text-cwb-yellow-neon">Orçamento</span>
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Resposta em até 2 horas úteis com proposta personalizada
            </p>
            
            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-cwb-yellow-neon" />
                <span>Resposta em 2h</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-cwb-yellow-neon" />
                <span>(11) 99999-0000</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-cwb-yellow-neon" />
                <span>comercial@cwbnacional.com.br</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <Card className="bg-white shadow-xl border-0">
            <CardHeader className="pb-6">
              <CardTitle className="text-center text-cwb-gray-graphite">
                Dados para Orçamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome *</Label>
                    <Input
                      id="nome"
                      value={formData.nome}
                      onChange={(e) => handleInputChange('nome', e.target.value)}
                      placeholder="Seu nome completo"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="empresa">Empresa *</Label>
                    <Input
                      id="empresa"
                      value={formData.empresa}
                      onChange={(e) => handleInputChange('empresa', e.target.value)}
                      placeholder="Nome da empresa"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone *</Label>
                    <Input
                      id="telefone"
                      value={formData.telefone}
                      onChange={(e) => handleInputChange('telefone', e.target.value)}
                      placeholder="(11) 99999-0000"
                      required
                    />
                  </div>
                </div>

                {/* Cargo Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="tipoCarga">Tipo de Carga *</Label>
                    <Select value={formData.tipoCarga} onValueChange={(value) => handleInputChange('tipoCarga', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo de carga" />
                      </SelectTrigger>
                      <SelectContent>
                        {cargoTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoEstimado">Peso Estimado *</Label>
                    <Select value={formData.pesoEstimado} onValueChange={(value) => handleInputChange('pesoEstimado', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o peso estimado" />
                      </SelectTrigger>
                      <SelectContent>
                        {weightRanges.map((weight) => (
                          <SelectItem key={weight} value={weight}>
                            {weight}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Route Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="origem">Origem *</Label>
                    <Input
                      id="origem"
                      value={formData.origem}
                      onChange={(e) => handleInputChange('origem', e.target.value)}
                      placeholder="Cidade e estado de origem"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="destino">Destino *</Label>
                    <Input
                      id="destino"
                      value={formData.destino}
                      onChange={(e) => handleInputChange('destino', e.target.value)}
                      placeholder="Cidade e estado de destino"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prazo">Prazo Desejado</Label>
                  <Select value={formData.prazo} onValueChange={(value) => handleInputChange('prazo', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o prazo desejado" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeframes.map((timeframe) => (
                        <SelectItem key={timeframe} value={timeframe}>
                          {timeframe}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Additional Info */}
                <div className="space-y-2">
                  <Label htmlFor="observacoes">Observações</Label>
                  <Textarea
                    id="observacoes"
                    value={formData.observacoes}
                    onChange={(e) => handleInputChange('observacoes', e.target.value)}
                    placeholder="Informações adicionais sobre a carga, requisitos especiais, etc."
                    rows={4}
                  />
                </div>

                {/* Privacy Notice */}
                <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-cwb-success flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="mb-2">
                        <strong>Seus dados estão seguros:</strong> Utilizamos suas informações apenas para 
                        elaborar a proposta comercial. Não compartilhamos dados com terceiros.
                      </p>
                      <p>
                        Ao enviar este formulário, você concorda com nossa política de privacidade 
                        e autoriza o contato comercial.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-cwb-yellow-neon text-cwb-gray-graphite hover:bg-white hover:text-cwb-gray-graphite font-semibold py-3 text-base"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-cwb-gray-graphite/30 border-t-cwb-gray-graphite rounded-full animate-spin"></div>
                      <span>Enviando...</span>
                    </div>
                  ) : (
                    'Enviar Solicitação de Orçamento'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}