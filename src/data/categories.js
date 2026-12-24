export const CATEGORIES = [
  {
    id: 'spaces',
    name: 'Spaces & Rooms',
    siName: 'බෝඩිම් සහ නිවාස',
    icon: 'Home',
    subTypes: ['All', 'Boarding Rooms', 'Annexes', 'Houses', 'Offices', 'Event Halls'],
    radioGroups: [
      {
        key: 'bedrooms',
        label: 'Bedrooms / Layout',
        options: ['All', '1BR 1 Kitchen 1 Bath', '2BR 1 Kitchen 1 Bath', '3BR+ House', 'Single Room Only']
      },
      {
        key: 'parking',
        label: 'Vehicle Parking',
        options: ['All', 'No parking', 'Bikes only', '1 Car', '1 Car and bike']
      }
    ],
    checkboxFilters: [
      { key: 'attachedBath', label: 'Attach bath' },
      { key: 'hasParking', label: 'Parking' },
      { key: 'separateWater', label: 'Separate water bill' },
      { key: 'separateElectricity', label: 'Separate electricity bill' },
      { key: 'garbageDisposal', label: 'Garbage disposal' }
    ],
    selectGroups: [
      {
        key: 'persons',
        label: 'Persons',
        options: ['All', '01 Person', '02 Person', 'Couple', 'Group']
      },
      {
        key: 'gender',
        label: 'Gender',
        options: ['All', 'M', 'M/M', 'M/F', 'F/F']
      }
    ]
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    siName: 'වාහන',
    icon: 'Car',
    subTypes: ['All', 'Cars', 'Vans', 'Bikes & Scooters', 'SUVs', 'Lorries'],
    radioGroups: [
      {
        key: 'transmission',
        label: 'Transmission',
        options: ['All', 'Auto', 'Manual']
      },
      {
        key: 'driverOption',
        label: 'Driver Option',
        options: ['All', 'Self-Drive', 'With Driver']
      }
    ],
    checkboxFilters: [
      { key: 'fullInsurance', label: 'Full Insurance' },
      { key: 'ac', label: 'Air Conditioned (A/C)' },
      { key: 'unlimitedMileage', label: 'Unlimited Mileage' }
    ],
    selectGroups: [
      {
        key: 'fuel',
        label: 'Fuel Type',
        options: ['All', 'Petrol', 'Hybrid', 'Diesel', 'Electric']
      }
    ]
  },
  {
    id: 'cameras',
    name: 'Cameras & Gear',
    siName: 'කැමරා සහ ඩ්‍රෝන්',
    icon: 'Camera',
    subTypes: ['All', 'DSLR / Mirrorless', 'Lenses', 'Drones', 'Gimbals & Audio', 'Lighting'],
    radioGroups: [
      {
        key: 'brand',
        label: 'Brand',
        options: ['All', 'Canon', 'Sony', 'Nikon', 'DJI', 'GoPro']
      }
    ],
    checkboxFilters: [
      { key: 'extraBattery', label: 'Extra Batteries Included' },
      { key: 'sdCard', label: 'Memory Card Included' },
      { key: 'carryBag', label: 'Carry Bag / Case' }
    ],
    selectGroups: []
  },
  {
    id: 'tools',
    name: 'Tools & Equipment',
    siName: 'උපකරණ සහ ටූල්ස්',
    icon: 'Wrench',
    subTypes: ['All', 'Power Tools', 'Construction Gear', 'Generators', 'Ladders & Scaffolding'],
    radioGroups: [
      {
        key: 'powerSource',
        label: 'Power Source',
        options: ['All', 'Cordless / Battery', 'Electric', 'Fuel']
      }
    ],
    checkboxFilters: [
      { key: 'deliveryAvailable', label: 'Site Delivery Available' },
      { key: 'operatorAvailable', label: 'Operator Available' }
    ],
    selectGroups: []
  },
  {
    id: 'camping',
    name: 'Camping & Outdoor',
    siName: 'කෑම්පින් භාණ්ඩ',
    icon: 'Tent',
    subTypes: ['All', 'Tents', 'Sleeping Bags', 'Cooking Gear', 'Backpacks'],
    radioGroups: [
      {
        key: 'capacity',
        label: 'Capacity',
        options: ['All', '1-2 Person', '3-4 Person', '5+ Group']
      }
    ],
    checkboxFilters: [
      { key: 'waterproof', label: 'Waterproof Rainfly' },
      { key: 'mattressIncluded', label: 'Sleeping Mat Included' }
    ],
    selectGroups: []
  },
  {
    id: 'electronics',
    name: 'Electronics',
    siName: 'ඉලෙක්ට්‍රොනික්ස්',
    icon: 'Laptop',
    subTypes: ['All', 'Laptops', 'Projectors', 'Sound Systems', 'Gaming Consoles'],
    radioGroups: [],
    checkboxFilters: [
      { key: 'cablesIncluded', label: 'All Cables & Chargers' },
      { key: 'deliveryAvailable', label: 'Delivery Available' }
    ],
    selectGroups: []
  },
  {
    id: 'events',
    name: 'Events & Parties',
    siName: 'උත්සව භාණ්ඩ',
    icon: 'Sparkles',
    subTypes: ['All', 'Marquee Tents', 'Chairs & Tables', 'DJ & Lights', 'Decorations'],
    radioGroups: [],
    checkboxFilters: [
      { key: 'setupIncluded', label: 'Setup & Transport Included' }
    ],
    selectGroups: []
  }
];

export const PRICE_RANGES = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under Rs. 2,500', min: 0, max: 2500 },
  { label: 'Rs. 2,500 - 10,000', min: 2500, max: 10000 },
  { label: 'Rs. 10,000 - 25,000', min: 10000, max: 25000 },
  { label: 'Above Rs. 25,000', min: 25000, max: Infinity }
];