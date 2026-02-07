/**
 * Mock Customer Data
 * Structured to match Prisma Database Schema for Phase 28 API integration
 * Phase 4: CRM & Loyalty System
 */

export const mockCustomers = [
  {
    id: 'cust_001',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@email.com',
    phone: '+1 (555) 234-5678',
    address: '123 Maple Street, New York, NY 10001',
    totalSpend: 2847.50,
    loyaltyPoints: 284,
    tier: 'gold', // bronze, silver, gold, platinum
    lastVisit: '2025-02-04T15:30:00Z',
    joinedDate: '2023-06-15T10:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    status: 'active', // active, inactive, blocked
    notes: 'Prefers contactless payment',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'walk-in',
      referredBy: null,
    },
  },
  {
    id: 'cust_002',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 876-5432',
    address: '456 Oak Avenue, Los Angeles, CA 90001',
    totalSpend: 5234.80,
    loyaltyPoints: 523,
    tier: 'gold',
    lastVisit: '2025-02-05T10:15:00Z',
    joinedDate: '2023-03-22T14:30:00Z',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'VIP customer - high value purchases',
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      newsletter: true,
    },
    metadata: {
      source: 'online',
      referredBy: 'cust_001',
    },
  },
  {
    id: 'cust_003',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@email.com',
    phone: '+1 (555) 345-6789',
    address: '789 Pine Road, Chicago, IL 60601',
    totalSpend: 1456.30,
    loyaltyPoints: 145,
    tier: 'silver',
    lastVisit: '2025-02-03T16:45:00Z',
    joinedDate: '2023-08-10T09:20:00Z',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Regular customer - visits weekly',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: false,
    },
    metadata: {
      source: 'social-media',
      referredBy: null,
    },
  },
  {
    id: 'cust_004',
    name: 'James Wilson',
    email: 'james.wilson@email.com',
    phone: '+1 (555) 567-8901',
    address: '321 Elm Street, Houston, TX 77001',
    totalSpend: 892.45,
    loyaltyPoints: 89,
    tier: 'bronze',
    lastVisit: '2025-01-28T11:20:00Z',
    joinedDate: '2024-01-15T13:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: false,
      smsNotifications: true,
      newsletter: false,
    },
    metadata: {
      source: 'walk-in',
      referredBy: null,
    },
  },
  {
    id: 'cust_005',
    name: 'Olivia Taylor',
    email: 'olivia.taylor@email.com',
    phone: '+1 (555) 789-0123',
    address: '654 Birch Lane, Phoenix, AZ 85001',
    totalSpend: 3621.90,
    loyaltyPoints: 362,
    tier: 'gold',
    lastVisit: '2025-02-05T09:30:00Z',
    joinedDate: '2023-05-20T10:15:00Z',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Birthday: March 15th',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'referral',
      referredBy: 'cust_002',
    },
  },
  {
    id: 'cust_006',
    name: 'David Martinez',
    email: 'david.martinez@email.com',
    phone: '+1 (555) 901-2345',
    address: '987 Cedar Court, Philadelphia, PA 19101',
    totalSpend: 567.20,
    loyaltyPoints: 56,
    tier: 'bronze',
    lastVisit: '2025-01-15T14:00:00Z',
    joinedDate: '2024-02-28T16:45:00Z',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      newsletter: true,
    },
    metadata: {
      source: 'online',
      referredBy: null,
    },
  },
  {
    id: 'cust_007',
    name: 'Sophia Anderson',
    email: 'sophia.anderson@email.com',
    phone: '+1 (555) 012-3456',
    address: '234 Spruce Street, San Antonio, TX 78201',
    totalSpend: 7845.60,
    loyaltyPoints: 784,
    tier: 'platinum',
    lastVisit: '2025-02-05T13:20:00Z',
    joinedDate: '2022-11-10T11:30:00Z',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Platinum member - exclusive offers',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'walk-in',
      referredBy: null,
    },
  },
  {
    id: 'cust_008',
    name: 'Liam Thompson',
    email: 'liam.thompson@email.com',
    phone: '+1 (555) 123-4567',
    address: '567 Walnut Avenue, San Diego, CA 92101',
    totalSpend: 1234.75,
    loyaltyPoints: 123,
    tier: 'silver',
    lastVisit: '2025-02-02T10:45:00Z',
    joinedDate: '2023-09-05T15:20:00Z',
    avatar: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Prefers store credit over refunds',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: false,
    },
    metadata: {
      source: 'social-media',
      referredBy: 'cust_005',
    },
  },
  {
    id: 'cust_009',
    name: 'Isabella Garcia',
    email: 'isabella.garcia@email.com',
    phone: '+1 (555) 234-5679',
    address: '890 Ash Drive, Dallas, TX 75201',
    totalSpend: 2156.40,
    loyaltyPoints: 215,
    tier: 'silver',
    lastVisit: '2025-02-04T12:00:00Z',
    joinedDate: '2023-07-18T09:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      newsletter: true,
    },
    metadata: {
      source: 'online',
      referredBy: null,
    },
  },
  {
    id: 'cust_010',
    name: 'Noah Brown',
    email: 'noah.brown@email.com',
    phone: '+1 (555) 345-6780',
    address: '123 Willow Lane, San Jose, CA 95101',
    totalSpend: 4567.85,
    loyaltyPoints: 456,
    tier: 'gold',
    lastVisit: '2025-02-05T11:15:00Z',
    joinedDate: '2023-04-12T14:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Corporate account',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'referral',
      referredBy: 'cust_007',
    },
  },
  {
    id: 'cust_011',
    name: 'Emma Davis',
    email: 'emma.davis@email.com',
    phone: '+1 (555) 456-7891',
    address: '456 Hickory Road, Austin, TX 78701',
    totalSpend: 678.90,
    loyaltyPoints: 67,
    tier: 'bronze',
    lastVisit: '2025-01-20T15:30:00Z',
    joinedDate: '2024-03-08T10:45:00Z',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: false,
      smsNotifications: true,
      newsletter: false,
    },
    metadata: {
      source: 'walk-in',
      referredBy: null,
    },
  },
  {
    id: 'cust_012',
    name: 'William Johnson',
    email: 'william.johnson@email.com',
    phone: '+1 (555) 567-8902',
    address: '789 Redwood Street, Jacksonville, FL 32201',
    totalSpend: 3289.50,
    loyaltyPoints: 328,
    tier: 'gold',
    lastVisit: '2025-02-03T09:45:00Z',
    joinedDate: '2023-06-25T11:20:00Z',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Frequent buyer - electronics category',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'online',
      referredBy: null,
    },
  },
  {
    id: 'cust_013',
    name: 'Ava Martinez',
    email: 'ava.martinez@email.com',
    phone: '+1 (555) 678-9013',
    address: '321 Cypress Avenue, Columbus, OH 43201',
    totalSpend: 1890.25,
    loyaltyPoints: 189,
    tier: 'silver',
    lastVisit: '2025-02-01T13:00:00Z',
    joinedDate: '2023-08-30T16:15:00Z',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      newsletter: true,
    },
    metadata: {
      source: 'social-media',
      referredBy: 'cust_009',
    },
  },
  {
    id: 'cust_014',
    name: 'Alexander Lee',
    email: 'alexander.lee@email.com',
    phone: '+1 (555) 789-0124',
    address: '654 Magnolia Court, Charlotte, NC 28201',
    totalSpend: 5678.40,
    loyaltyPoints: 567,
    tier: 'gold',
    lastVisit: '2025-02-04T14:30:00Z',
    joinedDate: '2023-02-14T09:30:00Z',
    avatar: 'https://images.unsplash.com/photo-1507081323647-4d250478b919?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'VIP - early access to new products',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'referral',
      referredBy: 'cust_010',
    },
  },
  {
    id: 'cust_015',
    name: 'Mia White',
    email: 'mia.white@email.com',
    phone: '+1 (555) 890-1235',
    address: '987 Poplar Lane, Fort Worth, TX 76101',
    totalSpend: 423.60,
    loyaltyPoints: 42,
    tier: 'bronze',
    lastVisit: '2025-01-10T11:00:00Z',
    joinedDate: '2024-04-20T15:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: false,
      smsNotifications: false,
      newsletter: true,
    },
    metadata: {
      source: 'walk-in',
      referredBy: null,
    },
  },
  {
    id: 'cust_016',
    name: 'Benjamin Harris',
    email: 'benjamin.harris@email.com',
    phone: '+1 (555) 901-2346',
    address: '234 Beech Street, Indianapolis, IN 46201',
    totalSpend: 6234.90,
    loyaltyPoints: 623,
    tier: 'platinum',
    lastVisit: '2025-02-05T10:00:00Z',
    joinedDate: '2022-12-05T13:45:00Z',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Platinum tier - exclusive perks',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'online',
      referredBy: null,
    },
  },
  {
    id: 'cust_017',
    name: 'Charlotte Clark',
    email: 'charlotte.clark@email.com',
    phone: '+1 (555) 012-3457',
    address: '567 Dogwood Drive, Seattle, WA 98101',
    totalSpend: 1567.80,
    loyaltyPoints: 156,
    tier: 'silver',
    lastVisit: '2025-01-30T12:30:00Z',
    joinedDate: '2023-10-12T10:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Interested in sustainability products',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'social-media',
      referredBy: null,
    },
  },
  {
    id: 'cust_018',
    name: 'Lucas Lewis',
    email: 'lucas.lewis@email.com',
    phone: '+1 (555) 123-4568',
    address: '890 Sycamore Avenue, Denver, CO 80201',
    totalSpend: 2890.45,
    loyaltyPoints: 289,
    tier: 'silver',
    lastVisit: '2025-02-02T15:15:00Z',
    joinedDate: '2023-07-08T14:20:00Z',
    avatar: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      newsletter: false,
    },
    metadata: {
      source: 'walk-in',
      referredBy: 'cust_012',
    },
  },
  {
    id: 'cust_019',
    name: 'Amelia Walker',
    email: 'amelia.walker@email.com',
    phone: '+1 (555) 234-5680',
    address: '123 Cherry Lane, Boston, MA 02101',
    totalSpend: 8234.70,
    loyaltyPoints: 823,
    tier: 'platinum',
    lastVisit: '2025-02-05T14:00:00Z',
    joinedDate: '2022-10-18T09:15:00Z',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop',
    status: 'active',
    notes: 'Top customer - special discounts',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'referral',
      referredBy: 'cust_007',
    },
  },
  {
    id: 'cust_020',
    name: 'Henry Young',
    email: 'henry.young@email.com',
    phone: '+1 (555) 345-6781',
    address: '456 Plum Street, Nashville, TN 37201',
    totalSpend: 1123.55,
    loyaltyPoints: 112,
    tier: 'silver',
    lastVisit: '2025-01-25T10:30:00Z',
    joinedDate: '2023-11-22T12:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?w=400&h=400&fit=crop',
    status: 'active',
    notes: '',
    preferences: {
      emailNotifications: false,
      smsNotifications: true,
      newsletter: true,
    },
    metadata: {
      source: 'online',
      referredBy: null,
    },
  },
];

/**
 * Get customer by ID
 */
export const getCustomerById = (id) => {
  return mockCustomers.find(customer => customer.id === id);
};

/**
 * Get customers by tier
 */
export const getCustomersByTier = (tier) => {
  return mockCustomers.filter(customer => customer.tier === tier);
};

/**
 * Get top customers by spend
 */
export const getTopCustomers = (limit = 10) => {
  return [...mockCustomers]
    .sort((a, b) => b.totalSpend - a.totalSpend)
    .slice(0, limit);
};

/**
 * Search customers
 */
export const searchCustomers = (query) => {
  const lowerQuery = query.toLowerCase();
  return mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(lowerQuery) ||
    customer.email.toLowerCase().includes(lowerQuery) ||
    customer.phone.includes(query)
  );
};

/**
 * Calculate loyalty tier based on total spend
 */
export const calculateTier = (totalSpend) => {
  if (totalSpend >= 5000) return 'platinum';
  if (totalSpend >= 2000) return 'gold';
  if (totalSpend >= 1000) return 'silver';
  return 'bronze';
};

/**
 * Mock purchase history for demonstration
 * In Phase 28, this will be fetched from the database
 */
export const getMockPurchaseHistory = (customerId) => {
  return [
    {
      id: `order_${customerId}_001`,
      date: '2025-02-03T14:30:00Z',
      total: 234.50,
      items: 3,
      status: 'completed',
      paymentMethod: 'card',
    },
    {
      id: `order_${customerId}_002`,
      date: '2025-01-28T10:15:00Z',
      total: 156.80,
      items: 2,
      status: 'completed',
      paymentMethod: 'cash',
    },
    {
      id: `order_${customerId}_003`,
      date: '2025-01-15T16:45:00Z',
      total: 89.99,
      items: 1,
      status: 'completed',
      paymentMethod: 'card',
    },
    {
      id: `order_${customerId}_004`,
      date: '2024-12-20T11:20:00Z',
      total: 445.30,
      items: 5,
      status: 'completed',
      paymentMethod: 'card',
    },
  ];
};

export default mockCustomers;
