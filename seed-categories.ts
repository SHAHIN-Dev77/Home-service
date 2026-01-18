import dbConnect from './src/lib/db';
import Category from './src/models/Category';

const CATEGORY_QUESTIONS: Record<string, { id: string, label: string, options: string[] }[]> = {
    'AC': [
        { id: 'serviceType', label: '1️⃣ Type of AC Service', options: ['New AC Installation', 'AC Servicing', 'AC Repair', 'Gas Refill', 'AC Uninstall'] },
        { id: 'acType', label: '2️⃣ AC Type', options: ['Split AC', 'Window AC', 'Cassette AC'] },
        { id: 'buildingType', label: '3️⃣ Building Type', options: ['Residential House', 'Apartment', 'Office', 'Shop / Commercial'] },
        { id: 'totalFloors', label: '4️⃣ Total Number of Floors in Building', options: ['1 Floor', '2 Floors', '3–5 Floors', '6–10 Floors', '10+ Floors'] },
        { id: 'targetFloor', label: '5️⃣ Which Floor Is the Service Needed?', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor or Above'] },
        { id: 'outdoorLocation', label: '6️⃣ AC Outdoor Unit Location', options: ['Inside Balcony', 'Outside Wall', 'Roof Top', 'Not Sure'] },
        { id: 'liftAvailable', label: '7️⃣ Lift Available?', options: ['Yes', 'No'] },
    ],
    'Electrical': [
        { id: 'workType', label: '1️⃣ Type of Electrical Work', options: ['New Wiring', 'Switch / Socket Repair', 'Fan Installation', 'Light Installation', 'DB / MCB Problem', 'Short Circuit Issue'] },
        { id: 'propertyType', label: '2️⃣ Property Type', options: ['House', 'Apartment', 'Office', 'Shop'] },
        { id: 'workLocation', label: '3️⃣ Work Location', options: ['Inside Room', 'Outside Area', 'Whole House'] },
        { id: 'urgency', label: '4️⃣ Urgency Level', options: ['Normal', 'Urgent (Today)', 'Emergency'] },
    ],
    'Plumbing': [
        { id: 'problemType', label: '1️⃣ Plumbing Problem Type', options: ['Water Leakage', 'Pipe Installation', 'Basin / Sink Repair', 'Toilet Commode Repair', 'Water Tank Issue', 'Blockage / Choking'] },
        { id: 'workArea', label: '2️⃣ Area of Work', options: ['Bathroom', 'Kitchen', 'Roof', 'Outside Drain Line'] },
        { id: 'floor', label: '3️⃣ Building Floor', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor or Above'] },
        { id: 'waterSupply', label: '4️⃣ Water Supply Type', options: ['WASA', 'Submersible Pump', 'Overhead Tank'] },
    ],
    'Shifting': [
        { id: 'shiftingType', label: '1️⃣ Shifting Type', options: ['Home Shifting', 'Office Shifting', 'Single Room Shifting'] },
        { id: 'fromFloor', label: '2️⃣ From Location Floor', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor or Above'] },
        { id: 'toFloor', label: '3️⃣ To Location Floor', options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor or Above'] },
        { id: 'liftAvailable', label: '4️⃣ Lift Available?', options: ['Yes (Both Places)', 'Yes (One Place)', 'No'] },
        { id: 'items', label: '5️⃣ Items to Shift', options: ['Few Items', 'Medium (1–2 Rooms)', 'Full House'] },
    ]
};

async function seed() {
    await dbConnect();
    console.log('Connected to DB');

    for (const [name, questions] of Object.entries(CATEGORY_QUESTIONS)) {
        await Category.findOneAndUpdate(
            { name },
            { name, questions, leadPrice: 100 },
            { upsert: true, new: true }
        );
        console.log(`Seeded ${name}`);
    }

    process.exit(0);
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});
