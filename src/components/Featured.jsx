import { Link } from 'react-router-dom';

const featured = [
  {
    id: 1,
    title: 'Elegant Wedding Setup',
    image: 'https://images.unsplash.com/photo-1581957830214-973dac973706?crop=entropy&cs=srgb&fm=jpg&q=85',
    category: 'Wedding'
  },
  {
    id: 2,
    title: 'Corporate Gala',
    image: 'https://images.pexels.com/photos/4119179/pexels-photo-4119179.jpeg',
    category: 'Corporate'
  },
  {
    id: 3,
    title: 'Birthday Celebration',
    image: 'https://images.unsplash.com/photo-1717657487849-0c4c71385e6b?crop=entropy&cs=srgb&fm=jpg&q=85',
    category: 'Birthday'
  },
  {
    id: 4,
    title: 'Luxury Wedding',
    image: 'https://images.unsplash.com/photo-1597333935203-9915d87fe06e?crop=entropy&cs=srgb&fm=jpg&q=85',
    category: 'Wedding'
  },
  {
    id: 5,
    title: 'Modern Party',
    image: 'https://images.unsplash.com/photo-1656015413210-16d55e54e9ea?crop=entropy&cs=srgb&fm=jpg&q=85',
    category: 'Party'
  },
  {
    id: 6,
    title: 'Professional Conference',
    image: 'https://images.pexels.com/photos/998641/pexels-photo-998641.jpeg',
    category: 'Corporate'
  }
];

function Featured() {
  return (
    <section className="py-20">
      <div className="container max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-4">Featured Work</h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Explore our portfolio of stunning event decorations
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featured.map((item) => (
            <Link key={item.id} to="/gallery" className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl h-80 border border-white/10 group-hover:border-blue-500/50 transition-all">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-blue-400 text-sm font-semibold mb-2">{item.category}</p>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link to="/gallery" className="btn-primary">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Featured;
