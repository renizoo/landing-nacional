import { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, X, Truck } from 'lucide-react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Nossa Frota', href: '#frota' },
    { label: 'Cobertura', href: '#cobertura' },
    { label: 'Cases de Sucesso', href: '#cases' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-cwb-yellow-neon rounded-lg">
              <Truck className="h-6 w-6 text-cwb-gray-graphite" />
            </div>
            <div className="flex flex-col">
              <span className="text-cwb-gray-graphite font-bold text-lg leading-tight">CWB Nacional</span>
              <span className="text-cwb-gray-graphite/70 text-xs leading-tight">CARGAS</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-cwb-gray-graphite hover:text-cwb-yellow-neon transition-colors duration-200 font-medium text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Button 
              className="bg-cwb-yellow-neon text-cwb-gray-graphite hover:bg-white hover:text-cwb-gray-graphite font-semibold px-6"
              onClick={() => document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Solicitar Orçamento
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-6 w-6 text-cwb-gray-graphite" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                {/* Mobile Logo */}
                <div className="flex items-center justify-between pb-6 border-b">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-cwb-yellow-neon rounded-lg">
                      <Truck className="h-5 w-5 text-cwb-gray-graphite" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-cwb-gray-graphite font-bold leading-tight">CWB Nacional</span>
                      <span className="text-cwb-gray-graphite/70 text-xs leading-tight">CARGAS</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 py-6">
                  <div className="space-y-4">
                    {menuItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block py-2 text-cwb-gray-graphite hover:text-cwb-yellow-neon transition-colors duration-200 font-medium"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </nav>

                {/* Mobile CTA Button */}
                <div className="pb-6">
                  <Button 
                    className="w-full bg-cwb-yellow-neon text-cwb-gray-graphite hover:bg-white hover:text-cwb-gray-graphite font-semibold"
                    onClick={() => {
                      setIsOpen(false);
                      document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Solicitar Orçamento
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}