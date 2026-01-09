import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Star, ChevronRight, Phone, MapPin, Mail, Heart } from 'lucide-react';

const FlowerWebsite = () => {
  const [cartCount, setCartCount] = useState(3);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const flowers = [
    { id: 1, name: "Red Roses Bouquet", price: "$24.99", category: "roses", rating: 4.8, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500", featured: true },
    { id: 2, name: "Sunflower Bundle", price: "$18.50", category: "sunflowers", rating: 4.6, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w-500", featured: true },
    { id: 3, name: "White Lilies", price: "$32.75", category: "lilies", rating: 4.9, image: "https://images.unsplash.com/photo-1572451479136-8c85d5cbf6c2?w=500", featured: false },
    { id: 4, name: "Mixed Spring Flowers", price: "$28.99", category: "mixed", rating: 4.7, image: "https://images.unsplash.com/photo-1496062031456-895c6a6a3e5a?w=500", featured: true },
    { id: 5, name: "Tulips Collection", price: "$22.50", category: "tulips", rating: 4.5, image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=500", featured: false },
    { id: 6, name: "Orchid Plant", price: "$45.00", category: "orchids", rating: 4.9, image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500", featured: true },
    { id: 7, name: "Pink Carnations", price: "$19.99", category: "carnations", rating: 4.4, image: "https://images.unsplash.com/photo-1516048015715-7de943dc55d4?w=500", featured: false },
    { id: 8, name: "Lavender Bouquet", price: "$26.75", category: "lavender", rating: 4.7, image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=500", featured: true },
  ];

  const categories = [
    { id: 'all', name: 'All Flowers' },
    { id: 'roses', name: 'Roses' },
    { id: 'lilies', name: 'Lilies' },
    { id: 'sunflowers', name: 'Sunflowers' },
    { id: 'orchids', name: 'Orchids' },
    { id: 'mixed', name: 'Mixed Bouquets' },
  ];

  const filteredFlowers = selectedCategory === 'all' 
    ? flowers 
    : flowers.filter(flower => flower.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Heart className="text-pink-500 h-8 w-8" />
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Blossom<span className="text-pink-500">&</span>Petals</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-pink-500 font-medium">Home</a>
              <a href="#flowers" className="text-gray-700 hover:text-pink-500 font-medium">Flowers</a>
              <a href="#about" className="text-gray-700 hover:text-pink-500 font-medium">About</a>
              <a href="#contact" className="text-gray-700 hover:text-pink-500 font-medium">Contact</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <ShoppingCart className="h-7 w-7 text-gray-700 hover:text-pink-500 cursor-pointer" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden text-gray-700"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4 mt-4">
                <a href="#home" className="text-gray-700 hover:text-pink-500 font-medium py-2">Home</a>
                <a href="#flowers" className="text-gray-700 hover:text-pink-500 font-medium py-2">Flowers</a>
                <a href="#about" className="text-gray-700 hover:text-pink-500 font-medium py-2">About</a>
                <a href="#contact" className="text-gray-700 hover:text-pink-500 font-medium py-2">Contact</a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="container mx-auto px-4 py-8 md:py-16">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
              Beautiful Flowers <span className="text-pink-500">for Every</span> Occasion
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              We deliver fresh, handcrafted bouquets to brighten your day. From romantic roses to cheerful sunflowers, find the perfect arrangement for any moment.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full flex items-center justify-center transition duration-300 shadow-lg">
                Shop Now <ChevronRight className="ml-2" />
              </button>
              <button className="border-2 border-pink-500 text-pink-500 hover:bg-pink-50 font-bold py-3 px-8 rounded-full transition duration-300">
                View Collections
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <div className="relative">
              <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl h-96 md:h-[500px] w-full overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-300/20 to-purple-300/20"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                  <div className="text-6xl md:text-8xl">🌸</div>
                  <p className="text-gray-700 mt-4 text-xl font-semibold">Fresh Flowers Daily</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -left-4 bg-yellow-100 w-24 h-24 rounded-full"></div>
              <div className="absolute -top-4 -right-4 bg-pink-100 w-32 h-32 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">Shop By Category</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition duration-300 ${
                selectedCategory === category.id
                  ? 'bg-pink-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-pink-50 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* Flower Products */}
      <section id="flowers" className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredFlowers.map((flower) => (
            <div key={flower.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-200/30 to-purple-200/30"></div>
                <div className="h-full flex items-center justify-center text-7xl">
                  {flower.category === 'roses' && '🌹'}
                  {flower.category === 'sunflowers' && '🌻'}
                  {flower.category === 'lilies' && '💮'}
                  {flower.category === 'orchids' && '🌺'}
                  {flower.category === 'mixed' && '💐'}
                  {flower.category === 'tulips' && '🌷'}
                  {flower.category === 'carnations' && '🌸'}
                  {flower.category === 'lavender' && '☘️'}
                </div>
                {flower.featured && (
                  <div className="absolute top-4 left-4 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Popular
                  </div>
                )}
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-pink-50">
                  <Heart className="h-5 w-5 text-gray-600" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{flower.name}</h3>
                  <span className="text-2xl font-bold text-pink-500">{flower.price}</span>
                </div>
                
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(flower.rating) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">{flower.rating}</span>
                </div>
                
                <button className="w-full bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-3 rounded-lg transition duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Why Choose <span className="text-pink-500">Blossom & Petals</span>?
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-pink-100 p-2 rounded-full mr-4">
                    <Heart className="h-5 w-5 text-pink-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Handcrafted Bouquets</h4>
                    <p className="text-gray-600">Each arrangement is carefully designed by our expert florists.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-pink-100 p-2 rounded-full mr-4">
                    <div className="h-5 w-5 text-center text-pink-500 font-bold">✓</div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Fresh Flowers Daily</h4>
                    <p className="text-gray-600">We source the freshest blooms directly from local growers.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-pink-100 p-2 rounded-full mr-4">
                    <div className="h-5 w-5 text-center text-pink-500 font-bold">🚚</div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Same Day Delivery</h4>
                    <p className="text-gray-600">Free same-day delivery for orders placed before 2 PM.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="md:w-1/2 flex justify-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Special Offer</h3>
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🎁</div>
                  <p className="text-gray-700 text-lg">Get <span className="font-bold text-pink-500">15% OFF</span> your first order</p>
                  <p className="text-gray-500 mt-2">Use code: BLOSSOM15</p>
                </div>
                <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 rounded-full transition duration-300">
                  Claim Offer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="bg-gray-900 text-white pt-12 pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="text-pink-300 h-8 w-8" />
                <h2 className="text-3xl font-bold">Blossom<span className="text-pink-300">&</span>Petals</h2>
              </div>
              <p className="text-gray-300 max-w-md">Bringing beauty and joy through fresh flowers since 2010. We're passionate about creating memorable floral experiences.</p>
            </div>
            
            <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 max-w-md">
              <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3" />
                  <span>hello@blossomandpetals.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3" />
                  <span>123 Flower Street, Green City</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Blossom & Petals. All rights reserved.</p>
            <p className="mt-2">Made with ❤️ for flower lovers everywhere</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FlowerWebsite;