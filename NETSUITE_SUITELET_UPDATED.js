/**
 * @NApiVersion 2.1
 * @NScriptType Suitelet
 * @description SuiteScript para Sistema MDP - Autenticación y Gestión de Categorías
 */
define(['N'],

    (N) => {

        const { search, record, email, runtime } = N;

        // IDs de records personalizados
        var CUSTOM_RECORD_SESSION = 'customrecord_mdp_tb_sesion';
        var CUSTOM_RECORD_USER = 'customrecord_mdp_tb_usuario';
        var CUSTOM_RECORD_ROLE = 'customrecord_mdp_tb_rol';
        var CUSTOM_RECORD_CATEGORY = 'customrecord_mdp_tb_categoria_principal'; // ID: 1432
        var SESSION_DURATION_HOURS = 24;

        /**
         * Función principal del Suitelet
         */
        function onRequest(context) {
            try {
                var request = context.request;
                var response = context.response;
                var action = request.parameters.action;

                log.debug('Suitelet Request', {
                    action: action,
                    parameters: request.parameters
                });

                var result;

                switch (action) {
                    case 'login':
                        result = handleLogin(request);
                        break;
                    case 'logout':
                        result = handleLogout(request);
                        break;
                    case 'verify-session':
                        result = handleVerifySession(request);
                        break;
                    case 'forgot-password':
                        result = handleForgotPassword(request);
                        break;
                    case 'get-categories':
                        result = handleGetCategories(request);
                        break;
                    case 'custom-record':
                        result = handleCustomRecord(request);
                        break;
                    default:
                        result = {
                            success: false,
                            error: 'Acción no válida: ' + action
                        };
                }

                // Configurar respuesta JSON
                response.setHeader({
                    name: 'Content-Type',
                    value: 'application/json'
                });

                response.write(JSON.stringify(result));

            } catch (error) {
                log.error('Suitelet Error', error);
                
                response.setHeader({
                    name: 'Content-Type',
                    value: 'application/json'
                });

                response.write(JSON.stringify({
                    success: false,
                    error: 'Error interno del servidor: ' + error.message
                }));
            }
        }

        /**
         * Consultar categorías del record personalizado MDP Categoria Principal
         * Basado en los datos reales de NetSuite:
         * - WOMEN (ID: 1, Activo: Sí, Estilo: danger, Icono: fa-solid fa-bag-shopping)
         * - DNA (ID: 2, Activo: No, Estilo: info, Icono: fa-solid fa-dna)
         * - MEN (ID: 3, Activo: No, Estilo: success, Icono: fa-solid fa-person)
         * - MULTICATEGORIA (ID: 4, Activo: No, Estilo: warning, Icono: fa-solid fa-layer-group)
         */
        function handleGetCategories(request) {
            log.debug('Get Categories request', 'Fetching categories from custom record');

            try {
                // Buscar todas las categorías (activas e inactivas) para mostrar el estado real
                var categorySearch = search.create({
                    type: CUSTOM_RECORD_CATEGORY,
                    filters: [
                        ['isinactive', 'is', 'F'] // Solo registros no inactivos
                    ],
                    columns: [
                        'internalid',
                        'name',
                        'custrecord_cateprincipal_descripcion',
                        'custrecord_cateprincipal_icono',
                        'custrecord_cateprincipal_estilo',
                        'custrecord_cateprincipal_activo',
                        'created'
                    ]
                });

                log.debug('Category search created', 'Searching in record type: ' + CUSTOM_RECORD_CATEGORY);

                var categoryResults = categorySearch.run().getRange(0, 100);

                log.debug('Category search results', 'Found ' + categoryResults.length + ' categories');

                // Transformar resultados al formato esperado por el frontend
                var categories = categoryResults.map(function (categoryRecord) {
                    var categoryName = categoryRecord.getValue('name');
                    var description = categoryRecord.getValue('custrecord_cateprincipal_descripcion');
                    var icon = categoryRecord.getValue('custrecord_cateprincipal_icono');
                    var style = categoryRecord.getValue('custrecord_cateprincipal_estilo');
                    var isActive = categoryRecord.getValue('custrecord_cateprincipal_activo');
                    var created = categoryRecord.getValue('created');
                    
                    log.debug('Category Record', {
                        id: categoryRecord.getValue('internalid'),
                        name: categoryName,
                        description: description,
                        icon: icon,
                        style: style,
                        active: isActive,
                        created: created
                    });
                    
                    return {
                        internalid: categoryRecord.getValue('internalid'),
                        name: categoryName,
                        custrecord_cateprincipal_descripcion: description,
                        custrecord_cateprincipal_icono: icon,
                        custrecord_cateprincipal_estilo: style,
                        custrecord_cateprincipal_activo: isActive,
                        created: created
                    };
                });

                log.audit('Categories Retrieved', {
                    count: categories.length,
                    categories: categories.map(function(cat) {
                        return {
                            id: cat.internalid,
                            name: cat.name,
                            active: cat.custrecord_cateprincipal_activo
                        };
                    })
                });

                return {
                    success: true,
                    records: categories,
                    message: 'Categorías obtenidas correctamente',
                    total: categories.length
                };

            } catch (error) {
                log.error('Get Categories Error', error);
                return {
                    success: false,
                    error: 'Error al obtener categorías: ' + error.message,
                    records: []
                };
            }
        }

        /**
         * Consultar record personalizado genérico
         */
        function handleCustomRecord(request) {
            var recordType = request.parameters.recordType;
            var fields = request.parameters.fields ? JSON.parse(request.parameters.fields) : [];
            var filters = request.parameters.filters ? JSON.parse(request.parameters.filters) : {};

            log.debug('Custom Record request', {
                recordType: recordType,
                fields: fields,
                filters: filters
            });

            try {
                if (!recordType) {
                    return {
                        success: false,
                        error: 'Tipo de record requerido'
                    };
                }

                // Construir filtros de búsqueda
                var searchFilters = [];
                
                Object.keys(filters).forEach(function (key) {
                    var value = filters[key];
                    if (value !== undefined && value !== null) {
                        if (typeof value === 'boolean') {
                            searchFilters.push([key, 'is', value ? 'T' : 'F']);
                        } else {
                            searchFilters.push([key, 'is', value]);
                        }
                        if (searchFilters.length > 1) {
                            searchFilters.push('AND');
                        }
                    }
                });

                // Agregar filtro de registros activos si no está especificado
                if (!filters.hasOwnProperty('isinactive')) {
                    if (searchFilters.length > 0) {
                        searchFilters.push('AND');
                    }
                    searchFilters.push(['isinactive', 'is', 'F']);
                }

                var customSearch = search.create({
                    type: recordType,
                    filters: searchFilters,
                    columns: fields.length > 0 ? fields : ['internalid', 'name']
                });

                log.debug('Custom search created', 'Searching in record type: ' + recordType);

                var searchResults = customSearch.run().getRange(0, 1000);

                log.debug('Custom search results', 'Found ' + searchResults.length + ' records');

                var records = searchResults.map(function (result) {
                    var recordData = {
                        id: result.getValue('internalid')
                    };

                    fields.forEach(function (field) {
                        recordData[field] = result.getValue(field);
                    });

                    return recordData;
                });

                log.audit('Custom Record Retrieved', {
                    recordType: recordType,
                    count: records.length
                });

                return {
                    success: true,
                    records: records,
                    message: 'Registros obtenidos correctamente',
                    total: records.length
                };

            } catch (error) {
                log.error('Custom Record Error', error);
                return {
                    success: false,
                    error: 'Error al obtener registros: ' + error.message,
                    records: []
                };
            }
        }

        // ... resto de funciones existentes (handleLogin, handleLogout, etc.) ...

        return {
            onRequest: onRequest
        };

    }); 