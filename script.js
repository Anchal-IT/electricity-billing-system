// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // ---------- LOGIN FUNCTIONALITY ----------
    const loginForm = document.getElementById('loginForm');
    const loginPage = document.getElementById('loginPage');
    const dashboard = document.getElementById('dashboard');
    const errorMsg = document.getElementById('errorMessage');
    const logoutBtn = document.getElementById('logoutBtn');
    const userNameSpan = document.getElementById('userNameDisplay');
    const userInitials = document.getElementById('userInitials');
    let currentUser = '';
    
    // Set default dates
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('readingDate').value = today;
    document.getElementById('billingMonth').value = '2026-01';
    document.getElementById('dueDate').value = '2026-02-15';
    document.getElementById('reportFrom').value = '2026-01-01';
    document.getElementById('reportTo').value = '2026-01-31';

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if ((username === 'Manju' && password === 'Manju123') || 
            (username === 'Anchal' && password === 'Anchal123') ||
            (username === 'Aditi' && password === 'Aditi123')) {
            
            userNameSpan.textContent = username;
            userInitials.textContent = username.charAt(0);
            currentUser = username;
            
            loginPage.classList.add('hidden');
            dashboard.classList.remove('hidden');
            errorMsg.classList.add('hidden');
            
            loadDashboardData(currentUser);
            initializeAllFeatures();
            initializeCharts();
        } else {
            errorMsg.textContent = 'Invalid username or password';
            errorMsg.classList.remove('hidden');
        }
    });

    logoutBtn.addEventListener('click', function() {
        dashboard.classList.add('hidden');
        loginPage.classList.remove('hidden');
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        errorMsg.classList.add('hidden');
        currentUser = '';
    });

    // ---------- TAB NAVIGATION ----------
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const tabId = this.getAttribute('data-tab');

            tabLinks.forEach(lnk => {
                lnk.classList.remove('bg-blue-500', 'text-white');
                lnk.classList.add('text-gray-600', 'hover:bg-gray-100');
            });

            this.classList.remove('text-gray-600', 'hover:bg-gray-100');
            this.classList.add('bg-blue-500', 'text-white');

            tabContents.forEach(section => section.classList.add('hidden'));
            document.getElementById(tabId + 'Section').classList.remove('hidden');
            
            // Refresh data when switching tabs
            if (tabId === 'customers') loadCustomers();
            if (tabId === 'meters') loadMeterReadings();
            if (tabId === 'billing') loadBills();
            if (tabId === 'reports') generateReport();
        });
    });

    // ---------- INITIALIZE ALL FEATURES ----------
    function initializeAllFeatures() {
        // Customer features
        const customerSearch = document.getElementById('customerSearch');
        const customerFilter = document.getElementById('customerFilter');
        const customerSort = document.getElementById('customerSort');
        
        if (customerSearch) {
            customerSearch.addEventListener('input', filterCustomers);
            customerFilter.addEventListener('change', filterCustomers);
            customerSort.addEventListener('change', filterCustomers);
        }

        document.getElementById('addCustomerBtn').addEventListener('click', showAddCustomerModal);

        // Meter reading features
        document.getElementById('addReadingBtn').addEventListener('click', toggleReadingForm);
        document.getElementById('saveReading').addEventListener('click', saveMeterReading);
        document.getElementById('cancelReading').addEventListener('click', () => {
            document.getElementById('readingForm').classList.add('hidden');
        });

        // Bill generation features
        document.getElementById('generateBillsBtn').addEventListener('click', generateBillsForMonth);
        
        // Report features
        document.getElementById('generateReport').addEventListener('click', generateReport);
        
        // Populate customer dropdown for meter reading
        populateCustomerDropdown();
    }

    // ---------- DASHBOARD FUNCTIONS ----------
    function initializeCharts() {
        // Consumption Chart
        const ctx1 = document.getElementById('consumptionChart').getContext('2d');
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: mockData.monthlyConsumption.map(d => d.month),
                datasets: [{
                    label: 'Consumption (kWh)',
                    data: mockData.monthlyConsumption.map(d => d.consumption),
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });

        // Revenue Chart
        const ctx2 = document.getElementById('revenueChart').getContext('2d');
        new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: mockData.monthlyRevenue.map(d => d.month),
                datasets: [{
                    label: 'Revenue ($)',
                    data: mockData.monthlyRevenue.map(d => d.revenue),
                    backgroundColor: 'rgba(34, 197, 94, 0.8)',
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    function loadDashboardData(username) {
        // Update stats
        document.getElementById('totalCustomers').textContent = mockData.stats.totalCustomers;
        document.getElementById('activeMeters').textContent = mockData.stats.activeMeters;
        document.getElementById('pendingBills').textContent = mockData.stats.pendingBills;
        document.getElementById('monthlyRevenue').textContent = `$${mockData.stats.monthlyRevenue.toLocaleString()}`;

        // Load recent bills
        const recentBills = mockData.bills.slice(0, 5);
        const tbody = document.getElementById('recentBillsTable');
        tbody.innerHTML = '';
        
        recentBills.forEach(bill => {
            const statusClass = {
                'Paid': 'bg-green-100 text-green-600',
                'Pending': 'bg-yellow-100 text-yellow-600',
                'Overdue': 'bg-red-100 text-red-600'
            }[bill.status] || 'bg-gray-100 text-gray-600';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4">${bill.billNo}</td>
                <td class="px-6 py-4">${bill.customerName}</td>
                <td class="px-6 py-4">$${bill.totalAmount}</td>
                <td class="px-6 py-4">${bill.dueDate}</td>
                <td class="px-6 py-4">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClass}">
                        ${bill.status}
                    </span>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // ---------- CUSTOMER FUNCTIONS ----------
    let currentPage = 1;
    const customersPerPage = 12;

    function loadCustomers() {
        const container = document.getElementById('customerCards');
        if (!container) return;
        
        filterCustomers();
    }

    function filterCustomers() {
        const searchTerm = document.getElementById('customerSearch').value.toLowerCase();
        const filterValue = document.getElementById('customerFilter').value;
        const sortValue = document.getElementById('customerSort').value;
        
        let filtered = mockData.customers.filter(customer => {
            const matchesSearch = customer.name.toLowerCase().includes(searchTerm) || 
                                 customer.accountNo.toLowerCase().includes(searchTerm) ||
                                 customer.phone.includes(searchTerm);
            const matchesFilter = filterValue === 'all' || customer.status === filterValue;
            return matchesSearch && matchesFilter;
        });

        // Sort
        filtered.sort((a, b) => {
            if (sortValue === 'name') return a.name.localeCompare(b.name);
            if (sortValue === 'account') return a.accountNo.localeCompare(b.accountNo);
            if (sortValue === 'consumption') return b.averageConsumption - a.averageConsumption;
            return 0;
        });

        // Pagination
        const totalPages = Math.ceil(filtered.length / customersPerPage);
        const start = (currentPage - 1) * customersPerPage;
        const paginatedCustomers = filtered.slice(start, start + customersPerPage);

        displayCustomers(paginatedCustomers);
        displayPagination(totalPages);
    }

    function displayCustomers(customers) {
        const container = document.getElementById('customerCards');
        container.innerHTML = '';

        customers.forEach(customer => {
            const statusColor = {
                'active': 'bg-green-100 text-green-600',
                'inactive': 'bg-yellow-100 text-yellow-600',
                'disconnected': 'bg-red-100 text-red-600'
            }[customer.status] || 'bg-gray-100 text-gray-600';

            const statusIcon = {
                'active': 'fa-circle-check',
                'inactive': 'fa-circle-pause',
                'disconnected': 'fa-circle-xmark'
            }[customer.status] || 'fa-circle';

            const card = document.createElement('div');
            card.className = 'bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden';
            card.innerHTML = `
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h3 class="font-bold text-gray-900 text-lg">${customer.name}</h3>
                            <p class="text-sm text-gray-600">${customer.accountNo}</p>
                        </div>
                        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusColor}">
                            <i class="fas ${statusIcon} mr-1"></i> ${customer.status}
                        </span>
                    </div>
                    <div class="space-y-2 text-sm">
                        <p><i class="fas fa-phone text-gray-400 w-5"></i> ${customer.phone}</p>
                        <p><i class="fas fa-envelope text-gray-400 w-5"></i> ${customer.email}</p>
                        <p><i class="fas fa-location-dot text-gray-400 w-5"></i> ${customer.address.substring(0, 30)}...</p>
                        <p><i class="fas fa-bolt text-gray-400 w-5"></i> ${customer.averageConsumption} kWh/month</p>
                        <p><i class="fas fa-tag text-gray-400 w-5"></i> ${customer.connectionType}</p>
                    </div>
                    <div class="mt-4 pt-4 border-t border-gray-100 flex space-x-2">
                        <button class="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg text-sm hover:bg-blue-100 transition-colors view-customer" data-id="${customer.id}">
                            <i class="fas fa-eye mr-1"></i> View
                        </button>
                        <button class="flex-1 bg-gray-50 text-gray-600 px-3 py-2 rounded-lg text-sm hover:bg-gray-100 transition-colors edit-customer" data-id="${customer.id}">
                            <i class="fas fa-edit mr-1"></i> Edit
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });

        // Add event listeners to view/edit buttons
        document.querySelectorAll('.view-customer').forEach(btn => {
            btn.addEventListener('click', (e) => viewCustomer(e.target.dataset.id));
        });
        document.querySelectorAll('.edit-customer').forEach(btn => {
            btn.addEventListener('click', (e) => editCustomer(e.target.dataset.id));
        });
    }

    function displayPagination(totalPages) {
        const container = document.getElementById('customerPagination');
        container.innerHTML = '';

        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.className = `px-3 py-1 rounded-lg ${i === currentPage ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`;
            btn.textContent = i;
            btn.addEventListener('click', () => {
                currentPage = i;
                filterCustomers();
            });
            container.appendChild(btn);
        }
    }

    function showAddCustomerModal() {
        alert('Add Customer form would open here. In a production app, this would open a modal with fields for name, address, phone, connection type, etc.');
    }

    function viewCustomer(id) {
        const customer = mockData.customers.find(c => c.id === parseInt(id));
        if (customer) {
            alert(`Customer Details:\n\nName: ${customer.name}\nAccount: ${customer.accountNo}\nPhone: ${customer.phone}\nEmail: ${customer.email}\nAddress: ${customer.address}\nConnection: ${customer.connectionType}\nStatus: ${customer.status}`);
        }
    }

    function editCustomer(id) {
        alert(`Edit customer with ID: ${id}`);
    }

    // ---------- METER READING FUNCTIONS ----------
    function populateCustomerDropdown() {
        const select = document.getElementById('readingCustomer');
        select.innerHTML = '<option value="">Select Customer</option>';
        
        mockData.customers.forEach(customer => {
            if (customer.status === 'active') {
                const option = document.createElement('option');
                option.value = customer.id;
                option.textContent = `${customer.name} - ${customer.meterNo}`;
                select.appendChild(option);
            }
        });

        select.addEventListener('change', function() {
            const customer = mockData.customers.find(c => c.id === parseInt(this.value));
            if (customer) {
                document.getElementById('meterNumber').value = customer.meterNo;
                document.getElementById('prevReading').value = customer.lastReading || 0;
            }
        });
    }

    function toggleReadingForm() {
        const form = document.getElementById('readingForm');
        form.classList.toggle('hidden');
        if (!form.classList.contains('hidden')) {
            document.getElementById('currentReading').value = '';
            document.getElementById('readingDate').value = new Date().toISOString().split('T')[0];
        }
    }

    function saveMeterReading() {
        const customerId = document.getElementById('readingCustomer').value;
        const currentReading = parseFloat(document.getElementById('currentReading').value);
        const readingDate = document.getElementById('readingDate').value;

        if (!customerId) {
            alert('Please select a customer');
            return;
        }
        if (!currentReading || currentReading <= 0) {
            alert('Please enter a valid current reading');
            return;
        }

        const customer = mockData.customers.find(c => c.id === parseInt(customerId));
        const previousReading = parseFloat(document.getElementById('prevReading').value);
        const consumption = currentReading - previousReading;

        const newReading = {
            id: mockData.meterReadings.length + 1,
            readingDate: readingDate,
            customerId: customer.id,
            customerName: customer.name,
            meterNo: customer.meterNo,
            previousReading: previousReading,
            currentReading: currentReading,
            consumption: consumption,
            readingStatus: 'Verified',
            readerId: 'RD-001',
            remarks: ''
        };

        mockData.meterReadings.unshift(newReading);
        
        // Update customer's last reading
        customer.lastReading = currentReading;

        alert('Meter reading saved successfully!');
        document.getElementById('readingForm').classList.add('hidden');
        loadMeterReadings();
    }

    function loadMeterReadings() {
        const tbody = document.getElementById('readingsTableBody');
        tbody.innerHTML = '';

        const recentReadings = mockData.meterReadings.slice(0, 20);

        recentReadings.forEach(reading => {
            const statusColor = {
                'Verified': 'bg-green-100 text-green-600',
                'Estimated': 'bg-yellow-100 text-yellow-600',
                'Pending Verification': 'bg-orange-100 text-orange-600'
            }[reading.readingStatus] || 'bg-gray-100 text-gray-600';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4">${reading.readingDate}</td>
                <td class="px-6 py-4">${reading.customerName}</td>
                <td class="px-6 py-4">${reading.meterNo}</td>
                <td class="px-6 py-4">${reading.previousReading}</td>
                <td class="px-6 py-4">${reading.currentReading}</td>
                <td class="px-6 py-4 font-semibold">${reading.consumption} kWh</td>
                <td class="px-6 py-4">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor}">
                        ${reading.readingStatus}
                    </span>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // ---------- BILL GENERATION FUNCTIONS ----------
    function loadBills() {
        const tbody = document.getElementById('billsTableBody');
        tbody.innerHTML = '';

        mockData.bills.slice(0, 30).forEach(bill => {
            const statusColor = {
                'Paid': 'bg-green-100 text-green-600',
                'Pending': 'bg-yellow-100 text-yellow-600',
                'Overdue': 'bg-red-100 text-red-600',
                'Partially Paid': 'bg-blue-100 text-blue-600'
            }[bill.status] || 'bg-gray-100 text-gray-600';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 font-mono text-sm">${bill.billNo}</td>
                <td class="px-6 py-4">${bill.customerName}</td>
                <td class="px-6 py-4">${bill.billMonth}</td>
                <td class="px-6 py-4">${bill.consumption} kWh</td>
                <td class="px-6 py-4 font-semibold">$${bill.totalAmount.toFixed(2)}</td>
                <td class="px-6 py-4">${bill.dueDate}</td>
                <td class="px-6 py-4">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor}">
                        ${bill.status}
                    </span>
                </td>
                <td class="px-6 py-4">
                    <button class="text-blue-600 hover:text-blue-800 mr-2 view-bill" data-bill="${bill.billNo}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="text-green-600 hover:text-green-800 print-bill" data-bill="${bill.billNo}">
                        <i class="fas fa-print"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    function generateBillsForMonth() {
        const billingMonth = document.getElementById('billingMonth').value;
        const dueDate = document.getElementById('dueDate').value;
        const ratePerUnit = parseFloat(document.getElementById('ratePerUnit').value);

        if (!billingMonth || !dueDate) {
            alert('Please select billing month and due date');
            return;
        }

        // Get customers with readings for this month
        const customersWithReadings = mockData.customers.filter(c => c.status === 'active');
        
        let billsGenerated = 0;
        customersWithReadings.forEach(customer => {
            // Check if bill already exists for this month
            const existingBill = mockData.bills.find(b => 
                b.customerId === customer.id && b.billMonth === billingMonth
            );
            
            if (!existingBill) {
                const consumption = customer.averageConsumption * (0.9 + Math.random() * 0.2);
                const energyCharge = consumption * ratePerUnit;
                const fixedCharge = customer.connectionType === 'Residential' ? 100 : 
                                   customer.connectionType === 'Commercial' ? 300 : 1000;
                const tax = energyCharge * 0.05;
                const totalAmount = energyCharge + fixedCharge + tax;

                const newBill = {
                    billNo: `BILL-${String(mockData.bills.length + 1).padStart(6, '0')}`,
                    customerId: customer.id,
                    customerName: customer.name,
                    accountNo: customer.accountNo,
                    meterNo: customer.meterNo,
                    billMonth: billingMonth,
                    issueDate: `${billingMonth}-01`,
                    dueDate: dueDate,
                    consumption: Math.round(consumption),
                    ratePerUnit: ratePerUnit,
                    energyCharge: Math.round(energyCharge * 100) / 100,
                    fixedCharge: fixedCharge,
                    tax: Math.round(tax * 100) / 100,
                    totalAmount: Math.round(totalAmount * 100) / 100,
                    status: 'Pending',
                    paidDate: null,
                    paidAmount: 0,
                    paymentMode: null
                };
                
                mockData.bills.unshift(newBill);
                billsGenerated++;
            }
        });

        alert(`${billsGenerated} bills generated successfully for ${billingMonth}`);
        loadBills();
    }

    // ---------- REPORT FUNCTIONS ----------
    function generateReport() {
        const reportType = document.getElementById('reportType').value;
        const fromDate = document.getElementById('reportFrom').value;
        const toDate = document.getElementById('reportTo').value;

        // Update summary cards based on report type
        document.getElementById('reportTotalRevenue').textContent = '$45,678';
        document.getElementById('reportTotalConsumption').textContent = '384,567 kWh';
        document.getElementById('reportCollectionRate').textContent = '94.5%';
        document.getElementById('reportOutstanding').textContent = '$24,567';

        // Update report table
        const tbody = document.getElementById('reportTableBody');
        tbody.innerHTML = '';

        // Sample report data
        const reportData = mockData.payments.slice(0, 15);
        reportData.forEach(payment => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4">${payment.paymentDate}</td>
                <td class="px-6 py-4">${payment.receiptNo}</td>
                <td class="px-6 py-4">${payment.customerName}</td>
                <td class="px-6 py-4">$${payment.amount}</td>
                <td class="px-6 py-4">$${payment.status === 'Success' ? payment.amount : 0}</td>
                <td class="px-6 py-4">$${payment.status === 'Success' ? 0 : payment.amount}</td>
            `;
            tbody.appendChild(row);
        });

        // Update charts based on report type
        updateReportCharts(reportType);
    }

    function updateReportCharts(reportType) {
        // Revenue Chart
        const ctx1 = document.getElementById('reportRevenueChart').getContext('2d');
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Revenue ($)',
                    data: [11234, 13456, 9876, 15678],
                    borderColor: 'rgb(59, 130, 246)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // Consumption by Category Chart
        const ctx2 = document.getElementById('reportConsumptionChart').getContext('2d');
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Residential', 'Commercial', 'Industrial', 'Agricultural'],
                datasets: [{
                    data: [45, 25, 20, 10],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(249, 115, 22, 0.8)',
                        'rgba(168, 85, 247, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // Initialize everything
    loadCustomers();
    loadMeterReadings();
    loadBills();
});
