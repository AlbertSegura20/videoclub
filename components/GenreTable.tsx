export default function GenreTable() {
    return (
        <>
             <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">ID</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Descripcion</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        <tr className="hover:bg-gray-50">
                            <td className="px-4 py-2 text-sm">1</td>
                            <td className="px-4 py-2 text-sm">  Genero 1</td>
                            <td className="px-4 py-2 text-sm">
                                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                                    Activo
                                </span>
                            </td>
                        </tr>

                        <tr className="hover:bg-gray-50">
                            <td className="px-4 py-2 text-sm">2</td>
                            <td className="px-4 py-2 text-sm">Genero 2</td>
                            <td className="px-4 py-2 text-sm">
                                <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-700">
                                    Inactivo
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}