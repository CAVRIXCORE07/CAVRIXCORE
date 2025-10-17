"use client"

import { motion } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { NeuralParticles } from "@/components/neural-particles"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/contact-form"
import { trackPageView } from "@/lib/analytics"
import { ArrowRight, Mail, Users, Brain, MessageSquare, Share2, Star, Zap, Shield } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

export default function Home() {
  useEffect(() => {
    trackPageView('home')
  }, [])

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <NeuralParticles />
      <Navigation />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="text-gradient">CavrixCore</span>
              <br />
              <span className="text-3xl md:text-5xl text-muted-foreground">Where Design Thinks</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              A design-driven digital intelligence studio redefining how brands interact with technology through AI systems and neural interface research.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="glow-hover" asChild>
                <Link href="#fhd-ai">
                  Explore FHD.AI
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="https://discord.gg/PCrKftkBS5" target="_blank">
                  Join Discord
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="#contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Us
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">About CavrixCore</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Design-driven digital intelligence studio merging design precision with artificial cognition
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  CavrixCore is a design-driven digital intelligence studio redefining how brands interact with technology. Founded to merge design precision with artificial cognition, CavrixCore builds immersive, high-performance digital ecosystems that embody trust, innovation, and luxury minimalism.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The company integrates advanced motion design, AI systems, and neural interface research to craft experiences that look alive and think smart.
                </p>
                <div className="grid grid-cols-3 gap-4 pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">AI</div>
                    <div className="text-sm text-muted-foreground">Intelligence</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">UX</div>
                    <div className="text-sm text-muted-foreground">Design</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">Tech</div>
                    <div className="text-sm text-muted-foreground">Innovation</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="glass rounded-2xl p-8 neural-bg">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Brain className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">Neural Computation</h3>
                        <p className="text-sm text-muted-foreground">Advanced AI systems</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Zap className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">Motion Design</h3>
                        <p className="text-sm text-muted-foreground">Immersive experiences</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">Trust & Security</h3>
                        <p className="text-sm text-muted-foreground">Enterprise-grade solutions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FHD.AI Section */}
        <section id="fhd-ai" className="py-20 px-6 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">FHD.AI</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Flagship artificial intelligence division for real-time neural computation and generative intelligence
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4 text-gradient">Neural Computation</h3>
                <p className="text-muted-foreground mb-6">
                  FHD.AI develops adaptive AI models that understand design context, creativity, and human intention through advanced neural networks.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-primary" />
                    <span>Real-time processing capabilities</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-primary" />
                    <span>Context-aware intelligence</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-primary" />
                    <span>Generative design systems</span>
                  </li>
                </ul>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4 text-gradient">Human-AI Collaboration</h3>
                <p className="text-muted-foreground mb-6">
                  Bridging the gap between emotional design and machine reasoning to create interfaces that feel intuitive and emotionally aware.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-primary" />
                    <span>Emotional intelligence</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-primary" />
                    <span>Creative collaboration</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-primary" />
                    <span>Adaptive learning systems</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button size="lg" className="glow-hover" asChild>
                <Link href="#contact">
                  Request Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">Our Team</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Visionaries merging AI expertise with creative excellence
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="glass rounded-2xl p-8 text-center glow-hover">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Mohd Fahad</h3>
                <p className="text-primary mb-4">Founder & AI Systems Architect</p>
                <p className="text-muted-foreground mb-6">
                  AI systems architect and product visionary with Harvard's edX AI coursework and expertise in neural UX. Leads FHD.AI with a mission to create elegant, reliable, and interpretable AI systems.
                </p>
                <div className="flex justify-center space-x-4">
                  <Button variant="outline" size="sm">LinkedIn</Button>
                  <Button variant="outline" size="sm">Twitter</Button>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 text-center glow-hover">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Faaiz Johar</h3>
                <p className="text-primary mb-4">Co-Founder & Creative Technologist</p>
                <p className="text-muted-foreground mb-6">
                  Creative technologist and AI interaction designer specializing in computational interfaces and algorithmic art. Leads design research at FHD.AI and collaborates on product direction.
                </p>
                <div className="flex justify-center space-x-4">
                  <Button variant="outline" size="sm">LinkedIn</Button>
                  <Button variant="outline" size="sm">Twitter</Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-6 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">Contact Us</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Let's discuss how we can transform your digital experience
              </p>
            </motion.div>

            <ContactForm />
          </div>
        </section>

        {/* Socials Section */}
        <section id="socials" className="py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">Connect With Us</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Follow our journey and join the conversation
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="glass rounded-2xl p-8 text-center glow-hover">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
                  <Share2 className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold mb-2">YouTube</h3>
                <p className="text-muted-foreground mb-4">
                  Watch our latest videos and tutorials
                </p>
                <Button variant="outline" asChild>
                  <Link href="https://youtube.com/@cavrixcore?si=VTsVdOm0BNs2VVxC" target="_blank">
                    Subscribe
                  </Link>
                </Button>
              </div>

              <div className="glass rounded-2xl p-8 text-center glow-hover">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-pink-500/20 flex items-center justify-center">
                  <Share2 className="h-8 w-8 text-pink-500" />
                </div>
                <h3 className="text-xl font-bold mb-2">Instagram</h3>
                <p className="text-muted-foreground mb-4">
                  Follow our visual journey and updates
                </p>
                <Button variant="outline" asChild>
                  <Link href="https://www.instagram.com/cavrix.core?igsh=MWJhdjRlM212M2M2" target="_blank">
                    Follow
                  </Link>
                </Button>
              </div>

              <div className="glass rounded-2xl p-8 text-center glow-hover">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Share2 className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold mb-2">Discord</h3>
                <p className="text-muted-foreground mb-4">
                  Join our community and connect with us
                </p>
                <Button variant="outline" asChild>
                  <Link href="https://discord.gg/PCrKftkBS5" target="_blank">
                    Join Server
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}