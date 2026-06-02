import React, { useState, useEffect } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { 
  ShoppingBag, 
  Cpu, 
  Terminal, 
  Smartphone, 
  Settings, 
  Check, 
  Plus, 
  Minus, 
  RefreshCw, 
  Sliders, 
  Layers, 
  AlertTriangle, 
  Receipt,
  MapPin,
  ChevronRight,
  Database,
  ArrowRight
} from "lucide-react";

export default function InteractiveAppShowcase() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("shop2bhutan");
  
  // Shop2bhutan Simulator State
  const [shopCart, setShopCart] = useState<{ id: number; name: string; price: number; quantity: number; image: string }[]>([]);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "billing" | "processing" | "success" >("cart");
  const [shippingAddress, setShippingAddress] = useState("Babesa, Thimphu");
  const [bankMethod, setBankMethod] = useState("mBOB");

  // DMS Simulator State
  const [conveyorActive, setConveyorActive] = useState(true);
  const [conveyorSpeed, setConveyorSpeed] = useState<"standard" | "overdrive" | "eco">("standard");
  const [vatLevels, setVatLevels] = useState<{ name: string; level: number; status: string }[]>([
    { name: "Raw Honey Extract (Vat A)", level: 78, status: "Active" },
    { name: "Cider Fermentor (Vat B)", level: 42, status: "Replenishing" },
    { name: "Handicrafts Packager (Vat C)", level: 91, status: "Optimal" }
  ]);
  const [conveyorBoxes, setConveyorBoxes] = useState<{ id: number; x: number; label: string }[]>([
    { id: 1, x: 10, label: "Honey Jars" },
    { id: 2, x: 45, label: "Silk Kira" },
    { id: 3, x: 80, label: "Herbal Teas" }
  ]);
  const [systemAlert, setSystemAlert] = useState<string | null>(null);
  const [dmsDataLogs, setDmsDataLogs] = useState<string[]>(["[SYS_INIT] Distribution Systems Online", "[SYS_STABLE] Conveyor operating at 1.2 m/s"]);

  // GST-Smart POS State
  const [billItems, setBillItems] = useState<{ code: string; name: string; rate: number; qty: number }[]>([
    { code: "975-010", name: "Druk Pure Ghee 1kg", rate: 650, qty: 1 },
    { code: "975-022", name: "Bhutanese Red Rice 5kg", rate: 420, qty: 2 }
  ]);
  const [customGstPct, setCustomGstPct] = useState<number>(15);
  const [cashProvided, setCashProvided] = useState<number>(2000);
  const [printOverlay, setPrintOverlay] = useState(false);

  // DMS physics and tick loop
  useEffect(() => {
    if (!conveyorActive || selectedProjectId !== "dist-mgmt") return;

    const interval = setInterval(() => {
      // Update conveyor box positions
      setConveyorBoxes(prev => {
        const speedVal = conveyorSpeed === "overdrive" ? 5 : conveyorSpeed === "eco" ? 1.5 : 3;
        return prev.map(box => {
          let newX = box.x + speedVal;
          if (newX > 105) {
            newX = -10;
            // Generate a random label
            const items = ["Honey Jars", "Silk Kira", "Herbal Teas", "Dappa Bowls", "Red Rice Bags"];
            const rItem = items[Math.floor(Math.random() * items.length)];
            box.label = rItem;
            setDmsDataLogs(logs => [
              `[DISPATCH] Packaged ${rItem} transferred to dispatch warehouse`,
              ...logs.slice(0, 4)
            ]);
          }
          return { ...box, x: newX };
        });
      });

      // Fluctuate Vat levels randomly
      setVatLevels(prev => 
        prev.map(v => {
          let delta = Math.floor(Math.random() * 5) - 2;
          // If replenishing, increase faster
          if (v.status === "Replenishing") {
            delta = Math.floor(Math.random() * 4) + 2;
          }
          let newL = Math.max(10, Math.min(100, v.level + delta));
          let s = v.status;
          if (newL < 25) {
            s = "Critically Low";
            if (!systemAlert) {
              setSystemAlert(`WARNING: ${v.name} breached minimum threshold`);
              setDmsDataLogs(logs => [`[ALERT] ${v.name} at ${newL}% fluid volume`, ...logs.slice(0, 4)]);
            }
          } else if (newL > 95) {
            s = "Optimal";
            if (v.status === "Replenishing") {
              s = "Active";
            }
          }
          return { ...v, level: newL, status: s };
        })
      );

    }, 200);

    return () => clearInterval(interval);
  }, [conveyorActive, conveyorSpeed, selectedProjectId, systemAlert]);

  // Shop2bhutan cart helpers
  const handleAddToShopCart = (prod: any) => {
    setShopCart(prev => {
      const existing = prev.find(item => item.id === prod.id);
      if (existing) {
        return prev.map(item => item.id === prod.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: prod.id, name: prod.name, price: prod.price, quantity: 1, image: prod.image }];
    });
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setShopCart(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQ = item.quantity + delta;
          return newQ > 0 ? { ...item, quantity: newQ } : item;
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const calculateShopSubtotal = () => shopCart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
  
  // DMS helpers
  const handleRefillVat = (index: number) => {
    setVatLevels(prev => 
      prev.map((v, idx) => {
        if (idx === index) {
          setDmsDataLogs(logs => [`[COMMAND] Activating replenishment valve on ${v.name}`, ...logs.slice(0,4)]);
          return { ...v, status: "Replenishing", level: Math.min(100, v.level + 20) };
        }
        return v;
      })
    );
    // Clear alert if related vat is refilled
    setSystemAlert(null);
  };

  // GST-Smart POS helpers
  const handleAddBillItem = (stockItem: any) => {
    setBillItems(prev => {
      const existing = prev.find(i => i.code === stockItem.code);
      if (existing) {
        return prev.map(i => i.code === stockItem.code ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { code: stockItem.code, name: stockItem.name, rate: stockItem.unitPrice, qty: 1 }];
    });
  };

  const handleRemoveBillItem = (code: string) => {
    setBillItems(prev => prev.filter(i => i.code !== code));
  };

  const calculateGstTotals = () => {
    const subtotal = billItems.reduce((acc, i) => acc + (i.rate * i.qty), 0);
    const gstVal = subtotal * (customGstPct / 100);
    const cGst = gstVal / 2;
    const sGst = gstVal / 2;
    const finalAmount = subtotal + gstVal;
    return { subtotal, cGst, sGst, finalAmount };
  };

  const selectedProject = PROJECTS.find(p => p.id === selectedProjectId) || PROJECTS[0];

  return (
    <div id="interactive-demo-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Navigation: Case Select Deck */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow animate-ping"></span>
          <span className="font-mono text-xs tracking-wider text-brand-yellow uppercase">CodeWyn Diagnostic Workspace</span>
        </div>
        
        <h3 className="font-display text-2xl font-bold text-white tracking-tight leading-none mb-4">
          Click To Launch Interactive Sandbox Preview
        </h3>

        <div className="flex flex-col gap-3">
          {PROJECTS.map((project) => {
            const isActive = selectedProjectId === project.id;
            return (
              <button
                key={project.id}
                onClick={() => {
                  setSelectedProjectId(project.id);
                  setCheckoutStep("cart");
                  setPrintOverlay(false);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                  isActive
                    ? "bg-brand-gray/50 border-brand-yellow/60 pulse-glow translate-x-1"
                    : "bg-[#141822]/40 border-slate-800 hover:border-slate-700 hover:bg-[#141822]/60"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {project.id === "shop2bhutan" && <Smartphone className={`w-4 h-4 ${isActive ? "text-brand-yellow" : "text-slate-400"}`} />}
                    {project.id === "dist-mgmt" && <Cpu className={`w-4 h-4 ${isActive ? "text-brand-yellow" : "text-slate-400"}`} />}
                    {project.id === "gst-smart" && <Terminal className={`w-4 h-4 ${isActive ? "text-brand-yellow" : "text-slate-400"}`} />}
                    <span className="font-mono text-[10px] tracking-wide text-slate-400 font-bold uppercase">{project.category}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                    isActive ? "bg-brand-yellow/10 border-brand-yellow/30 text-brand-yellow" : "bg-slate-800/50 border-slate-700/50 text-slate-400"
                  }`}>
                    {isActive ? "SIMULATOR ACTIVE" : "STABLE"}
                  </span>
                </div>

                <h4 className="font-display font-medium text-lg text-white mb-1 hover:text-brand-yellow transition-colors duration-150">
                  {project.title}
                </h4>
                
                <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed mb-3">
                  {project.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/60">
                  {project.tech.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="font-mono text-[10px] text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded border border-slate-800/80">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="font-mono text-[10px] text-slate-500 bg-slate-900/30 px-1.5 py-0.5 rounded">
                      +{project.tech.length - 3} more
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Interactive Live Preview Panel */}
      <div className="lg:col-span-7 bg-[#0B0C10] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl pulse-glow relative min-h-[580px]">
        {/* Terminal Header */}
        <div className="px-5 py-3.5 bg-brand-dark/95 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/85"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/85"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/85"></span>
            <span className="font-mono text-xs text-slate-400 ml-2 select-none">
              sandbox://codewyn-workspace/{selectedProject.id}.app
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-brand-yellow">
            <span className="text-[10px] bg-brand-yellow/10 px-2 py-0.5 rounded border border-brand-yellow/20">LIVE AGENT CONNECTED</span>
          </div>
        </div>

        {/* Dynamic Sandbox Display Body */}
        <div className="p-6">
          
          {/* CASE 1: Shop2bhutan E-Commerce Mobile Simulator */}
          {selectedProjectId === "shop2bhutan" && (
            <div className="flex flex-col md:flex-row gap-6">
              
              {/* Phone Frame Device Wrapper */}
              <div className="w-full md:w-[280px] bg-[#141822] border-4 border-slate-800 rounded-[35px] overflow-hidden flex flex-col relative shrink-0 shadow-lg">
                {/* Smartphone Notch */}
                <div className="absolute top-0 inset-x-0 h-4 bg-slate-800 flex justify-center z-10">
                  <div className="w-20 h-3 bg-brand-dark rounded-b-lg"></div>
                </div>

                {/* Smartphone Screen Body */}
                <div className="pt-6 h-[430px] flex flex-col bg-brand-dark text-white text-xs select-none overflow-y-auto">
                  <div className="px-3.5 py-2.5 border-b border-slate-800 flex justify-between items-center bg-[#11141C]">
                    <div className="flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4 text-brand-yellow" />
                      <span className="font-display font-bold text-sm text-[12px] uppercase tracking-wider text-white">Shop2Bhutan</span>
                    </div>
                    {/* Cart badge count */}
                    <div className="relative">
                      <span className="w-2 h-2 rounded-full absolute -top-1 -right-1 bg-brand-yellow animate-ping"></span>
                      <span className="bg-[#1D2432] text-brand-yellow border border-brand-yellow/30 px-1.5 py-0.5 rounded text-[8px] font-bold">
                        {shopCart.reduce((acc, c) => acc + c.quantity, 0)} items
                      </span>
                    </div>
                  </div>

                  {checkoutStep === "cart" && (
                    <div className="p-3 flex-1 flex flex-col justify-between overflow-y-auto">
                      <div>
                        <div className="text-[10px] text-slate-400 font-mono mb-2 uppercase tracking-wide">Featured Bhutanese Goods</div>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {selectedProject.mockData?.products.map((item: any) => (
                            <div key={item.id} className="bg-[#141822] border border-slate-800 rounded-lg p-2 flex flex-col justify-between">
                              <div className="text-2xl mb-1 text-center">{item.image}</div>
                              <div>
                                <h5 className="font-display text-[10px] font-medium leading-none text-white truncate mb-1">{item.name}</h5>
                                <div className="flex items-center justify-between gap-1 mt-1">
                                  <span className="font-mono text-brand-yellow font-bold text-[9px]">Nu. {item.price}</span>
                                  <button 
                                    onClick={() => handleAddToShopCart(item)}
                                    className="bg-brand-yellow text-slate-905 p-1 rounded hover:bg-yellow-400 transition-colors"
                                  >
                                    <Plus className="w-3 h-3 text-slate-950 stroke-[3]" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Phone Mini Cart */}
                      {shopCart.length > 0 ? (
                        <div className="bg-[#141822] p-2.5 rounded-lg border border-slate-800">
                          <div className="flex justify-between text-[10px] text-slate-300 font-medium mb-1.5">
                            <span>Cart Subtotal:</span>
                            <span className="font-mono text-brand-yellow">Nu. {calculateShopSubtotal()}</span>
                          </div>
                          <button 
                            onClick={() => setCheckoutStep("billing")}
                            className="w-full bg-brand-yellow text-slate-950 font-bold py-1.5 rounded text-[9.5px] uppercase flex items-center justify-center gap-1 hover:bg-yellow-400"
                          >
                            Proceed to Check &gt;
                          </button>
                        </div>
                      ) : (
                        <div className="p-4 border border-dashed border-slate-800 rounded-lg text-center text-slate-500 font-mono text-[10px] flex-1 flex flex-col justify-center">
                          <ShoppingBag className="w-6 h-6 mx-auto mb-1.5 opacity-30 text-slate-400" />
                          <span>E-Cart is currently empty. Tap + on product to add ledger.</span>
                        </div>
                      )}
                    </div>
                  )}

                  {checkoutStep === "billing" && (
                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <div className="flex-1">
                        <span className="text-[10px] font-bold text-slate-300 block mb-2 font-mono uppercase">Secure Bhutan Gateway</span>
                        <div className="flex flex-col gap-2 bg-[#141822] p-2.5 rounded border border-slate-800 text-[10px]">
                          <div>
                            <label className="text-slate-400 block mb-1">Thimphu Delivery Destination:</label>
                            <input 
                              type="text" 
                              value={shippingAddress}
                              onChange={(e) => setShippingAddress(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white focus:outline-none focus:border-brand-yellow"
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-1">Local Payment Portal Method:</label>
                            <select 
                              value={bankMethod}
                              onChange={(e) => setBankMethod(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white focus:outline-none"
                            >
                              <option value="mBOB">mBOB (Bank of Bhutan)</option>
                              <option value="BNB mPay">BNB mPay Pro</option>
                              <option value="T-Bank Pay">T-Pay</option>
                              <option value="DK">DK Pay (Druk Holding)</option>
                            </select>
                          </div>
                        </div>

                        {/* Order breakdown summary */}
                        <div className="mt-3 bg-[#11141C] p-2 rounded border border-slate-800/80">
                          <div className="flex justify-between mb-1 text-[9px] text-slate-400">
                            <span>Nu. {calculateShopSubtotal()} + Nu. 150 handling fee</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-brand-yellow font-bold">
                            <span>Estimated Total:</span>
                            <span>Nu. {calculateShopSubtotal() + 150}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button 
                          onClick={() => setCheckoutStep("cart")}
                          className="w-1/3 bg-slate-800 text-slate-300 py-1.5 rounded text-[9px] uppercase font-bold text-center"
                        >
                          Back
                        </button>
                        <button 
                          onClick={() => {
                            setCheckoutStep("processing");
                            setTimeout(() => {
                              setCheckoutStep("success");
                            }, 1800);
                          }}
                          className="w-2/3 bg-brand-yellow text-slate-950 py-1.5 rounded text-[9.5px] uppercase font-bold text-center hover:bg-yellow-400"
                        >
                          Complete Payment
                        </button>
                      </div>
                    </div>
                  )}

                  {checkoutStep === "processing" && (
                    <div className="p-4 flex-1 flex flex-col justify-center items-center text-center">
                      <RefreshCw className="w-8 h-8 text-brand-yellow animate-spin mb-3" />
                      <h6 className="font-mono text-[11px] font-bold text-brand-yellow uppercase tracking-wide mb-1">Connecting payment gateway...</h6>
                      <p className="text-[10px] text-slate-400">Pinging RMA Secure Server with encrypted token authentication</p>
                    </div>
                  )}

                  {checkoutStep === "success" && (
                    <div className="p-4 flex-1 flex flex-col justify-between text-center select-none">
                      <div className="my-auto">
                        <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/40 mx-auto flex items-center justify-center mb-4">
                          <Check className="w-6 h-6 text-green-400" />
                        </div>
                        <h6 className="font-display font-bold text-sm text-green-400 uppercase tracking-widest mb-1">TRANSACTION COMPLETE</h6>
                        <p className="text-[10px] text-slate-300 font-mono mb-4">Invoice #STB-92048 Issued</p>
                        
                        <div className="bg-[#141822] p-2.5 rounded border border-slate-800/80 text-left font-mono text-[8.5px] text-slate-400 space-y-1">
                          <div>STATUS: <span className="text-green-400">Paid securely</span></div>
                          <div>PAYMENT: <span className="text-white">{bankMethod} Verified</span></div>
                          <div>DEST: <span className="text-white truncate block">{shippingAddress}</span></div>
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          setShopCart([]);
                          setCheckoutStep("cart");
                        }}
                        className="w-full bg-slate-800 text-slate-200 py-1.5 rounded text-[9.5px] uppercase font-bold hover:bg-slate-700"
                      >
                        Reset Simulator Demo
                      </button>
                    </div>
                  )}
                </div>

                {/* Smartphone Bottom Bar Home Button */}
                <div className="h-4 bg-slate-800 flex justify-center items-center">
                  <div className="w-24 h-1.5 bg-slate-900 rounded-full"></div>
                </div>
              </div>

              {/* Functional explanation on Right Side */}
              <div className="flex-1 flex flex-col gap-4">
                <div className="border border-slate-800 bg-[#141822]/40 rounded-xl p-4">
                  <span className="font-mono text-xs text-brand-yellow font-bold uppercase block mb-1">Prototype Engine: Shop2Bhutan</span>
                  <div className="text-sm text-slate-300 leading-relaxed mb-4">
                    In Bhutan, dynamic load times can break operations when connectivity drops. This cross-platform app incorporates local caching and an automated client-side offline store. When the device returns online, transactions automatically sync across servers.
                  </div>
                  
                  <div className="space-y-3 font-mono text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-brand-yellow" />
                      <span>Optimized multi-threaded background queues</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-brand-yellow" />
                      <span>Secure integration with local payment portals (mBOB, BNB)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-brand-yellow" />
                      <span>Fluid UI/UX optimized for low-bandwidth environments</span>
                    </div>
                  </div>
                </div>

                {/* Interactive State Watcher */}
                <div className="bg-brand-dark rounded-xl border border-slate-800 p-4 font-mono text-xs space-y-2">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-widest border-b border-slate-800 pb-1.5">Runtime State Debugger</span>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Cart Count:</span>
                    <span className="text-white">{shopCart.length} units ({shopCart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Cart Subtotal:</span>
                    <span className="text-brand-yellow/90">Nu. {calculateShopSubtotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Secure Network Gateway:</span>
                    <span className="text-green-400 font-bold">200 OK (Armed)</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* CASE 2: Distribution Management System Simulator */}
          {selectedProjectId === "dist-mgmt" && (
            <div className="flex flex-col gap-6">
              
              {/* Conveyor Belt Interactive Graphic Frame */}
              <div className="border border-slate-800 rounded-xl p-4 bg-[#141822]/20 relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-xs text-slate-400">SVG Manufacturing Line Visualizer</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setConveyorActive(!conveyorActive)}
                      className={`px-3 py-1 font-mono text-[10px] rounded uppercase font-bold border transition-colors ${
                        conveyorActive
                          ? "bg-green-500/10 border-green-500/30 text-green-400"
                          : "bg-red-500/10 border-red-500/30 text-red-400"
                      }`}
                    >
                      Line State: {conveyorActive ? "Run" : "Stop"}
                    </button>
                    <select 
                      value={conveyorSpeed}
                      onChange={(e: any) => setConveyorSpeed(e.target.value)}
                      className="bg-brand-dark border border-slate-700 rounded px-2 py-0.5 font-mono text-[10px] text-brand-yellow cursor-pointer"
                    >
                      <option value="eco">Eco Speed (Low)</option>
                      <option value="standard">Standard (Mid)</option>
                      <option value="overdrive">Overdrive (High)</option>
                    </select>
                  </div>
                </div>

                {/* Conveyor Animation Canvas container */}
                <div className="h-28 bg-[#0D1017] rounded-lg border border-slate-800 relative flex items-center overflow-hidden">
                  {conveyorActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-yellow/[0.02] to-transparent pointer-events-none"></div>
                  )}

                  {/* Physical belt line design */}
                  <div className="absolute inset-x-0 bottom-4 h-3 bg-slate-800 border-y border-slate-700 flex select-none overflow-hidden">
                    <div className={`flex w-[200%] shrink-0 ${conveyorActive ? "animate-[marquee_5s_linear_infinite]" : ""}`} style={{
                      animationDuration: conveyorSpeed === "overdrive" ? "2.5s" : conveyorSpeed === "eco" ? "8s" : "5s"
                    }}>
                      {Array.from({ length: 40 }).map((_, i) => (
                        <span key={i} className="w-8 border-r border-slate-700 h-full shrink-0 bg-slate-900/40"></span>
                      ))}
                    </div>
                  </div>

                  {/* Animated boxes on the belt */}
                  {conveyorBoxes.map((box) => (
                    <div 
                      key={box.id} 
                      className="absolute bottom-7 bg-brand-yellow/10 border border-brand-yellow/30 p-2.5 rounded shadow-lg text-center flex flex-col justify-center items-center transition-all duration-100 ease-linear shrink-0"
                      style={{ 
                        left: `${box.x}%`,
                        width: "76px",
                        transform: "translateX(-50%)"
                      }}
                    >
                      <span className="text-lg">📦</span>
                      <span className="font-mono text-[9px] text-white truncate w-full mt-0.5 font-bold">{box.label}</span>
                    </div>
                  ))}
                  
                  {/* Exit sensor light */}
                  <div className="absolute right-2 top-2 h-4 w-4 rounded-full flex items-center justify-center bg-slate-900 border border-slate-800">
                    <span className={`w-2 h-2 rounded-full ${conveyorActive ? "bg-green-500 animate-pulse" : "bg-red-500"}`}></span>
                  </div>
                </div>
              </div>

              {/* Vat levels, System Logs, and Refills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* fluid vats monitoring */}
                <div className="border border-slate-800 bg-[#141822]/40 rounded-xl p-4 font-mono text-xs">
                  <h6 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2 pb-1.5 border-b border-slate-850/60">Vat Liquids Diagnostics</h6>
                  
                  <div className="space-y-4">
                    {vatLevels.map((vat, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-white font-medium">{vat.name}</span>
                          <span className={`font-bold ${
                            vat.status === "Critically Low" ? "text-red-400" : vat.status === "Replenishing" ? "text-brand-yellow" : "text-green-400"
                          }`}>{vat.level}% ({vat.status})</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                            <div 
                              className={`h-full transition-all duration-300 rounded-full ${
                                vat.status === "Critically Low" ? "bg-red-500" : vat.status === "Replenishing" ? "bg-brand-yellow" : "bg-green-500"
                              }`}
                              style={{ width: `${vat.level}%` }}
                            ></div>
                          </div>
                          <button 
                            onClick={() => handleRefillVat(index)}
                            className="bg-slate-800 text-[10px] text-slate-300 font-bold px-2 py-0.5 rounded border border-slate-700 hover:bg-brand-yellow hover:text-slate-950 hover:border-brand-yellow transition"
                          >
                            Refill
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System console logs */}
                <div className="border border-slate-800 bg-[#141822]/40 rounded-xl p-4 font-mono text-xs flex flex-col justify-between">
                  <div>
                    <h6 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2 pb-1.5 border-b border-slate-850/60">Live Event Dispatch Logs</h6>
                    <div className="space-y-1.5 select-text">
                      {dmsDataLogs.map((log, idx) => (
                        <div key={idx} className="text-[11px] flex items-start gap-1">
                          <span className="text-brand-yellow font-bold select-none">&gt;</span>
                          <span className={log.includes("ALERT") ? "text-red-400 font-bold" : log.includes("COMMAND") ? "text-brand-yellow" : "text-slate-300"}>
                            {log}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {systemAlert && (
                    <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded p-2 text-[10.5px] text-red-400 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-400 animate-bounce shrink-0" />
                      <div>
                        <span className="font-bold uppercase">System Flag Triggered:</span> {systemAlert}
                      </div>
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* CASE 3: Gst-Smart POS Simulator */}
          {selectedProjectId === "gst-smart" && (
            <div className="flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-7 gap-5">
                {/* Left side: Invoice Billing Panel */}
                <div className="md:col-span-4 bg-brand-dark rounded-xl border border-slate-800 p-4 font-mono text-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-800">
                      <div className="flex items-center gap-1">
                        <Receipt className="w-3.5 h-3.5 text-brand-yellow" />
                        <span className="font-bold text-white uppercase text-[11px]">ACTIVE LEDGER CART</span>
                      </div>
                      <span className="text-[10px] text-slate-500">Invoice: CW-2026-905</span>
                    </div>

                    {billItems.length > 0 ? (
                      <div className="max-h-52 overflow-y-auto mb-4 space-y-2">
                        {billItems.map((item, index) => (
                          <div key={index} className="flex justify-between items-center bg-[#141822]/40 border border-slate-850 p-2 rounded">
                            <div className="flex-1 min-w-0 pr-2">
                              <div className="text-white font-medium truncate">{item.name}</div>
                              <div className="text-[10px] text-slate-500">[{item.code}] Nu. {item.rate} x {item.qty}</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-brand-yellow/90">Nu. {item.rate * item.qty}</span>
                              <button 
                                onClick={() => handleRemoveBillItem(item.code)}
                                className="text-red-400 hover:text-red-300 text-[10px] font-bold"
                              >
                                delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 border border-dashed border-slate-800 rounded-lg text-center text-slate-500 my-4">
                        <Terminal className="w-8 h-8 text-slate-400 opacity-20 mx-auto mb-2" />
                        <span>No POS items added to register yet. Click items in inventory on right columns.</span>
                      </div>
                    )}
                  </div>

                  {/* Pricing summaries & math calculations with GST */}
                  <div className="border-t border-slate-800 pt-3 mt-4 space-y-2">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal amount:</span>
                      <span className="text-white">Nu. {calculateGstTotals().subtotal}</span>
                    </div>
                    
                    {/* GST Slider controls */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-400">
                        <span>Dynamic GST Computations:</span>
                        <span className="text-brand-yellow font-bold">{customGstPct}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="28" 
                        value={customGstPct}
                        onChange={(e) => setCustomGstPct(Number(e.target.value))}
                        className="w-full accent-brand-yellow h-1.5 bg-slate-800 rounded-full cursor-pointer"
                      />
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500">
                        <span>CGST (Half Ratio): Nu. {calculateGstTotals().cGst.toFixed(2)}</span>
                        <span>SGST (Half Ratio): Nu. {calculateGstTotals().sGst.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-850 pt-2 flex justify-between items-center">
                      <span className="text-white font-bold text-[12px] uppercase">Amount Due:</span>
                      <span className="text-brand-yellow font-bold text-base glow-text">Nu. {calculateGstTotals().finalAmount.toFixed(2)}</span>
                    </div>

                    {billItems.length > 0 && (
                      <button 
                        onClick={() => setPrintOverlay(true)}
                        className="w-full bg-brand-yellow text-slate-950 font-bold py-2 rounded text-xs select-none uppercase hover:bg-yellow-400 transition-colors mt-2"
                      >
                        Generate & Print Invoice Ledger
                      </button>
                    )}
                  </div>
                </div>

                {/* Right side: Inventory Selection Grid */}
                <div className="md:col-span-3 flex flex-col gap-4">
                  <div className="border border-slate-800 bg-[#141822]/40 rounded-xl p-4 flex-1">
                    <span className="font-mono text-xs text-brand-yellow font-bold uppercase block mb-2">Available POS Stock</span>
                    <div className="grid grid-cols-1 gap-2 max-h-72 overflow-y-auto">
                      {selectedProject.mockData?.inventory.map((stock: any, idx: number) => {
                        const isInBill = billItems.some(i => i.code === stock.code);
                        return (
                          <button 
                            key={idx}
                            onClick={() => handleAddBillItem(stock)}
                            className="text-left p-2.5 rounded border border-slate-800 bg-brand-dark hover:border-brand-yellow/40 hover:bg-[#141822]/50 transition-all flex justify-between items-center group font-mono text-xs"
                          >
                            <div className="min-w-0 pr-2">
                              <div className="text-white font-medium group-hover:text-brand-yellow transition-colors truncate">{stock.name}</div>
                              <div className="text-[10px] text-slate-500">Stock: {stock.stock} | CP: Nu. {stock.unitPrice}</div>
                            </div>
                            <span className="bg-slate-800 text-[10px] text-brand-yellow px-1 py-0.5 rounded border border-slate-705 group-hover:bg-brand-yellow group-hover:text-slate-950 shrink-0 select-none">
                              + Add
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-[#141822]/40 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-400">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-widest mb-1">POS SPECIFICATIONS</span>
                    <p className="text-[11px] leading-relaxed">
                      Customized high-volume engine programmed for retail counters. Features atomic database writes preventing invoice double-issue while syncing live transaction journals silently.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* PRINT FLOATING INVOICE MODAL DEMO */}
          {printOverlay && (
            <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md flex items-center justify-center p-4 z-20">
              <div className="bg-white text-slate-950 p-6 rounded-xl max-w-sm w-full font-mono text-xs shadow-2xl relative animate-[fadeIn_0.2s_ease-out]">
                {/* Close Button */}
                <button 
                  onClick={() => setPrintOverlay(false)}
                  className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 font-bold p-1 text-sm select-none"
                >
                  ✖
                </button>

                {/* POS Receipt simulation */}
                <div className="text-center mb-4">
                  <h4 className="font-display text-base font-bold tracking-tight uppercase">CODEWYN BUILD</h4>
                  <div className="text-[10px] text-slate-500">Olakha, Thimphu, Bhutan</div>
                  <div className="text-[10px] text-slate-500">Tel: +975 77119073 / 17364171</div>
                  <div className="border-b border-dashed border-slate-300 my-2"></div>
                  <div className="text-[11px] font-bold">GST TAX REGISTRATION VOUCHER</div>
                </div>

                <div className="space-y-1 text-[11px] mb-4">
                  <div className="flex justify-between"><span>Date:</span> <span>31-May-2026 10:24 AM</span></div>
                  <div className="flex justify-between"><span>Cashier Code:</span> <span>SB_AGENT</span></div>
                  <div className="flex justify-between"><span>Receipt No:</span> <span>#CW-GST-005012</span></div>
                </div>

                <table className="w-full text-[11px] border-y border-dashed border-slate-300 py-2 mb-4">
                  <thead>
                    <tr className="text-left font-bold text-[10px] text-slate-500 uppercase">
                      <th className="py-1">Desc Item</th>
                      <th className="text-center">Qty</th>
                      <th className="text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {billItems.map((bi, i) => (
                      <tr key={i}>
                        <td className="py-1 truncate max-w-[150px]">{bi.name}</td>
                        <td className="text-center">{bi.qty}</td>
                        <td className="text-right">Nu. {(bi.rate * bi.qty).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="space-y-1.5 text-[11px] border-b border-dashed border-slate-300 pb-2 mb-2 font-bold">
                  <div className="flex justify-between">
                    <span>Items Total Subtotal:</span>
                    <span>Nu. {calculateGstTotals().subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-600 font-normal">
                    <span>CGST Split ({(customGstPct/2).toFixed(1)}%):</span>
                    <span>Nu. {calculateGstTotals().cGst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-600 font-normal">
                    <span>SGST Split ({(customGstPct/2).toFixed(1)}%):</span>
                    <span>Nu. {calculateGstTotals().sGst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base border-t border-slate-200 pt-1.5">
                    <span>Grand Total:</span>
                    <span>Nu. {calculateGstTotals().finalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="text-center text-[10px] text-slate-500 italic mt-4 space-y-1 select-none">
                  <div>Thank You For Shopping - Druk Digitalization</div>
                  <div className="font-bold text-[8px] tracking-widest text-[#F4B41A] uppercase bg-slate-950 px-2 py-0.5 rounded inline-block">
                    CODEWYN COMPLIANCE SEAL
                  </div>
                </div>

                <div className="mt-5 flex gap-2">
                  <button 
                    onClick={() => {
                      setPrintOverlay(false);
                      setBillItems([]);
                    }}
                    className="flex-1 bg-slate-950 text-white font-bold py-1.5 rounded text-center text-[10px] hover:bg-slate-800"
                  >
                    Close & Start New Bill
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
