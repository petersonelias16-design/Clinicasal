
import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Smile, Star, Phone, MapPin, Instagram, ChevronRight, Check } from 'lucide-react';
import { ServiceItem, TestimonialItem, NavItem } from './types';

// --- Constants & Data ---

const NAVIGATION: NavItem[] = [
  { label: 'A Clínica', href: '#sobre' },
  { label: 'Tratamentos', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

const SERVICES: (ServiceItem & { details: string[] })[] = [
  {
    id: 1,
    title: 'Lentes em Porcelana',
    description: 'Transformação definitiva do sorriso com lâminas ultrafinas de porcelana.',
    details: [
      'Planejamento Digital Personalizado (DSD)',
      'Mínimo desgaste dentário preservando a saúde',
      'Material importado de alta fidelidade cromática',
      'Resistência superior a manchas e desgastes'
    ]
  },
  {
    id: 2,
    title: 'Harmonização Facial',
    description: 'Procedimentos minimamente invasivos que realçam seus traços naturais.',
    details: [
      'Preenchimento labial com efeito "nude"',
      'Arquitetura facial com ácido hialurônico',
      'Botox preventivo e suavização de linhas',
      'Bioestimuladores de colágeno premium'
    ]
  },
  {
    id: 3,
    title: 'Lentes em Resina',
    description: 'Escultura dental direta de alta precisão para resultados imediatos.',
    details: [
      'Finalização em sessão única (Day Clinic)',
      'Resinas nanohíbridas de alto brilho',
      'Correções de cor e fechamento de espaços',
      'Fácil manutenção e reparo se necessário'
    ]
  },
  {
    id: 4,
    title: 'Clareamento Premium',
    description: 'Protocolos exclusivos para um branco natural sem sensibilidade.',
    details: [
      'Clareamento a laser de baixa intensidade',
      'Moldeiras personalizadas para uso domiciliar',
      'Desensibilizantes de última geração',
      'Acompanhamento fotográfico da evolução'
    ]
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Carolina Melo",
    treatment: "Lentes de Contato",
    text: "A delicadeza do trabalho da equipe Sal Clínica foi impressionante. Eu queria algo que não parecesse artificial, e o resultado superou todas as expectativas. Minha autoestima é outra.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 2,
    name: "Mariana Costa",
    treatment: "Harmonização",
    text: "O ambiente traz uma paz incrível. Me senti acolhida e segura. A harmonização na Sal Clínica ficou sutil e elegante, exatamente como eu sonhava. Recomendo.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  }
];

// --- Components ---

const Button: React.FC<{ children: React.ReactNode; variant?: 'primary' | 'outline'; className?: string; onClick?: () => void }> = ({ 
  children, 
  variant = 'primary', 
  className = '',
  onClick
}) => {
  const baseStyle = "px-8 py-4 transition-all duration-500 ease-out text-sm tracking-[0.2em] uppercase font-medium relative overflow-hidden group";
  const variants = {
    primary: "bg-sal-brown text-white hover:bg-sal-brownLight shadow-lg",
    outline: "border border-sal-brown text-sal-brown hover:bg-sal-brown hover:text-white"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      <span className="relative z-10">{children}</span>
    </button>
  );
};

const SectionTitle: React.FC<{ title: string; subtitle?: string; centered?: boolean; light?: boolean }> = ({ 
  title, 
  subtitle, 
  centered = false,
  light = false
}) => (
  <div className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}>
    {subtitle && (
      <span className={`inline-block text-[10px] font-bold tracking-[0.4em] uppercase mb-4 py-1 px-3 rounded-full border ${light ? 'text-sal-beige/80 border-sal-beige/20' : 'text-sal-brown border-sal-brown/20'}`}>
        {subtitle}
      </span>
    )}
    <h2 className={`font-serif text-4xl md:text-5xl lg:text-7xl leading-[1.1] ${light ? 'text-white' : 'text-sal-dark'}`}>
      {title}
    </h2>
  </div>
);

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = NAVIGATION.map(item => item.href.substring(1));
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 200) {
            setActiveSection(`#${sectionId}`);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-700 ${scrolled ? 'bg-sal-cream/95 backdrop-blur-xl py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl md:text-3xl text-sal-brown tracking-tighter hover:opacity-70 transition-opacity">
          Sal <span className="text-sal-dark/40 font-light">Clínica</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {NAVIGATION.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-[10px] uppercase tracking-[0.3em] transition-all duration-300 relative py-2 group ${activeSection === item.href ? 'text-sal-brown font-bold' : 'text-sal-dark/60 hover:text-sal-dark'}`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-sal-brown transition-transform duration-500 origin-right ${activeSection === item.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-hover:origin-left'}`}></span>
            </a>
          ))}
          <Button variant="outline" className="px-6 py-2 text-[10px]" onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}>
            Agendar
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-sal-dark p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-sal-cream z-[-1] transition-all duration-700 md:hidden ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-12 text-center">
          {NAVIGATION.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-sal-dark text-3xl font-serif hover:text-sal-brown transition-colors"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <Button className="w-full mt-12" onClick={() => {
             setIsOpen(false);
             document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
          }}>Agendar Avaliação</Button>
        </div>
      </div>
    </nav>
  );
};

const ServiceModal: React.FC<{ service: typeof SERVICES[0] | null; onClose: () => void }> = ({ service, onClose }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-sal-dark/40 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-sal-cream w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl animate-fade-in-up">
        <button onClick={onClose} className="absolute top-6 right-6 text-sal-dark hover:rotate-90 transition-transform">
          <X size={24} />
        </button>
        <div className="p-12">
          <span className="text-[10px] tracking-[0.3em] text-sal-brown font-bold uppercase mb-4 block">Tratamento Exclusivo</span>
          <h3 className="font-serif text-4xl text-sal-dark mb-6">{service.title}</h3>
          <p className="text-sal-dark/70 leading-relaxed mb-8">{service.description}</p>
          
          <div className="space-y-4 mb-10">
            {service.details.map((detail, idx) => (
              <div key={idx} className="flex items-center gap-4 text-sal-dark/80">
                <div className="w-5 h-5 rounded-full bg-sal-beige flex items-center justify-center">
                  <Check size={12} className="text-sal-brown" />
                </div>
                <span className="text-sm font-light">{detail}</span>
              </div>
            ))}
          </div>

          <Button className="w-full" onClick={() => {
            onClose();
            document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
          }}>Solicitar Orçamento</Button>
        </div>
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1606103920295-97f88c06933c?q=80&w=2574&auto=format&fit=crop" 
          alt="Sal Clínica Hero" 
          className="w-full h-full object-cover grayscale-[20%] brightness-[0.95]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sal-cream/95 via-sal-cream/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <h1 className="font-serif text-6xl md:text-8xl text-sal-dark leading-[1] mb-10 tracking-tight">
            A essência <br/>
            <span className="italic font-light">da beleza</span> <br/>
            sem excessos.
          </h1>
          <p className="text-sal-dark/60 text-xl mb-12 leading-relaxed font-light max-w-lg">
            Harmonização facial e odontologia estética com foco na naturalidade e sofisticação que você merece.
          </p>
          <div className="flex flex-col sm:flex-row gap-8 items-center">
            <Button onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}>
              Agendar Experiência
            </Button>
            <a href="#sobre" className="group flex items-center gap-4 text-sal-dark text-[11px] uppercase tracking-[0.3em] font-bold">
              Descubra a Clínica 
              <span className="w-12 h-[1px] bg-sal-brown group-hover:w-16 transition-all duration-500"></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-32 bg-sal-beige scroll-mt-20">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Profissional Sal Clínica" 
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[2s] ease-out"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 bg-sal-brown p-12 text-white max-w-xs rounded-br-[60px] hidden md:block shadow-xl">
              <p className="font-serif italic text-2xl leading-tight mb-4">"O luxo está na sutileza dos detalhes."</p>
              <p className="text-[10px] uppercase tracking-widest text-white/60">Especialistas em Harmonização • Sal Clínica</p>
            </div>
          </div>
          
          <div className="space-y-12">
            <SectionTitle 
              subtitle="Nossa Essência"
              title="Transformação com foco no que é único em você."
            />
            <div className="space-y-8 text-sal-dark/80 text-lg leading-[1.8] font-light">
              <p>
                A <strong>Sal Clínica</strong> nasceu para redefinir o conceito de beleza estética. Fugimos dos padrões artificiais e buscamos a harmonia silenciosa que cada rosto já possui.
              </p>
              <p>
                Nosso atendimento é planejado para ser uma pausa em sua rotina. Um ambiente boutique, calmo e exclusivo, onde cada detalhe foi pensado para proporcionar segurança e relaxamento absoluto durante seus procedimentos.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12 pt-12 border-t border-sal-brown/10">
              <div className="group cursor-default">
                <h3 className="font-serif text-5xl text-sal-brown mb-3 group-hover:-translate-y-1 transition-transform">12</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-sal-dark/50">Anos de Pesquisa e Prática</p>
              </div>
              <div className="group cursor-default">
                <h3 className="font-serif text-5xl text-sal-brown mb-3 group-hover:-translate-y-1 transition-transform">5k+</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-sal-dark/50">Procedimentos Realizados</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);

  return (
    <section id="servicos" className="py-32 bg-sal-cream scroll-mt-20">
      <div className="container mx-auto px-8">
        <SectionTitle 
          centered 
          subtitle="Tratamentos de Luxo"
          title="Nossos Procedimentos"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              onClick={() => setSelectedService(service)}
              className="group bg-sal-brown p-12 rounded-2xl text-white cursor-pointer hover:bg-sal-dark transition-all duration-700 flex flex-col justify-between h-[450px] shadow-sm hover:shadow-2xl hover:-translate-y-4"
            >
              <div>
                <div className="mb-10 w-14 h-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-sal-gold group-hover:text-sal-dark transition-all duration-500">
                   <Sparkles size={28} strokeWidth={1} />
                </div>
                <h3 className="font-serif text-3xl mb-6 leading-tight group-hover:text-sal-gold transition-colors">{service.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed font-light line-clamp-3">
                  {service.description}
                </p>
              </div>
              <div className="pt-8 border-t border-white/5 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] uppercase tracking-widest">Ver Detalhes</span>
                <ChevronRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
    </section>
  );
};

const FeatureSection: React.FC = () => {
  return (
    <section id="diferenciais" className="py-32 relative bg-sal-dark text-sal-cream scroll-mt-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <img src="https://images.unsplash.com/photo-1618517047929-23c893605658?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover scale-150 animate-slow-zoom" alt="Texture" />
      </div>
      <div className="container mx-auto px-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-20">
          {[
            { 
              icon: Smile, 
              title: "Estética Nude", 
              desc: "Abordagem focada em resultados imperceptíveis aos olhos leigos, mas que iluminam seu rosto por completo na Sal Clínica." 
            },
            { 
              icon: Star, 
              title: "Hospitalidade", 
              desc: "Menu de chás, aromas exclusivos e atendimento individualizado. Sua consulta é um ritual de autocuidado." 
            },
            { 
              icon: Sparkles, 
              title: "Biossegurança", 
              desc: "Protocolos rigorosos e tecnologia de purificação de ar, garantindo um ambiente estéril e seguro para você." 
            }
          ].map((item, i) => (
            <div key={i} className="text-center md:text-left space-y-8 animate-fade-in-up" style={{ animationDelay: `${i * 200}ms` }}>
              <div className="mx-auto md:mx-0 w-16 h-16 bg-sal-brown text-white rounded-full flex items-center justify-center ring-4 ring-sal-brown/20 group-hover:scale-110 transition-transform">
                <item.icon size={32} strokeWidth={1} />
              </div>
              <h3 className="font-serif text-3xl">{item.title}</h3>
              <p className="text-sal-beige/60 font-light leading-relaxed text-lg">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-32 bg-sal-beige/20 scroll-mt-20">
      <div className="container mx-auto px-8">
        <SectionTitle 
          title="O que dizem nossas clientes" 
          subtitle="Social Proof" 
          centered 
        />
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="bg-white p-16 rounded-sm shadow-sm border border-sal-beige relative group hover:shadow-xl transition-all duration-500">
              <div className="absolute top-8 right-8 text-sal-beige group-hover:text-sal-brown transition-colors">
                <Star size={40} fill="currentColor" />
              </div>
              <div className="flex items-center gap-6 mb-10">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-sal-beige">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-serif text-2xl text-sal-dark">{item.name}</h4>
                  <p className="text-[10px] text-sal-brown uppercase tracking-widest font-bold mt-1">{item.treatment}</p>
                </div>
              </div>
              <p className="text-sal-dark/60 italic font-light leading-relaxed text-xl">"{item.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection: React.FC = () => {
  return (
    <section id="contato" className="py-32 bg-sal-cream scroll-mt-20">
      <div className="container mx-auto px-8">
        <div className="bg-sal-brown rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="p-16 md:p-24 lg:w-1/2 text-white flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/40 mb-6 block">Agendamento</span>
              <h2 className="font-serif text-5xl md:text-7xl mb-12 leading-tight">Inicie sua jornada estética na Sal Clínica.</h2>
              <p className="text-white/60 mb-16 font-light text-xl leading-relaxed">
                Nossa equipe está pronta para atendê-la com a exclusividade que você merece.
              </p>
            </div>
            
            <div className="grid gap-10">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-all">
                  <Phone size={24} strokeWidth={1} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">WhatsApp Premium</p>
                  <p className="text-xl font-serif">(11) 98765-4321</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer">
                 <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-all">
                  <MapPin size={24} strokeWidth={1} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Localização</p>
                  <p className="text-xl font-serif">Av. Europa, 1200 - Jardins, SP</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-16 md:p-24 lg:w-1/2">
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-sal-dark/40 font-bold">Nome Completo</label>
                <input type="text" className="w-full border-b border-sal-brown/20 py-4 focus:outline-none focus:border-sal-brown transition-all bg-transparent text-sal-dark placeholder:text-sal-dark/20 text-lg" placeholder="Como podemos te chamar?" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-sal-dark/40 font-bold">WhatsApp</label>
                <input type="tel" className="w-full border-b border-sal-brown/20 py-4 focus:outline-none focus:border-sal-brown transition-all bg-transparent text-sal-dark placeholder:text-sal-dark/20 text-lg" placeholder="(00) 00000-0000" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-sal-dark/40 font-bold">Procedimento de Interesse</label>
                <select className="w-full border-b border-sal-brown/20 py-4 focus:outline-none focus:border-sal-brown transition-all bg-transparent text-sal-dark appearance-none cursor-pointer text-lg">
                  <option>Lentes de Contato Dental</option>
                  <option>Harmonização Facial</option>
                  <option>Clareamento Premium</option>
                  <option>Outros Serviços</option>
                </select>
              </div>
              <div className="pt-10">
                <Button className="w-full py-6">Solicitar Disponibilidade</Button>
                <p className="text-center text-[10px] text-sal-dark/30 mt-6 uppercase tracking-widest">Retornamos em até 15 minutos em horário comercial.</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-sal-dark text-sal-beige py-24 border-t border-white/5">
      <div className="container mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
          <a href="#" className="font-serif text-3xl md:text-4xl text-sal-beige tracking-tighter">
            Sal <span className="text-sal-brown">Clínica</span>
          </a>
          <div className="flex flex-wrap gap-12 text-[10px] uppercase tracking-[0.3em] font-bold">
            <a href="#sobre" className="hover:text-sal-brown transition-colors">Clínica</a>
            <a href="#servicos" className="hover:text-sal-brown transition-colors">Serviços</a>
            <a href="#contato" className="hover:text-sal-brown transition-colors">Privacidade</a>
            <a href="https://instagram.com" className="flex items-center gap-2 hover:text-sal-brown transition-colors">
              <Instagram size={14} /> Instagram
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
           <p className="text-[10px] text-white/20 uppercase tracking-widest">© 2024 Sal Clínica Estética. Todos os direitos reservados.</p>
           <p className="text-[10px] text-white/20 uppercase tracking-widest">Desenvolvido com sofisticação.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

const App: React.FC = () => {
  return (
    <div className="font-sans text-sal-dark overflow-x-hidden selection:bg-sal-brown selection:text-white bg-sal-cream">
      {/* Background Subtle Gradient */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,_#EAE5DF_0%,_transparent_40%)] pointer-events-none opacity-50"></div>
      
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <FeatureSection />
      <Testimonials />
      <ContactSection />
      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/5511987654321" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[90] bg-sal-brown text-white p-5 rounded-full shadow-2xl hover:scale-110 hover:-rotate-6 transition-all duration-500 group"
      >
        <Phone size={24} />
        <span className="absolute right-full mr-4 bg-sal-dark text-white text-[10px] uppercase tracking-widest py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Falar com Especialista
        </span>
      </a>
    </div>
  );
};

export default App;
