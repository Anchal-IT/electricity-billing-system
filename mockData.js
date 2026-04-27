const mockData = {
    customers: generateCustomers(150),
    meterReadings: generateMeterReadings(500),
    bills: generateBills(300),
    payments: generatePayments(250),
    
    // Dashboard stats
    stats: {
        totalCustomers: 150,
        activeMeters: 142,
        pendingBills: 28,
        monthlyRevenue: 45678,
        collectionRate: 94.5,
        outstandingAmount: 24567
    },
    
    // Chart data
    monthlyConsumption: [
        { month: 'Jan', consumption: 245678 },
        { month: 'Feb', consumption: 235678 },
        { month: 'Mar', consumption: 267890 },
        { month: 'Apr', consumption: 256789 },
        { month: 'May', consumption: 278901 },
        { month: 'Jun', consumption: 289012 },
        { month: 'Jul', consumption: 298765 },
        { month: 'Aug', consumption: 287654 },
        { month: 'Sep', consumption: 276543 },
        { month: 'Oct', consumption: 265432 },
        { month: 'Nov', consumption: 254321 },
        { month: 'Dec', consumption: 267890 }
    ],
    
    monthlyRevenue: [
        { month: 'Jan', revenue: 29481.36 },
        { month: 'Feb', revenue: 28281.36 },
        { month: 'Mar', revenue: 32146.80 },
        { month: 'Apr', revenue: 30814.68 },
        { month: 'May', revenue: 33468.12 },
        { month: 'Jun', revenue: 34681.44 },
        { month: 'Jul', revenue: 35851.80 },
        { month: 'Aug', revenue: 34518.48 },
        { month: 'Sep', revenue: 33185.16 },
        { month: 'Oct', revenue: 31851.84 },
        { month: 'Nov', revenue: 30518.52 },
        { month: 'Dec', revenue: 32146.80 }
    ],
    
    // Personal info for admins
    personalInfo: {
        Manju: {
            fullName: 'Manju Sharma',
            role: 'System Administrator',
            email: 'manju.admin@powerbill.com',
            phone: '+91 98765 43210',
            department: 'IT & Operations',
            employeeId: 'ADM-2026-001',
            joinDate: '2020-01-15',
            address: '123 Tech Park, Mumbai'
        },
        Anchal: {
            fullName: 'Anchal Singh',
            role: 'Billing Manager',
            email: 'anchal.billing@powerbill.com',
            phone: '+91 98765 43211',
            department: 'Revenue Management',
            employeeId: 'ADM-2026-002',
            joinDate: '2021-03-20',
            address: '456 Business Hub, Delhi'
        },
        Aditi: {
            fullName: 'Aditi Patel',
            role: 'Technical Lead',
            email: 'aditi.tech@powerbill.com',
            phone: '+91 98765 43212',
            department: 'Infrastructure',
            employeeId: 'ADM-2026-003',
            joinDate: '2019-11-10',
            address: '789 Innovation Center, Bangalore'
        }
    }
};

// Helper function to generate random customers
function generateCustomers(count) {
    const firstNames = ['Raj', 'Priya', 'Amit', 'Neha', 'Vikram', 'Pooja', 'Sunil', 'Anita', 'Rahul', 'Deepa',
                       'Sanjay', 'Meera', 'Alok', 'Kavita', 'Rakesh', 'Shweta', 'Manoj', 'Jyoti', 'Prakash', 'Rekha',
                       'Arun', 'Sangeeta', 'Vivek', 'Anjali', 'Naresh', 'Madhu', 'Dinesh', 'Geeta', 'Ashok', 'Sarita',
                       'Ravi', 'Kiran', 'Suresh', 'Lata', 'Gopal', 'Usha', 'Harish', 'Vandana', 'Mukesh', 'Shilpa',
                       'Nitin', 'Ritu', 'Jatin', 'Nidhi', 'Tarun', 'Divya', 'Karan', 'Simran', 'Rohit', 'Nikita'];
    
    const lastNames = ['Sharma', 'Verma', 'Singh', 'Kumar', 'Patel', 'Gupta', 'Jain', 'Malhotra', 'Reddy', 'Nair',
                       'Menon', 'Iyer', 'Desai', 'Joshi', 'Choudhary', 'Saxena', 'Trivedi', 'Bhatia', 'Kapoor', 'Khanna'];
    
    const streets = ['Main St', 'Park Ave', 'Oak Dr', 'Maple Ln', 'Cedar Rd', 'Pine St', 'Elm Blvd', 'Birch Way',
                     'Spruce Ct', 'Willow Ln', 'Magnolia Ave', 'Chestnut St', 'Hickory Dr', 'Ash Ln', 'Beechwood Rd'];
    
    const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Hyderabad', 'Jaipur', 'Lucknow'];
    
    const customers = [];
    
    for (let i = 0; i < count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const name = `${firstName} ${lastName}`;
        const accountNum = `EL-2026-${String(i + 1).padStart(6, '0')}`;
        const meterNum = `MTR-${String(Math.floor(10000 + Math.random() * 90000))}`;
        const street = streets[Math.floor(Math.random() * streets.length)];
        const city = cities[Math.floor(Math.random() * cities.length)];
        const pincode = Math.floor(100000 + Math.random() * 900000);
        const statuses = ['active', 'active', 'active', 'inactive', 'disconnected']; // Weighted towards active
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const connectionTypes = ['Residential', 'Commercial', 'Industrial', 'Agricultural'];
        const connectionType = connectionTypes[Math.floor(Math.random() * connectionTypes.length)];
        
        // Generate consumption based on connection type
        let baseConsumption;
        if (connectionType === 'Residential') baseConsumption = 300 + Math.random() * 400;
        else if (connectionType === 'Commercial') baseConsumption = 800 + Math.random() * 700;
        else if (connectionType === 'Industrial') baseConsumption = 2000 + Math.random() * 3000;
        else baseConsumption = 500 + Math.random() * 500;
        
        customers.push({
            id: i + 1,
            name: name,
            accountNo: accountNum,
            meterNo: meterNum,
            phone: `+91 ${Math.floor(9000000000 + Math.random() * 1000000000)}`,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
            address: `${Math.floor(1 + Math.random() * 999)} ${street}, ${city} - ${pincode}`,
            city: city,
            pincode: pincode,
            connectionType: connectionType,
            status: status,
            joinDate: `202${Math.floor(Math.random() * 3)}-${String(Math.floor(1 + Math.random() * 12)).padStart(2, '0')}-${String(Math.floor(1 + Math.random() * 28)).padStart(2, '0')}`,
            lastReading: Math.floor(baseConsumption * (0.8 + Math.random() * 0.4)),
            averageConsumption: Math.floor(baseConsumption),
            securityDeposit: Math.floor(1000 + Math.random() * 4000),
            lastBillDate: `2026-01-${String(Math.floor(1 + Math.random() * 15)).padStart(2, '0')}`,
            lastPaymentDate: Math.random() > 0.3 ? `2026-01-${String(Math.floor(1 + Math.random() * 20)).padStart(2, '0')}` : null,
            outstandingAmount: Math.random() > 0.7 ? Math.floor(500 + Math.random() * 5000) : 0
        });
    }
    
    return customers;
}

// Generate meter readings
function generateMeterReadings(count) {
    const readings = [];
    const customers = generateCustomers(150); // Use same customer base
    
    for (let i = 0; i < count; i++) {
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const readingDate = `2026-01-${String(Math.floor(1 + Math.random() * 28)).padStart(2, '0')}`;
        const previousReading = customer.lastReading || Math.floor(1000 + Math.random() * 9000);
        const currentReading = previousReading + Math.floor(100 + Math.random() * 500);
        const consumption = currentReading - previousReading;
        const readingStatuses = ['Verified', 'Estimated', 'Pending Verification'];
        const readingStatus = readingStatuses[Math.floor(Math.random() * readingStatuses.length)];
        
        readings.push({
            id: i + 1,
            readingDate: readingDate,
            customerId: customer.id,
            customerName: customer.name,
            meterNo: customer.meterNo,
            previousReading: previousReading,
            currentReading: currentReading,
            consumption: consumption,
            readingStatus: readingStatus,
            readerId: `RD-${String(Math.floor(100 + Math.random() * 900))}`,
            remarks: Math.random() > 0.8 ? 'Manual reading' : ''
        });
    }
    
    return readings;
}

// Generate bills
function generateBills(count) {
    const bills = [];
    const customers = generateCustomers(150);
    
    for (let i = 0; i < count; i++) {
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const billMonth = `2026-${String(Math.floor(1 + Math.random() * 12)).padStart(2, '0')}`;
        const consumption = customer.averageConsumption * (0.7 + Math.random() * 0.6);
        const ratePerUnit = 0.12;
        const energyCharge = consumption * ratePerUnit;
        const fixedCharge = 100 + Math.random() * 200;
        const tax = energyCharge * 0.05;
        const totalAmount = energyCharge + fixedCharge + tax;
        const dueDate = `2026-${String(Math.floor(1 + Math.random() * 12)).padStart(2, '0')}-${String(Math.floor(15 + Math.random() * 10)).padStart(2, '0')}`;
        const statuses = ['Paid', 'Pending', 'Overdue', 'Partially Paid'];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        let paidDate = null;
        let paidAmount = 0;
        if (status === 'Paid') {
            paidDate = dueDate.split('-').map((part, index) => {
                if (index === 2) return String(parseInt(part) - 5).padStart(2, '0');
                return part;
            }).join('-');
            paidAmount = totalAmount;
        } else if (status === 'Partially Paid') {
            paidDate = dueDate;
            paidAmount = totalAmount * 0.5;
        }
        
        bills.push({
            billNo: `BILL-${String(i + 1).padStart(6, '0')}`,
            customerId: customer.id,
            customerName: customer.name,
            accountNo: customer.accountNo,
            meterNo: customer.meterNo,
            billMonth: billMonth,
            issueDate: `${billMonth}-01`,
            dueDate: dueDate,
            consumption: Math.round(consumption),
            ratePerUnit: ratePerUnit,
            energyCharge: Math.round(energyCharge * 100) / 100,
            fixedCharge: Math.round(fixedCharge * 100) / 100,
            tax: Math.round(tax * 100) / 100,
            totalAmount: Math.round(totalAmount * 100) / 100,
            status: status,
            paidDate: paidDate,
            paidAmount: paidAmount ? Math.round(paidAmount * 100) / 100 : 0,
            paymentMode: paidDate ? ['Cash', 'Card', 'Online', 'Cheque'][Math.floor(Math.random() * 4)] : null
        });
    }
    
    return bills;
}

// Generate payments
function generatePayments(count) {
    const payments = [];
    const customers = generateCustomers(150);
    
    for (let i = 0; i < count; i++) {
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const paymentDate = `2026-01-${String(Math.floor(1 + Math.random() * 20)).padStart(2, '0')}`;
        const amount = Math.floor(500 + Math.random() * 5000);
        const paymentModes = ['Cash', 'Credit Card', 'Debit Card', 'Net Banking', 'UPI', 'Cheque'];
        const paymentMode = paymentModes[Math.floor(Math.random() * paymentModes.length)];
        const statuses = ['Success', 'Success', 'Success', 'Pending', 'Failed'];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        payments.push({
            receiptNo: `RCT-${String(i + 1).padStart(6, '0')}`,
            paymentDate: paymentDate,
            customerId: customer.id,
            customerName: customer.name,
            accountNo: customer.accountNo,
            amount: amount,
            paymentMode: paymentMode,
            transactionId: paymentMode !== 'Cash' ? `TXN${Math.floor(10000000 + Math.random() * 90000000)}` : null,
            status: status,
            billNo: Math.random() > 0.3 ? `BILL-${String(Math.floor(1000 + Math.random() * 9000)).padStart(6, '0')}` : null
        });
    }
    
    return payments;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mockData;
}
