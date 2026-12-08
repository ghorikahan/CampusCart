import bcrypt from "bcryptjs";
import { connectDB } from "../src/lib/db";
import { User } from "../src/models/User";
import { Listing } from "../src/models/Listing";
import { Enquiry } from "../src/models/Enquiry";
import { Favorite } from "../src/models/Favorite";
import { Notification } from "../src/models/Notification";
import { RateLimit } from "../src/models/RateLimit";

export async function seedTestDatabase() {
  const testUri = process.env.MONGODB_URI_TEST || "mongodb://127.0.0.1:27017/campuscart_test";
  console.log(`🌱 Seeding Test Database at: ${testUri}...`);

  await connectDB(testUri);

  // 1. Wipe test database collections
  await Promise.all([
    User.deleteMany({}),
    Listing.deleteMany({}),
    Enquiry.deleteMany({}),
    Favorite.deleteMany({}),
    Notification.deleteMany({}),
    RateLimit.deleteMany({}),
  ]);

  // 2. Create password hash
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash("password123", salt);

  const threeDaysAgo = new Date(Date.now() - 3 * 86400000);
  const fourDaysAgo = new Date(Date.now() - 4 * 86400000);
  const fiveDaysAgo = new Date(Date.now() - 5 * 86400000);
  const tenDaysAgo = new Date(Date.now() - 10 * 86400000);

  // 3. Create Users
  const seller = await User.create({
    name: "Seller Sam",
    email: "seller@campus.edu",
    passwordHash,
    bio: "Computer science senior selling pre-loved gadgets and books.",
    university: "Delhi University",
    course: "B.Tech Computer Science",
    city: "New Delhi",
    contactPreference: "IN_APP",
    phone: "+91 98765 11111",
    showPhone: true,
    authProvider: "CREDENTIALS",
    location: {
      type: "Point",
      coordinates: [77.209, 28.692],
    },
  });

  const buyer = await User.create({
    name: "Buyer Bob",
    email: "buyer@campus.edu",
    passwordHash,
    bio: "First year literature student looking for essentials.",
    university: "Delhi University",
    course: "B.A. English",
    city: "New Delhi",
    contactPreference: "IN_APP",
    phone: "+91 98765 22222",
    showPhone: true,
    authProvider: "CREDENTIALS",
    location: {
      type: "Point",
      coordinates: [77.208, 28.691],
    },
  });

  const alex = await User.create({
    name: "Alex Chen",
    email: "alex.chen@campus.edu",
    passwordHash,
    bio: "Computer engineering junior. Pre-loved gadgets & verified textbooks.",
    university: "Delhi University",
    course: "B.Tech Computer Science",
    city: "New Delhi",
    contactPreference: "IN_APP",
    phone: "+91 98765 33333",
    showPhone: true,
    authProvider: "CREDENTIALS",
    location: {
      type: "Point",
      coordinates: [77.21, 28.69],
    },
  });

  const priya = await User.create({
    name: "Priya Patel",
    email: "priya@campus.edu",
    passwordHash,
    bio: "First year economics student exploring campus trade.",
    university: "Delhi University",
    course: "B.A. Economics",
    city: "New Delhi",
    contactPreference: "IN_APP",
    phone: "+91 98765 44444",
    showPhone: false,
    authProvider: "CREDENTIALS",
    location: {
      type: "Point",
      coordinates: [77.207, 28.69],
    },
  });

  // 4. Create Listings for Seller Sam
  const bookListing = await Listing.create({
    seller: seller._id,
    title: "Engineering Physics Textbook Halliday",
    description: "Standard engineering textbook in good condition with no missing pages.",
    price: 450,
    category: "BOOKS",
    condition: "GOOD",
    listingType: "FOR_SALE",
    status: "AVAILABLE",
    isActive: true,
    viewCount: 14,
    locationText: "North Campus Library",
    location: {
      type: "Point",
      coordinates: [77.209, 28.692],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  const headphoneListing = await Listing.create({
    seller: seller._id,
    title: "Wireless Noise Cancelling Headphones",
    description: "Great battery life, crystal clear audio, Bluetooth 5.2 compatible.",
    price: 1800,
    category: "ELECTRONICS",
    condition: "LIKE_NEW",
    listingType: "FOR_SALE",
    status: "AVAILABLE",
    isActive: true,
    viewCount: 42,
    locationText: "Hostel Block A",
    location: {
      type: "Point",
      coordinates: [77.21, 28.693],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  const soldListing = await Listing.create({
    seller: seller._id,
    title: "Ergonomic Study Desk Chair",
    description: "Comfortable mesh back study chair. Already sold to another student.",
    price: 1200,
    category: "FURNITURE",
    condition: "GOOD",
    listingType: "FOR_SALE",
    status: "SOLD",
    isActive: true,
    viewCount: 29,
    soldAt: new Date(Date.now() - 2 * 86400000),
    locationText: "Main Gate",
    location: {
      type: "Point",
      coordinates: [77.211, 28.69],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1580481077197-9b2f6ef5c345?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  // Stale Reserved listing for Seller Sam (triggers "Needs Attention" STALE_RESERVED item)
  const staleReservedListing = await Listing.create({
    seller: seller._id,
    title: "Graphic Drawing Tablet Wacom",
    description: "Pressure sensitive drawing tablet for design and note taking.",
    price: 2500,
    category: "ELECTRONICS",
    condition: "LIKE_NEW",
    listingType: "FOR_SALE",
    status: "RESERVED",
    isActive: true,
    viewCount: 19,
    updatedAt: tenDaysAgo,
    locationText: "Arts Faculty Quad",
    location: {
      type: "Point",
      coordinates: [77.21, 28.691],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  // Zero view listing for Seller Sam (triggers "Needs Attention" ZERO_VIEWS item)
  const zeroViewListing = await Listing.create({
    seller: seller._id,
    title: "Discrete Mathematics Notes Binder",
    description: "Complete lecture notes and solved previous year question papers.",
    price: 200,
    category: "STATIONERY",
    condition: "GOOD",
    listingType: "FOR_SALE",
    status: "AVAILABLE",
    isActive: true,
    viewCount: 0,
    createdAt: threeDaysAgo,
    locationText: "Science Library",
    location: {
      type: "Point",
      coordinates: [77.209, 28.692],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  // 5. Create Listings for Buyer Bob (Buyer is also a student seller!)
  const buyerCalculator = await Listing.create({
    seller: buyer._id,
    title: "Texas Instruments TI-84 Plus CE Calculator",
    description: "Color screen graphing calculator. Perfect for calculus and statistics courses.",
    price: 4200,
    category: "ELECTRONICS",
    condition: "LIKE_NEW",
    listingType: "FOR_SALE",
    status: "AVAILABLE",
    isActive: true,
    viewCount: 16,
    locationText: "North Campus Metro",
    location: {
      type: "Point",
      coordinates: [77.208, 28.691],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  const buyerDeskLamp = await Listing.create({
    seller: buyer._id,
    title: "LED Study Desk Lamp with Wireless Charger",
    description: "Adjustable brightness, warm to cool white modes, integrated 10W phone charger.",
    price: 800,
    category: "FURNITURE",
    condition: "GOOD",
    listingType: "FOR_SALE",
    status: "SOLD",
    isActive: true,
    viewCount: 25,
    soldAt: fiveDaysAgo,
    locationText: "PG Hostel Gate",
    location: {
      type: "Point",
      coordinates: [77.208, 28.691],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  const buyerCalculusBook = await Listing.create({
    seller: buyer._id,
    title: "Calculus Early Transcendentals 8th Edition",
    description: "Essential reference book for multivariable calculus. No torn pages.",
    price: 650,
    category: "BOOKS",
    condition: "GOOD",
    listingType: "FOR_SALE",
    status: "RESERVED",
    isActive: true,
    viewCount: 11,
    locationText: "Maths Department Foyer",
    location: {
      type: "Point",
      coordinates: [77.208, 28.691],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1532012164546-f432f2e3777f?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  // 6. Create Listings for Alex Chen
  const alexBike = await Listing.create({
    seller: alex._id,
    title: "Campus Bicycle Hero Sprint",
    description: "Smooth 21-gear city bike. Includes lock and LED front light.",
    price: 3200,
    category: "OTHER",
    condition: "GOOD",
    listingType: "FOR_SALE",
    status: "AVAILABLE",
    isActive: true,
    viewCount: 38,
    locationText: "Sports Complex",
    location: {
      type: "Point",
      coordinates: [77.21, 28.69],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  const alexLabCoat = await Listing.create({
    seller: alex._id,
    title: "Lab Coat & Safety Goggles Chemistry Set",
    description: "Standard 100% cotton white lab coat (size M) with UV safety goggles.",
    price: 350,
    category: "STATIONERY",
    condition: "LIKE_NEW",
    listingType: "FOR_SALE",
    status: "AVAILABLE",
    isActive: true,
    viewCount: 9,
    locationText: "Chemistry Block",
    location: {
      type: "Point",
      coordinates: [77.21, 28.69],
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80",
        width: 600,
        height: 400,
      },
    ],
  });

  // 7. Create Favorites (Buyer Bob has favorited available textbook and sold chair)
  await Favorite.create([
    {
      user: buyer._id,
      listing: bookListing._id,
    },
    {
      user: buyer._id,
      listing: soldListing._id,
    },
  ]);

  // 8. Create Enquiries / Offers
  // A. Received by Seller Sam:
  // - Offer 1: Buyer Bob -> Seller Sam on Headphones (PENDING)
  const enquiry = await Enquiry.create({
    listing: headphoneListing._id,
    seller: seller._id,
    buyer: buyer._id,
    message: "Hi! Can you do 1600 for the headphones? I can pick up today from campus.",
    offerPrice: 1600,
    status: "PENDING",
  });

  // - Offer 2: Alex Chen -> Seller Sam on Drawing Tablet (STALE PENDING - 4 days ago)
  await Enquiry.create({
    listing: staleReservedListing._id,
    seller: seller._id,
    buyer: alex._id,
    message: "Hello Sam, can I test the pen pressure sensitivity tomorrow?",
    offerPrice: 2200,
    status: "PENDING",
    createdAt: fourDaysAgo,
  });

  // B. Received by Buyer Bob (Bob as Seller):
  // - Enquiry 1 on Bob's TI-84: Alex Chen -> Buyer Bob (PENDING)
  await Enquiry.create({
    listing: buyerCalculator._id,
    seller: buyer._id,
    buyer: alex._id,
    message: "Hey Bob, would you accept 3900 for the TI-84? Need it for my exams next week.",
    offerPrice: 3900,
    status: "PENDING",
  });

  // - Enquiry 2 on Bob's Desk Lamp: Seller Sam -> Buyer Bob (ACCEPTED)
  await Enquiry.create({
    listing: buyerDeskLamp._id,
    seller: buyer._id,
    buyer: seller._id,
    message: "Hi Bob, I would love to take the desk lamp at listed price 800.",
    offerPrice: 800,
    status: "ACCEPTED",
    responseMessage: "Accepted! I can meet you after classes at the library entrance.",
    respondedAt: fiveDaysAgo,
    createdAt: fiveDaysAgo,
  });

  // C. Sent by Buyer Bob (Bob as Buyer):
  // - Sent Offer 1: Buyer Bob -> Seller Sam on Headphones (PENDING) [enquiry above]
  // - Sent Offer 2: Buyer Bob -> Alex Chen on Campus Bicycle (ACCEPTED)
  await Enquiry.create({
    listing: alexBike._id,
    seller: alex._id,
    buyer: buyer._id,
    message: "Hi Alex! Would you take 3000 for the bike? Can pay in cash.",
    offerPrice: 3000,
    status: "ACCEPTED",
    responseMessage: "Sounds good Bob! Deal accepted, call or WhatsApp me to schedule pickup.",
    respondedAt: new Date(Date.now() - 1 * 86400000),
    createdAt: new Date(Date.now() - 2 * 86400000),
  });

  // - Sent Offer 3: Buyer Bob -> Alex Chen on Chemistry Lab Coat (REJECTED)
  await Enquiry.create({
    listing: alexLabCoat._id,
    seller: alex._id,
    buyer: buyer._id,
    message: "Can you do 200 for the lab coat?",
    offerPrice: 200,
    status: "REJECTED",
    responseMessage: "Sorry Bob, 350 is already 60% off the store price. Firm on price.",
    respondedAt: new Date(Date.now() - 1 * 86400000),
    createdAt: threeDaysAgo,
  });

  // D. Sent by Seller Sam (Sam as Buyer):
  // - Sent Offer 1: Seller Sam -> Alex Chen on Campus Bicycle (PENDING)
  await Enquiry.create({
    listing: alexBike._id,
    seller: alex._id,
    buyer: seller._id,
    message: "Hi Alex, is the bike still available? I can offer 2900.",
    offerPrice: 2900,
    status: "PENDING",
  });

  // 9. Create Notifications
  await Notification.create([
    {
      user: seller._id,
      type: "ENQUIRY_RECEIVED",
      title: "New Offer on Headphones",
      body: "Buyer Bob made an offer of ₹1,600 on your Wireless Noise Cancelling Headphones.",
      link: "/dashboard?tab=enquiries",
      readAt: null,
    },
    {
      user: seller._id,
      type: "SYSTEM",
      title: "Welcome to CampusCart!",
      body: "Your campus student trading account is verified and ready.",
      link: "/browse",
      readAt: null,
    },
    {
      user: buyer._id,
      type: "ENQUIRY_ACCEPTED",
      title: "Offer Accepted on Bicycle!",
      body: "Alex Chen accepted your offer of ₹3,000 for Campus Bicycle Hero Sprint.",
      link: "/dashboard?tab=sent",
      readAt: null,
    },
    {
      user: buyer._id,
      type: "ENQUIRY_RECEIVED",
      title: "New Offer on TI-84 Calculator",
      body: "Alex Chen made an offer of ₹3,900 on your TI-84 Plus CE Calculator.",
      link: "/dashboard?tab=enquiries",
      readAt: null,
    },
  ]);

  console.log("✔ Test database seeded successfully with Buyer and Seller data!");
  console.log(`  - Users: ${seller.email}, ${buyer.email}, ${alex.email}, ${priya.email}`);
  console.log(`  - Seller Sam Listings: 5 (Available: 3, Reserved: 1, Sold: 1)`);
  console.log(`  - Buyer Bob Listings: 3 (Available: 1, Reserved: 1, Sold: 1)`);
  console.log(`  - Alex Chen Listings: 2 (Available: 2)`);
  console.log(`  - Sent Offers for Buyer Bob: 3 (1 Pending, 1 Accepted, 1 Rejected)`);
  console.log(`  - Received Offers for Buyer Bob: 2 (1 Pending, 1 Accepted)`);
  console.log(`  - Enquiry ID: ${enquiry._id.toString()}`);

  return {
    seller,
    buyer,
    alex,
    priya,
    bookListing,
    headphoneListing,
    soldListing,
    staleReservedListing,
    zeroViewListing,
    buyerCalculator,
    buyerDeskLamp,
    buyerCalculusBook,
    alexBike,
    alexLabCoat,
    enquiry,
  };
}

if (require.main === module) {
  seedTestDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Test database seeding failed:", err);
      process.exit(1);
    });
}
