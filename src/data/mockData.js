export const CATEGORIES = [
  {
    id: 'drift',
    name: 'Pro Drifters',
    description: 'Precision slide kings for asphalt and indoor tracks.',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80',
    count: '12 Models',
    badge: 'Trending'
  },
  {
    id: 'crawler',
    name: 'Mini Crawlers',
    description: '1:24 scale off-road beasts that conquer any terrain.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    count: '8 Models',
    badge: 'Popular'
  },
  {
    id: 'basher',
    name: 'Monster Bashers',
    description: 'Heavy-duty stadium trucks built for maximum jumps and speed.',
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80',
    count: '15 Models',
    badge: 'Best Sellers'
  },
  {
    id: 'nitro',
    name: 'Nitro Gas Beasts',
    description: 'Real exhaust, loud engines, and incredible top speeds.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=80',
    count: '6 Models',
    badge: 'Pro Tier'
  },
  {
    id: 'upgrades',
    name: 'Parts & Upgrades',
    description: 'Brushless combos, high-output LiPos, and custom alloy parts.',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
    count: '140+ Parts',
    badge: 'In Stock'
  }
];

export const PRODUCTS = [
  {
    id: 'p1',
    name: 'Traxxas Slash 4X4 VXL',
    category: 'basher',
    price: 399.99,
    originalPrice: 449.99,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80',
    scale: '1:10 Scale',
    power: 'Electric Brushless',
    speed: '60+ MPH',
    drive: '4WD Shaft Drive',
    badge: 'Best Seller',
    featured: true,
    description: 'The standard for short-course RC trucks. Equipped with a Velineon brushless motor system, heavy duty driveshafts, and TSM stability management to handle speed and dirt with absolute control.',
    specs: {
      length: '568mm',
      weight: '2.16kg',
      esc: 'VXL-3s Waterproof',
      motor: 'Velineon 3500 Brushless',
      chassis: 'Modular Composite Tub',
      batteryReq: '2S or 3S LiPo Battery'
    }
  },
  {
    id: 'p2',
    name: 'Axial SCX24 Deadbolt 4WD',
    category: 'crawler',
    price: 124.99,
    originalPrice: 124.99,
    rating: 4.7,
    reviewsCount: 98,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    scale: '1:24 Scale',
    power: 'Electric Brushed',
    speed: '5+ MPH (High Torque)',
    drive: '4WD Worm Gear',
    badge: 'Top Crawler',
    featured: true,
    description: 'Compact yet extremely capable rock crawler. Fully assembled and ready to run. Features realistic steel chassis frame rails, full-time 4WD, and dynamic suspension that crawls over obstacles with ease.',
    specs: {
      length: '199mm',
      weight: '0.22kg',
      esc: 'Horizon 2-in-1 ESC/RX',
      motor: 'Dynamite 88T Brushed',
      chassis: 'Steel C-Channel Rails',
      batteryReq: 'Included 2S LiPo with USB Charger'
    }
  },
  {
    id: 'p3',
    name: 'Kyosho Fazer Mk2 Chevy El Camino',
    category: 'drift',
    price: 229.99,
    originalPrice: 249.99,
    rating: 4.9,
    reviewsCount: 56,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80',
    scale: '1:10 Scale',
    power: 'Electric Brushed',
    speed: '25+ MPH',
    drive: '4WD Shaft Drive',
    badge: 'Style Icon',
    featured: true,
    description: 'Exquisite scale detail meets agile street handling. Includes factory-finished body with chrome bumpers and scale wheels. High efficiency 4WD drivetrain makes it perfect for slide-drifting or high-speed runs.',
    specs: {
      length: '460mm',
      weight: '1.65kg',
      esc: 'KA060-91W Waterproof',
      motor: 'G14L 14-Turn Brushed',
      chassis: 'Bathtub Tub Style',
      batteryReq: '7.2V NiMH or 2S LiPo (T-Plug)'
    }
  },
  {
    id: 'p4',
    name: 'ARRMA Kraton 6S BLX Speed Monster',
    category: 'basher',
    price: 579.99,
    originalPrice: 599.99,
    rating: 4.9,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=1000&q=80',
    scale: '1:8 Scale',
    power: 'Electric Brushless (6S)',
    speed: '70+ MPH',
    drive: '4WD Metal Gears',
    badge: 'Beast Mode',
    featured: true,
    description: 'An absolute animal of a monster truck. Designed to blast through extreme terrain, take massive air jumps, and reach speeds over 70 MPH on 6S power. Complete with Spektrum Smart electronics and anodized aluminum chassis.',
    specs: {
      length: '594mm',
      weight: '4.85kg',
      esc: 'Spektrum Firma 150A Smart',
      motor: 'Spektrum Firma 2050KV Brushless',
      chassis: '3mm 6061-T6 Aluminum',
      batteryReq: 'Two 3S LiPo or One 6S LiPo (IC5/EC5)'
    }
  },
  {
    id: 'p5',
    name: 'Tamiya TT-02 Subaru Impreza Kit',
    category: 'drift',
    price: 149.99,
    originalPrice: 149.99,
    rating: 4.6,
    reviewsCount: 77,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
    scale: '1:10 Scale',
    power: 'Electric Brushed',
    speed: '20+ MPH',
    drive: '4WD Shaft Drive',
    badge: 'Build Kit',
    featured: false,
    description: 'The legendary assembly kit. Great entry-level touring/rally car. Builders get to paint the polycarbonate shell, install the electronics, and fine-tune suspension configurations. Highly upgradable chassis.',
    specs: {
      length: '441mm',
      weight: '1.45kg',
      esc: 'TBLE-04S Included',
      motor: '540-Brushed Motor',
      chassis: 'Bathtub tub frame',
      batteryReq: '7.2V NiMH Battery and 2-Ch Radio System'
    }
  },
  {
    id: 'p6',
    name: 'Savage X 4.6 Nitro Monster Truck',
    category: 'nitro',
    price: 629.99,
    originalPrice: 669.99,
    rating: 4.8,
    reviewsCount: 39,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1000&q=80',
    scale: '1:8 Scale',
    power: 'Nitro Glow Engine',
    speed: '45+ MPH',
    drive: '4WD Dual Disk Brake',
    badge: 'Nitro Power',
    featured: false,
    description: 'The legendary raw sound and power of a real nitro gas engine! Features the massive F4.6 engine, 2-speed transmission for torque and high-speed shifts, and the indestructible TVP (Twin Vertical Plate) chassis design.',
    specs: {
      length: '534mm',
      weight: '4.90kg',
      engine: 'Nitro Star F4.6 (2.9 Horsepower)',
      transmission: '2-Speed Automatic Shift',
      chassis: 'Twin Vertical Plate Aluminum',
      fuelReq: '20% Nitro RC Fuel and Glow Igniter'
    }
  },
  {
    id: 'p7',
    name: 'Nitro-X 3S Brushless Combo Kit',
    category: 'upgrades',
    price: 89.99,
    originalPrice: 99.99,
    rating: 4.5,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
    scale: 'Universal 1:10',
    power: '4000KV Motor + 120A ESC',
    speed: 'Extreme Upgrade',
    drive: 'N/A',
    badge: 'Top Upgrade',
    featured: false,
    description: 'Transform your brushed 1:10 RC car into a brushless rocket! Includes a high efficiency 4-pole 4000KV brushless motor and a waterproof 120A ESC with built-in programming capabilities.',
    specs: {
      motorKV: '4000KV',
      continuousCurrent: '120A',
      cellsSupported: '2S - 3S LiPo',
      connectorType: 'T-Plug / Deans',
      protection: 'Thermal and Low Voltage Cutoff'
    }
  },
  {
    id: 'p8',
    name: 'Gens Ace 3S 5000mAh LiPo Battery',
    category: 'upgrades',
    price: 49.99,
    originalPrice: 49.99,
    rating: 4.7,
    reviewsCount: 231,
    image: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&w=600&q=80',
    scale: 'Standard Box Size',
    power: '11.1V 3S LiPo 50C',
    speed: 'Max Runtime',
    drive: 'N/A',
    badge: 'Popular',
    featured: false,
    description: 'High capacity, reliable battery pack for brushless RC systems. Delivers intense acceleration punch and long runtimes. Packed in a hard case for maximum crash protection.',
    specs: {
      capacity: '5000mAh',
      voltage: '11.1V (3S)',
      dischargeRate: '50C Continuous',
      connector: 'XT60 / Deans adapter included',
      dimensions: '138mm x 46mm x 38mm'
    }
  }
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Alex Mercer',
    role: 'Semi-Pro RC Racer',
    rating: 5,
    date: '2026-05-14',
    title: 'The Kraton 6S is a certified beast!',
    content: 'Took this monster out to the local BMX track and cleared 30-foot gaps with ease. The speed is absolutely terrifying on a full 6S LiPo. Build quality is exceptional and parts are easy to find.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r2',
    name: 'Sarah Jenkins',
    role: 'Backyard Basher',
    rating: 5,
    date: '2026-06-01',
    title: 'Incredible crawler performance',
    content: 'The SCX24 is the perfect little desktop crawler. I built a course out of rocks, textbooks, and remote controllers on my floor, and it handles everything like a champ. Highly recommend this for indoor fun!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r3',
    name: 'David Zhao',
    role: 'Tuning Enthusiast',
    rating: 4,
    date: '2026-06-11',
    title: 'Great upgrade combo, runs hot',
    content: 'Installed the Nitro-X brushless combo in my old brushed Buggy. It completely revitalized the car, quadrupling its speed. It does run a bit hot on a 3S battery, so make sure to get a cooling fan for the ESC.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  }
];

export const BRANDS = [
  { name: 'Traxxas', logo: 'TRAXXAS' },
  { name: 'Axial Racing', logo: 'AXIAL' },
  { name: 'Kyosho Corp', logo: 'KYOSHO' },
  { name: 'Tamiya', logo: 'TAMIYA' },
  { name: 'ARRMA RC', logo: 'ARRMA' },
  { name: 'HPI Racing', logo: 'HPI RACING' },
  { name: 'Losi Products', logo: 'LOSI' }
];
