// ============================================================
// WELLZY — Demo Data Engine
// Realistic fictional data for a 400-bed multi-specialty hospital
// ALL DATA IS FICTIONAL — Never use real patient information
// ============================================================

const DemoData = (() => {
  // Seed-based pseudo-random for consistency
  let _seed = 42;
  function seededRandom() {
    _seed = (_seed * 16807) % 2147483647;
    return (_seed - 1) / 2147483646;
  }
  function randInt(min, max) { return Math.floor(seededRandom() * (max - min + 1)) + min; }
  function pick(arr) { return arr[Math.floor(seededRandom() * arr.length)]; }

  // ── Departments ────────────────────────────────────
  const departments = [
    { id: 'cardio', name: 'Cardiology', floor: 3, beds: 50, icon: '❤️' },
    { id: 'neuro', name: 'Neurology', floor: 4, beds: 35, icon: '🧠' },
    { id: 'onco', name: 'Oncology', floor: 5, beds: 40, icon: '🎗️' },
    { id: 'ortho', name: 'Orthopedics', floor: 2, beds: 45, icon: '🦴' },
    { id: 'genmed', name: 'General Medicine', floor: 1, beds: 60, icon: '🩺' },
    { id: 'gensurg', name: 'General Surgery', floor: 2, beds: 50, icon: '🔪' },
    { id: 'pedia', name: 'Pediatrics', floor: 6, beds: 35, icon: '👶' },
    { id: 'gastro', name: 'Gastroenterology', floor: 3, beds: 30, icon: '🫁' },
    { id: 'nephro', name: 'Nephrology', floor: 4, beds: 25, icon: '🫘' },
    { id: 'pulmo', name: 'Pulmonology', floor: 5, beds: 30, icon: '🌬️' }
  ];

  // ── Doctors ────────────────────────────────────────
  const doctorNames = [
    { name: 'Dr. Rajesh Sharma', gender: 'M' }, { name: 'Dr. Priya Patel', gender: 'F' },
    { name: 'Dr. Vikram Singh', gender: 'M' }, { name: 'Dr. Anita Reddy', gender: 'F' },
    { name: 'Dr. Sanjay Gupta', gender: 'M' }, { name: 'Dr. Lakshmi Iyer', gender: 'F' },
    { name: 'Dr. Amit Kumar', gender: 'M' }, { name: 'Dr. Kavita Menon', gender: 'F' },
    { name: 'Dr. Deepak Joshi', gender: 'M' }, { name: 'Dr. Meena Nair', gender: 'F' },
    { name: 'Dr. Ravi Desai', gender: 'M' }, { name: 'Dr. Sunita Rao', gender: 'F' },
    { name: 'Dr. Ajay Mehta', gender: 'M' }, { name: 'Dr. Pooja Das', gender: 'F' },
    { name: 'Dr. Kiran Chopra', gender: 'M' }, { name: 'Dr. Neha Verma', gender: 'F' },
    { name: 'Dr. Manoj Mishra', gender: 'M' }, { name: 'Dr. Anjali Shah', gender: 'F' },
    { name: 'Dr. Suresh Chauhan', gender: 'M' }, { name: 'Dr. Divya Pillai', gender: 'F' },
    { name: 'Dr. Ashok Tandon', gender: 'M' }, { name: 'Dr. Sneha Bhat', gender: 'F' },
    { name: 'Dr. Vijay Malhotra', gender: 'M' }, { name: 'Dr. Pallavi Kulkarni', gender: 'F' },
    { name: 'Dr. Rahul Saxena', gender: 'M' }, { name: 'Dr. Swati Hegde', gender: 'F' },
    { name: 'Dr. Pradeep Agarwal', gender: 'M' }, { name: 'Dr. Rashmi Shetty', gender: 'F' },
    { name: 'Dr. Mohan Tiwari', gender: 'M' }, { name: 'Dr. Komal Kaur', gender: 'F' },
    { name: 'Dr. Nikhil Banerjee', gender: 'M' }, { name: 'Dr. Asha Mukherjee', gender: 'F' },
    { name: 'Dr. Rohan Dutta', gender: 'M' }, { name: 'Dr. Geeta Bhatt', gender: 'F' },
    { name: 'Dr. Anil Pandey', gender: 'M' }, { name: 'Dr. Rekha Nambiar', gender: 'F' },
    { name: 'Dr. Ramesh Patil', gender: 'M' }, { name: 'Dr. Savita Khanna', gender: 'F' },
    { name: 'Dr. Arjun Thakur', gender: 'M' }, { name: 'Dr. Nisha Kapoor', gender: 'F' },
    // Additional doctors
    { name: 'Dr. Hemant Jain', gender: 'M' }, { name: 'Dr. Smita Gokhale', gender: 'F' },
    { name: 'Dr. Tushar Vyas', gender: 'M' }, { name: 'Dr. Rukmini Iyer', gender: 'F' },
    { name: 'Dr. Naveen Prasad', gender: 'M' }, { name: 'Dr. Bharati Naik', gender: 'F' },
    { name: 'Dr. Gaurav Bhargava', gender: 'M' }, { name: 'Dr. Mridula Sen', gender: 'F' },
    { name: 'Dr. Sameer Kulkarni', gender: 'M' }, { name: 'Dr. Jyoti Chandra', gender: 'F' },
    { name: 'Dr. Harish Goel', gender: 'M' }, { name: 'Dr. Vaishali More', gender: 'F' },
    { name: 'Dr. Kunal Awasthi', gender: 'M' }, { name: 'Dr. Padma Iyengar', gender: 'F' },
    { name: 'Dr. Tarun Oberoi', gender: 'M' }, { name: 'Dr. Chitra Rajan', gender: 'F' },
    { name: 'Dr. Pankaj Sethi', gender: 'M' }, { name: 'Dr. Hema Srinivasan', gender: 'F' },
    { name: 'Dr. Gopal Krishnan', gender: 'M' }, { name: 'Dr. Uma Shankar', gender: 'F' }
  ];

  const designations = ['Senior Consultant', 'Consultant', 'Associate Consultant', 'Junior Consultant'];

  const doctors = doctorNames.map((d, i) => {
    const dept = departments[i % departments.length];
    return {
      id: `DOC-${String(i + 1).padStart(3, '0')}`,
      name: d.name,
      gender: d.gender,
      department: dept.id,
      departmentName: dept.name,
      designation: designations[i % designations.length],
      opdPatients: randInt(8, 25),
      ipdPatients: randInt(3, 15),
      icuPatients: randInt(0, 4),
      surgeries: randInt(0, 3),
      emergencyCases: randInt(0, 2),
      pendingOrders: randInt(2, 18),
      pendingDischarges: randInt(0, 5),
      workload: randInt(55, 142),
      experience: randInt(5, 30),
      rating: (3.5 + seededRandom() * 1.5).toFixed(1),
      available: seededRandom() > 0.15
    };
  });

  // ── Nurses ─────────────────────────────────────────
  const nurseFirstNames = ['Asha', 'Bhavana', 'Chithra', 'Deepa', 'Ela', 'Fatima', 'Geetha', 'Hema', 'Indira', 'Jayanthi', 'Kamala', 'Lalitha', 'Maya', 'Nandini', 'Omana', 'Padma', 'Radha', 'Sarala', 'Tara', 'Uma', 'Vanitha', 'Yamuna', 'Zainab', 'Aruna', 'Bindu', 'Chandrika', 'Durga', 'Eswari', 'Fathima', 'Girija', 'Hansa', 'Indrani', 'Janaki', 'Kokila', 'Leela', 'Malathi', 'Nagalakshmi', 'Parvathi', 'Rajeshwari', 'Shanthi', 'Thankam', 'Usha', 'Vasantha', 'Yashodha'];
  const nurseLastNames = ['Devi', 'Kumari', 'Bai', 'Amma', 'Begum', 'Kaur', 'Nair', 'Pillai', 'Thomas', 'Joseph', 'George', 'Varghese', 'Abraham', 'Mathew', 'John'];

  const shifts = ['Morning', 'Afternoon', 'Night'];
  const nurses = [];
  for (let i = 0; i < 150; i++) {
    const dept = departments[i % departments.length];
    const firstName = nurseFirstNames[i % nurseFirstNames.length];
    const lastName = nurseLastNames[i % nurseLastNames.length];
    nurses.push({
      id: `NRS-${String(i + 1).padStart(3, '0')}`,
      name: `${firstName} ${lastName}`,
      department: dept.id,
      departmentName: dept.name,
      shift: shifts[i % shifts.length],
      patientCount: randInt(3, 10),
      acuityScore: randInt(12, 28),
      medicationSchedules: randInt(5, 20),
      procedures: randInt(1, 6),
      vitalsFrequency: randInt(4, 12),
      workload: randInt(52, 138),
      floor: dept.floor,
      experience: randInt(2, 20)
    });
  }

  // ── Beds ───────────────────────────────────────────
  const bedTypes = ['General', 'Semi-Private', 'Private', 'ICU', 'HDU', 'Pediatric ICU', 'NICU', 'Emergency'];
  const bedStatuses = ['occupied', 'available', 'maintenance', 'reserved'];

  const beds = [];
  let bedIdx = 0;
  // ICU beds
  for (let i = 0; i < 50; i++) {
    beds.push({
      id: `ICU-${String(i + 1).padStart(2, '0')}`,
      type: 'ICU',
      floor: 2,
      department: departments[i % 5].id,
      status: i < 46 ? 'occupied' : (i < 48 ? 'available' : 'reserved'),
      patientId: i < 46 ? `PAT-${String(randInt(1, 400)).padStart(4, '0')}` : null,
      equipment: ['Ventilator', 'Monitor', 'Infusion Pump', 'Suction'],
      isolationReady: seededRandom() > 0.7,
      nurseAssigned: `NRS-${String(randInt(1, 150)).padStart(3, '0')}`
    });
  }
  // General beds
  for (let i = 0; i < 350; i++) {
    const dept = departments[i % departments.length];
    const status = seededRandom() < 0.82 ? 'occupied' : (seededRandom() < 0.9 ? 'available' : 'maintenance');
    beds.push({
      id: `BED-${dept.id.toUpperCase().slice(0, 3)}-${String(i + 1).padStart(3, '0')}`,
      type: pick(['General', 'Semi-Private', 'Private']),
      floor: dept.floor,
      department: dept.id,
      status,
      patientId: status === 'occupied' ? `PAT-${String(randInt(1, 400)).padStart(4, '0')}` : null,
      equipment: [],
      isolationReady: seededRandom() > 0.8,
      nurseAssigned: `NRS-${String(randInt(1, 150)).padStart(3, '0')}`
    });
  }

  const totalBeds = beds.length;
  const occupiedBeds = beds.filter(b => b.status === 'occupied').length;
  const icuBeds = beds.filter(b => b.type === 'ICU');
  const icuOccupied = icuBeds.filter(b => b.status === 'occupied').length;

  // ── Patients ───────────────────────────────────────
  const diagnoses = [
    'Acute Myocardial Infarction', 'Pneumonia', 'Diabetic Ketoacidosis', 'Stroke',
    'Hip Fracture', 'Appendicitis', 'Cholecystitis', 'Renal Failure',
    'COPD Exacerbation', 'Sepsis', 'Pancreatitis', 'Heart Failure',
    'Gastrointestinal Bleeding', 'Pulmonary Embolism', 'Brain Tumor',
    'Cervical Disc Disease', 'Thyroid Cancer', 'Breast Cancer',
    'Coronary Artery Disease', 'Chronic Kidney Disease', 'Liver Cirrhosis',
    'Meningitis', 'Tuberculosis', 'Dengue Fever', 'Malaria',
    'Typhoid', 'Viral Hepatitis', 'Urinary Tract Infection',
    'Cellulitis', 'Deep Vein Thrombosis'
  ];

  const insurers = ['Star Health', 'ICICI Lombard', 'HDFC ERGO', 'Bajaj Allianz', 'New India Assurance', 'United India', 'National Insurance', 'Max Bupa', 'TATA AIG', 'Care Health', 'Niva Bupa', 'ManipalCigna'];
  const tpas = ['Medi Assist', 'Paramount Health', 'MD India', 'Raksha TPA', 'Heritage Health', 'Vidal Health', 'Family Health Plan', 'FHPL', 'Good Health TPA'];

  const patientFirstM = ['Arjun', 'Rahul', 'Vikram', 'Sanjay', 'Rajesh', 'Suresh', 'Amit', 'Anil', 'Deepak', 'Manoj', 'Ravi', 'Ajay', 'Vijay', 'Pradeep', 'Ramesh', 'Mohan', 'Ashok', 'Nikhil', 'Rohan', 'Kiran', 'Hemant', 'Tushar', 'Naveen', 'Gaurav', 'Sameer'];
  const patientFirstF = ['Priya', 'Anita', 'Sunita', 'Lakshmi', 'Meena', 'Kavita', 'Nisha', 'Pooja', 'Rekha', 'Savita', 'Asha', 'Geeta', 'Neha', 'Anjali', 'Divya', 'Sneha', 'Swati', 'Pallavi', 'Rashmi', 'Komal', 'Jyoti', 'Vaishali', 'Padma', 'Chitra', 'Uma'];
  const patientLast = ['Sharma', 'Patel', 'Singh', 'Kumar', 'Reddy', 'Rao', 'Nair', 'Gupta', 'Joshi', 'Desai', 'Shah', 'Mehta', 'Iyer', 'Das', 'Chopra', 'Verma', 'Mishra', 'Chauhan', 'Banerjee', 'Mukherjee'];

  const patients = [];
  for (let i = 0; i < 400; i++) {
    const gender = seededRandom() > 0.5 ? 'M' : 'F';
    const first = gender === 'M' ? pick(patientFirstM) : pick(patientFirstF);
    const last = pick(patientLast);
    const dept = pick(departments);
    const age = randInt(2, 88);
    const daysAdmitted = randInt(0, 14);
    const hasInsurance = seededRandom() > 0.3;
    const dischargeReadiness = randInt(10, 100);

    patients.push({
      id: `PAT-${String(i + 1).padStart(4, '0')}`,
      name: `${first} ${last}`,
      age,
      gender,
      department: dept.id,
      departmentName: dept.name,
      diagnosis: pick(diagnoses),
      admissionDate: new Date(Date.now() - daysAdmitted * 86400000).toISOString(),
      daysAdmitted,
      doctor: pick(doctors).name,
      doctorId: pick(doctors).id,
      bedId: i < occupiedBeds ? beds[i]?.id : null,
      type: i < 247 ? 'OPD' : 'IPD',
      status: pick(['Active', 'Active', 'Active', 'Stable', 'Critical', 'Discharge Ready']),
      vitals: {
        bp: `${randInt(100, 160)}/${randInt(60, 100)}`,
        hr: randInt(60, 110),
        spo2: randInt(90, 100),
        temp: (36 + seededRandom() * 2.5).toFixed(1),
        rr: randInt(12, 24)
      },
      insurance: hasInsurance ? {
        provider: pick(insurers),
        tpa: pick(tpas),
        policyNumber: `POL${randInt(100000, 999999)}`,
        status: pick(['Active', 'Active', 'Active', 'Pending Approval', 'Approved', 'Rejected']),
        claimAmount: randInt(20000, 800000),
        approvedAmount: randInt(15000, 700000)
      } : null,
      dischargeReadiness,
      dischargePrediction: {
        probability: dischargeReadiness > 70 ? randInt(70, 95) : randInt(20, 60),
        predictedHours: randInt(4, 72),
        barriers: {
          labComplete: seededRandom() > 0.2,
          consultantReview: seededRandom() > 0.3,
          medicationReady: seededRandom() > 0.25,
          imagingComplete: seededRandom() > 0.35,
          insuranceApproval: hasInsurance ? seededRandom() > 0.5 : true,
          pharmacyClearance: seededRandom() > 0.3
        }
      },
      los: {
        predicted: (randInt(20, 80) / 10).toFixed(1),
        actual: daysAdmitted,
        history: [
          { day: 1, predicted: (randInt(30, 60) / 10).toFixed(1) },
          { day: 2, predicted: (randInt(25, 55) / 10).toFixed(1) },
          { day: 3, predicted: (randInt(35, 65) / 10).toFixed(1) }
        ]
      },
      noShowProbability: randInt(5, 75),
      journey: {
        registration: { expected: 10, actual: randInt(5, 20) },
        doctor: { expected: 20, actual: randInt(15, 60) },
        lab: { expected: 30, actual: randInt(20, 90) },
        radiology: { expected: 45, actual: randInt(30, 130) },
        pharmacy: { expected: 10, actual: randInt(8, 35) }
      }
    });
  }

  // ── Claims ─────────────────────────────────────────
  const claimStatuses = ['Submitted', 'Under Review', 'Query Raised', 'Approved', 'Partially Approved', 'Rejected'];
  const denialReasons = ['Incomplete Documentation', 'Pre-auth Not Obtained', 'Diagnosis-Procedure Mismatch', 'Policy Exclusion', 'Waiting Period', 'Sub-limit Exceeded', 'Non-network Hospital', 'Late Intimation', 'Missing Investigation Reports', 'Incorrect Coding'];

  const claims = [];
  for (let i = 0; i < 200; i++) {
    const patient = pick(patients);
    const status = pick(claimStatuses);
    const amount = randInt(20000, 1200000);
    claims.push({
      id: `CLM-${String(i + 1).padStart(4, '0')}`,
      patientId: patient.id,
      patientName: patient.name,
      insurer: pick(insurers),
      tpa: pick(tpas),
      department: patient.departmentName,
      procedure: patient.diagnosis,
      claimAmount: amount,
      approvedAmount: status === 'Approved' ? Math.round(amount * (0.7 + seededRandom() * 0.3)) : (status === 'Partially Approved' ? Math.round(amount * (0.3 + seededRandom() * 0.4)) : 0),
      status,
      submissionDate: new Date(Date.now() - randInt(1, 30) * 86400000).toISOString(),
      denialReason: status === 'Rejected' ? pick(denialReasons) : null,
      acceptanceProbability: randInt(30, 95),
      riskFactors: [
        { issue: 'Missing operative note', severity: pick(['high', 'medium', 'low']) },
        { issue: 'Diagnosis/procedure mismatch', severity: pick(['high', 'medium', 'low']) },
        { issue: 'Missing consent form', severity: pick(['medium', 'low']) }
      ].filter(() => seededRandom() > 0.4),
      doctor: patient.doctor
    });
  }

  // ── Revenue Leakage ────────────────────────────────
  const leakageItems = [
    { category: 'Pharmacy', desc: 'Medicine issued but not billed', amount: randInt(500, 5000), patients: randInt(2, 8) },
    { category: 'Diagnostics', desc: 'Lab test completed but charge missing', amount: randInt(1000, 8000), patients: randInt(3, 12) },
    { category: 'Procedures', desc: 'Procedure performed but billing entry missing', amount: randInt(2000, 15000), patients: randInt(1, 5) },
    { category: 'Packages', desc: 'Incorrect package billing applied', amount: randInt(3000, 20000), patients: randInt(2, 6) },
    { category: 'Insurance', desc: 'Uncaptured co-pay amount', amount: randInt(500, 3000), patients: randInt(4, 10) },
    { category: 'Discounts', desc: 'Possible duplicate discount applied', amount: randInt(1000, 5000), patients: randInt(1, 4) }
  ];
  const totalLeakage = leakageItems.reduce((sum, item) => sum + item.amount, 0);

  // ── OT Data ────────────────────────────────────────
  const otRooms = [];
  for (let i = 0; i < 8; i++) {
    otRooms.push({
      id: `OT-${String(i + 1).padStart(2, '0')}`,
      name: `Operation Theatre ${i + 1}`,
      type: i < 2 ? 'Cardiac' : (i < 4 ? 'General' : (i < 6 ? 'Orthopedic' : 'Emergency')),
      status: pick(['In Use', 'In Use', 'In Use', 'Available', 'Cleaning', 'Scheduled']),
      currentSurgery: pick(['CABG', 'Hip Replacement', 'Appendectomy', 'Cholecystectomy', 'Craniotomy', 'Spinal Fusion', null]),
      utilization: randInt(60, 95),
      turnaroundTime: randInt(25, 55),
      surgeriesToday: randInt(2, 6),
      surgeon: pick(doctors).name,
      startTime: `${randInt(7, 14)}:${['00', '15', '30', '45'][randInt(0, 3)]}`,
      estimatedEnd: `${randInt(10, 18)}:${['00', '15', '30', '45'][randInt(0, 3)]}`
    });
  }

  const otLostTime = {
    patientPreparation: 38,
    surgeonDelay: 27,
    cleaning: 19,
    anesthesia: 16
  };

  // ── Pharmacy ───────────────────────────────────────
  const medications = [
    'Amoxicillin', 'Metformin', 'Atorvastatin', 'Amlodipine', 'Omeprazole',
    'Paracetamol', 'Ibuprofen', 'Ciprofloxacin', 'Azithromycin', 'Insulin Glargine',
    'Clopidogrel', 'Enoxaparin', 'Meropenem', 'Vancomycin', 'Dopamine',
    'Noradrenaline', 'Midazolam', 'Fentanyl', 'Propofol', 'Ondansetron',
    'Pantoprazole', 'Tramadol', 'Diclofenac', 'Ranitidine', 'Metoprolol'
  ];

  const pharmacyInventory = medications.map((med, i) => ({
    id: `MED-${String(i + 1).padStart(3, '0')}`,
    name: med,
    currentStock: randInt(50, 2000),
    minimumStock: randInt(20, 200),
    predictedDemand: randInt(30, 500),
    safetyStock: randInt(40, 300),
    reorderQuantity: randInt(100, 1000),
    unitPrice: randInt(5, 500),
    category: pick(['Antibiotic', 'Cardiac', 'Analgesic', 'Sedative', 'GI', 'Endocrine', 'Critical Care']),
    expiryAlert: seededRandom() > 0.85,
    stockStatus: function () {
      if (this.currentStock < this.minimumStock) return 'critical';
      if (this.currentStock < this.safetyStock) return 'low';
      return 'adequate';
    }
  }));

  // ── Diagnostics ────────────────────────────────────
  const diagnosticTests = [
    { type: 'MRI', pending: 14, avgWait: 108, predicted: 192, machines: 2, utilization: 94 },
    { type: 'CT Scan', pending: 9, avgWait: 52, predicted: 78, machines: 3, utilization: 87 },
    { type: 'X-Ray', pending: 22, avgWait: 18, predicted: 25, machines: 4, utilization: 72 },
    { type: 'Ultrasound', pending: 11, avgWait: 35, predicted: 48, machines: 3, utilization: 81 },
    { type: 'ECG', pending: 5, avgWait: 8, predicted: 12, machines: 6, utilization: 55 },
    { type: 'Echo', pending: 7, avgWait: 42, predicted: 65, machines: 2, utilization: 89 },
    { type: 'Lab (Blood)', pending: 34, avgWait: 22, predicted: 30, machines: 8, utilization: 78 },
    { type: 'Lab (Urine)', pending: 12, avgWait: 15, predicted: 20, machines: 4, utilization: 62 }
  ];

  // ── Insurance Denial Analytics ─────────────────────
  const denialAnalytics = {
    overallRate: 12.4,
    byInsurer: insurers.slice(0, 6).map(ins => ({
      name: ins,
      denialRate: (5 + seededRandom() * 25).toFixed(1),
      topReason: pick(['Documentation', 'Authorization', 'Coding', 'Policy Exclusion']),
      reasonPercent: randInt(25, 45)
    })),
    byDepartment: departments.slice(0, 6).map(dept => ({
      name: dept.name,
      denialRate: (5 + seededRandom() * 20).toFixed(1),
      claimCount: randInt(20, 80),
      deniedCount: randInt(2, 15)
    })),
    byReason: denialReasons.slice(0, 6).map(reason => ({
      reason,
      count: randInt(5, 30),
      percentage: (5 + seededRandom() * 20).toFixed(1)
    }))
  };

  // ── Appointments ───────────────────────────────────
  const appointments = [];
  for (let i = 0; i < 60; i++) {
    const hour = 8 + (i % 10);
    const minute = [0, 15, 30, 45][i % 4];
    appointments.push({
      id: `APT-${String(i + 1).padStart(4, '0')}`,
      patientName: `${pick(patientFirstM.concat(patientFirstF))} ${pick(patientLast)}`,
      doctor: pick(doctors).name,
      department: pick(departments).name,
      time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      type: pick(['New', 'Follow-up', 'Emergency', 'Procedure']),
      status: pick(['Scheduled', 'Checked In', 'In Progress', 'Completed', 'No Show']),
      noShowProbability: randInt(5, 75),
      estimatedDuration: randInt(10, 45),
      urgency: pick(['Normal', 'Normal', 'Normal', 'Urgent', 'Emergency'])
    });
  }

  // ── Hospital Summary Stats ─────────────────────────
  const hospitalStats = {
    totalBeds: 400,
    occupiedBeds: 412, // including extra/temp
    icuCapacity: 50,
    icuOccupied: 46,
    icuOccupancy: 92,
    otRooms: 8,
    otUtilization: 78,
    opdWaiting: 247,
    opdAvgWait: 42,
    emergencyActive: 18,
    radiologyPending: 41,
    claimsPending: 3240000, // ₹32.4L
    efficiencyScore: 82,
    efficiencyTrend: [72, 76, 79, 82],
    efficiencyBreakdown: {
      bed: 84,
      opd: 78,
      ot: 81,
      icu: 76,
      revenue: 88,
      staff: 80,
      patientExperience: 83
    },
    globalStatus: 'warning', // stable | warning | critical
    criticalIssues: 3,
    operationalRisks: 7,
    optimizationOpportunities: 12
  };

  // ── ICU Predictions ────────────────────────────────
  const icuPredictions = {
    current: 92,
    next6h: 94,
    next12h: 97,
    next24h: 101,
    expectedAdmissions: 4,
    expectedDischarges: 1,
    scheduledSurgeries: 2,
    emergencyInflow: 2,
    crisisIn: 14,
    factors: [
      { label: 'Expected Admissions', value: 4, impact: 'high' },
      { label: 'Scheduled Surgeries (ICU-dependent)', value: 2, impact: 'high' },
      { label: 'Expected Discharges', value: 1, impact: 'medium' },
      { label: 'Emergency Inflow (predicted)', value: 2, impact: 'high' },
      { label: 'Step-down Transfers', value: 1, impact: 'low' }
    ]
  };

  // ── OPD Queue Data ─────────────────────────────────
  const opdQueue = {
    currentQueue: 23,
    expectedWait: 47,
    predictedPeak: '5:30 PM',
    peakQueue: 38,
    byDepartment: departments.slice(0, 6).map(dept => ({
      department: dept.name,
      queue: randInt(2, 15),
      avgWait: randInt(15, 65),
      doctors: randInt(1, 4)
    }))
  };

  // ── Emergency Surge Data ───────────────────────────
  const emergencySurge = {
    probability: 84,
    timeWindow: '6 PM – 10 PM',
    historicalPattern: [
      { hour: '6 AM', cases: 3 }, { hour: '8 AM', cases: 5 },
      { hour: '10 AM', cases: 7 }, { hour: '12 PM', cases: 6 },
      { hour: '2 PM', cases: 8 }, { hour: '4 PM', cases: 10 },
      { hour: '6 PM', cases: 15 }, { hour: '8 PM', cases: 18 },
      { hour: '10 PM', cases: 12 }, { hour: '12 AM', cases: 6 }
    ],
    recommendations: [
      'Deploy 3 additional nurses to Emergency',
      'Prepare 5 emergency beds',
      'Alert on-call physicians',
      'Pre-stage diagnostic equipment'
    ]
  };

  // ── AI Insights ────────────────────────────────────
  const aiInsights = [
    {
      id: 'INS-001',
      severity: 'critical',
      title: 'ICU Capacity Crisis',
      message: 'ICU capacity crisis predicted in 14 hours.',
      reasons: [
        '4 expected admissions from wards',
        '2 scheduled surgeries requiring ICU post-op',
        'Only 1 likely ICU discharge in next 14 hours'
      ],
      recommendation: 'Review elective ICU-dependent surgery schedule. Consider expediting 2 stable ICU discharges to step-down unit.',
      confidence: 87,
      time: '12 min ago',
      actions: ['View Simulation', 'Take Action']
    },
    {
      id: 'INS-002',
      severity: 'warning',
      title: 'Radiology Backlog',
      message: 'Radiology backlog may delay 8 planned discharges.',
      reasons: [
        'MRI wait time exceeded 3 hours',
        '14 pending MRI scans',
        '2 technicians on leave'
      ],
      recommendation: 'Allocate additional radiology capacity between 4 PM–8 PM. Consider outsourcing 4 non-urgent MRI scans.',
      confidence: 79,
      time: '28 min ago',
      actions: ['View Details', 'Assign Resources']
    },
    {
      id: 'INS-003',
      severity: 'success',
      title: 'OT Optimization',
      message: '3 OTs have idle capacity tomorrow afternoon.',
      reasons: [
        'OT-03, OT-05, OT-07 have no scheduled procedures after 2 PM',
        '12 eligible elective procedures in queue',
        'All required anesthesiologists available'
      ],
      recommendation: 'Move 2 eligible procedures to available OT slots. This could reduce surgery backlog by 18%.',
      confidence: 91,
      time: '1 hour ago',
      actions: ['View Schedule', 'Auto-Assign']
    },
    {
      id: 'INS-004',
      severity: 'warning',
      title: 'Nursing Overload',
      message: 'Ward 3A has 3 nurses above 120% workload threshold.',
      reasons: [
        '2 post-surgery high-acuity patients admitted',
        '1 nurse called in sick',
        'Medication rounds overlap with shift change'
      ],
      recommendation: 'Redistribute 4 stable patients to Ward 3B where 2 nurses are at 65% capacity.',
      confidence: 82,
      time: '45 min ago',
      actions: ['View Workload', 'Redistribute']
    },
    {
      id: 'INS-005',
      severity: 'critical',
      title: 'Revenue Leakage Alert',
      message: 'Potential revenue leakage of ₹18,450 detected from 37 patients.',
      reasons: [
        '12 pharmacy items issued but not billed',
        '8 diagnostic tests missing charges',
        '5 procedure codes not captured'
      ],
      recommendation: 'Run revenue audit on flagged patient accounts before next billing cycle.',
      confidence: 94,
      time: '2 hours ago',
      actions: ['View Leakage', 'Run Audit']
    },
    {
      id: 'INS-006',
      severity: 'warning',
      title: 'Claim Denial Risk',
      message: '8 pending claims have >40% denial probability.',
      reasons: [
        '3 missing operative notes',
        '2 diagnosis-procedure mismatches',
        '3 incomplete pre-authorization forms'
      ],
      recommendation: 'Complete documentation for high-risk claims before submission deadline.',
      confidence: 76,
      time: '3 hours ago',
      actions: ['View Claims', 'Fix Issues']
    }
  ];

  // ── Simulation State ───────────────────────────────
  const simulationState = {
    active: false,
    scenarioName: '30 Emergency Admissions',
    before: {
      icuOccupancy: 92,
      bedOccupancy: 82,
      emergencyLoad: 18,
      nursingWorkload: 85,
      radiologyBacklog: 41,
      otImpact: 78
    },
    after: {
      icuOccupancy: 101,
      bedOccupancy: 89,
      emergencyLoad: 48,
      nursingWorkload: 127,
      radiologyBacklog: 68,
      otImpact: 65
    },
    withActions: {
      icuOccupancy: 88,
      bedOccupancy: 84,
      emergencyLoad: 35,
      nursingWorkload: 98,
      radiologyBacklog: 52,
      otImpact: 72
    },
    recommendedActions: [
      'Expedite 4 stable ICU discharges to step-down',
      'Activate surge protocol — call in 8 additional nurses',
      'Open overflow beds in Conference Hall B',
      'Postpone 3 elective surgeries',
      'Activate mutual aid with nearby hospitals',
      'Pre-position emergency medications'
    ]
  };

  // ── Smart Bed Assignment ───────────────────────────
  const bedRecommendation = {
    bed: 'ICU-07',
    patient: 'PAT-4812',
    patientName: 'Rajesh Sharma',
    suitability: 94,
    reasons: [
      { label: 'Required monitoring available', met: true },
      { label: 'Correct specialty ward', met: true },
      { label: 'Isolation compatible', met: true },
      { label: 'Nurse workload acceptable', met: true },
      { label: 'Equipment available', met: true }
    ],
    alternatives: [
      { bed: 'ICU-12', suitability: 87, note: 'Slightly higher nurse workload' },
      { bed: 'ICU-23', suitability: 81, note: 'Different floor from specialist' }
    ]
  };

  // ── Morning Briefing ──────────────────────────────
  const morningBriefing = {
    date: new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    critical: [
      'ICU capacity crisis predicted within 14 hours',
      'Emergency surge expected 6 PM–10 PM (84% probability)',
      'Critical medication stock — Meropenem below safety threshold'
    ],
    operational: [
      'Radiology backlog affecting 8 planned discharges',
      'Ward 3A nursing workload above threshold',
      'Insurance claims: 8 high denial-risk pending',
      '5 OPD slots unfilled in Cardiology PM',
      'Lab TAT exceeding SLA for troponin tests',
      'Patient satisfaction dip in Emergency (3.2/5 yesterday)',
      'Parking congestion expected 10 AM–1 PM'
    ],
    opportunities: [
      '3 OTs have unused capacity tomorrow afternoon',
      '12 patients eligible for early discharge with pathway acceleration',
      '₹18,450 potential revenue recovery from billing audit',
      '4 follow-up appointments can be converted to teleconsultation',
      'Pharmacy bulk order window opens — projected 12% cost saving',
      'Training room available for CPR refresher session',
      'Dietary audit shows menu optimization could save ₹2.1L/month',
      '3 equipment maintenance slots available for preventive service',
      'Patient feedback portal launch ready for pilot ward',
      '2 clinical pathways ready for NABH documentation review',
      'Staff wellness program: Yoga session slot open Thursday',
      'Research enrollment target achievable with 3 eligible patients'
    ]
  };

  // ── Knowledge Brain Entries ─────────────────────────
  const knowledgeEntries = [
    { title: 'Cashless Cardiac Surgery — Process', category: 'Insurance', source: 'Hospital SOP v4.2', content: '1. Verify patient eligibility with insurer. 2. Obtain pre-authorization with required documents (ECG, Echo, Angio report). 3. Submit pre-auth form within 24 hours of planned admission. 4. Confirm authorization code before scheduling. 5. Ensure consent forms and NABH checklist complete.' },
    { title: 'ICU Admission Criteria', category: 'Clinical Protocol', source: 'Medical Director Guidelines', content: 'Patients requiring: 1. Continuous hemodynamic monitoring. 2. Mechanical ventilation. 3. Vasopressor support. 4. Post-major surgery observation. 5. GCS < 8. Priority given to reversible conditions with expected benefit from intensive monitoring.' },
    { title: 'NABH Discharge Process', category: 'NABH', source: 'NABH Standards 5th Edition', content: 'Discharge summary must include: Final diagnosis, procedures performed, medication at discharge, follow-up plan, dietary instructions, warning signs, emergency contact. Must be reviewed and signed by treating consultant within 4 hours of discharge decision.' },
    { title: 'Emergency Triage Protocol', category: 'Emergency', source: 'Emergency SOP Rev 3', content: 'Red: Immediate life threat — seen within 0 minutes. Orange: Emergent — seen within 10 minutes. Yellow: Urgent — seen within 30 minutes. Green: Standard — seen within 60 minutes. Blue: Non-urgent — seen within 120 minutes.' },
    { title: 'TPA Claim Submission Checklist', category: 'Insurance', source: 'Revenue Dept Guidelines', content: 'Required documents: 1. Claim form signed by patient & doctor. 2. Discharge summary. 3. Investigation reports. 4. Pharmacy bills. 5. Operative notes (if surgery). 6. Pre-auth letter. 7. Policy copy. 8. ID proof. Submit within 15 days of discharge.' },
    { title: 'Medication Error Reporting', category: 'Patient Safety', source: 'Quality Department SOP', content: 'All medication errors must be reported within 1 hour via the incident reporting system. Near misses should also be reported. No punitive action for self-reported errors. Root cause analysis mandatory for Category E and above events.' }
  ];

  return {
    departments,
    doctors,
    nurses,
    beds,
    patients,
    claims,
    leakageItems,
    totalLeakage,
    otRooms,
    otLostTime,
    pharmacyInventory,
    diagnosticTests,
    denialAnalytics,
    appointments,
    hospitalStats,
    icuPredictions,
    opdQueue,
    emergencySurge,
    aiInsights,
    simulationState,
    bedRecommendation,
    morningBriefing,
    knowledgeEntries,
    medications
  };
})();

window.DemoData = DemoData;

