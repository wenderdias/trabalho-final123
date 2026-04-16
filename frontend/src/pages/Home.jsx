import React, { useState } from 'react';
import { Mail, Instagram, Linkedin, Camera, Filter, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { portfolioProjects, aboutData, contactInfo } from '../data/mock';
import { toast } from '../hooks/use-toast';

const Home = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredProjects = activeFilter === 'all' 
    ? portfolioProjects 
    : portfolioProjects.filter(p => p.category === activeFilter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      toast({
        title: "Mensagem Enviada!",
        description: "Obrigado por entrar em contato. Responderei em até 24 horas.",
      });
      
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "Erro ao enviar",
        description: error.response?.data?.detail || "Tente novamente mais tarde.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif tracking-tight">Wender</h1>
          <div className="flex gap-8">
            <button onClick={() => scrollToSection('portfolio')} className="text-sm hover:text-gray-600 transition-colors">Portfólio</button>
            <button onClick={() => scrollToSection('about')} className="text-sm hover:text-gray-600 transition-colors">Sobre</button>
            <button onClick={() => scrollToSection('contact')} className="text-sm hover:text-gray-600 transition-colors">Contato</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center px-6 space-y-6">
          <div className="inline-block p-3 bg-black/5 rounded-full mb-4">
            <Camera className="w-8 h-8 text-gray-800" />
          </div>
          <h1 className="text-6xl md:text-7xl font-serif tracking-tight text-gray-900">
            Wender
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            {aboutData.title}
          </p>
          <Button 
            onClick={() => scrollToSection('portfolio')} 
            size="lg" 
            className="mt-8 bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-base"
          >
            Ver Portfólio
          </Button>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-gray-900">Portfólio</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Uma coleção curada de histórias visuais</p>
          </div>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            <Button 
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('all')}
              className={activeFilter === 'all' ? 'bg-gray-900' : ''}
            >
              Todos os Trabalhos
            </Button>
            <Button 
              variant={activeFilter === 'portraits' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('portraits')}
              className={activeFilter === 'portraits' ? 'bg-gray-900' : ''}
            >
              Retratos
            </Button>
            <Button 
              variant={activeFilter === 'musical' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('musical')}
              className={activeFilter === 'musical' ? 'bg-gray-900' : ''}
            >
              Performance Musical
            </Button>
            <Button 
              variant={activeFilter === 'artistic' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('artistic')}
              className={activeFilter === 'artistic' ? 'bg-gray-900' : ''}
            >
              Artístico
            </Button>
            <Button 
              variant={activeFilter === 'creative' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('creative')}
              className={activeFilter === 'creative' ? 'bg-gray-900' : ''}
            >
              Projetos Criativos
            </Button>
            <Button 
              variant={activeFilter === 'architectural' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('architectural')}
              className={activeFilter === 'architectural' ? 'bg-gray-900' : ''}
            >
              Arquitetônico
            </Button>
          </div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer overflow-hidden rounded-lg bg-gray-50 hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <Badge variant="outline" className="mb-2 text-xs">{project.category}</Badge>
                  <h3 className="text-xl font-serif mb-2 text-gray-900">{project.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedProject(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedProject.image} 
              alt={selectedProject.title}
              className="w-full rounded-lg mb-6 max-h-[70vh] object-contain"
            />
            <div className="text-white text-center">
              <h3 className="text-3xl font-serif mb-3">{selectedProject.title}</h3>
              <p className="text-gray-300 mb-2">{selectedProject.description}</p>
              <p className="text-sm text-gray-400">{selectedProject.year}</p>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://customer-assets.emergentagent.com/job_fece397d-52ef-4135-886d-86c07219d157/artifacts/tlwixyo8_sasa_8525569006_o.jpg" 
                alt="Wender"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-serif text-gray-900">Sobre</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{aboutData.bio}</p>
              
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div>
                  <p className="text-3xl font-serif text-gray-900">{aboutData.experience}</p>
                  <p className="text-sm text-gray-600">Experiência</p>
                </div>
                <div>
                  <p className="text-3xl font-serif text-gray-900">{aboutData.projectsCompleted}</p>
                  <p className="text-sm text-gray-600">Projetos</p>
                </div>
              </div>

              <div className="pt-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-900">Especializações</h3>
                <div className="flex flex-wrap gap-2">
                  {aboutData.specializations.map((spec, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">{spec}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-gray-900">Entre em Contato</h2>
            <p className="text-gray-600">Vamos criar algo belo juntos</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-gray-900">Informações de Contato</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900">{contactInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Instagram</p>
                    <p className="text-gray-900">{contactInfo.socialMedia.instagram}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Linkedin className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">LinkedIn</p>
                    <p className="text-gray-900">{contactInfo.socialMedia.linkedin}</p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input 
                  placeholder="Seu Nome"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="border-gray-300"
                />
              </div>
              <div>
                <Input 
                  type="email"
                  placeholder="Seu Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="border-gray-300"
                />
              </div>
              <div>
                <Textarea 
                  placeholder="Sua Mensagem"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows={5}
                  className="border-gray-300"
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full bg-gray-900 hover:bg-gray-800 py-6">
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-2xl font-serif mb-2">Wender</h3>
              <p className="text-gray-400 text-sm">© 2024 All rights reserved</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-300 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;