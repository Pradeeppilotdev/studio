export type Hall = {
  id: number;
  name: string;
  capacity: number;
  location: string;
  incharge: string;
  images: string[];
};

export const halls: Hall[] = [
  {
    id: 1,
    name: "Platinum Jubilee",
    capacity: 1500,
    location: "Main Block",
    incharge: "Dr. R. Senthil",
    images: ["https://ccrtindia.gov.in/wp-content/uploads/2020/11/IMG_1573-scaled.jpg", "https://i.pinimg.com/originals/ea/d6/da/ead6dafd5bfd3f07404c47c2ec08339a.jpg"],
  },
  {
    id: 2,
    name: "Hemavathi Hall",
    capacity: 300,
    location: "Convention Center",
    incharge: "Mr. K. Kumar",
    images: ["https://wallpapers.com/images/hd/college-lecture-hall-png-05242024-pbnubcnk0vruwoor.png", "https://www.tun.com/blog/wp-content/uploads/2019/02/12-Jobs-for-a-History-Degree-5-1024x538.jpg"],
  },
  {
    id: 3,
    name: "Pearl Hall",
    capacity: 200,
    location: "MBA Block",
    incharge: "Dr. P. Vimala",
    images: ["https://www.dsc.du.ac.in/wp-content/uploads/2022/03/seminar-hall-878-scaled.jpg", "https://ctl.wustl.edu/wp-content/uploads/2022/04/DSCF7388-1200x800.jpg"],
  },
  {
    id: 4,
    name: "Sapphire Hall",
    capacity: 250,
    location: "IT Park",
    incharge: "Ms. S. Geetha",
    images: ["https://i.pinimg.com/originals/ea/d6/da/ead6dafd5bfd3f07404c47c2ec08339a.jpg", "https://www.wgtn.ac.nz/__data/assets/image/0003/2035056/large-theatre-RH-LT1-2.jpg"],
  },
  {
    id: 5,
    name: "Edison Hall",
    capacity: 150,
    location: "EEE Block",
    incharge: "Mr. T. Anand",
    images: ["https://ccrtindia.gov.in/wp-content/uploads/2020/11/IMG_1573-scaled.jpg", "https://cdn.pixabay.com/photo/2017/09/22/12/41/room-2775442_1280.jpg"],
  },
  {
    id: 6,
    name: "Mount Everest",
    capacity: 180,
    location: "Civil Block",
    incharge: "Dr. N. Murali",
    images: ["https://wallpapers.com/images/hd/college-lecture-hall-png-05242024-pbnubcnk0vruwoor.png", "https://www.tun.com/blog/wp-content/uploads/2019/02/12-Jobs-for-a-History-Degree-5-1024x538.jpg"],
  },
  {
    id: 7,
    name: "Diamond Hall",
    capacity: 400,
    location: "Convention Center",
    incharge: "Mr. K. Kumar",
    images: ["https://www.dsc.du.ac.in/wp-content/uploads/2022/03/seminar-hall-878-scaled.jpg", "https://ctl.wustl.edu/wp-content/uploads/2022/04/DSCF7388-1200x800.jpg"],
  },
  {
    id: 8,
    name: "Emerald Hall",
    capacity: 220,
    location: "Admin Block",
    incharge: "Mrs. L. Priya",
    images: ["https://i.pinimg.com/originals/ea/d6/da/ead6dafd5bfd3f07404c47c2ec08339a.jpg", "https://www.wgtn.ac.nz/__data/assets/image/0003/2035056/large-theatre-RH-LT1-2.jpg"],
  },
  {
    id: 9,
    name: "Dharmavathi",
    capacity: 120,
    location: "ECE Block",
    incharge: "Dr. G. Suresh",
    images: ["https://ccrtindia.gov.in/wp-content/uploads/2020/11/IMG_1573-scaled.jpg", "https://cdn.pixabay.com/photo/2017/09/22/12/41/room-2775442_1280.jpg"],
  },
  {
    id: 10,
    name: "Citrine Hall",
    capacity: 100,
    location: "Mechanical Block",
    incharge: "Mr. V. Raja",
    images: ["https://wallpapers.com/images/hd/college-lecture-hall-png-05242024-pbnubcnk0vruwoor.png", "https://www.tun.com/blog/wp-content/uploads/2019/02/12-Jobs-for-a-History-Degree-5-1024x538.jpg"],
  },
  {
    id: 11,
    name: "Dhenuka Hall",
    capacity: 90,
    location: "Science Block",
    incharge: "Dr. A. Meena",
    images: ["https://www.dsc.du.ac.in/wp-content/uploads/2022/03/seminar-hall-878-scaled.jpg", "https://ctl.wustl.edu/wp-content/uploads/2022/04/DSCF7388-1200x800.jpg"],
  },
  {
    id: 12,
    name: "Darbar Hall",
    capacity: 500,
    location: "Main Block",
    incharge: "Dr. R. Senthil",
    images: ["https://i.pinimg.com/originals/ea/d6/da/ead6dafd5bfd3f07404c47c2ec08339a.jpg", "https://www.wgtn.ac.nz/__data/assets/image/0003/2035056/large-theatre-RH-LT1-2.jpg"],
  },
  {
    id: 13,
    name: "Spinel Hall",
    capacity: 150,
    location: "IT Park",
    incharge: "Ms. S. Geetha",
    images: ["https://ccrtindia.gov.in/wp-content/uploads/2020/11/IMG_1573-scaled.jpg", "https://cdn.pixabay.com/photo/2017/09/22/12/41/room-2775442_1280.jpg"],
  },
  {
    id: 14,
    name: "Ruby Hall",
    capacity: 180,
    location: "Convention Center",
    incharge: "Mr. K. Kumar",
    images: ["https://wallpapers.com/images/hd/college-lecture-hall-png-05242024-pbnubcnk0vruwoor.png", "https://www.tun.com/blog/wp-content/uploads/2019/02/12-Jobs-for-a-History-Degree-5-1024x538.jpg"],
  },
  {
    id: 15,
    name: "Display Hall",
    capacity: 300,
    location: "Library Block",
    incharge: "Mr. J. David",
    images: ["https://www.dsc.du.ac.in/wp-content/uploads/2022/03/seminar-hall-878-scaled.jpg", "https://ctl.wustl.edu/wp-content/uploads/2022/04/DSCF7388-1200x800.jpg"],
  },
  {
    id: 16,
    name: "MBA Seminar Hall",
    capacity: 250,
    location: "MBA Block",
    incharge: "Dr. P. Vimala",
    images: ["https://i.pinimg.com/originals/ea/d6/da/ead6dafd5bfd3f07404c47c2ec08339a.jpg", "https://www.wgtn.ac.nz/__data/assets/image/0003/2035056/large-theatre-RH-LT1-2.jpg"],
  },
];
