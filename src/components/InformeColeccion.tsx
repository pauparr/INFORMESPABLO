import MaterialTable from '@material-table/core';
import { ExportCsv, ExportPdf } from '@material-table/exporters';
import { Paper, Typography } from '@mui/material';

interface ItemType {
    id?: number;
    nombre: string;
    marca: string;
    tipo: string;
    precio: number;
}

interface InformeColeccionProps {
    data: ItemType[];
}

export default function InformeColeccion({ data }: InformeColeccionProps) {
    // Calculate total price
    const totalPrice = data.reduce((sum, item) => sum + item.precio, 0);

    return (
        <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 3, textAlign: 'center', fontWeight: 'bold' }}>
                Informe de Colección
            </Typography>

            <MaterialTable
                title=""
                data={data}
                columns={[
                    {
                        title: 'Nombre',
                        field: 'nombre',
                        filtering: false
                    },
                    {
                        title: 'Marca',
                        field: 'marca',
                        filtering: true,
                        filterPlaceholder: 'Filtrar por marca'
                    },
                    {
                        title: 'Tipo',
                        field: 'tipo',
                        filtering: true,
                        filterPlaceholder: 'Filtrar por tipo'
                    },
                    {
                        title: 'Precio (€)',
                        field: 'precio',
                        filtering: false,
                        type: 'numeric',
                        render: (rowData) => `${rowData.precio} €`
                    },
                ]}
                options={{
                    exportMenu: [
                        {
                            label: 'Exportar PDF',
                            exportFunc: (cols, datas) => ExportPdf(cols, datas, 'Informe_Coleccion')
                        },
                        {
                            label: 'Exportar CSV',
                            exportFunc: (cols, datas) => ExportCsv(cols, datas, 'Informe_Coleccion')
                        }
                    ],
                    columnsButton: true,
                    filtering: true,
                    draggable: true,
                    pageSize: 10,
                    pageSizeOptions: [5, 10, 20, 50],
                    headerStyle: {
                        backgroundColor: '#1976d2',
                        color: '#FFF',
                        fontWeight: 'bold',
                        fontSize: '16px'
                    },
                    rowStyle: {
                        fontSize: '14px'
                    },
                    searchFieldStyle: {
                        fontSize: '14px'
                    }
                }}
                localization={{
                    toolbar: {
                        searchPlaceholder: 'Buscar',
                        searchTooltip: 'Buscar',
                        exportTitle: 'Exportar',
                        exportAriaLabel: 'Exportar',
                        exportName: 'Exportar como',
                        showColumnsTitle: 'Mostrar columnas',
                        showColumnsAriaLabel: 'Mostrar columnas',
                    },
                    header: {
                        actions: 'Acciones'
                    },
                    body: {
                        emptyDataSourceMessage: 'No hay registros para mostrar',
                        filterRow: {
                            filterTooltip: 'Filtrar'
                        }
                    },
                    pagination: {
                        labelDisplayedRows: '{from}-{to} de {count}',
                        labelRowsSelect: 'filas',
                        labelRowsPerPage: 'Filas por página:',
                        firstAriaLabel: 'Primera página',
                        firstTooltip: 'Primera página',
                        previousAriaLabel: 'Página anterior',
                        previousTooltip: 'Página anterior',
                        nextAriaLabel: 'Página siguiente',
                        nextTooltip: 'Página siguiente',
                        lastAriaLabel: 'Última página',
                        lastTooltip: 'Última página'
                    }
                }}
            />

            <Paper
                elevation={2}
                sx={{
                    mt: 3,
                    p: 2,
                    backgroundColor: '#1976d2',
                    color: 'white',
                    textAlign: 'center'
                }}
            >
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    PRECIO TOTAL DE LA COLECCIÓN: {totalPrice.toFixed(2)} €
                </Typography>
            </Paper>
        </Paper>
    );
}
