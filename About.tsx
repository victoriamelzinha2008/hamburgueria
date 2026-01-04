
import React from 'react';

export const About: React.FC = () => (
  <section id="sobre" className="py-24 bg-white/[0.01]">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="w-full lg:w-1/2 relative">
          <div className="aspect-square rounded-[3rem] overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop" 
              alt="Cozinha Burger" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-darkRed p-8 rounded-3xl hidden md:block">
            <span className="block font-black text-5xl mb-1">10+</span>
            <span className="block font-bold text-sm tracking-widest uppercase opacity-70">Anos de Experiência</span>
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <h2 className="text-mustard font-title font-black text-4xl md:text-5xl mb-8 uppercase">Nossa História</h2>
          <div className="h-1.5 w-24 bg-darkRed mb-8 rounded-full"></div>
          <p className="text-lg text-white/70 mb-6 leading-relaxed">
            Nascemos de uma paixão genuína por transformar o simples ato de comer um hambúrguer em uma experiência sensorial inesquecível. Esqueça o fast-food genérico.
          </p>
          <p className="text-lg text-white/70 mb-10 leading-relaxed">
            Trabalhamos exclusivamente com blends de carne de alta qualidade, moídos diariamente, e pães artesanais de fermentação natural. Nossa missão é trazer o sabor urbano, rústico e autêntico para o seu prato.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-title font-bold text-mustard mb-2 text-xl italic uppercase">Qualidade</h4>
              <p className="text-sm text-white/50">Somente os melhores fornecedores locais e ingredientes frescos.</p>
            </div>
            <div>
              <h4 className="font-title font-bold text-mustard mb-2 text-xl italic uppercase">Artesanal</h4>
              <p className="text-sm text-white/50">Cada molho e cada tempero é feito em nossa própria cozinha.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
