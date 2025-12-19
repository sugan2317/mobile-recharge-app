const connectDB = require('../src/config/db');
const Plan = require('../src/models/planModel');

const samplePlans = [
  // JIO Plans
  {
    operator: 'JIO',
    price: 299,
    category: 'POPULAR',
    validity: '28 Days',
    data: '1.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Unlimited Voice + 100 SMS/day',
    status: 'Active',
    additionalBenefits: ['JioTV', 'JioCinema', 'JioCloud']
  },
  {
    operator: 'JIO',
    price: 719,
    category: 'POPULAR',
    validity: '84 Days',
    data: '2GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'True 5G Unlimited Data',
    status: 'Active',
    additionalBenefits: ['Unlimited 5G Data', 'JioTV', 'JioCinema']
  },
  {
    operator: 'JIO',
    price: 2999,
    category: 'ANNUAL',
    validity: '365 Days',
    data: '2.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Long term validity + Prime Video',
    status: 'Active',
    additionalBenefits: ['Amazon Prime Video Mobile', 'JioTV', 'JioCinema']
  },
  {
    operator: 'JIO',
    price: 666,
    category: 'ANNUAL',
    validity: '84 Days',
    data: '1.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Online Exclusive',
    status: 'Active',
    additionalBenefits: ['JioSaavn Pro', 'JioTV']
  },
  {
    operator: 'JIO',
    price: 155,
    category: 'TOP_UP',
    validity: '28 Days',
    data: '2GB',
    calls: 'Unlimited',
    sms: '300',
    description: 'Value Plan',
    status: 'Active',
    additionalBenefits: ['JioTV']
  },
  {
    operator: 'JIO',
    price: 15,
    category: 'DATA_ONLY',
    validity: 'Active Plan',
    data: '1GB',
    calls: 'NA',
    sms: 'NA',
    description: '4G Data Voucher',
    status: 'Active',
    additionalBenefits: []
  },

  // AIRTEL Plans
  {
    operator: 'AIRTEL',
    price: 299,
    category: 'POPULAR',
    validity: '28 Days',
    data: '1.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Truly Unlimited Calls + 1.5GB/day',
    status: 'Active',
    additionalBenefits: ['Apollo 24|7 Circle', 'Free Hellotunes', 'Wynk Music']
  },
  {
    operator: 'AIRTEL',
    price: 479,
    category: 'POPULAR',
    validity: '56 Days',
    data: '1.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Mid-term validity saver',
    status: 'Active',
    additionalBenefits: ['Apollo 24|7 Circle', 'Wynk Music']
  },
  {
    operator: 'AIRTEL',
    price: 719,
    category: 'POPULAR',
    validity: '84 Days',
    data: '2GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Unlimited 5G Data',
    status: 'Active',
    additionalBenefits: ['Unlimited 5G Data', 'Disney+ Hotstar Mobile', 'Apollo 24|7 Circle']
  },
  {
    operator: 'AIRTEL',
    price: 1799,
    category: 'ANNUAL',
    validity: '365 Days',
    data: '24GB',
    calls: 'Unlimited',
    sms: '3600',
    description: 'Best Value Annual Plan',
    status: 'Active',
    additionalBenefits: ['Apollo 24|7 Circle', 'Wynk Music', 'Free Hellotunes']
  },
  // AIRTEL Plans - OTT Bundles
  {
    operator: 'AIRTEL',
    price: 999,
    category: 'POPULAR',
    validity: '84 Days',
    data: '2.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Bestseller for Streaming',
    status: 'Active',
    additionalBenefits: ['Amazon Prime Video', 'Airtel Xstream', 'Unlimited 5G Data']
  },
  {
    operator: 'AIRTEL',
    price: 3359,
    category: 'ANNUAL',
    validity: '365 Days',
    data: '2.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Ultimate Annual + OTT',
    status: 'Active',
    additionalBenefits: ['Amazon Prime Video Mobile', 'Disney+ Hotstar', 'Airtel Xstream']
  },
  {
    operator: 'AIRTEL',
    price: 839,
    category: 'POPULAR',
    validity: '84 Days',
    data: '2GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Xstream Premium Pack',
    status: 'Active',
    additionalBenefits: ['Airtel Xstream', 'Disney+ Hotstar', 'Apollo 24|7 Circle']
  },
  {
    operator: 'AIRTEL',
    price: 19,
    category: 'DATA_ONLY',
    validity: '1 Day',
    data: '1GB',
    calls: 'NA',
    sms: 'NA',
    description: 'Data Pack',
    status: 'Active',
    additionalBenefits: []
  },

  // VI Plans
  {
    operator: 'VI',
    price: 299,
    category: 'POPULAR',
    validity: '28 Days',
    data: '1.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Hero Unlimited - Binge All Night',
    status: 'Active',
    additionalBenefits: ['Binge All Night', 'Weekend Data Rollover', 'Vi Movies & TV']
  },
  {
    operator: 'VI',
    price: 149,
    category: 'POPULAR',
    validity: '20 Days',
    data: '1GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Short term daily data',
    status: 'Active',
    additionalBenefits: ['Vi Movies & TV']
  },
  {
    operator: 'VI',
    price: 19,
    category: 'DATA_ONLY',
    validity: 'Base Plan',
    data: '1GB',
    calls: 'NA',
    sms: 'NA',
    description: 'Data Voucher',
    status: 'Active',
    additionalBenefits: []
  },
  {
    operator: 'VI',
    price: 719,
    category: 'ANNUAL',
    validity: '84 Days',
    data: '1.5GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Online Exclusive with Disney+ Hotstar',
    status: 'Active',
    additionalBenefits: ['Disney+ Hotstar Mobile', 'Binge All Night', 'Weekend Data Rollover']
  },

  // BSNL Plans
  {
    operator: 'BSNL',
    price: 153,
    category: 'POPULAR',
    validity: '26 Days',
    data: '26GB',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Unlimited Calls + 1GB/day',
    status: 'Active',
    additionalBenefits: ['BSNL Tunes']
  },
  {
    operator: 'BSNL',
    price: 397,
    category: 'ANNUAL',
    validity: '180 Days',
    data: '2GB/day',
    calls: 'Unlimited',
    sms: '100/day',
    description: 'Validity Extension Plan',
    status: 'Active',
    additionalBenefits: ['Personalised Ring Base Tone (PRBT)']
  },
  {
    operator: 'BSNL',
    price: 155,
    category: 'TOP_UP',
    validity: '24 Days',
    data: '2GB',
    calls: 'Unlimited',
    sms: 'NA',
    description: 'Entry level unlimited plan',
    status: 'Active',
    additionalBenefits: []
  },
  {
    operator: 'BSNL',
    price: 18,
    category: 'DATA_ONLY',
    validity: '2 Days',
    data: 'Unlimited',
    calls: 'NA',
    sms: 'NA',
    description: 'Unlimited Data Pack',
    status: 'Active',
    additionalBenefits: []
  }
];

(async () => {
  try {
    await connectDB();
    await Plan.deleteMany({});
    const inserted = await Plan.insertMany(samplePlans);
    console.log(`Inserted ${inserted.length} plans`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed', err);
    process.exit(1);
  }
})();
