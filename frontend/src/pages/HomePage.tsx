import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getContacts } from '../api/contacts';
import { FiSearch, FiMapPin, FiFilter, FiChevronDown, FiTrendingUp, FiAward } from 'react-icons/fi';

const categories = [
  { name: 'Hotel', icon: '🏨' },
  { name: 'Telecom', icon: '📡' },
  { name: 'Bank', icon: '🏦' },
  { name: 'Manufacturing', icon: '🏭' },
  { name: 'Retail', icon: '🛍️' },
  { name: 'E-commerce', icon: '🛒' },
  { name: 'Energy', icon: '⚡' },
  { name: 'Airline', icon: '✈️' },
  { name: 'Technology', icon: '💻' },
  { name: 'Consulting', icon: '📊' }
];

const countries = [
  'Nigeria', 'South Africa', 'Egypt', 'Kenya', 'Ghana',
  'Morocco', 'Ethiopia', 'Tanzania', 'Uganda', 'Rwanda'
];

const sortOptions = [
  { value: 'name_asc', label: 'Name (A-Z)' },
  { value: 'name_desc', label: 'Name (Z-A)' },
  { value: 'recent', label: 'Most Recent' },
  { value: 'popular', label: 'Most Popular' }
];

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [showFilters, setShowFilters] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  // Add scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { data: contacts = [], isLoading } = useQuery({
    queryKey: ['contacts', { 
      search: searchQuery, 
      category: selectedCategory, 
      city: locationFilter,
      country: countryFilter,
      sort: sortBy
    }],
    queryFn: () => {
      const params: any = {};
      
      if (searchQuery) params.search = searchQuery;
      if (selectedCategory) params.category = selectedCategory;
      if (locationFilter) params.city = locationFilter;
      if (countryFilter) params.country = countryFilter;
      if (sortBy) params.sort = sortBy;
      
      return getContacts(params);
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // The search will be handled by the query
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setLocationFilter('');
    setCountryFilter('');
    setSortBy('recent');
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      {/* Hero Section */}
      <div className={`relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white pt-24 pb-16 md:pt-32 md:pb-24 transition-all duration-500 ${isScrolled ? 'pt-32' : ''} overflow-hidden`}>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden opacity-15">
          <div className="absolute -top-20 -left-20 w-[32rem] h-[32rem] bg-blue-400/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-1/4 -right-20 w-[32rem] h-[32rem] bg-purple-400/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-1/4 w-[32rem] h-[32rem] bg-indigo-500/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
              Discover & Connect with Top African Institutions
            </h1>
            <p className="text-xl text-blue-100/90 mb-10 max-w-3xl mx-auto leading-relaxed">
              Find the perfect educational partners, service providers, and business collaborators across Africa's fastest growing economies
            </p>
            
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/10 transition-all duration-500 hover:shadow-3xl hover:scale-[1.01] hover:border-white/20 hover:bg-white/10">
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row">
                <div className="relative flex-1 group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-transform duration-300 group-focus-within:scale-110">
                    <FiSearch className="h-5 w-5 text-white/80" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-12 pr-4 py-5 bg-white/5 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 rounded-l-2xl backdrop-blur-sm transition-all duration-300 focus:bg-white/10"
                    placeholder="Search institutions, locations, or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  className="bg-white/10 hover:bg-white/20 text-white px-8 py-5 font-medium transition-all duration-300 flex items-center justify-center gap-2 group-hover:gap-3 group-hover:pr-6 hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <span>Search</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center gap-3 animate-fade-in-up">
              <span className="text-blue-100/80 text-sm font-medium">Trending searches:</span>
              {['Universities', 'Banks', 'Hospitals', 'Hotels'].map((term, index) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="text-blue-100 hover:text-white text-sm bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center gap-1.5 backdrop-blur-sm"
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <span className="text-blue-300">#</span>
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 -mt-12 relative z-10">
        {/* Filters & Sort Bar */}
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                {searchQuery || selectedCategory || locationFilter || countryFilter 
                  ? 'Search Results' 
                  : 'Featured Institutions'}
              </h2>
              <span className="ml-3 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full border border-blue-100 shadow-sm">
                {contacts.length} found
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-all duration-200 hover:bg-blue-50 px-3 py-1.5 rounded-lg"
              >
                <FiFilter className="h-4 w-4" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
              
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-200 text-gray-700 py-2 pl-3 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-200 hover:border-blue-300 shadow-sm"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <FiChevronDown className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category.name} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiMapPin className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Enter city"
                      className="block w-full pl-10 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <select
                    value={countryFilter}
                    onChange={(e) => setCountryFilter(e.target.value)}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                  >
                    <option value="">All Countries</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              {(selectedCategory || locationFilter || countryFilter) && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={clearFilters}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Featured Categories */}
        {!searchQuery && !selectedCategory && !locationFilter && !countryFilter && (
          <div className="mb-12">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Browse by Category</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200"
                >
                  <span className="text-2xl mb-2">{category.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        
        {/* Search Results */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Searching for institutions...</p>
          </div>
        ) : contacts.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-500 mb-6">
                We couldn't find any institutions matching your search criteria. Try adjusting your filters or search term.
              </p>
              <button
                onClick={clearFilters}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Clear all filters
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {contacts.map((institution) => (
                <div 
                  key={institution.id} 
                  className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer transform hover:-translate-y-1"
                  onClick={() => navigate(`/contacts/${institution.id}`)}
                >
                  <div className="p-6">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-50 p-3 rounded-lg text-blue-600 text-2xl mr-4">
                        {categories.find(c => c.name === institution.category)?.icon || '🏛️'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
                          {institution.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2 flex items-center">
                          <FiMapPin className="mr-1 h-4 w-4 flex-shrink-0" />
                          <span className="truncate">
                            {[institution.city, institution.country].filter(Boolean).join(', ')}
                          </span>
                        </p>
                        {institution.category && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {institution.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-6 py-3 flex justify-between items-center border-t border-gray-100">
                    <span className="text-xs text-gray-500">
                      Last updated: {new Date(institution.updatedAt).toLocaleDateString()}
                    </span>
                    <button 
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/contacts/${institution.id}`);
                      }}
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {contacts.length > 0 && (
              <div className="mt-8 flex justify-center">
                <Link 
                  to="/contacts"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  View All Institutions
                </Link>
              </div>
            )}
          </>
        )}
        
        {/* Stats Section */}
        {!searchQuery && !selectedCategory && !locationFilter && !countryFilter && (
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                    <FiTrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Total Institutions
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {contacts.length.toLocaleString()}+
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                    <FiAward className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Categories
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {categories.length}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-purple-500 rounded-md p-3">
                    <FiMapPin className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Countries Covered
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {countries.length}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* CTA Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        </div>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to find your perfect match?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who trust us to connect them with the best institutions across Africa.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contacts" 
              className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-medium text-blue-700 bg-white rounded-full hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span className="relative z-10">Browse All Institutions</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link 
              to="/contacts/new" 
              className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-medium text-white bg-blue-700 rounded-full hover:bg-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span className="relative z-10">Add Your Institution</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// Animation styles
const animationStyles = `
  @keyframes blob {
    0% { 
      transform: translate(0px, 0px) scale(1); 
      opacity: 0.8;
    }
    33% { 
      transform: translate(30px, -40px) scale(1.1);
      opacity: 0.6;
    }
    66% { 
      transform: translate(-20px, 20px) scale(0.9);
      opacity: 0.8;
    }
    100% { 
      transform: translate(0px, 0px) scale(1);
      opacity: 0.8;
    }
  }
  
  .animate-blob {
    animation: blob 7s infinite;
  }
  
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  
  .animation-delay-4000 {
    animation-delay: 4s;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 0.6s ease-out forwards;
  }
`;

// Add styles to the document head
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = animationStyles;
  document.head.appendChild(styleElement);
}

export default HomePage;
