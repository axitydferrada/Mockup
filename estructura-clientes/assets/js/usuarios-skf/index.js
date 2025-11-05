// SKF Smart Distributor - Administrar Lista de Usuarios SKF
var Tabla;
var ajax_administrador_data = ""; // URL del endpoint de datos
var ajax_delete = ""; // URL del endpoint de eliminación

jQuery(document).ready(function() {
    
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
    $('#tab-listado').show();
    
    if (jQuery.fn.DataTable.isDataTable('#Tabla')) {
        jQuery('#Tabla').DataTable().destroy();
    }
    
    Tabla = jQuery('#Tabla').DataTable({
        responsive: {
            details: {
                display: $.fn.dataTable.Responsive.display.childRowImmediate,
                type: ''
            }
        },
        processing: true,
        serverSide: false,
        data: [
            {
                "nombres": "Carlos Eduardo",
                "apellidos": "González Martínez",
                "correo": "carlos.gonzalez@skf.com",
                "telefono": "+56 2 2345 6789",
                "paises": "Chile, Perú",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger delete_item" data-id="1" title="Eliminar"><i class="fas fa-trash"></i></button>'
            },
            {
                "nombres": "Ana María",
                "apellidos": "López Silva",
                "correo": "ana.lopez@skf.com",
                "telefono": "+51 1 234 5678",
                "paises": "Perú, Bolivia",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger delete_item" data-id="2" title="Eliminar"><i class="fas fa-trash"></i></button>'
            },
            {
                "nombres": "Roberto",
                "apellidos": "Mendoza Torres",
                "correo": "roberto.mendoza@skf.com",
                "telefono": "+57 1 345 6789",
                "paises": "Colombia, Ecuador",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger delete_item" data-id="3" title="Eliminar"><i class="fas fa-trash"></i></button>'
            }
        ],
        columns: [{
                data: "nombres"
            }, {
                data: "apellidos"
            }, {
                data: "correo"
            }, {
                data: "telefono"
            }, {
                data: "paises"
            }, {
                data: "action"
            }],
        columnDefs: [{
            width: 150,
            targets: 0
        }, {
            width: 150,
            targets: 1
        }, {
            width: 200,
            targets: 2
        }, {
            width: 150,
            targets: 3
        }, {
            width: 150,
            targets: 4
        }, {
            width: 120,
            targets: 5,
            className: "noVis",
            orderable: false
        }],
        order: [
            [0, 'asc']
        ],
        dom: "<'row'<'col-md-3'l><'col-md-9 text-right'fB>>" +
            "<'row'<'col-md-12't>><'row'<'col-md-12'i>>pr",
        buttons: [{
                extend: 'excel',
                titleAttr: 'Excel',
                className: 'btn btn-primary', 
                text: setIconTextExcel(),
                exportOptions: {
                    columns: function(index) { 
                        return ColumnVisible(Tabla.init().columnDefs[index]);
                    }
                }
            },
            {
                extend: 'pdfHtml5',
                orientation: 'landscape',
                pageSize: 'LEGAL',
                titleAttr: 'PDF',
                className: 'btn btn-primary', 
                text: setIconTextPdf(),
                exportOptions: {
                    columns: function(index) { 
                        return ColumnVisible(Tabla.init().columnDefs[index]);
                    }
                }
            }
        ],
        language: language_datatable,
        lengthChange: true,
        searching: true,
        paging: true,
        preDrawCallback: function() {
            if (!this.data("Load")) {
                this.api().buttons().container().append(jQuery("#TablaButoons").children());
                ButtonsFormat(this);
                this.data("Load", true);
            }
        }, 
        initComplete: function(settings, json) {
            // Manejar clicks de eliminación
            jQuery(".delete_item").click(function(e) {
                e.preventDefault();
                var Item = jQuery(this);
                var Id = Item.attr('data-id');
                
                Swal.fire({
                    title: '¿Está seguro?',
                    text: "¿Desea eliminar este usuario SKF?",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Sí, eliminar',
                    cancelButtonText: 'Cancelar'
                }).then(function(result) {
                    if (result.isConfirmed) {
                        OpenModalPleaseWait();
                        
                        // Simular eliminación (en el proyecto real sería AJAX)
                        setTimeout(function() {
                            // Remover la fila de la tabla
                            Tabla.row(Item.parents('tr')).remove().draw();
                            CloseModalPleaseWait();
                            Swal.fire('Éxito', 'Usuario SKF eliminado correctamente', 'success');
                        }, 1000);
                    }
                });
            });
        }
    });
    
    SelectAllDataTable(Tabla);
    
    // Funcionalidad del modal de clientes
    var clientesSeleccionados = [];
    
    // Seleccionar/deseleccionar todos
    $('#selectAll').change(function() {
        $('.cliente-check').prop('checked', this.checked);
    });
    
    // Confirmar selección
    $('#confirmarSeleccion').click(function() {
        clientesSeleccionados = [];
        $('.cliente-check:checked').each(function() {
            clientesSeleccionados.push({
                id: $(this).data('id'),
                nombre: $(this).data('nombre')
            });
        });
        
        var cantidad = clientesSeleccionados.length;
        $('#clientesAsignados').val(cantidad + ' cliente' + (cantidad !== 1 ? 's' : '') + ' seleccionado' + (cantidad !== 1 ? 's' : ''));
        
        $('#modalClientes').modal('hide');
    });
    
    // Filtros del modal
    $('#filtroNombre').on('keyup', function() {
        var valor = $(this).val().toLowerCase();
        $('#tablaModalClientes tbody tr').filter(function() {
            $(this).toggle($(this).find('td:nth-child(2)').text().toLowerCase().indexOf(valor) > -1);
        });
    });
    
    $('#filtroPais, #filtroTipo').on('change', function() {
        var filtroPais = $('#filtroPais').val();
        var filtroTipo = $('#filtroTipo').val();
        
        $('#tablaModalClientes tbody tr').each(function() {
            var pais = $(this).find('td:nth-child(3)').text();
            var tipo = $(this).find('td:nth-child(4)').text();
            
            var mostrar = true;
            if (filtroPais && pais !== filtroPais) mostrar = false;
            if (filtroTipo && tipo !== filtroTipo) mostrar = false;
            
            $(this).toggle(mostrar);
        });
    });
});