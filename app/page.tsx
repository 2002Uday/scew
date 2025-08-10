import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, Award, Zap } from 'lucide-react';
import { PiGearLight, PiGearThin } from "react-icons/pi";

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
            <PiGearThin className='text-white text-[28rem] absolute -top-80 left-20 animate-[spin_5s_linear_infinite]'/>
            <PiGearThin className='text-white text-[18rem] absolute right-10 animate-[reverse-spin_5s_linear_infinite]'/>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Blueprint?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver exceptional results through innovative solutions and expert craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Team</h3>
              <p className="text-muted-foreground">
                Our experienced professionals bring decades of combined expertise to every project.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Assured</h3>
              <p className="text-muted-foreground">
                We maintain the highest standards of quality in all our deliverables and services.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Efficient processes and cutting-edge tools ensure rapid project completion.
              </p>
            </div>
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

      {/* CTA Section */}
      <section className="py-16 blueprint-grid bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss how we can help bring your vision to life with our expert services.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:bg-primary-foreground/90 transition-colors font-medium"
          >
            Contact Us Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}