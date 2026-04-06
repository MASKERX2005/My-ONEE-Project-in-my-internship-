import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const NEEDS_LIST = [
    'Desktop',
    'Laptop',
    'Keyboard',
    'Mouse',
    'Fax',
    'Phone',
    'Dual Monitors',
    'Scanner'
];

export default function EmployeeModal({ isOpen, onClose, onSubmit, editingEmployee }) {
    const [formData, setFormData] = useState({
        NomPrénom: '',
        Matricule_affectataire: '',
        Entité: '',
        NS: '',
        Code_ONEE: '',
        Sous_famille: '',
        Marque: '',
        Modèle: '',
        Remarque: '',
        needs: []
    });

    useEffect(() => {
        if (editingEmployee) {
            setFormData({
                NomPrénom: editingEmployee.NomPrénom || '',
                Matricule_affectataire: editingEmployee.Matricule_affectataire || '',
                Entité: editingEmployee.Entité || '',
                NS: editingEmployee.NS || '',
                Code_ONEE: editingEmployee.Code_ONEE || '',
                Sous_famille: editingEmployee.Sous_famille || '',
                Marque: editingEmployee.Marque || '',
                Modèle: editingEmployee.Modèle || '',
                Remarque: editingEmployee.Remarque || '',
                needs: editingEmployee.needs || []
            });
        } else {
            setFormData({
                NomPrénom: '', Matricule_affectataire: '', Entité: '', NS: '', Code_ONEE: '',
                Sous_famille: '', Marque: '', Modèle: '', Remarque: '', needs: []
            });
        }
    }, [editingEmployee, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleNeedsChange = (need) => {
        setFormData(prev => {
            const isSelected = prev.needs.includes(need);
            return {
                ...prev,
                needs: isSelected ? prev.needs.filter(n => n !== need) : [...prev.needs, need]
            };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full p-1 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nom & Prénom *</label>
                            <input required type="text" name="NomPrénom" value={formData.NomPrénom} onChange={handleChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Matricule Affectataire *</label>
                            <input required type="text" name="Matricule_affectataire" value={formData.Matricule_affectataire} onChange={handleChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Entité *</label>
                            <input required type="text" name="Entité" value={formData.Entité} onChange={handleChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">NS</label>
                            <input type="text" name="NS" value={formData.NS} onChange={handleChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Code ONEE</label>
                            <input type="text" name="Code_ONEE" value={formData.Code_ONEE} onChange={handleChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Sous Famille</label>
                            <input type="text" name="Sous_famille" value={formData.Sous_famille} onChange={handleChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Marque</label>
                            <input type="text" name="Marque" value={formData.Marque} onChange={handleChange} className="form-input" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Modèle</label>
                            <input type="text" name="Modèle" value={formData.Modèle} onChange={handleChange} className="form-input" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Remarque</label>
                        <textarea name="Remarque" value={formData.Remarque} onChange={handleChange} rows="2" className="form-input"></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3 border-b pb-2">Equipment Needs</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {NEEDS_LIST.map(need => (
                                <label key={need} className="flex items-center space-x-2 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={formData.needs.includes(need)}
                                        onChange={() => handleNeedsChange(need)}
                                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                                    />
                                    <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{need}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
                        <button type="submit" className="btn-primary">
                            {editingEmployee ? 'Save Changes' : 'Add Employee'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
