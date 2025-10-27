import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, Award, Zap, Star } from 'lucide-react';
import { PiGearThin } from "react-icons/pi";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-52 blueprint-grid bg-primary h-screen">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-center items-center">
          <div className='md:w-1/2 text-center lg:text-start'>
            <h1 className="text-6xl md:text-8xl font-bold text-foreground mb-6">
              Custome
              <span className="text-secondary block">Solutions</span>
            </h1>
            <p className="text-2xl text-secondary mb-8 max-w-3xl mx-auto">
              Transform your ideas into reality with our comprehensive technical services,
              innovative products, and expert consulting solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/services"
                className="inline-flex items-center px-8 py-3 bg-secondary text-primary rounded-lg hover:bg-secondary/90 transition-colors font-medium"
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-3 border border-border rounded-lg text-secondary hover:bg-accent hover:text-accent-foreground transition-colors font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
          <div className='w-1/2 relative hidden lg:block'>
          </div>
        </div>
      </section>

      {/* About Our Company */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">About Our Company</h2>
              <p className="text-muted-foreground mb-6">
                Founded in 2018, Blueprint Solutions bridges complex technical challenges with elegant, practical solutions.
                Our team combines engineering excellence with user‑centric design to deliver measurable business impact.
              </p>
              <p className="text-muted-foreground mb-6">
                We’ve grown into a trusted partner for startups and enterprises alike, committed to innovation, quality, and client success.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team at work"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-10 blueprint-grid bg-primary text-primary-foreground">
        <div className="flex justify-evenly items-center">
          <div className="text-center">
            <div className="text-xl sm:text-4xl lg:text-6xl font-bold text-primary-foreground">30+</div>
            <div className="text-xs sm:text-sm lg:text-xl text-muted">Years of Experience</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-4xl lg:text-6xl font-bold text-primary-foreground">500+</div>
            <div className="text-xs sm:text-sm lg:text-xl text-muted">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-4xl lg:text-6xl font-bold text-primary-foreground">150+</div>
            <div className="text-xs sm:text-sm lg:text-xl text-muted">Active Clients</div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions tailored to meet your specific business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Technical Consulting',
              'Blueprint Design',
              'Project Management',
              'Quality Assurance'
            ].map((service, index) => (
              <div key={index} className="p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
                <CheckCircle className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{service}</h3>
                <p className="text-sm text-muted-foreground">
                  Professional {service.toLowerCase()} services designed to exceed expectations.
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Products (Preview) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Innovative tools designed to streamline workflows and enhance productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[{
              name: 'Blueprint Pro',
              category: 'Design Software',
              rating: 4.9,
              image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
              description: 'Professional blueprint design software with advanced CAD and collaboration.'
            }, {
              name: 'Project Manager Suite',
              category: 'Management Tools',
              rating: 4.8,
              image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
              description: 'Comprehensive project management suite for technical teams.'
            }].map((product, index) => (
              <div key={index} className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="ml-1 text-sm text-muted-foreground">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <Link href="/products" className="text-primary hover:text-primary/80 font-medium">View Details</Link>
                    <Link href="/contact" className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">Buy Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver exceptional results through innovative solutions and expert craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Team</h3>
              <p className="text-muted-foreground">Decades of combined expertise across engineering and design.</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Assured</h3>
              <p className="text-muted-foreground">Highest standards in delivery, testing, and support.</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
              <p className="text-muted-foreground">Efficient processes and cutting-edge tools ensure speed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Clients */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Clients</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Trusted by leading brands and ambitious teams.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {['Acme Corp', 'TechWave', 'Nova Systems', 'Vertex Labs', 'Skyline', 'PulseWorks'].map((client, i) => (
              <div key={i} className="h-20 rounded-lg border border-border bg-secondary/30 flex items-center justify-center text-muted-foreground">
                <span className="font-semibold">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Testimonials</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">What our clients say about working with us.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
              quote: 'Blueprint transformed our infrastructure with zero downtime and measurable ROI.',
              name: 'Ava Thompson', role: 'COO, Vertex Labs'
            }, {
              quote: 'Their team delivered on time with outstanding quality and communication.',
              name: 'Liam Carter', role: 'CTO, Nova Systems'
            }, {
              quote: 'A partner we trust for mission-critical projects and rapid iterations.',
              name: 'Sophia Patel', role: 'Head of Product, TechWave'
            }].map((t, i) => (
              <div key={i} className="rounded-lg border border-border bg-card p-6">
                <p className="text-foreground text-lg mb-4">“{t.quote}”</p>
                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{t.name}</span> · {t.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us */}
      <section className="py-16 blueprint-grid bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">Ready to start your next project? Let’s talk.</p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:bg-primary-foreground/90 transition-colors font-medium"
          >
            Get In Touch
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}