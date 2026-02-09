import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Plus, Search, Filter, ArrowUpDown, ChevronLeft, ChevronRight, Eye, X, UploadCloud, FileText } from 'lucide-react';
import { ReactNode, useState, FormEvent } from 'react';

// Enhanced Ticket Interface
interface Ticket {
    id: string;
    subject: string;
    category: string;
    priority: string;
    status: string;
    created_at: string;
    updated_at: string;
    requester: string;
}

// Badge Component
const Badge = ({ children, variant }: { children: ReactNode, variant: string }) => {
    const styles: any = {
        default: "bg-slate-100 text-slate-800",
        success: "bg-green-50 text-green-700 border border-green-200",
        warning: "bg-amber-50 text-amber-700 border border-amber-200",
        danger:  "bg-red-50 text-red-700 border border-red-200",
        info:    "bg-blue-50 text-blue-700 border border-blue-200",
    };
    return <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[variant] || styles.default}`}>{children}</span>;
};

export default function Index({ tickets: initialTickets }: { tickets: Ticket[] }) {
    // --- LOCAL STATE ---
    const [tickets, setTickets] = useState<Ticket[]>(initialTickets); // Allow adding new tickets locally
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [currentPage, setCurrentPage] = useState(1);
    const [isCreateModalOpen, setCreateModalOpen] = useState(false);

    // --- FORM STATE ---
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        subject: '',
        category: 'System',
        priority: 'Low',
        description: '',
        attachment: null as File | null
    });
    const [errors, setErrors] = useState({
        subject: '',
        description: ''
    });

    const itemsPerPage = 5;

    // --- FILTER & SORT LOGIC ---
    const filteredTickets = tickets.filter(ticket => {
        const matchesSearch = ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
                              ticket.id.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const sortedTickets = [...filteredTickets].sort((a, b) => {
        return sortOrder === 'asc'
            ? new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
            : new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    const totalPages = Math.ceil(sortedTickets.length / itemsPerPage);
    const paginatedTickets = sortedTickets.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // --- FORM HANDLERS ---
    const validateForm = () => {
        let valid = true;
        let newErrors = { subject: '', description: '' };

        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject is required.';
            valid = false;
        }
        if (!formData.description.trim()) {
            newErrors.description = 'Description is required.';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        // SIMULATE NETWORK REQUEST
        setTimeout(() => {
            const newTicket: Ticket = {
                id: `TKT-${Math.floor(Math.random() * 1000) + 1000}`,
                subject: formData.subject,
                category: formData.category,
                priority: formData.priority,
                status: 'Open',
                created_at: new Date().toISOString().split('T')[0],
                updated_at: new Date().toISOString().split('T')[0],
                requester: 'Current User'
            };

            setTickets([newTicket, ...tickets]); // Add to top of list
            setIsSubmitting(false);
            setCreateModalOpen(false);
            setFormData({ subject: '', category: 'System', priority: 'Low', description: '', attachment: null }); // Reset form
        }, 1500);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Support Tickets" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Support Tickets</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage, track, and resolve customer support requests.</p>
                </div>
                <button
                    onClick={() => setCreateModalOpen(true)}
                    className="flex items-center px-4 py-2 bg-blue-900 text-white rounded-lg text-sm font-medium hover:bg-blue-800 shadow-sm transition-all"
                >
                    <Plus size={16} className="mr-2" /> Create Ticket
                </button>
            </div>

            {/* FILTERS & SEARCH */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by ID or Subject..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex gap-3 w-full md:w-auto">
                    <div className="flex items-center border border-gray-200 rounded-lg px-3 bg-white">
                        <Filter size={14} className="text-gray-500 mr-2" />
                        <select
                            className="text-sm border-none focus:ring-0 text-slate-700 py-2 bg-transparent"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* DATA TABLE */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-gray-50/50 text-xs uppercase text-slate-500 font-semibold border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">Subject</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Priority</th>
                                <th className="px-6 py-4">Status</th>
                                <th
                                    className="px-6 py-4 cursor-pointer hover:bg-gray-100 transition-colors flex items-center gap-1"
                                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                                >
                                    Created <ArrowUpDown size={12} />
                                </th>
                                <th className="px-6 py-4">Last Updated</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {paginatedTickets.length > 0 ? (
                                paginatedTickets.map((ticket) => (
                                    <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-mono font-medium text-slate-900">{ticket.id}</td>
                                        <td className="px-6 py-4 font-medium text-slate-800">{ticket.subject}</td>
                                        <td className="px-6 py-4 text-slate-500">{ticket.category}</td>
                                        <td className="px-6 py-4">
                                            <span className={`font-semibold ${
                                                ticket.priority === 'Urgent' ? 'text-red-600' :
                                                ticket.priority === 'High' ? 'text-orange-600' :
                                                'text-slate-600'
                                            }`}>
                                                {ticket.priority}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant={ticket.status === 'Open' ? 'info' : ticket.status === 'Resolved' ? 'success' : ticket.status === 'In Progress' ? 'warning' : 'default'}>
                                                {ticket.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">{ticket.created_at}</td>
                                        <td className="px-6 py-4 text-slate-400">{ticket.updated_at}</td>
                                        <td className="px-6 py-4 text-right">
                                            <Link href={route('tickets.show', ticket.id)} className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                                <Eye size={18} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                                        No tickets found matching your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- CREATE TICKET MODAL --- */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-all">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                        {/* Modal Header */}
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <h3 className="font-bold text-lg text-slate-900">Create New Ticket</h3>
                            <button
                                onClick={() => setCreateModalOpen(false)}
                                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            {/* Subject */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Subject <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    className={`w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${errors.subject ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}
                                    placeholder="Brief summary of the issue..."
                                    value={formData.subject}
                                    onChange={(e) => {
                                        setFormData({...formData, subject: e.target.value});
                                        if(errors.subject) setErrors({...errors, subject: ''});
                                    }}
                                />
                                {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                            </div>

                            {/* Category & Priority Row */}
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
                                    <select
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                                        value={formData.category}
                                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                                    >
                                        <option>System</option>
                                        <option>Delivery</option>
                                        <option>Inventory</option>
                                        <option>Driver</option>
                                        <option>Billing</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Priority</label>
                                    <select
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                                        value={formData.priority}
                                        onChange={(e) => setFormData({...formData, priority: e.target.value})}
                                    >
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                        <option>Urgent</option>
                                    </select>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description <span className="text-red-500">*</span></label>
                                <textarea
                                    rows={4}
                                    className={`w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none ${errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                                    placeholder="Please provide detailed information about the issue..."
                                    value={formData.description}
                                    onChange={(e) => {
                                        setFormData({...formData, description: e.target.value});
                                        if(errors.description) setErrors({...errors, description: ''});
                                    }}
                                ></textarea>
                                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
                            </div>

                            {/* File Upload (UI Only) */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Attachment (Optional)</label>
                                <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                                    <input
                                        type="file"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={(e) => setFormData({...formData, attachment: e.target.files ? e.target.files[0] : null})}
                                    />
                                    {formData.attachment ? (
                                        <div className="flex items-center text-blue-600">
                                            <FileText size={20} className="mr-2" />
                                            <span className="text-sm font-medium">{formData.attachment.name}</span>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="bg-blue-50 p-2 rounded-full mb-2">
                                                <UploadCloud size={20} className="text-blue-600" />
                                            </div>
                                            <p className="text-sm text-slate-600 font-medium">Click to upload or drag and drop</p>
                                            <p className="text-xs text-slate-400 mt-1">SVG, PNG, JPG or PDF (max. 2MB)</p>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-2 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setCreateModalOpen(false)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-gray-50 transition-colors"
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-4 py-2 bg-blue-900 text-white rounded-lg text-sm font-medium hover:bg-blue-800 shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></span>
                                            Submitting...
                                        </>
                                    ) : (
                                        'Submit Ticket'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
