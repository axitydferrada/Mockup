// SKF Smart Distributor - JavaScript principal

// Variables globales
var global_procesando = "Procesando...";
var global_seguro_desea_eliminar = "¿Está seguro que desea eliminar este registro?";
var global_seguro_desea_modificar = "¿Está seguro que desea modificar este registro?";
var global_seleccionar_registros = "Seleccione registros";
var global_informacion = "Información";
var global_confirmacion = "Confirmación";

// Configuración de idioma para DataTables
var language_datatable = {
    "decimal": "",
    "emptyTable": "No hay información disponible",
    "info": "Mostrando _START_ a _END_ de _TOTAL_ entradas",
    "infoEmpty": "Mostrando 0 a 0 de 0 entradas",
    "infoFiltered": "(Filtrado de _MAX_ total entradas)",
    "infoPostFix": "",
    "thousands": ",",
    "lengthMenu": "Mostrar _MENU_ entradas",
    "loadingRecords": "Cargando...",
    "processing": "Procesando...",
    "search": "Buscar:",
    "zeroRecords": "Sin resultados encontrados",
    "paginate": {
        "first": "Primero",
        "last": "Último",
        "next": "Siguiente",
        "previous": "Anterior"
    }
};

// Funciones utilitarias
function setIconTextExcel() {
    return '<i class="fas fa-file-excel"></i> Excel';
}

function setIconTextPdf() {
    return '<i class="fas fa-file-pdf"></i> PDF';
}

function ColumnVisible(columnDef) {
    if (columnDef && columnDef.className && columnDef.className.includes('noVis')) {
        return false;
    }
    return true;
}

function ButtonsFormat(table) {
    // Formatear botones de DataTables
    var buttons = table.api().buttons().container();
    buttons.addClass('btn-group');
    buttons.find('a').addClass('btn btn-sm');
}

function SelectAllDataTable(table) {
    // Funcionalidad para seleccionar todos los registros
    // Implementación básica
}

// Modal de espera
function OpenModalPleaseWait() {
    if (!document.getElementById('modalPleaseWait')) {
        var modal = document.createElement('div');
        modal.id = 'modalPleaseWait';
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-sm">
                <div class="modal-content">
                    <div class="modal-body text-center">
                        <div class="spinner-border text-primary" role="status">
                            <span class="sr-only">Cargando...</span>
                        </div>
                        <p class="mt-2">${global_procesando}</p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    $('#modalPleaseWait').modal('show');
}

function CloseModalPleaseWait() {
    $('#modalPleaseWait').modal('hide');
}

// Inicialización cuando el documento esté listo
$(document).ready(function() {
    // Toggle sidebar en móviles
    $('.paper-nav-toggle').click(function() {
        $('.main-sidebar').toggleClass('show');
    });

    // Cerrar sidebar al hacer click fuera en móviles
    $(document).click(function(e) {
        if ($(window).width() <= 768) {
            if (!$(e.target).closest('.main-sidebar, .paper-nav-toggle').length) {
                $('.main-sidebar').removeClass('show');
            }
        }
    });

    // Tooltips
    $('[data-toggle="tooltip"]').tooltip();

    // Manejo de tabs
    $('.nav-material .nav-link').click(function(e) {
        e.preventDefault();
        
        // Remover clase active de todos los tabs
        $('.nav-material .nav-link').removeClass('active');
        
        // Agregar clase active al tab clickeado
        $(this).addClass('active');
        
        // Ocultar todo el contenido de tabs
        $('.tab-content').hide();
        
        // Mostrar el contenido del tab seleccionado
        var tabName = $(this).data('tab');
        $('#tab-' + tabName).show();
    });

    // Inicializar el primer tab como activo
    $('.tab-content').hide();
    $('#tab-clientes').show();
});

// Funciones para el manejo de formularios
function resetForm(formId) {
    document.getElementById(formId).reset();
}

function validateForm(formId) {
    var form = document.getElementById(formId);
    return form.checkValidity();
}

// Funciones para notificaciones
function showNotification(type, title, message) {
    var alertClass = 'alert-' + type;
    var notification = `
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            <strong>${title}</strong> ${message}
            <button type="button" class="close" data-dismiss="alert" aria-label="Cerrar">
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    `;
    
    // Agregar la notificación al contenedor
    var container = document.querySelector('.container-fluid');
    if (container) {
        container.insertAdjacentHTML('afterbegin', notification);
        
        // Auto-ocultar después de 5 segundos
        setTimeout(function() {
            $('.alert').fadeOut();
        }, 5000);
    }
}

// Función para formatear números
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Función para formatear fechas
function formatDate(date) {
    if (!(date instanceof Date)) {
        date = new Date(date);
    }
    
    var day = date.getDate().toString().padStart(2, '0');
    var month = (date.getMonth() + 1).toString().padStart(2, '0');
    var year = date.getFullYear();
    
    return `${day}/${month}/${year}`;
}

// Exportar funciones globales
window.SKF = {
    showNotification: showNotification,
    formatNumber: formatNumber,
    formatDate: formatDate,
    resetForm: resetForm,
    validateForm: validateForm,
    OpenModalPleaseWait: OpenModalPleaseWait,
    CloseModalPleaseWait: CloseModalPleaseWait
};