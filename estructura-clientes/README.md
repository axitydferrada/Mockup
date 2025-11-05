# SKF Smart Distributor - Administrar Lista de Distribuidores

Este proyecto replica la funcionalidad del módulo "Administrar Lista de Distribuidores" del sistema SKF Smart Distributor.

## Archivos incluidos

### HTML Principal
- `administrar_distribuidores.html` - Página principal con la interfaz idéntica al proyecto original

### Assets
- `assets/css/app.css` - Estilos principales del proyecto SKF
- `assets/js/main.js` - JavaScript principal con funciones globales
- `assets/js/distribuidor/index.js` - JavaScript específico para la gestión de distribuidores
- `assets/img/logo-skf.svg` - Logo SVG de SKF

## Características implementadas

✅ **Diseño idéntico**: Replica exactamente la estructura visual del proyecto original
✅ **Sidebar funcional**: Menú lateral con todos los módulos del sistema
✅ **Header con navegación**: Barra superior con pestañas de navegación
✅ **Tabla DataTable**: Con paginación, ordenamiento y filtros
✅ **Botones de exportación**: Excel y PDF
✅ **Filtros de búsqueda**: Por nombre/apellido y correo electrónico
✅ **Acciones CRUD**: Editar, ver contactos y eliminar registros
✅ **Responsive**: Se adapta a diferentes tamaños de pantalla
✅ **Notificaciones**: Sistema de alertas y confirmaciones

## Funcionalidades

### Tabla de Distribuidores
- Listado completo de distribuidores con información detallada
- Filtros en tiempo real por nombre y correo
- Ordenamiento por cualquier columna
- Paginación automática
- Exportación a Excel y PDF

### Acciones disponibles
- **Editar**: Modificar información del distribuidor
- **Ver contactos**: Visualizar contactos asociados
- **Eliminar**: Remover distribuidor con confirmación

### Responsive Design
- Sidebar colapsable en dispositivos móviles
- Tabla responsive que se adapta al tamaño de pantalla
- Navegación optimizada para touch

## Tecnologías utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos personalizados basados en el proyecto original
- **JavaScript/jQuery**: Funcionalidad interactiva
- **Bootstrap 4**: Framework CSS para responsive design
- **DataTables**: Plugin para tablas avanzadas
- **Font Awesome**: Iconografía

## Instrucciones de uso

1. Abrir `administrar_distribuidores.html` en cualquier navegador web moderno
2. La página cargará automáticamente con datos de ejemplo
3. Usar los filtros para buscar distribuidores específicos
4. Hacer clic en los botones de acción para interactuar con los registros
5. Exportar datos usando los botones de Excel o PDF

## Estructura de archivos

```
users/
├── administrar_distribuidores.html
├── assets/
│   ├── css/
│   │   └── app.css
│   ├── js/
│   │   ├── main.js
│   │   └── distribuidor/
│   │       └── index.js
│   └── img/
│       └── logo-skf.svg
└── README.md
```

## Notas técnicas

- Los datos mostrados son estáticos para demostración
- En el proyecto real, los datos se cargarían vía AJAX desde el backend
- Los estilos están optimizados para mantener la fidelidad visual con el proyecto original
- El código JavaScript está modularizado para facilitar el mantenimiento

## Compatibilidad

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Internet Explorer 11+ (con limitaciones)

---

**Desarrollado para replicar fielmente el módulo "Administrar Lista de Distribuidores" del proyecto SKF Smart Distributor.**