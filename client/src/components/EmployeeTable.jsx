import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export default function EmployeeTable({ employees, onEdit, onDelete }) {

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text("Employees List", 14, 15);

        autoTable(doc, {
            startY: 20,
            head: [['ID', 'Name', 'Matricule', 'Entity', 'Equipment Needs']],
            body: employees.map(emp => [
                emp._id.substring(0, 8),
                emp.NomPrénom,
                emp.Matricule_affectataire,
                emp.Entité,
                emp.needs ? emp.needs.join(', ') : ''
            ]),
        });

        doc.save('employees_list.pdf');
    };

    const exportExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(employees.map(emp => ({
            ID: emp._id,
            Name: emp.NomPrénom,
            Matricule: emp.Matricule_affectataire,
            Entity: emp.Entité,
            NS: emp.NS,
            CodeONEE: emp.Code_ONEE,
            SousFamille: emp.Sous_famille,
            Marque: emp.Marque,
            Modele: emp.Modèle,
            Remarque: emp.Remarque,
            Needs: emp.needs ? emp.needs.join(', ') : '',
            IsNew: emp.isNewEmployee ? 'Yes' : 'No'
        })));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");
        XLSX.writeFile(workbook, "employees_list.xlsx");
    };

    const handlePrint = () => {
        window.print();
    };

    if (!employees || employees.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500 border border-gray-200">
                No employees found. Please add a new employee or ensure the database is seeded.
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">

            {/* Table Actions / Export */}
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between no-print">
                <h3 className="font-semibold text-gray-700">Employees Records</h3>
                <div className="flex gap-2">
                    <button onClick={exportPDF} className="btn-secondary text-sm">Download PDF</button>
                    <button onClick={exportExcel} className="btn-secondary text-sm">Export Excel</button>
                    <button onClick={handlePrint} className="btn-secondary text-sm">Print Table</button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th className="table-th">Name</th>
                            <th className="table-th">Matricule</th>
                            <th className="table-th">Entity</th>
                            <th className="table-th">Code ONEE</th>
                            <th className="table-th hidden md:table-cell">Brand / Model</th>
                            <th className="table-th">Equipment Needs</th>
                            <th className="table-th text-right no-print">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {employees.map((emp) => (
                            <tr
                                key={emp._id}
                                className={`hover:bg-gray-50 transition-colors ${emp.isNewEmployee ? 'new-employee-row' : ''}`}
                                title={emp.isNewEmployee ? "Newly Added Employee" : ""}
                            >
                                <td className="table-td font-medium text-gray-900 flex items-center gap-2">
                                    {emp.isNewEmployee && (
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 no-print" title="New Employee"></span>
                                    )}
                                    {emp.NomPrénom}
                                </td>
                                <td className="table-td">{emp.Matricule_affectataire}</td>
                                <td className="table-td">{emp.Entité}</td>
                                <td className="table-td text-gray-500">{emp.Code_ONEE}</td>
                                <td className="table-td hidden md:table-cell text-gray-500">
                                    {emp.Marque} {emp.Modèle && `- ${emp.Modèle}`}
                                </td>
                                <td className="table-td">
                                    <div className="flex flex-wrap gap-1">
                                        {emp.needs && emp.needs.map(need => (
                                            <span key={need} className="px-2 py-0.5 rounded text-xs bg-blue-100 text-blue-800 border border-blue-200">
                                                {need}
                                            </span>
                                        ))}
                                        {(!emp.needs || emp.needs.length === 0) && <span className="text-gray-400 italic text-xs">None</span>}
                                    </div>
                                </td>
                                <td className="table-td text-right no-print">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => onEdit(emp)}
                                            className="p-1 rounded text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                            title="Edit"
                                        >
                                            <Pencil size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(emp._id)}
                                            className="p-1 rounded text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
