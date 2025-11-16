import React from "react";
import { Zap, Wrench, Lightbulb, Plug, Shield } from "lucide-react";

export default function Main() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-16 text-white">

      <section className="max-w-3xl bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl space-y-5 border border-white/20">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-2">
          <Zap className="w-8 h-8 text-yellow-400" />
          About Us
        </h1>

        <p className="text-lg opacity-90 leading-relaxed">
          We are a trusted electrical solutions provider offering high-quality
          electrical components and reliable services. From wires, switches, and
          bulbs to advanced home electrical fittings, we ensure durability,
          safety, and top-level performance for every customer.
        </p>
      </section>

    
      <section className="max-w-3xl bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl space-y-6 border border-white/20">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-2">
          <Wrench className="w-8 h-8 text-green-400" />
          Services
        </h1>

        <ul className="text-lg opacity-90 space-y-3 text-left mx-auto max-w-2xl">
          <li className="flex items-center gap-3">
            <Plug className="text-blue-400" /> Electrical Components:
            Wires, Switches, Bulbs, Pipes & more
          </li>

          <li className="flex items-center gap-3">
            <Lightbulb className="text-yellow-400" /> House Wiring & Full
            Electrical Setup
          </li>

          <li className="flex items-center gap-3">
            <Wrench className="text-red-400" /> Electrical Repair Services
          </li>

          <li className="flex items-center gap-3">
            <Zap className="text-purple-400" /> Fan, Light, MCB, Inverter &
            Switchboard Installation
          </li>

          <li className="flex items-center gap-3">
            <Shield className="text-green-400" /> Maintenance & Safety
            Inspections
          </li>
        </ul>
      </section>

    </div>
  );
}
