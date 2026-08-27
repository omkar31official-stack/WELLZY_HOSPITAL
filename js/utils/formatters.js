// ============================================================
// WELLZY — Utility Formatters
// ============================================================

const Formatters = {
  /** Format Indian Rupee amount */
  rupee(amount, compact = false) {
    if (compact) {
      if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
      if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
      if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  },

  /** Format percentage */
  percent(value, decimals = 0) {
    return `${value.toFixed(decimals)}%`;
  },

  /** Format time duration in minutes */
  duration(minutes) {
    if (minutes < 60) return `${Math.round(minutes)} min`;
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  },

  /** Format number with Indian locale */
  number(n) {
    return new Intl.NumberFormat('en-IN').format(n);
  },

  /** Format a date to readable string */
  date(d) {
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  },

  /** Format time */
  time(d) {
    return new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  },

  /** Get greeting based on time of day */
  greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  },

  /** Generate a random Indian name */
  randomName(gender = null) {
    const maleFirst = ['Arjun', 'Rahul', 'Vikram', 'Sanjay', 'Rajesh', 'Suresh', 'Amit', 'Anil', 'Deepak', 'Manoj', 'Kiran', 'Ravi', 'Ajay', 'Vijay', 'Pradeep', 'Ramesh', 'Mohan', 'Ashok', 'Nikhil', 'Rohan'];
    const femaleFirst = ['Priya', 'Anita', 'Sunita', 'Lakshmi', 'Meena', 'Kavita', 'Nisha', 'Pooja', 'Rekha', 'Savita', 'Asha', 'Geeta', 'Neha', 'Anjali', 'Divya', 'Sneha', 'Swati', 'Pallavi', 'Rashmi', 'Komal'];
    const lastNames = ['Sharma', 'Patel', 'Singh', 'Kumar', 'Reddy', 'Rao', 'Nair', 'Pillai', 'Gupta', 'Joshi', 'Desai', 'Shah', 'Mehta', 'Iyer', 'Menon', 'Das', 'Chopra', 'Verma', 'Mishra', 'Chauhan'];

    const g = gender || (Math.random() > 0.5 ? 'male' : 'female');
    const firstNames = g === 'male' ? maleFirst : femaleFirst;
    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    return { first, last, full: `${first} ${last}`, gender: g };
  },

  /** Get initials from name */
  initials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  },

  /** Truncate text */
  truncate(text, maxLen = 50) {
    return text.length > maxLen ? text.slice(0, maxLen) + '…' : text;
  },

  /** Random integer between min and max (inclusive) */
  randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  /** Pick random item from array */
  pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  /** Generate unique ID */
  uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
};

window.Formatters = Formatters;

