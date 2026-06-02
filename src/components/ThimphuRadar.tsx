import React, { useState, useEffect } from "react";
import { MapPin, Compass, ShieldAlert, Wifi } from "lucide-react";

export default function ThimphuRadar() {
  const [rotation, setRotation] = useState(0);
  const [selectedBeacon, setSelectedBeacon] = useState<"hq" | "babesa" | "town">("hq");
  const [systemUptime, setSystemUptime] = useState("00:00:00");

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 2.5) % 360);
    }, 45);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Show current UTC time as simulated system uptime
    const updateTime = () => {
      const now = new Date();
      setSystemUptime(now.toISOString().substring(11, 19));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const beaconDetails = {
    hq: {
      name: "CodeWyn HQ Station",
      sub: "Olakha Node, Thimphu",
      coords: "27° 27' 25\" N | 89° 39' 07\" E",
      alt: "2,310m",
      ping: "8ms",
      status: "PRIMARY",
      desc: "Base development office where Tandin, Tshering and Shiva orchestrate local app arrays."
    },
    babesa: {
      name: "Babesa Gateway Node",
      sub: "Fiber Hub South Thimphu",
      coords: "27° 25' 52\" N | 89° 39' 31\" E",
      alt: "2,280m",
      ping: "14ms",
      status: "FORWARD FEED",
      desc: "Primary data switch proxying local Shop2bhutan caching nodes."
    },
    town: {
      name: "Norzin Lam Main Loop",
      sub: "Central Secretariat Sector",
      coords: "27° 28' 14\" N | 89° 38' 22\" E",
      alt: "2,350m",
      ping: "22ms",
      status: "AUXILIARY LINK",
      desc: "Ancillary retail POS cloud mirrors validating Gst-smart daily audits."
    }
  };

  const current = beaconDetails[selectedBeacon];

  return (
    <div className="border border-slate-800 rounded-2xl p-6 bg-[#141822]/20 relative overflow-hidden flex flex-col md:flex-row gap-6">
      
      {/* Radar Graphic Sweep Canvas column */}
      <div className="w-full md:w-56 shrink-0 flex flex-col items-center justify-center">
        <div className="relative w-48 h-48 rounded-full border border-slate-800/80 flex items-center justify-center bg-[#07090D] shadow-inner select-none">
          {/* Concentric grid circles */}
          <div className="absolute w-36 h-36 rounded-full border border-slate-800/40"></div>
          <div className="absolute w-24 h-24 rounded-full border border-slate-800/20"></div>
          <div className="absolute w-12 h-12 rounded-full border border-slate-800/10"></div>
          
          {/* Horizontal / Vertical crosshairs */}
          <div className="absolute w-full h-px bg-slate-800/40"></div>
          <div className="absolute h-full w-px bg-slate-800/40 font-mono text-[7px] text-slate-700"></div>

          {/* Sweeping radar needle */}
          <div 
            className="absolute top-0 left-0 w-full h-full pointer-events-none origin-center transition-transform duration-75"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <div className="w-1/2 h-1/2 opacity-30 bg-gradient-to-tr from-transparent via-brand-yellow/10 to-brand-yellow border-r border-brand-yellow/50 origin-bottom-right absolute top-0 left-0"></div>
          </div>

          {/* Static Beacons */}
          {/* 1. HQ Beacon (Olakha Center) */}
          <button 
            type="button"
            onClick={() => setSelectedBeacon("hq")}
            className="absolute top-[48%] left-[54%] -translate-x-1/2 -translate-y-1/2 text-center group z-10"
          >
            <span className={`block w-3 h-3 rounded-full border ${selectedBeacon === "hq" ? "bg-brand-yellow border-white animate-ping" : "bg-amber-600 border-amber-800"} scale-95 transition-all`}></span>
            <span className="hidden group-hover:block absolute top-4 left-4 bg-brand-dark border border-slate-800 px-1 py-0.5 rounded font-mono text-[8px] text-white">CW_HQ</span>
          </button>

          {/* 2. Babesa Node */}
          <button 
            type="button"
            onClick={() => setSelectedBeacon("babesa")}
            className="absolute top-[65%] left-[62%] -translate-x-1/2 -translate-y-1/2 text-center group z-10"
          >
            <span className={`block w-2.5 h-2.5 rounded-full border ${selectedBeacon === "babesa" ? "bg-brand-yellow border-white animate-ping" : "bg-slate-700 border-slate-800"}`}></span>
            <span className="hidden group-hover:block absolute top-4 left-4 bg-brand-dark border border-slate-800 px-1 py-0.5 rounded font-mono text-[8px] text-white">DMS_GATE</span>
          </button>

          {/* 3. Town Node */}
          <button 
            type="button"
            onClick={() => setSelectedBeacon("town")}
            className="absolute top-[28%] left-[32%] -translate-x-1/2 -translate-y-1/2 text-center group z-10"
          >
            <span className={`block w-2.5 h-2.5 rounded-full border ${selectedBeacon === "town" ? "bg-brand-yellow border-white animate-ping" : "bg-slate-700 border-slate-800"}`}></span>
            <span className="hidden group-hover:block absolute top-4 left-4 bg-brand-dark border border-slate-800 px-1 py-0.5 rounded font-mono text-[8px] text-white">POS_MID</span>
          </button>

          {/* Compass indicators */}
          <span className="absolute top-1 text-[8px] font-mono text-slate-600 font-bold">N</span>
          <span className="absolute bottom-1 text-[8px] font-mono text-slate-600 font-bold">S</span>
          <span className="absolute left-1.5 text-[8px] font-mono text-slate-600 font-bold">W</span>
          <span className="absolute right-1.5 text-[8px] font-mono text-slate-600 font-bold">E</span>
          
          <Compass className="w-5 h-5 text-slate-800/60 pointer-events-none" />
        </div>
        <div className="mt-2 text-[10px] font-mono text-slate-500 font-bold text-center">
          RADAR ANGLE: {Math.round(rotation)}°
        </div>
      </div>

      {/* Sensor description columns */}
      <div className="flex-1 flex flex-col justify-between font-mono text-xs">
        <div>
          <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2">
            <span className="text-[10px] text-brand-yellow font-bold uppercase tracking-wider flex items-center gap-1">
              <Wifi className="w-3.5 h-3.5 text-brand-yellow" />
              Sensor Array Telemetry
            </span>
            <span className="text-[9px] text-slate-500">SYS_CLOCK: {systemUptime}</span>
          </div>

          <div className="space-y-2.5">
            <div>
              <div className="text-slate-500 text-[9px] uppercase tracking-wider font-bold">Selected Node Reference:</div>
              <h5 className="text-white font-medium text-sm mt-0.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-yellow" />
                {current.name}
              </h5>
            </div>

            <div className="grid grid-cols-2 gap-4 border-y border-slate-850 py-2 text-[10.5px]">
              <div>
                <span className="text-slate-500 block text-[9px]">COORDINATES</span>
                <span className="text-slate-300 font-bold text-[9.5px]">{current.coords}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px]">ALTITUDE</span>
                <span className="text-white font-bold">{current.alt}</span>
              </div>
            </div>

            <p className="text-slate-400 text-[11px] leading-relaxed select-text">
              {current.desc}
            </p>
          </div>
        </div>

        {/* Localized stats alerts footer */}
        <div className="mt-4 pt-3 border-t border-slate-850/60 flex justify-between text-[10px] text-slate-500 select-none">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
            <span>PING: {current.ping}</span>
          </div>
          <div>STATUS: <span className="text-brand-yellow font-bold">{current.status}</span></div>
        </div>
      </div>

    </div>
  );
}
