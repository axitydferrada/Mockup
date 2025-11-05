// SKF Smart Distributor - Administrar Lista de Distribuidores
var Tabla;
var TablaClientes;
var ajax_distribuidor_data = ""; // URL del endpoint de datos
var ajax_delete = ""; // URL del endpoint de eliminación

jQuery(document).ready(function() {
    FilterNombres = jQuery('#FilterNombres');
    FilterCorreo = jQuery('#FilterCorreo');
    ButtonSearch = jQuery('#ButtonSearch');
    
    FilterEmpresa = jQuery('#FilterEmpresa');
    FilterEmailCorp = jQuery('#FilterEmailCorp');
    ButtonSearchClientes = jQuery('#ButtonSearchClientes');
    
    ButtonSearch.click(function() {
        if (Tabla) {
            Tabla.draw();
        }
    });
    
    ButtonSearchClientes.click(function() {
        if (TablaClientes) {
            TablaClientes.draw();
        }
    });
    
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
        serverSide: false, // Cambiado a false para usar datos estáticos
        data: [
            {
                "email": "juan.perez@tecavanzada.com",
                "nombre": "Juan Carlos",
                "apellidos": "Pérez González",
                "empresa": "Tecnología Avanzada S.A.",
                "tipo": "Distribuidor",
                "division": "-",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button>  <button class="btn btn-sm btn-danger delete_item" data-id="1" title="Eliminar"><i class="fas fa-trash"></i></button>'
            },
            {
                "email": "maria.rodriguez@indnorte.cl",
                "nombre": "María Elena",
                "apellidos": "Rodríguez Silva",
                "empresa": "Industrias del Norte Ltda.",
                "tipo": "End user",
                "division": "División Norte",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button>  <button class="btn btn-sm btn-danger delete_item" data-id="2" title="Eliminar"><i class="fas fa-trash"></i></button>'
            },
            {
                "email": "roberto.martinez@comsur.cl",
                "nombre": "Roberto",
                "apellidos": "Martínez López",
                "empresa": "Comercial Sur SpA",
                "tipo": "Distribuidor",
                "division": "-",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button>  <button class="btn btn-sm btn-danger delete_item" data-id="3" title="Eliminar"><i class="fas fa-trash"></i></button>'
            }
        ],
        columns: [{
                data: "email"
            }, {
                data: "nombre"
            }, {
                data: "apellidos"
            }, {
                data: "empresa"
            }, {
                data: "tipo"
            }, {
                data: "division"
            }, {
                data: "action"
            }],
        columnDefs: [{
            width: 200,
            targets: 0
        }, {
            width: 150,
            targets: 1
        }, {
            width: 150,
            targets: 2
        }, {
            width: 200,
            targets: 3
        }, {
            width: 120,
            targets: 4
        }, {
            width: 120,
            targets: 5
        }, {
            width: 120,
            targets: 6,
            className: "noVis",
            orderable: false
        }],
        order: [
            [0, 'desc']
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
                    text: "¿Desea eliminar este registro?",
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
                            Swal.fire('Éxito', 'Registro eliminado correctamente', 'success');
                        }, 1000);
                    }
                });
            });
            
            // Manejar filtros personalizados
            FilterNombres.on('keyup', function() {
                Tabla.columns(1).search(this.value).draw();
            });
            
            FilterCorreo.on('keyup', function() {
                Tabla.columns(0).search(this.value).draw();
            });
        }
    });
    
    SelectAllDataTable(Tabla);
    
    // Inicializar tabla de clientes
    initTablaClientes();
});

function initTablaClientes() {
    if (jQuery.fn.DataTable.isDataTable('#TablaClientes')) {
        jQuery('#TablaClientes').DataTable().destroy();
    }
    
    TablaClientes = jQuery('#TablaClientes').DataTable({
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
                "nombre": "Tecnología Avanzada S.A.",
                "tipo": "Distribuidor",
                "segmento": "Industrial",
                "csr": "Ana García",
                "ejecutivo": "Carlos Mendoza",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger delete_item" data-id="1" title="Eliminar"><i class="fas fa-trash"></i></button>'
            },
            {
                "nombre": "Industrias del Norte Ltda.",
                "tipo": "Cliente Final",
                "segmento": "Minería",
                "csr": "María López",
                "ejecutivo": "Roberto Silva",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger delete_item" data-id="2" title="Eliminar"><i class="fas fa-trash"></i></button>'
            },
            {
                "nombre": "Comercial Sur SpA",
                "tipo": "Distribuidor",
                "segmento": "Automotriz",
                "csr": "Pedro Rojas",
                "ejecutivo": "Laura Martínez",
                "action": '<button class="btn btn-sm btn-primary" title="Editar"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger delete_item" data-id="3" title="Eliminar"><i class="fas fa-trash"></i></button>'
            }
        ],
        columns: [{
                data: "nombre"
            }, {
                data: "tipo"
            }, {
                data: "segmento"
            }, {
                data: "csr"
            }, {
                data: "ejecutivo"
            }, {
                data: "action"
            }],
        columnDefs: [{
            width: 200,
            targets: 0
        }, {
            width: 120,
            targets: 1
        }, {
            width: 120,
            targets: 2
        }, {
            width: 180,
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
                        return ColumnVisible(TablaClientes.init().columnDefs[index]);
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
                        return ColumnVisible(TablaClientes.init().columnDefs[index]);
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
                this.api().buttons().container().append(jQuery("#TablaClientesButtons").children());
                ButtonsFormat(this);
                this.data("Load", true);
            }
        }, 
        initComplete: function(settings, json) {
            // Manejar clicks de eliminación en tabla de clientes
            jQuery(document).on('click', '#TablaClientes .delete_item', function(e) {
                e.preventDefault();
                var Item = jQuery(this);
                var Id = Item.attr('data-id');
                
                Swal.fire({
                    title: '¿Está seguro?',
                    text: "¿Desea eliminar este cliente?",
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
                            TablaClientes.row(Item.parents('tr')).remove().draw();
                            CloseModalPleaseWait();
                            Swal.fire('Éxito', 'Cliente eliminado correctamente', 'success');
                        }, 1000);
                    }
                });
            });
            
            // Manejar filtros personalizados para clientes
            FilterEmpresa.on('keyup', function() {
                TablaClientes.columns(0).search(this.value).draw();
            });
            
            FilterEmailCorp.on('keyup', function() {
                TablaClientes.columns(1).search(this.value).draw();
            });
        }
    });
    
    SelectAllDataTable(TablaClientes);
    
    // Manejo de sub-tabs
    $('.nav-tabs .nav-link').click(function(e) {
        e.preventDefault();
        
        // Remover clase active de todos los sub-tabs del mismo grupo
        $(this).closest('.nav-tabs').find('.nav-link').removeClass('active');
        
        // Agregar clase active al sub-tab clickeado
        $(this).addClass('active');
        
        // Ocultar todo el contenido de sub-tabs del mismo grupo
        $(this).closest('.card').find('.subtab-content').hide();
        
        // Mostrar el contenido del sub-tab seleccionado
        var subtabName = $(this).data('subtab');
        $('#subtab-' + subtabName).show();
    });
    

    
    // Crear nueva división
    $('#guardarDivision').click(function() {
        var nuevaDivision = $('#nuevaDivision').val().trim();
        if (nuevaDivision) {
            // Agregar nueva división al listado
            var divisionItem = '<li class="list-group-item d-flex justify-content-between align-items-center">' +
                nuevaDivision +
                '<button type="button" class="btn btn-sm btn-danger btn-remove-division">' +
                '<i class="fas fa-minus"></i>' +
                '</button>' +
                '</li>';
            $('#listaDivisiones').append(divisionItem);
            
            // Limpiar y cerrar modal
            $('#nuevaDivision').val('');
            $('#modalDivision').modal('hide');
            
            showNotification('success', 'Éxito', 'División agregada correctamente');
        }
    });
    
    // Quitar división del listado
    $(document).on('click', '.btn-remove-division', function() {
        var item = $(this).closest('li');
        Swal.fire({
            title: '¿Está seguro?',
            text: "¿Desea eliminar esta división?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then(function(result) {
            if (result.isConfirmed) {
                item.remove();
                Swal.fire('Eliminado', 'La división ha sido eliminada', 'success');
            }
        });
    });
    
    // Mostrar/ocultar campo División según tipo de cliente en usuarios
    $('#clienteSelect').change(function() {
        var selectedOption = $(this).find('option:selected');
        var tipoCliente = selectedOption.data('tipo');
        
        if (tipoCliente === 'End user') {
            $('#divisionUsuarioGroup').show();
        } else {
            $('#divisionUsuarioGroup').hide();
            $('#divisionUsuarioSelect').val('');
        }
    });
    
    // Mostrar/ocultar campo División en formulario de agregar cliente según tipo
    $('#tipoClienteSelect').change(function() {
        if ($(this).val() === 'End user') {
            $('#divisionGroup').show();
        } else {
            $('#divisionGroup').hide();
        }
    });
    
    // Inicializar estado de División al cargar
    $('#divisionGroup').hide();
}