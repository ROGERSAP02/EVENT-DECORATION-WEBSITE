import { Heart, Gift, Building2, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Wedding Decoration',
    description: 'Elegant and romantic designs for your special day',
    color: 'text-red-400'
  },
  {
    icon: Gift,
    title: 'Birthday Parties',
    description: 'Vibrant and fun decorations for celebrations',
    color: 'text-yellow-400'
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description: 'Professional and sophisticated event styling',
    color: 'text-blue-400'
  },
  {
    icon: Sparkles,
    title: 'Special Occasions',
    description: 'Custom designs for any memorable event',
    color: 'text-purple-400'
  }
];

function Services() {
  return (
    <section className="py-20 relative">
      <div className="container max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-4">Our Services</h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          We specialize in creating stunning decorations for all types of events
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group glass rounded-2xl p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-500 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Icon className={`w-12 h-12 mb-4 ${service.color} group-hover:scale-110 transition-transform`} />
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-slate-400">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
