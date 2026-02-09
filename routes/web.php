<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect('/tickets');
});

Route::middleware(['auth', 'verified'])->group(function () {

    // --- ADD THIS TO FIX THE ERROR ---
    Route::get('/dashboard', function () {
        return redirect('/tickets');
    })->name('dashboard');
    // ---------------------------------

// TICKETS
    Route::get('/tickets', function () {
        return Inertia::render('Tickets/Index', [
            'tickets' => [
                [
                    'id' => 'TKT-105',
                    'subject' => 'Cannot login to driver app',
                    'category' => 'System',
                    'priority' => 'High',
                    'status' => 'Open',
                    'created_at' => '2023-10-25',
                    'updated_at' => '2023-10-25',
                    'requester' => 'John Doe'
                ],
                [
                    'id' => 'TKT-104',
                    'subject' => 'Wrong delivery address on Order #992',
                    'category' => 'Delivery',
                    'priority' => 'Medium',
                    'status' => 'Resolved',
                    'created_at' => '2023-10-24',
                    'updated_at' => '2023-10-26',
                    'requester' => 'Jane Smith'
                ],
                [
                    'id' => 'TKT-103',
                    'subject' => 'Billing issue for Oct invoice',
                    'category' => 'Billing',
                    'priority' => 'Low',
                    'status' => 'In Progress',
                    'created_at' => '2023-10-22',
                    'updated_at' => '2023-10-23',
                    'requester' => 'Mike Ross'
                ],
                [
                    'id' => 'TKT-102',
                    'subject' => 'GPS Tracker not syncing',
                    'category' => 'Hardware',
                    'priority' => 'Urgent',
                    'status' => 'Open',
                    'created_at' => '2023-10-20',
                    'updated_at' => '2023-10-21',
                    'requester' => 'Sarah Connor'
                ],
                [
                    'id' => 'TKT-101',
                    'subject' => 'Feature request: Dark mode',
                    'category' => 'Other',
                    'priority' => 'Low',
                    'status' => 'Closed',
                    'created_at' => '2023-10-15',
                    'updated_at' => '2023-10-20',
                    'requester' => 'Tom Anderson'
                ],
                 [
                    'id' => 'TKT-100',
                    'subject' => 'Warehouse A Door Broken',
                    'category' => 'Facility',
                    'priority' => 'High',
                    'status' => 'Open',
                    'created_at' => '2023-10-10',
                    'updated_at' => '2023-10-11',
                    'requester' => 'Admin'
                ],
            ]
        ]);
    })->name('tickets.index');

    Route::get('/tickets/{id}', function ($id) {
        return Inertia::render('Tickets/Show', [
            'ticket' => [
                'id' => $id,
                'subject' => 'Cannot login to driver app',
                'priority' => 'High',
                'status' => 'Open',
                'description' => 'I keep getting error 500 when I try to login.',
                'messages' => [
                    ['id' => 1, 'role' => 'Client', 'message' => 'Help me please'],
                    ['id' => 2, 'role' => 'Admin', 'message' => 'Checking logs now...'],
                ]
            ]
        ]);
    })->name('tickets.show');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
