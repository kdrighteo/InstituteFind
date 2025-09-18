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

  // Define the API response type
  interface ApiResponse {
    data: any[];
    pagination: {
      total: number;
      totalPages: number;
      currentPage: number;
      pageSize: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  }

  const { data: contactsResponse, isLoading } = useQuery<ApiResponse>({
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
      
      return getContacts({
        ...params,
        page: 1, // Default to first page
        limit: 10 // Default to 10 items per page
      });
    },
  });

  // The API returns an object with data and pagination properties
  const responseData = contactsResponse || { data: [], pagination: null };
  const contacts = Array.isArray(responseData?.data) ? responseData.data : [];
  
  // Get pagination info if available, or use defaults
  const pagination = responseData?.pagination || {
    total: 0,
    totalPages: 0,
    currentPage: 1,
    pageSize: 10,
    hasNextPage: false,
    hasPreviousPage: false
  };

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
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Find and connect with leading hotels, banks, universities, and businesses across Africa. Your gateway to professional networking and collaboration.
            </p>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-4 border border-transparent rounded-lg bg-white/10 backdrop-blur-sm text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700 transition-all duration-200"
                  placeholder="Search for hotels, banks, universities..."
                />
                <button
                  type="button"
                  onClick={() => setShowFilters(!showFilters)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center px-4 py-2 rounded-md text-sm font-medium text-blue-700 bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  <FiFilter className="mr-2 h-4 w-4" />
                  Filters
                  <FiChevronDown className={`ml-2 h-4 w-4 transition-transform ${showFilters ? 'transform rotate-180' : ''}`} />
                </button>
              </div>
              
              {/* Advanced Filters */}
              {showFilters && (
                <div className="mt-4 bg-white/10 backdrop-blur-sm p-4 rounded-lg text-left">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-blue-100 mb-1">Category</label>
                      <select
                        id="category"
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
                      <label htmlFor="location" className="block text-sm font-medium text-blue-100 mb-1">City</label>
                      <input
                        type="text"
                        id="location"
                        value={locationFilter}
                        onChange={(e) => setLocationFilter(e.target.value)}
                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                        placeholder="Enter city"
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-blue-100 mb-1">Country</label>
                      <select
                        id="country"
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
                        type="button"
                        onClick={clearFilters}
                        className="text-sm font-medium text-blue-100 hover:text-white transition-colors"
                      >
                        Clear all filters
                      </button>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Results Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {searchQuery || selectedCategory || locationFilter || countryFilter 
                ? 'Search Results' 
                : 'Featured Institutions'}
            </h2>
            <div className="mt-4 md:mt-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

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
                        {institution.updatedAt ? `Last updated: ${new Date(institution.updatedAt).toLocaleDateString()}` : ''}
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
              
              {/* Pagination Controls */}
              {pagination && pagination.total > 0 && (
                <div className="mt-8 flex items-center justify-between border-t border-gray-200 px-4 py-3 sm:px-6">
                  <div className="flex flex-1 justify-between sm:hidden">
                    <button
                      onClick={() => {
                        if (pagination.currentPage > 1) {
                          // Update query with previous page
                          // This would require updating the useQuery with the new page
                        }
                      }}
                      disabled={!pagination.hasPreviousPage}
                      className={`relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium ${
                        !pagination.hasPreviousPage ? 'text-gray-300' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => {
                        if (pagination.currentPage < pagination.totalPages) {
                          // Update query with next page
                          // This would require updating the useQuery with the new page
                        }
                      }}
                      disabled={!pagination.hasNextPage}
                      className={`relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium ${
                        !pagination.hasNextPage ? 'text-gray-300' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      Next
                    </button>
                  </div>
                  <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">
                          {(pagination.currentPage - 1) * pagination.pageSize + 1}
                        </span> to{' '}
                        <span className="font-medium">
                          {Math.min(pagination.currentPage * pagination.pageSize, pagination.total)}
                        </span>{' '}
                        of <span className="font-medium">{pagination.total}</span> results
                      </p>
                    </div>
                    <div>
                      <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                        <button
                          onClick={() => {
                            if (pagination.currentPage > 1) {
                              // Update query with previous page
                              // This would require updating the useQuery with the new page
                            }
                          }}
                          disabled={!pagination.hasPreviousPage}
                          className={`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                            !pagination.hasPreviousPage ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          <span className="sr-only">Previous</span>
                          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                          </svg>
                        </button>
                        <button
                          onClick={() => {
                            if (pagination.currentPage < pagination.totalPages) {
                              // Update query with next page
                              // This would require updating the useQuery with the new page
                            }
                          }}
                          disabled={!pagination.hasNextPage}
                          className={`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                            !pagination.hasNextPage ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          <span className="sr-only">Next</span>
                          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </>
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
      </div>
    </div>
  );
};

export default HomePage;
