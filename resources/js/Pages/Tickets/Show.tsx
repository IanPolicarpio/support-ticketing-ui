import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

export default function Show({ ticket }: { ticket: any }) {
    return (
        <AuthenticatedLayout>
            <Head title={`Ticket #${ticket.id}`} />

            <div className="mb-6">
                <Link href="/tickets" className="flex items-center text-sm text-slate-500 hover:text-slate-800">
                    <ArrowLeft size={16} className="mr-1" /> Back to Tickets
                </Link>
            </div>

            <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h1 className="text-xl font-bold text-slate-900">{ticket.subject}</h1>
                        <p className="mt-4 text-slate-700 leading-relaxed">{ticket.description}</p>
                    </div>

                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm h-[400px] flex flex-col">
                        <div className="flex-1 p-6 overflow-y-auto space-y-4">
                            {ticket.messages.map((msg: any) => (
                                <div key={msg.id} className={`flex ${msg.role === 'Admin' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`p-3 rounded-lg text-sm max-w-[80%] ${msg.role === 'Admin' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-slate-800'}`}>
                                        {msg.message}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t border-gray-100">
                            <input type="text" placeholder="Type a reply..." className="w-full border-gray-200 rounded-lg text-sm p-3 focus:ring-blue-500" />
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4">Details</h3>
                        <div className="text-sm space-y-3">
                            <div className="flex justify-between"><span className="text-slate-500">Status</span> <span className="font-medium">{ticket.status}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Priority</span> <span className="font-medium text-red-600">{ticket.priority}</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
