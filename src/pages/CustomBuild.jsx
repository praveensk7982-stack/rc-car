import { useMemo, useState } from 'react';
import {
  BatteryCharging,
  Check,
  Gauge,
  Paintbrush,
  ShoppingCart,
  Sparkles,
  Tag,
  Zap,
} from 'lucide-react';
import heroCar from '../assets/hero.png';
import { useCart } from '../context/CartContext';

const carTypes = [
  { id: 'drift', name: 'Drift Spec', price: 189, detail: 'Low stance, fast steering, street setup' },
  { id: 'crawler', name: 'Rock Crawler', price: 219, detail: 'High clearance, torque tune, trail control' },
  { id: 'basher', name: 'Speed Basher', price: 249, detail: 'Wide arms, reinforced shell, jump ready' },
  { id: 'buggy', name: 'Race Buggy', price: 269, detail: 'Light chassis, track grip, sharp handling' },
];

const colors = [
  { id: 'nitro-red', name: 'Nitro Red', value: '#FF3838', price: 0 },
  { id: 'neon-cyan', name: 'Neon Cyan', value: '#00E5FF', price: 14 },
  { id: 'volt-green', name: 'Volt Green', value: '#00FF66', price: 14 },
  { id: 'sunburst', name: 'Sunburst', value: '#FFBD00', price: 10 },
  { id: 'stealth', name: 'Stealth Graphite', value: '#6B7280', price: 18 },
];

const motors = [
  { id: 'brushed', name: '540 Brushed', price: 0, detail: 'Smooth learner power' },
  { id: 'brushless', name: '3300KV Brushless', price: 69, detail: 'Punchy all-round speed' },
  { id: 'race', name: '5200KV Race Motor', price: 119, detail: 'Track-ready acceleration' },
];

const batteries = [
  { id: 'nimh', name: '7.2V NiMH Pack', price: 0, detail: 'Reliable starter runtime' },
  { id: 'lipo2s', name: '2S LiPo 5200mAh', price: 44, detail: 'Longer, lighter sessions' },
  { id: 'lipo3s', name: '3S LiPo 6500mAh', price: 88, detail: 'Maximum voltage punch' },
];

const tires = [
  { id: 'street', name: 'Street Slicks', price: 0, detail: 'Clean asphalt grip' },
  { id: 'all-terrain', name: 'All-Terrain Blocks', price: 28, detail: 'Mixed surface control' },
  { id: 'crawler', name: 'Crawler Claws', price: 36, detail: 'Rock and trail bite' },
  { id: 'drift', name: 'Hard Drift Rings', price: 24, detail: 'Predictable sideways slides' },
];

const stickerPrice = 12;

const formatPrice = (value) => `$${value.toLocaleString('en-US')}`;

const CustomBuild = () => {
  const { addToCart } = useCart();
  const [selectedType, setSelectedType] = useState(carTypes[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedMotor, setSelectedMotor] = useState(motors[1]);
  const [selectedBattery, setSelectedBattery] = useState(batteries[1]);
  const [selectedTires, setSelectedTires] = useState(tires[0]);
  const [stickerName, setStickerName] = useState('NITRO X');

  const cleanStickerName = stickerName.trim();
  const totalPrice = useMemo(() => {
    return (
      selectedType.price +
      selectedColor.price +
      selectedMotor.price +
      selectedBattery.price +
      selectedTires.price +
      (cleanStickerName ? stickerPrice : 0)
    );
  }, [cleanStickerName, selectedBattery, selectedColor, selectedMotor, selectedTires, selectedType]);

  const summaryItems = [
    ['Type', selectedType.name, selectedType.price],
    ['Color', selectedColor.name, selectedColor.price],
    ['Motor', selectedMotor.name, selectedMotor.price],
    ['Battery', selectedBattery.name, selectedBattery.price],
    ['Tires', selectedTires.name, selectedTires.price],
    ['Sticker', cleanStickerName || 'No sticker', cleanStickerName ? stickerPrice : 0],
  ];

  const handleAddBuildToCart = () => {
    addToCart({
      id: `custom-${Date.now()}`,
      name: cleanStickerName ? `${cleanStickerName} Custom Build` : 'Custom RC Build',
      price: totalPrice,
      image: heroCar,
      category: 'custom',
      scale: selectedType.name,
      rating: 'Custom',
      description: `${selectedColor.name} ${selectedType.name} with ${selectedMotor.name}, ${selectedBattery.name}, and ${selectedTires.name}.`,
    });
  };

  const OptionButton = ({ option, selected, onClick, accent = 'cyan' }) => (
    <button
      type="button"
      onClick={() => onClick(option)}
      className={`text-left rounded-2xl border p-4 transition-all ${
        selected
          ? accent === 'green'
            ? 'border-neon-green bg-neon-green/10 shadow-lg shadow-neon-green/10'
            : 'border-neon-cyan bg-neon-cyan/10 shadow-lg shadow-neon-cyan/10'
          : 'border-carbon-800 bg-carbon-900 hover:border-carbon-700 hover:bg-carbon-850'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold text-white">{option.name}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">{option.detail}</p>
        </div>
        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          selected ? 'border-transparent bg-white text-carbon-950' : 'border-carbon-700 text-transparent'
        }`}>
          <Check className="h-3.5 w-3.5" />
        </span>
      </div>
      <p className="mt-3 text-xs font-black text-neon-green">
        {option.price ? `+${formatPrice(option.price)}` : 'Included'}
      </p>
    </button>
  );

  return (
    <div className="min-h-screen bg-carbon-950 px-6 py-12 text-left md:px-12 animate-fade-in">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="grid gap-8 border-b border-carbon-800 pb-8 lg:grid-cols-[1fr_420px] lg:items-end">
          <div className="space-y-3">
            <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-neon-green">
              <Sparkles className="h-4 w-4" /> Factory custom shop
            </span>
            <h1 className="text-3xl font-black text-white md:text-5xl">
              BUILD YOUR{' '}
              <span className="bg-gradient-to-r from-neon-green via-neon-cyan to-nitro-yellow bg-clip-text text-transparent">
                CUSTOM RC
              </span>
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
              Pick the platform, tune the power system, choose your grip, and finish it with a custom name sticker.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-carbon-800 bg-carbon-900 p-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Build Time</p>
              <p className="mt-1 text-sm font-extrabold text-white">3-5 Days</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Warranty</p>
              <p className="mt-1 text-sm font-extrabold text-white">1 Year</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Tuned By</p>
              <p className="mt-1 text-sm font-extrabold text-white">NitroRC</p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-8">
            <section className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
              <div className="overflow-hidden rounded-2xl border border-carbon-800 bg-carbon-900">
                <div className="relative min-h-[320px] bg-carbon-950 p-6">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `linear-gradient(135deg, ${selectedColor.value}, transparent 48%, ${selectedColor.value})`,
                    }}
                  />
                  <div className="relative flex h-full min-h-[270px] flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/10 bg-carbon-900/80 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                        Live Preview
                      </span>
                      <span className="rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest text-carbon-950" style={{ backgroundColor: selectedColor.value }}>
                        {selectedColor.name}
                      </span>
                    </div>
                    <div className="relative mx-auto w-full max-w-[320px]">
                      <img
                        src={heroCar}
                        alt="Custom RC car preview"
                        className="relative z-10 w-full drop-shadow-2xl"
                      />
                      <div
                        className="absolute left-[17%] top-[22%] z-20 h-[32%] w-[66%] rounded-[45%] mix-blend-color opacity-80"
                        style={{ backgroundColor: selectedColor.value }}
                      />
                      {cleanStickerName && (
                        <div className="absolute left-1/2 top-[42%] z-30 -translate-x-1/2 -rotate-3 rounded-md border border-white/30 bg-carbon-950/90 px-3 py-1 text-center text-xs font-black uppercase text-white shadow-xl">
                          {cleanStickerName.slice(0, 14)}
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-black uppercase tracking-wider text-slate-400">
                      <span className="rounded-lg bg-carbon-900/80 py-2">{selectedMotor.name.split(' ')[0]}</span>
                      <span className="rounded-lg bg-carbon-900/80 py-2">{selectedBattery.name.split(' ')[0]}</span>
                      <span className="rounded-lg bg-carbon-900/80 py-2">{selectedTires.name.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-carbon-800 bg-carbon-900 p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Paintbrush className="h-4 w-4 text-neon-cyan" />
                    <h2 className="text-base font-extrabold text-white">Color Finish</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {colors.map((color) => (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                          selectedColor.id === color.id
                            ? 'border-neon-cyan bg-neon-cyan/10'
                            : 'border-carbon-800 bg-carbon-950 hover:border-carbon-700'
                        }`}
                      >
                        <span
                          className="h-8 w-8 shrink-0 rounded-full border border-white/20 shadow-inner"
                          style={{ backgroundColor: color.value }}
                        />
                        <span>
                          <span className="block text-xs font-extrabold text-white">{color.name}</span>
                          <span className="text-[10px] font-bold text-neon-green">
                            {color.price ? `+${formatPrice(color.price)}` : 'Included'}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-carbon-800 bg-carbon-900 p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Tag className="h-4 w-4 text-nitro-yellow" />
                    <h2 className="text-base font-extrabold text-white">Name Sticker</h2>
                  </div>
                  <input
                    type="text"
                    maxLength={14}
                    value={stickerName}
                    onChange={(e) => setStickerName(e.target.value.toUpperCase())}
                    placeholder="Enter sticker name"
                    className="w-full rounded-xl border border-carbon-700 bg-carbon-950 px-4 py-3 text-sm font-extrabold uppercase text-white outline-none transition-all placeholder:text-slate-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30"
                  />
                  <p className="mt-2 text-xs text-slate-500">Up to 14 characters. Leave empty to remove the sticker charge.</p>
                </div>
              </div>
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
                  <Gauge className="h-4 w-4 text-neon-cyan" /> Car Type
                </h2>
                <div className="grid gap-3">
                  {carTypes.map((type) => (
                    <OptionButton
                      key={type.id}
                      option={type}
                      selected={selectedType.id === type.id}
                      onClick={setSelectedType}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
                  <Zap className="h-4 w-4 text-nitro-yellow" /> Motor
                </h2>
                <div className="grid gap-3">
                  {motors.map((motor) => (
                    <OptionButton
                      key={motor.id}
                      option={motor}
                      selected={selectedMotor.id === motor.id}
                      onClick={setSelectedMotor}
                      accent="green"
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
                  <BatteryCharging className="h-4 w-4 text-neon-green" /> Battery
                </h2>
                <div className="grid gap-3">
                  {batteries.map((battery) => (
                    <OptionButton
                      key={battery.id}
                      option={battery}
                      selected={selectedBattery.id === battery.id}
                      onClick={setSelectedBattery}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
                  <Sparkles className="h-4 w-4 text-nitro-red" /> Tires
                </h2>
                <div className="grid gap-3">
                  {tires.map((tire) => (
                    <OptionButton
                      key={tire.id}
                      option={tire}
                      selected={selectedTires.id === tire.id}
                      onClick={setSelectedTires}
                      accent="green"
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>

          <aside className="xl:sticky xl:top-28 xl:self-start">
            <div className="rounded-2xl border border-carbon-800 bg-carbon-900 p-6 shadow-2xl">
              <div className="mb-5 flex items-center justify-between border-b border-carbon-800 pb-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-neon-cyan">Order Summary</p>
                  <h2 className="mt-1 text-xl font-black text-white">{cleanStickerName || 'Custom RC'}</h2>
                </div>
                <div className="rounded-xl bg-carbon-950 px-3 py-2 text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total</p>
                  <p className="text-lg font-black text-neon-green">{formatPrice(totalPrice)}</p>
                </div>
              </div>

              <div className="space-y-3">
                {summaryItems.map(([label, value, price]) => (
                  <div key={label} className="flex items-start justify-between gap-4 rounded-xl bg-carbon-950 px-4 py-3">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</p>
                      <p className="mt-1 text-sm font-bold text-white">{value}</p>
                    </div>
                    <p className="shrink-0 text-xs font-black text-slate-300">
                      {price ? `+${formatPrice(price)}` : 'Included'}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddBuildToCart}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon-green to-neon-cyan px-5 py-3 text-sm font-black text-carbon-950 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <ShoppingCart className="h-4 w-4" /> Add Custom Build
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                Estimated price updates instantly as you tune the build.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CustomBuild;
