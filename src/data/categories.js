export const CATEGORIES = [
  {
    id: 'vehicles',
    name: 'Vehicles',
    siName: 'වාහන',
    icon: 'Car',
    subFilters: [
      { key: 'subType', label: 'Vehicle Type', options: ['All', 'Cars', 'Vans', 'Bikes & Scooters', 'SUVs', 'Lorries'] },
      { key: 'transmission', label: 'Transmission', options: ['All', 'Auto', 'Manual'] },
      { key: 'driverOption', label: 'Driver', options: ['All', 'Self-Drive', 'With Driver'] }
    ]
  },
  {
    id: 'spaces',
    name: 'Spaces & Rooms',
    siName: 'බෝඩිම් සහ කාමර',
    icon: 'Home',
    subFilters: [
      { key: 'subType', label: 'Space Type', options: ['All', 'Boarding Rooms', 'Annexes', 'Houses', 'Offices', 'Event Halls'] },
      { key: 'bathroom', label: 'Bathroom', options: ['All', 'Attached Bath', 'Shared Bath'] },
      { key: 'tenantType', label: 'For Whom', options: ['All', 'Students', 'Working Professionals', 'Families'] }
    ]
  },
  {
    id: 'cameras',
    name: 'Cameras & Gear',
    siName: 'කැමරා සහ ඩ්‍රෝන්',
    icon: 'Camera',
    subFilters: [
      { key: 'subType', label: 'Gear Type', options: ['All', 'DSLR / Mirrorless', 'Lenses', 'Drones', 'Gimbals & Audio', 'Lighting'] },
      { key: 'brand', label: 'Brand', options: ['All', 'Canon', 'Sony', 'Nikon', 'DJI', 'GoPro'] }
    ]
  },
  {
    id: 'tools',
    name: 'Tools & Equipment',
    siName: 'උපකරණ සහ ටූල්ස්',
    icon: 'Wrench',
    subFilters: [
      { key: 'subType', label: 'Tool Type', options: ['All', 'Power Tools', 'Construction Gear', 'Generators', 'Ladders & Scaffolding'] },
      { key: 'powerSource', label: 'Power', options: ['All', 'Cordless / Battery', 'Electric', 'Fuel'] }
    ]
  },
  {
    id: 'camping',
    name: 'Camping & Outdoor',
    siName: 'කෑම්පින් භාණ්ඩ',
    icon: 'Tent',
    subFilters: [
      { key: 'subType', label: 'Item Type', options: ['All', 'Tents', 'Sleeping Bags', 'Cooking Gear', 'Backpacks'] },
      { key: 'capacity', label: 'Capacity', options: ['All', '1-2 Person', '3-4 Person', '5+ Group'] }
    ]
  },
  {
    id: 'electronics',
    name: 'Electronics',
    siName: 'ඉලෙක්ට්‍රොනික්ස්',
    icon: 'Laptop',
    subFilters: [
      { key: 'subType', label: 'Device Type', options: ['All', 'Laptops', 'Projectors', 'Sound Systems', 'Gaming Consoles'] }
    ]
  },
  {
    id: 'events',
    name: 'Events & Parties',
    siName: 'උත්සව භාණ්ඩ',
    icon: 'Sparkles',
    subFilters: [
      { key: 'subType', label: 'Event Item', options: ['All', 'Marquee Tents', 'Chairs & Tables', 'DJ & Lights', 'Decorations'] }
    ]
  }
];

export const PRICE_RANGES = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under Rs. 2,500', min: 0, max: 2500 },
  { label: 'Rs. 2,500 - 10,000', min: 2500, max: 10000 },
  { label: 'Rs. 10,000 - 25,000', min: 10000, max: 25000 },
  { label: 'Above Rs. 25,000', min: 25000, max: Infinity }
];