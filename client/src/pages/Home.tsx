/*
 * DESIGN: "Dimensional Void" - Dark Matter Minimalism
 * - Full-viewport sections as "dimensional planes"
 * - Chartreuse (#c8ff00) accent throughout
 * - Content emerges from void-like negative space
 * - Geometric wireframe elements
 */

import { motion } from "framer-motion";
import { ArrowDown, Github, Mail, ExternalLink, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const fadeInUp = {
  initial: { opacity: 0, y: 40, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo.jpeg" 
              alt="JASL Logo" 
              className="h-10 w-10 object-contain"
            />
            <span className="font-display font-semibold text-lg tracking-tight">JASL</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-body">
            <a href="#about" className="text-white/70 hover:text-chartreuse transition-colors">About</a>
            <a href="#model" className="text-white/70 hover:text-chartreuse transition-colors">The Model</a>
            <a href="#research" className="text-white/70 hover:text-chartreuse transition-colors">Research</a>
            <a href="#contact" className="text-white/70 hover:text-chartreuse transition-colors">Contact</a>
          </div>
          <a 
            href="https://github.com/jasl-physics" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white/70 hover:text-chartreuse transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('/images/hero-dimensional.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <motion.div 
          className="relative z-10 container mx-auto px-6 text-center"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-block px-4 py-2 text-xs font-mono tracking-widest text-chartreuse border border-chartreuse/30 rounded-full bg-chartreuse/5">
              THEORETICAL PHYSICS RESEARCH
            </span>
          </motion.div>
          
          <motion.h1 
            variants={fadeInUp}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            <span className="text-white">Jose Angel</span>
            <br />
            <span className="text-chartreuse text-glow-chartreuse">Solorzano Luna</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="font-body text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Exploring the frontiers of theoretical physics through the 
            <span className="text-chartreuse font-medium"> Chartreuse Unification Model</span>—a 
            synthesis of string theory, supersymmetry, and supergravity.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-chartreuse text-black hover:bg-chartreuse/90 font-display font-semibold tracking-wide"
              onClick={() => document.getElementById('model')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore the Model
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 text-white hover:bg-white/5 font-display"
              onClick={() => document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Research
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6 text-chartreuse/50" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 bg-void-gradient">
        <div className="container mx-auto px-6">
          <motion.div 
            className="grid lg:grid-cols-2 gap-16 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <span className="font-accent text-chartreuse tracking-[0.3em] text-sm mb-4 block">
                ABOUT THE RESEARCHER
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Bridging Mathematics <br />
                <span className="text-chartreuse">& Physical Reality</span>
              </h2>
              <div className="space-y-4 text-white/70 font-body leading-relaxed">
                <p>
                  My work centers on the deep synthesis of advanced theoretical physics concepts, 
                  weaving together 10-dimensional effective actions, supersymmetry, Kähler geometry, 
                  superpotentials, and gravitational corrections into a coherent framework.
                </p>
                <p>
                  These ideas emerge from legitimate research areas such as string theory and 
                  supergravity—efforts to unify gravity with quantum fields that have inspired 
                  serious work toward a "theory of everything."
                </p>
                <p>
                  Through deep study and creative synthesis, I have developed what I call the 
                  <span className="text-chartreuse font-medium"> Chartreuse Unification Model</span>, 
                  a framework that attempts to bridge the mathematical elegance of higher-dimensional 
                  theories with observable physical phenomena.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-chartreuse/10 to-violet-500/10 blur-3xl opacity-30" />
              <div className="relative border border-white/10 rounded-lg overflow-hidden">
                <img 
                  src="/images/kahler-geometry.png" 
                  alt="Kähler Geometry Visualization" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Chartreuse Unification Model Section */}
      <section id="model" className="relative py-32 bg-black">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-accent text-chartreuse tracking-[0.3em] text-sm mb-4 block">
              THE FRAMEWORK
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Chartreuse Unification Model
            </h2>
            <p className="font-body text-white/60 max-w-3xl mx-auto text-lg">
              A theoretical framework synthesizing concepts from string theory, supersymmetry, 
              and supergravity to explore the fundamental nature of spacetime and matter.
            </p>
          </motion.div>

          {/* Hero Image for the Model */}
          <motion.div 
            className="mb-20 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute -inset-4 bg-chartreuse/5 blur-3xl" />
            <div className="relative border border-chartreuse/20 rounded-lg overflow-hidden glow-chartreuse">
              <img 
                src="/images/unified-field.png" 
                alt="Unified Field Theory Visualization" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>

          {/* Core Concepts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "10-Dimensional Effective Actions",
                description: "The model operates within a 10-dimensional spacetime framework, where 6 dimensions are compactified on Calabi-Yau manifolds, yielding effective 4D physics.",
                equation: "S₁₀ = ∫ d¹⁰x √-g (R - ½|∂φ|² - ...)"
              },
              {
                title: "Supersymmetry (SUSY)",
                description: "Fermion-boson symmetry provides natural solutions to hierarchy problems and predicts superpartner particles at high energies.",
                equation: "Q|boson⟩ = |fermion⟩"
              },
              {
                title: "Kähler Geometry",
                description: "The internal geometry of compactified dimensions is described by Kähler manifolds, whose metric derives from a Kähler potential K.",
                equation: "gᵢⱼ̄ = ∂ᵢ∂ⱼ̄K(z, z̄)"
              },
              {
                title: "Superpotentials",
                description: "Holomorphic functions W(Φ) encode the interactions of chiral superfields and determine the scalar potential of the theory.",
                equation: "V = eᴷ(|DW|² - 3|W|²)"
              },
              {
                title: "Gravitational Corrections",
                description: "Higher-order curvature terms and quantum corrections modify Einstein gravity at Planck-scale energies.",
                equation: "S = ∫ d⁴x √-g (R + αR² + βRμνRᵘᵛ)"
              },
              {
                title: "Grand Unification",
                description: "At high energies, the electromagnetic, weak, and strong forces merge into a single unified interaction described by a simple gauge group.",
                equation: "SU(3) × SU(2) × U(1) → G_GUT"
              }
            ].map((concept, index) => (
              <motion.div
                key={concept.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-white/[0.02] border-white/10 hover:border-chartreuse/30 transition-all duration-300 h-full group">
                  <CardContent className="p-6">
                    <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-chartreuse transition-colors">
                      {concept.title}
                    </h3>
                    <p className="font-body text-white/60 text-sm mb-4 leading-relaxed">
                      {concept.description}
                    </p>
                    <div className="equation text-sm">
                      {concept.equation}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section id="research" className="relative py-32 bg-void-gradient">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-accent text-chartreuse tracking-[0.3em] text-sm mb-4 block">
              RESEARCH AREAS
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Exploring the Foundations
            </h2>
          </motion.div>

          <div className="space-y-16">
            {/* Research Area 1 */}
            <motion.div 
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="order-2 lg:order-1">
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                  Supersymmetry & Particle Physics
                </h3>
                <p className="font-body text-white/60 mb-6 leading-relaxed">
                  Investigating the mathematical structure of supersymmetric theories and their 
                  implications for particle physics. The symmetry between fermions and bosons 
                  provides elegant solutions to fundamental problems in the Standard Model, 
                  including the hierarchy problem and gauge coupling unification.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["SUSY Breaking", "Superpartners", "Gauge Mediation", "MSSM"].map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-mono text-chartreuse border border-chartreuse/30 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="border border-white/10 rounded-lg overflow-hidden">
                  <img 
                    src="/images/supersymmetry-visual.png" 
                    alt="Supersymmetry Visualization" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </motion.div>

            {/* Research Area 2 */}
            <motion.div 
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div>
                <div className="border border-white/10 rounded-lg overflow-hidden">
                  <img 
                    src="/images/gravitational-waves.png" 
                    alt="Gravitational Corrections Visualization" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                  Gravitational Corrections & Spacetime
                </h3>
                <p className="font-body text-white/60 mb-6 leading-relaxed">
                  Exploring how quantum effects and higher-dimensional physics modify our 
                  understanding of gravity. At energies approaching the Planck scale, 
                  Einstein's general relativity receives corrections from string theory 
                  and supergravity that may resolve singularities and connect to quantum mechanics.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Quantum Gravity", "Planck Scale", "Curvature Corrections", "Holography"].map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-mono text-chartreuse border border-chartreuse/30 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mathematical Framework Section */}
      <section className="relative py-32 bg-black">
        <div className="absolute inset-0 grid-pattern opacity-10" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <span className="font-accent text-chartreuse tracking-[0.3em] text-sm mb-4 block">
                MATHEMATICAL FOUNDATIONS
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                The Language of Unification
              </h2>
            </div>

            <div className="space-y-8">
              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-8">
                <h3 className="font-display text-xl font-semibold mb-4 text-chartreuse">
                  The 10-Dimensional Action
                </h3>
                <div className="equation text-center text-lg mb-4">
                  S = (1/2κ₁₀²) ∫ d¹⁰x √-g e⁻²ᶲ [R + 4(∂φ)² - (1/12)H²]
                </div>
                <p className="font-body text-white/60 text-sm">
                  The fundamental action of type II string theory in 10 dimensions, incorporating 
                  the dilaton field φ and the 3-form field strength H.
                </p>
              </div>

              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-8">
                <h3 className="font-display text-xl font-semibold mb-4 text-chartreuse">
                  Kähler Potential & Superpotential
                </h3>
                <div className="equation text-center text-lg mb-4">
                  V = eᴷ/ᴹ²ₚ [Kⁱʲ̄ DᵢW D̄ⱼ̄W̄ - 3|W|²/M²ₚ]
                </div>
                <p className="font-body text-white/60 text-sm">
                  The F-term scalar potential in N=1 supergravity, where K is the Kähler potential, 
                  W is the superpotential, and Dᵢ denotes the Kähler covariant derivative.
                </p>
              </div>

              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-8">
                <h3 className="font-display text-xl font-semibold mb-4 text-chartreuse">
                  Supersymmetry Algebra
                </h3>
                <div className="equation text-center text-lg mb-4">
                  {"{"}Qₐ, Q̄ᵦ̇{"}"} = 2σᵘₐᵦ̇ Pᵤ
                </div>
                <p className="font-body text-white/60 text-sm">
                  The fundamental anticommutation relation of the supersymmetry algebra, 
                  connecting the supercharges Q to spacetime translations P.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 bg-void-gradient">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-accent text-chartreuse tracking-[0.3em] text-sm mb-4 block">
              GET IN TOUCH
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Let's Collaborate
            </h2>
            <p className="font-body text-white/60 mb-10 text-lg">
              Interested in discussing theoretical physics, the Chartreuse Unification Model, 
              or potential collaborations? I'd love to hear from you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-chartreuse text-black hover:bg-chartreuse/90 font-display font-semibold"
                onClick={() => window.location.href = 'mailto:contact@jasl-physics.com'}
              >
                <Mail className="mr-2 w-4 h-4" />
                Send Email
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/5 font-display"
                onClick={() => window.open('https://github.com/jasl-physics', '_blank')}
              >
                <Github className="mr-2 w-4 h-4" />
                View GitHub
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img 
                src="/images/logo.jpeg" 
                alt="JASL Logo" 
                className="h-8 w-8 object-contain"
              />
              <span className="font-display font-semibold">Jose Angel Solorzano Luna</span>
            </div>
            
            <p className="font-body text-white/40 text-sm">
              © 2024 Jose Angel Solorzano Luna. Exploring the fabric of reality.
            </p>
            
            <div className="flex items-center gap-6">
              <a 
                href="https://github.com/jasl-physics" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/40 hover:text-chartreuse transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="mailto:contact@jasl-physics.com"
                className="text-white/40 hover:text-chartreuse transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
