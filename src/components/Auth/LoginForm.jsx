import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { authService } from '../../services';
import { 
  EnvelopeIcon, 
  LockClosedIcon, 
  EyeIcon, 
  EyeSlashIcon,
  LightBulbIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const LoginForm = () => {
  const [selectedCategory, setSelectedCategory] = useState('WOMEN'); // Set WOMEN as default
  const [selectedSeasonLocal, setSelectedSeasonLocal] = useState(''); // Estado local para la temporada del formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isLoadingSeasons, setIsLoadingSeasons] = useState(false);
  const { login, setSelectedCategory: setStoreCategory, setSelectedSeason, selectedSeason: storeSelectedSeason, productsByCategory } = useStore();

  // Fetch categories from NetSuite on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoadingCategories(true);
        console.log('Fetching categories from NetSuite...');
        
        const result = await authService.getMainCategories();
        
        if (result.success) {
          console.log('Categories loaded successfully:', result.categories);
          setCategories(result.categories);
          
          // Set default category to first active one
          const firstActive = result.categories.find(cat => !cat.disabled);
          if (firstActive) {
            setSelectedCategory(firstActive.value);
          }
        } else {
          console.error('Failed to load categories:', result.error);
          // Use default categories as fallback
          setCategories(authService.getDefaultCategories());
        }
      } catch (error) {
        console.error('Error loading categories:', error);
        // Use default categories as fallback
        setCategories(authService.getDefaultCategories());
      } finally {
        setIsLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Sincronizar la temporada del store con el estado local del formulario
  useEffect(() => {
    if (storeSelectedSeason && storeSelectedSeason !== selectedSeasonLocal) {
      setSelectedSeasonLocal(storeSelectedSeason);
    }
  }, [storeSelectedSeason]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (selectedCategory && email && password) {
      try {
        console.log('Attempting NetSuite authentication...');
        
        // Authenticate with NetSuite using the new authService
        const authResult = await authService.authenticateUser(email, password);
        
        if (authResult.success) {
          console.log('NetSuite authentication successful:', authResult.user);
          
          // NetSuite only returns active users, so no need to check activo
          // Login to local store with NetSuite user data
          setStoreCategory(selectedCategory);
          
          console.log('Login - Setting season:', {
            selectedCategory,
            selectedSeasonLocal,
            storeSelectedSeason
          });
          
          // Establecer la temporada después de un pequeño delay para asegurar que los datos estén cargados
          setTimeout(() => {
            setSelectedSeason(selectedSeasonLocal);
          }, 100);
          
          login({
            id: authResult.user.id,
            name: authResult.user.name,
            email: authResult.user.email,
            apellido: authResult.user.apellido,
            fullName: authResult.user.fullName,
            rolId: authResult.user.rolId,
            activo: true, // NetSuite only returns active users
            role: authResult.user.role,
            token: authResult.token,
            sessionId: authResult.sessionId,
            expiresAt: authResult.expiresAt
          });
          
          // Navigate to the selected category route
          window.location.hash = `/${selectedCategory.toLowerCase()}`;
        } else {
          console.error('NetSuite authentication failed:', authResult.error);
          setError(authResult.error || 'Credenciales inválidas');
        }
      } catch (error) {
        console.error('Login error:', error);
        setError('Error de conexión. Verifica tu conexión a internet.');
      }
    } else {
      setError('Por favor completa todos los campos');
    }
    
    setIsLoading(false);
  };

  const handleRefreshCategories = async () => {
    try {
      setIsLoadingCategories(true);
      const result = await authService.getMainCategories();
      console.log('result', result)
      if (result.success) {
        setCategories(result.categories);
        console.log('Categories refreshed successfully');
      } else {
        console.error('Failed to refresh categories:', result.error);
      }
    } catch (error) {
      console.error('Error refreshing categories:', error);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  // Extraer temporadas únicas de la categoría seleccionada
  const getUniqueSeasons = () => {
    const categoryGroups = productsByCategory[selectedCategory] || {};
    const allRows = Object.values(categoryGroups).flat();
    return [...new Set(allRows.map(row => row.NUMTEMPORADA || row.numTemporada || row.numtemporada).filter(Boolean))].sort();
  };
  const [uniqueSeasons, setUniqueSeasons] = useState(getUniqueSeasons());

  // Actualizar temporadas cuando cambia la categoría o los productos
  useEffect(() => {
    const newUniqueSeasons = getUniqueSeasons();
    setUniqueSeasons(newUniqueSeasons);
    
    // Encontrar la temporada con el mayor número (ignorando el prefijo PB)
    let maxSeason = '';
    if (newUniqueSeasons.length > 0) {
      maxSeason = newUniqueSeasons.reduce((max, curr) => {
        const numMax = parseInt((max || '').replace(/[^0-9]/g, ''));
        const numCurr = parseInt((curr || '').replace(/[^0-9]/g, ''));
        return numCurr > numMax ? curr : max;
      }, newUniqueSeasons[0]);
    }
    // Si la temporada seleccionada local no está en la lista, o está vacía, selecciona la mayor
    if (maxSeason && (!selectedSeasonLocal || !newUniqueSeasons.includes(selectedSeasonLocal))) {
      setSelectedSeasonLocal(maxSeason);
    }
  }, [selectedCategory, productsByCategory]);

  // Ordenar temporadas de forma descendente por el valor numérico ignorando el prefijo
  const sortedSeasons = [...uniqueSeasons].sort((a, b) => {
    const numA = parseInt((a || '').replace(/[^0-9]/g, ''));
    const numB = parseInt((b || '').replace(/[^0-9]/g, ''));
    return numB - numA;
  });

  const handleRefreshSeasons = () => {
    setIsLoadingSeasons(true);
    setTimeout(() => {
      setUniqueSeasons(getUniqueSeasons());
      setIsLoadingSeasons(false);
    }, 500); // Simula refresco, puedes reemplazar por lógica real si tienes fetch
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo and Title */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 rounded-lg flex items-center justify-center">
            <img 
              src="https://8019768.app.netsuite.com/core/media/media.nl?id=1714485&c=8019768&h=d_ZxeV9dSimbmIbDIzxuXtZ3G5GS-HMMaIVIxbNy4hidcAIm&fcts=20250720223757&whence=" 
              alt="MDP Logo" 
              className="h-20 w-20 object-contain"
            />
          </div>
          <h2 className="mt-6 text-3xl-standard font-bold text-gray-900">
            Sistema MDP
          </h2>
          <p className="mt-2 text-standard text-gray-600">
            Master Data Product - Gestión de Productos Retail
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-standard font-medium text-gray-700">
                Email
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-standard"
                  placeholder="Ingresa tu email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-standard font-medium text-gray-700">
                Contraseña
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockClosedIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-standard"
                  placeholder="Ingresa tu contraseña"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Category Selection */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="category" className="block text-standard font-medium text-gray-700">
                  Categoría Principal
                </label>
                <button
                  type="button"
                  onClick={handleRefreshCategories}
                  disabled={isLoadingCategories}
                  className="text-purple-600 hover:text-purple-700 text-small flex items-center gap-1 disabled:opacity-50"
                >
                  <ArrowPathIcon className={`h-3 w-3 ${isLoadingCategories ? 'animate-spin' : ''}`} />
                  Actualizar
                </button>
              </div>
              <div className="mt-1 relative">
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  disabled={isLoadingCategories}
                  className="appearance-none block w-full pl-3 pr-10 py-2 text-standard border border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 rounded-md bg-white cursor-pointer hover:border-gray-400 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                >
                  {isLoadingCategories ? (
                    <option value="">Cargando categorías...</option>
                  ) : categories.length === 0 ? (
                    <option value="">No hay categorías disponibles</option>
                  ) : (
                    categories.map((category) => (
                      <option 
                        key={category.id} 
                        value={category.value} 
                        disabled={category.disabled}
                        className={category.disabled ? 'text-gray-400 bg-gray-100' : 'text-gray-900'}
                      >
                        {category.value}
                      </option>
                    ))
                  )}
                </select>
                {/* Custom dropdown arrow */}
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg 
                    className="h-5 w-5 text-gray-400" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M19 9l-7 7-7-7" 
                    />
                  </svg>
                </div>
              </div>
              {/* Category description */}
              {categories.length > 0 && selectedCategory && (
                <div className="mt-1 text-small text-gray-500">
                  Categoría seleccionada: {selectedCategory}
                </div>
              )}
              {/* Temporada Selection */}
              {uniqueSeasons.length > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="season" className="block text-standard font-medium text-gray-700">
                      Temporada
                    </label>
                    <button
                      type="button"
                      onClick={handleRefreshSeasons}
                      disabled={isLoadingSeasons}
                      className="text-purple-600 hover:text-purple-700 text-small flex items-center gap-1 disabled:opacity-50"
                    >
                      <ArrowPathIcon className={`h-3 w-3 ${isLoadingSeasons ? 'animate-spin' : ''}`} />
                      Actualizar
                    </button>
                  </div>
                  <select
                    id="season"
                    value={selectedSeasonLocal}
                    onChange={e => setSelectedSeasonLocal(e.target.value)}
                    className="appearance-none block w-full pl-3 pr-10 py-2 text-standard border border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 rounded-md bg-white cursor-pointer hover:border-gray-400 transition-colors duration-200 mt-1"
                    disabled={isLoadingSeasons}
                    required
                  >
                    {isLoadingSeasons ? (
                      <option value="">Cargando temporadas...</option>
                    ) : (
                      sortedSeasons.map(season => (
                        <option key={season} value={season}>{season}</option>
                      ))
                    )}
                  </select>
                </div>
              )}
            </div>

            {/* Login Button */}
            <div>
              <button
                type="submit"
                disabled={!email || !password || isLoading || isLoadingCategories}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-standard font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200"
              >
                {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-center text-red-500 text-standard">
                {error}
              </div>
            )}

            {/* Hint */}
            <div className="flex items-center justify-center text-small text-gray-500">
              <LightBulbIcon className="h-4 w-4 mr-1" />
              Autenticación con NetSuite - Usa tus credenciales del sistema
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-small text-gray-500">
            Sistema de gestión de productos retail
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm; 