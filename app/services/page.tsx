import { CheckCircle, ArrowRight, Settings, Lightbulb, Shield, Rocket } from 'lucide-react';
import Link from 'next/link';

export default function Services() {
  const services = [
    {
      icon: Settings,
      title: 'Technical Consulting',
      description: 'Expert guidance on technical architecture, system design, and implementation strategies.',
      features: [
        'System Architecture Review',
        'Technology Stack Selection',
        'Performance Optimization',
        'Security Assessment'
      ]
    },
    {
      icon: Lightbulb,
      title: 'Blueprint Design',
      description: 'Comprehensive design services for technical blueprints and system documentation.',
      features: [
        'Technical Documentation',
        'System Blueprints',
        'Process Flow Design',
        'Integration Planning'
      ]
    },
    {
      icon: Rocket,
      title: 'Project Management',
      description: 'End-to-end project management ensuring timely delivery and quality outcomes.',
      features: [
        'Agile Methodology',
        'Resource Planning',
        'Risk Management',
        'Quality Control'
      ]
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality assurance processes to ensure excellence.',
      features: [
        'Automated Testing',
        'Code Review',
        'Performance Testing',
        'Security Audits'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 blueprint-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Comprehensive technical services designed to accelerate your business growth 
              and ensure project success.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-card rounded-lg border border-border p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                </div>
                
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  href="/contact"
                  className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery every time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your requirements and objectives' },
              { step: '02', title: 'Planning', description: 'Developing comprehensive project roadmap' },
              { step: '03', title: 'Execution', description: 'Implementing solutions with precision' },
              { step: '04', title: 'Delivery', description: 'Ensuring quality and successful deployment' }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                <p className="text-muted-foreground">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contact us today to discuss your project requirements and discover how we can help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}