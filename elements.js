// Complete 118-element dataset for ChemEng 3D
// Fields: [Z, symbol, name, atomicMass, phase, row, col, category, shells, config, eneg, meltK, boilK, density, chemEngNote]
// phase: 'solid' (yellow) | 'liquid' (green) | 'gas' (red)

const RAW_ELEMENTS = [
  // Period 1
  [1, 'H', 'Hydrogen', 1.008, 'gas', 1, 1, 'Nonmetal', [1], '1s¹', 2.20, 14.01, 20.28, '0.00009 g/cm³', 'Key feedstock for green ammonia, hydrocracking, and fuel cells.'],
  [2, 'He', 'Helium', 4.003, 'gas', 1, 18, 'Noble Gas', [2], '1s²', null, 0.95, 4.22, '0.00018 g/cm³', 'Cryogenic coolant for superconducting magnets and GC carrier gas.'],

  // Period 2
  [3, 'Li', 'Lithium', 6.94, 'solid', 2, 1, 'Alkali Metal', [2,1], '[He] 2s¹', 0.98, 453.65, 1603, '0.534 g/cm³', 'Essential in lithium-ion battery cathodes and electrolytes.'],
  [4, 'Be', 'Beryllium', 9.012, 'solid', 2, 2, 'Alkaline Earth', [2,2], '[He] 2s²', 1.57, 1560, 2742, '1.85 g/cm³', 'High-stiffness aerospace alloys and neutron moderators.'],
  [5, 'B', 'Boron', 10.81, 'solid', 2, 13, 'Metalloid', [2,3], '[He] 2s² 2p¹', 2.04, 2349, 4200, '2.34 g/cm³', 'Borosilicate lab glassware, dopants, and fiberglass reinforcement.'],
  [6, 'C', 'Carbon', 12.011, 'solid', 2, 14, 'Nonmetal', [2,4], '[He] 2s² 2p²', 2.55, 3823, 4098, '2.267 g/cm³', 'Backbone of organic synthesis, polymers, activated carbon, and graphene.'],
  [7, 'N', 'Nitrogen', 14.007, 'gas', 2, 15, 'Nonmetal', [2,5], '[He] 2s² 2p³', 3.04, 63.15, 77.36, '0.00125 g/cm³', 'Inert blanketing gas and Haber–Bosch ammonia synthesis feedstock.'],
  [8, 'O', 'Oxygen', 15.999, 'gas', 2, 16, 'Nonmetal', [2,6], '[He] 2s² 2p⁴', 3.44, 54.36, 90.20, '0.00143 g/cm³', 'Oxidizer in combustion, wastewater aeration, and steelmaking.'],
  [9, 'F', 'Fluorine', 18.998, 'gas', 2, 17, 'Halogen', [2,7], '[He] 2s² 2p⁵', 3.98, 53.53, 85.03, '0.00170 g/cm³', 'Used to produce PTFE (Teflon), UF₆, and semiconductor etchants.'],
  [10, 'Ne', 'Neon', 20.180, 'gas', 2, 18, 'Noble Gas', [2,8], '[He] 2s² 2p⁶', null, 24.56, 27.07, '0.00090 g/cm³', 'Excimer laser gas mix in deep-UV chip lithography.'],

  // Period 3
  [11, 'Na', 'Sodium', 22.990, 'solid', 3, 1, 'Alkali Metal', [2,8,1], '[Ne] 3s¹', 0.93, 370.87, 1156, '0.971 g/cm³', 'Liquid-metal heat transfer coolant and industrial reducing agent.'],
  [12, 'Mg', 'Magnesium', 24.305, 'solid', 3, 2, 'Alkaline Earth', [2,8,2], '[Ne] 3s²', 1.31, 923, 1363, '1.738 g/cm³', 'Lightweight structural alloys and desulfurization agent.'],
  [13, 'Al', 'Aluminium', 26.982, 'solid', 3, 13, 'Post-Transition', [2,8,3], '[Ne] 3s² 3p¹', 1.61, 933.47, 2792, '2.70 g/cm³', 'Heat exchanger fins, catalyst supports (γ-Al₂O₃), and piping.'],
  [14, 'Si', 'Silicon', 28.085, 'solid', 3, 14, 'Metalloid', [2,8,4], '[Ne] 3s² 3p²', 1.90, 1687, 3538, '2.329 g/cm³', 'Semiconductor wafers, silicones, zeolites, and solar photovoltaics.'],
  [15, 'P', 'Phosphorus', 30.974, 'solid', 3, 15, 'Nonmetal', [2,8,5], '[Ne] 3s² 3p³', 2.19, 317.30, 553.7, '1.82 g/cm³', 'Fertilizer phosphates, flame retardants, and water treatment.'],
  [16, 'S', 'Sulfur', 32.06, 'solid', 3, 16, 'Nonmetal', [2,8,6], '[Ne] 3s² 3p⁴', 2.58, 388.36, 717.8, '2.067 g/cm³', 'Sulfuric acid production, rubber vulcanization, and Claus units.'],
  [17, 'Cl', 'Chlorine', 35.45, 'gas', 3, 17, 'Halogen', [2,8,7], '[Ne] 3s² 3p⁵', 3.16, 171.6, 239.11, '0.00321 g/cm³', 'Chlor-alkali industry, PVC synthesis, and water disinfection.'],
  [18, 'Ar', 'Argon', 39.948, 'gas', 3, 18, 'Noble Gas', [2,8,8], '[Ne] 3s² 3p⁶', null, 83.80, 87.30, '0.00178 g/cm³', 'Inert shielding gas in welding, plasma etching, and crystal growth.'],

  // Period 4
  [19, 'K', 'Potassium', 39.098, 'solid', 4, 1, 'Alkali Metal', [2,8,8,1], '[Ar] 4s¹', 0.82, 336.53, 1032, '0.862 g/cm³', 'Potash fertilizers, KOH electrolytes, and CO₂ scrubbing media.'],
  [20, 'Ca', 'Calcium', 40.078, 'solid', 4, 2, 'Alkaline Earth', [2,8,8,2], '[Ar] 4s²', 1.00, 1115, 1757, '1.55 g/cm³', 'Flue-gas desulfurization (limestone), cement, and water softening.'],
  [21, 'Sc', 'Scandium', 44.956, 'solid', 4, 3, 'Transition Metal', [2,8,9,2], '[Ar] 3d¹ 4s²', 1.36, 1814, 3109, '2.985 g/cm³', 'Solid oxide fuel cell electrolytes and lightweight Al-Sc alloys.'],
  [22, 'Ti', 'Titanium', 47.867, 'solid', 4, 4, 'Transition Metal', [2,8,10,2], '[Ar] 3d² 4s²', 1.54, 1941, 3560, '4.506 g/cm³', 'Corrosion-resistant heat exchangers, TiO₂ pigments, and photocatalysis.'],
  [23, 'V', 'Vanadium', 50.942, 'solid', 4, 5, 'Transition Metal', [2,8,11,2], '[Ar] 3d³ 4s²', 1.63, 2183, 3680, '6.11 g/cm³', 'V₂O₅ sulfuric acid catalyst and grid-scale redox flow batteries.'],
  [24, 'Cr', 'Chromium', 51.996, 'solid', 4, 6, 'Transition Metal', [2,8,13,1], '[Ar] 3d⁵ 4s¹', 1.66, 2180, 2944, '7.19 g/cm³', 'Stainless steel passivation in chemical reactors and piping.'],
  [25, 'Mn', 'Manganese', 54.938, 'solid', 4, 7, 'Transition Metal', [2,8,13,2], '[Ar] 3d⁵ 4s²', 1.55, 1519, 2334, '7.21 g/cm³', 'High-strength steel alloys and NMC battery cathode chemistries.'],
  [26, 'Fe', 'Iron', 55.845, 'solid', 4, 8, 'Transition Metal', [2,8,14,2], '[Ar] 3d⁶ 4s²', 1.83, 1811, 3134, '7.874 g/cm³', 'Haber–Bosch ammonia catalyst, structural vessels, and steelmaking.'],
  [27, 'Co', 'Cobalt', 58.933, 'solid', 4, 9, 'Transition Metal', [2,8,15,2], '[Ar] 3d⁷ 4s²', 1.88, 1768, 3200, '8.90 g/cm³', 'Fischer–Tropsch synthesis catalysts and Li-ion battery cathodes.'],
  [28, 'Ni', 'Nickel', 58.693, 'solid', 4, 10, 'Transition Metal', [2,8,16,2], '[Ar] 3d⁸ 4s²', 1.91, 1728, 3186, '8.908 g/cm³', 'Hydrogenation catalysts, steam reforming, and corrosion-resistant alloys.'],
  [29, 'Cu', 'Copper', 63.546, 'solid', 4, 11, 'Transition Metal', [2,8,18,1], '[Ar] 3d¹⁰ 4s¹', 1.90, 1357.77, 2835, '8.96 g/cm³', 'High-conductivity heat transfer coils, methanol catalysts, and wiring.'],
  [30, 'Zn', 'Zinc', 65.38, 'solid', 4, 12, 'Transition Metal', [2,8,18,2], '[Ar] 3d¹⁰ 4s²', 1.65, 692.68, 1180, '7.14 g/cm³', 'Galvanizing anti-corrosion coatings and Cu/ZnO/Al₂O₃ catalysts.'],
  [31, 'Ga', 'Gallium', 69.723, 'solid', 4, 13, 'Post-Transition', [2,8,18,3], '[Ar] 3d¹⁰ 4s² 4p¹', 1.81, 302.91, 2477, '5.91 g/cm³', 'GaN power electronics, LEDs, and low-melting thermal interface alloys.'],
  [32, 'Ge', 'Germanium', 72.630, 'solid', 4, 14, 'Metalloid', [2,8,18,4], '[Ar] 3d¹⁰ 4s² 4p²', 2.01, 1211.4, 3106, '5.323 g/cm³', 'Fiber-optic dopants, infrared optics, and PET polymerization catalysts.'],
  [33, 'As', 'Arsenic', 74.922, 'solid', 4, 15, 'Metalloid', [2,8,18,5], '[Ar] 3d¹⁰ 4s² 4p³', 2.18, 1090, 887, '5.727 g/cm³', 'GaAs semiconductors and monitored trace contaminant in water treatment.'],
  [34, 'Se', 'Selenium', 78.971, 'solid', 4, 16, 'Nonmetal', [2,8,18,6], '[Ar] 3d¹⁰ 4s² 4p⁴', 2.55, 494, 958, '4.81 g/cm³', 'Thin-film solar cells (CIGS), glass decolorizing, and rubber curing.'],
  [35, 'Br', 'Bromine', 79.904, 'liquid', 4, 17, 'Halogen', [2,8,18,7], '[Ar] 3d¹⁰ 4s² 4p⁵', 2.96, 265.8, 332.0, '3.1028 g/cm³', 'One of two liquid elements at STP; used in flame retardants and redox batteries.'],
  [36, 'Kr', 'Krypton', 83.798, 'gas', 4, 18, 'Noble Gas', [2,8,18,8], '[Ar] 3d¹⁰ 4s² 4p⁶', 3.00, 115.79, 119.93, '0.00375 g/cm³', 'Hall-effect satellite thrusters and high-efficiency thermal insulation.'],

  // Period 5
  [37, 'Rb', 'Rubidium', 85.468, 'solid', 5, 1, 'Alkali Metal', [2,8,18,8,1], '[Kr] 5s¹', 0.82, 312.46, 961, '1.532 g/cm³', 'Atomic clocks, specialty glasses, and vapor-phase research.'],
  [38, 'Sr', 'Strontium', 87.62, 'solid', 5, 2, 'Alkaline Earth', [2,8,18,8,2], '[Kr] 5s²', 0.95, 1050, 1655, '2.64 g/cm³', 'Ferrite ceramic magnets and optical glass formulations.'],
  [39, 'Y', 'Yttrium', 88.906, 'solid', 5, 3, 'Transition Metal', [2,8,18,9,2], '[Kr] 4d¹ 5s²', 1.22, 1799, 3609, '4.472 g/cm³', 'Yttria-stabilized zirconia (YSZ) membranes in solid-oxide electrolyzers.'],
  [40, 'Zr', 'Zirconium', 91.224, 'solid', 5, 4, 'Transition Metal', [2,8,18,10,2], '[Kr] 4d² 5s²', 1.33, 2128, 4682, '6.52 g/cm³', 'Acid-resistant process vessels, ceramics, and nuclear fuel cladding.'],
  [41, 'Nb', 'Niobium', 92.906, 'solid', 5, 5, 'Transition Metal', [2,8,18,12,1], '[Kr] 4d⁴ 5s¹', 1.60, 2750, 5017, '8.57 g/cm³', 'Superconducting alloys and corrosion-resistant chemical linings.'],
  [42, 'Mo', 'Molybdenum', 95.95, 'solid', 5, 6, 'Transition Metal', [2,8,18,13,1], '[Kr] 4d⁵ 5s¹', 2.16, 2896, 4912, '10.28 g/cm³', 'Hydrodesulfurization (CoMo/NiMo) refinery catalysts and stainless steels.'],
  [43, 'Tc', 'Technetium', 98, 'solid', 5, 7, 'Transition Metal', [2,8,18,13,2], '[Kr] 4d⁵ 5s²', 1.90, 2430, 4538, '11 g/cm³', 'Lightest radioactive element; used in nuclear medicine imaging (Tc-99m).'],
  [44, 'Ru', 'Ruthenium', 101.07, 'solid', 5, 8, 'Transition Metal', [2,8,18,15,1], '[Kr] 4d⁷ 5s¹', 2.20, 2607, 4423, '12.45 g/cm³', 'Green ammonia and olefin metathesis catalysts (Grubbs catalyst).'],
  [45, 'Rh', 'Rhodium', 102.91, 'solid', 5, 9, 'Transition Metal', [2,8,18,16,1], '[Kr] 4d⁸ 5s¹', 2.28, 2237, 3968, '12.41 g/cm³', 'Premier NOx reduction and hydroformylation homogeneous catalyst.'],
  [46, 'Pd', 'Palladium', 106.42, 'solid', 5, 10, 'Transition Metal', [2,8,18,18], '[Kr] 4d¹⁰', 2.20, 1828.05, 3236, '12.023 g/cm³', 'Hydrogen purification membranes and cross-coupling pharmaceutical catalysts.'],
  [47, 'Ag', 'Silver', 107.87, 'solid', 5, 11, 'Transition Metal', [2,8,18,18,1], '[Kr] 4d¹⁰ 5s¹', 1.93, 1234.93, 2435, '10.49 g/cm³', 'Ethylene oxide synthesis catalyst and solar cell metallization paste.'],
  [48, 'Cd', 'Cadmium', 112.41, 'solid', 5, 12, 'Transition Metal', [2,8,18,18,2], '[Kr] 4d¹⁰ 5s²', 1.69, 594.22, 1040, '8.65 g/cm³', 'CdTe thin-film photovoltaics and specialty industrial pigments.'],
  [49, 'In', 'Indium', 114.82, 'solid', 5, 13, 'Post-Transition', [2,8,18,18,3], '[Kr] 4d¹⁰ 5s² 5p¹', 1.78, 429.75, 2345, '7.31 g/cm³', 'Transparent conductive ITO coatings for displays and solar modules.'],
  [50, 'Sn', 'Tin', 118.71, 'solid', 5, 14, 'Post-Transition', [2,8,18,18,4], '[Kr] 4d¹⁰ 5s² 5p²', 1.96, 505.08, 2875, '7.287 g/cm³', 'Lead-free solders, PVC stabilizers, and tin-oxide gas sensors.'],
  [51, 'Sb', 'Antimony', 121.76, 'solid', 5, 15, 'Metalloid', [2,8,18,18,5], '[Kr] 4d¹⁰ 5s² 5p³', 2.05, 903.78, 1860, '6.697 g/cm³', 'Flame-retardant synergist (Sb₂O₃) and liquid-metal grid batteries.'],
  [52, 'Te', 'Tellurium', 127.60, 'solid', 5, 16, 'Metalloid', [2,8,18,18,6], '[Kr] 4d¹⁰ 5s² 5p⁴', 2.10, 722.66, 1261, '6.24 g/cm³', 'Thermoelectric cooling modules and CdTe solar absorber layers.'],
  [53, 'I', 'Iodine', 126.90, 'solid', 5, 17, 'Halogen', [2,8,18,18,7], '[Kr] 4d¹⁰ 5s² 5p⁵', 2.66, 386.85, 457.4, '4.933 g/cm³', 'Acetic acid synthesis co-catalyst, antiseptics, and LCD polarizers.'],
  [54, 'Xe', 'Xenon', 131.29, 'gas', 5, 18, 'Noble Gas', [2,8,18,18,8], '[Kr] 4d¹⁰ 5s² 5p⁶', 2.60, 161.4, 165.05, '0.00589 g/cm³', 'Ion propulsion propellant for spacecraft and high-intensity lamps.'],

  // Period 6
  [55, 'Cs', 'Caesium', 132.91, 'solid', 6, 1, 'Alkali Metal', [2,8,18,18,8,1], '[Xe] 6s¹', 0.79, 301.59, 944, '1.93 g/cm³', 'Dense drilling brines (CsCOOH) and primary atomic frequency standards.'],
  [56, 'Ba', 'Barium', 137.33, 'solid', 6, 2, 'Alkaline Earth', [2,8,18,18,8,2], '[Xe] 6s²', 0.89, 1000, 2170, '3.51 g/cm³', 'Barite weighting agent in drilling fluids and vacuum getters.'],
  // Lanthanides (Row 9, Col 4..18)
  [57, 'La', 'Lanthanum', 138.91, 'solid', 9, 4, 'Lanthanide', [2,8,18,18,9,2], '[Xe] 5d¹ 6s²', 1.10, 1193, 3737, '6.162 g/cm³', 'Fluid catalytic cracking (FCC) zeolite stabilizers in oil refining.'],
  [58, 'Ce', 'Cerium', 140.12, 'solid', 9, 5, 'Lanthanide', [2,8,18,19,9,2], '[Xe] 4f¹ 5d¹ 6s²', 1.12, 1068, 3716, '6.77 g/cm³', 'Oxygen-storage promoter (CeO₂) in catalytic converters and polishing.'],
  [59, 'Pr', 'Praseodymium', 140.91, 'solid', 9, 6, 'Lanthanide', [2,8,18,21,8,2], '[Xe] 4f³ 6s²', 1.13, 1208, 3793, '6.77 g/cm³', 'High-strength permanent magnets for wind turbines and EV motors.'],
  [60, 'Nd', 'Neodymium', 144.24, 'solid', 9, 7, 'Lanthanide', [2,8,18,22,8,2], '[Xe] 4f⁴ 6s²', 1.14, 1297, 3347, '7.01 g/cm³', 'NdFeB rare-earth magnets separated via solvent extraction plants.'],
  [61, 'Pm', 'Promethium', 145, 'solid', 9, 8, 'Lanthanide', [2,8,18,23,8,2], '[Xe] 4f⁵ 6s²', 1.13, 1315, 3273, '7.26 g/cm³', 'Radioactive beta-emitter studied for compact betavoltaic batteries.'],
  [62, 'Sm', 'Samarium', 150.36, 'solid', 9, 9, 'Lanthanide', [2,8,18,24,8,2], '[Xe] 4f⁶ 6s²', 1.17, 1345, 2067, '7.52 g/cm³', 'High-temperature SmCo magnets for harsh chemical and aerospace duties.'],
  [63, 'Eu', 'Europium', 151.96, 'solid', 9, 10, 'Lanthanide', [2,8,18,25,8,2], '[Xe] 4f⁷ 6s²', 1.20, 1099, 1802, '5.244 g/cm³', 'Red/blue phosphors in LEDs and anti-counterfeit luminescent inks.'],
  [64, 'Gd', 'Gadolinium', 157.25, 'solid', 9, 11, 'Lanthanide', [2,8,18,25,9,2], '[Xe] 4f⁷ 5d¹ 6s²', 1.20, 1585, 3546, '7.90 g/cm³', 'MRI contrast agents and high-efficiency neutron shielding.'],
  [65, 'Tb', 'Terbium', 158.93, 'solid', 9, 12, 'Lanthanide', [2,8,18,27,8,2], '[Xe] 4f⁹ 6s²', 1.20, 1629, 3503, '8.23 g/cm³', 'Green phosphors and magnetostrictive actuator alloys.'],
  [66, 'Dy', 'Dysprosium', 162.50, 'solid', 9, 13, 'Lanthanide', [2,8,18,28,8,2], '[Xe] 4f¹⁰ 6s²', 1.22, 1680, 2840, '8.54 g/cm³', 'Improves high-temperature coercivity of EV traction magnets.'],
  [67, 'Ho', 'Holmium', 164.93, 'solid', 9, 14, 'Lanthanide', [2,8,18,29,8,2], '[Xe] 4f¹¹ 6s²', 1.23, 1734, 2993, '8.79 g/cm³', 'High magnetic flux concentrators and surgical solid-state lasers.'],
  [68, 'Er', 'Erbium', 167.26, 'solid', 9, 15, 'Lanthanide', [2,8,18,30,8,2], '[Xe] 4f¹² 6s²', 1.24, 1802, 3141, '9.066 g/cm³', 'Optical fiber signal amplifiers powering global internet backbones.'],
  [69, 'Tm', 'Thulium', 168.93, 'solid', 9, 16, 'Lanthanide', [2,8,18,31,8,2], '[Xe] 4f¹³ 6s²', 1.25, 1818, 2223, '9.32 g/cm³', 'Portable medical X-ray sources and fiber lasers.'],
  [70, 'Yb', 'Ytterbium', 173.05, 'solid', 9, 17, 'Lanthanide', [2,8,18,32,8,2], '[Xe] 4f¹⁴ 6s²', 1.10, 1097, 1469, '6.90 g/cm³', 'High-power industrial fiber lasers and optical lattice clocks.'],
  [71, 'Lu', 'Lutetium', 174.97, 'solid', 9, 18, 'Lanthanide', [2,8,18,32,9,2], '[Xe] 4f¹⁴ 5d¹ 6s²', 1.27, 1925, 3675, '9.841 g/cm³', 'PET scanner scintillation crystals and petrochemical cracking catalysts.'],

  [72, 'Hf', 'Hafnium', 178.49, 'solid', 6, 4, 'Transition Metal', [2,8,18,32,10,2], '[Xe] 4f¹⁴ 5d² 6s²', 1.30, 2506, 4876, '13.31 g/cm³', 'High-κ gate dielectrics (HfO₂) in advanced CMOS microchips.'],
  [73, 'Ta', 'Tantalum', 180.95, 'solid', 6, 5, 'Transition Metal', [2,8,18,32,11,2], '[Xe] 4f¹⁴ 5d³ 6s²', 1.50, 3290, 5731, '16.69 g/cm³', 'Extreme acid-proof heat exchangers and miniature electrolytic capacitors.'],
  [74, 'W', 'Tungsten', 183.84, 'solid', 6, 6, 'Transition Metal', [2,8,18,32,12,2], '[Xe] 4f¹⁴ 5d⁴ 6s²', 2.36, 3695, 5828, '19.25 g/cm³', 'Highest melting metal; SCR de-NOx catalysts and carbide tooling.'],
  [75, 'Re', 'Rhenium', 186.21, 'solid', 6, 7, 'Transition Metal', [2,8,18,32,13,2], '[Xe] 4f¹⁴ 5d⁵ 6s²', 1.90, 3459, 5869, '21.02 g/cm³', 'Pt–Re catalytic reforming for high-octane fuel and jet turbine blades.'],
  [76, 'Os', 'Osmium', 190.23, 'solid', 6, 8, 'Transition Metal', [2,8,18,32,14,2], '[Xe] 4f¹⁴ 5d⁶ 6s²', 2.20, 3306, 5285, '22.59 g/cm³', 'Densest naturally occurring element; specialized oxidation catalysts.'],
  [77, 'Ir', 'Iridium', 192.22, 'solid', 6, 9, 'Transition Metal', [2,8,18,32,15,2], '[Xe] 4f¹⁴ 5d⁷ 6s²', 2.20, 2719, 4701, '22.56 g/cm³', 'Anode catalyst in PEM water electrolyzers for green hydrogen.'],
  [78, 'Pt', 'Platinum', 195.08, 'solid', 6, 10, 'Transition Metal', [2,8,18,32,17,1], '[Xe] 4f¹⁴ 5d⁹ 6s¹', 2.28, 2041.4, 4098, '21.45 g/cm³', 'Fuel cell electrocatalysts, nitric acid production, and lab crucibles.'],
  [79, 'Au', 'Gold', 196.97, 'solid', 6, 11, 'Transition Metal', [2,8,18,32,18,1], '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', 2.54, 1337.33, 3129, '19.30 g/cm³', 'Nanoparticle CO-oxidation catalysts, microelectronics, and inert electrodes.'],
  [80, 'Hg', 'Mercury', 200.59, 'liquid', 6, 12, 'Transition Metal', [2,8,18,32,18,2], '[Xe] 4f¹⁴ 5d¹⁰ 6s²', 2.00, 234.32, 629.88, '13.534 g/cm³', 'Only liquid metal at STP; historically in barometers and chlor-alkali cells.'],
  [81, 'Tl', 'Thallium', 204.38, 'solid', 6, 13, 'Post-Transition', [2,8,18,32,18,3], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', 1.62, 577, 1746, '11.85 g/cm³', 'Infrared optical materials and specialized scintillators.'],
  [82, 'Pb', 'Lead', 207.2, 'solid', 6, 14, 'Post-Transition', [2,8,18,32,18,4], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', 2.33, 600.61, 2022, '11.34 g/cm³', 'Lead-acid battery recycling loops and X-ray radiation shielding.'],
  [83, 'Bi', 'Bismuth', 208.98, 'solid', 6, 15, 'Post-Transition', [2,8,18,32,18,5], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', 2.02, 544.7, 1837, '9.78 g/cm³', 'Acrylonitrile synthesis catalyst and low-toxicity pharmaceutical salts.'],
  [84, 'Po', 'Polonium', 209, 'solid', 6, 16, 'Post-Transition', [2,8,18,32,18,6], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', 2.00, 527, 1235, '9.196 g/cm³', 'Rare alpha-emitting radioisotope studied for compact thermal sources.'],
  [85, 'At', 'Astatine', 210, 'solid', 6, 17, 'Halogen', [2,8,18,32,18,7], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', 2.20, 575, 610, '~6.35 g/cm³', 'Rarest naturally occurring element; researched for targeted alpha therapy.'],
  [86, 'Rn', 'Radon', 222, 'gas', 6, 18, 'Noble Gas', [2,8,18,32,18,8], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', 2.20, 202, 211.5, '0.00973 g/cm³', 'Heavy radioactive noble gas monitored in indoor air quality systems.'],

  // Period 7
  [87, 'Fr', 'Francium', 223, 'solid', 7, 1, 'Alkali Metal', [2,8,18,32,18,8,1], '[Rn] 7s¹', 0.70, 300, 950, '~1.87 g/cm³', 'Extremely short-lived alkali metal (22-minute half-life).'],
  [88, 'Ra', 'Radium', 226, 'solid', 7, 2, 'Alkaline Earth', [2,8,18,32,18,8,2], '[Rn] 7s²', 0.90, 973, 2010, '5.5 g/cm³', 'Historically isolated by Marie Curie; Ra-223 used in oncology.'],
  // Actinides (Row 10, Col 4..18)
  [89, 'Ac', 'Actinium', 227, 'solid', 10, 4, 'Actinide', [2,8,18,32,18,9,2], '[Rn] 6d¹ 7s²', 1.10, 1323, 3471, '10.07 g/cm³', 'Alpha-emitter researched for targeted radiopharmaceutical conjugates.'],
  [90, 'Th', 'Thorium', 232.04, 'solid', 10, 5, 'Actinide', [2,8,18,32,18,10,2], '[Rn] 6d² 7s²', 1.30, 2023, 5061, '11.72 g/cm³', 'Molten-salt nuclear fuel cycles and high-temperature ceramics.'],
  [91, 'Pa', 'Protactinium', 231.04, 'solid', 10, 6, 'Actinide', [2,8,18,32,20,9,2], '[Rn] 5f² 6d¹ 7s²', 1.50, 1841, 4300, '15.37 g/cm³', 'Intermediate isotope in the thorium nuclear breeding cycle.'],
  [92, 'U', 'Uranium', 238.03, 'solid', 10, 7, 'Actinide', [2,8,18,32,21,9,2], '[Rn] 5f³ 6d¹ 7s²', 1.38, 1405.3, 4404, '19.1 g/cm³', 'Primary nuclear fission fuel enriched via UF₆ gas centrifugation.'],
  [93, 'Np', 'Neptunium', 237, 'solid', 10, 8, 'Actinide', [2,8,18,32,22,9,2], '[Rn] 5f⁴ 6d¹ 7s²', 1.36, 917, 4273, '20.45 g/cm³', 'Byproduct in spent fuel reprocessing; precursor to Pu-238.'],
  [94, 'Pu', 'Plutonium', 244, 'solid', 10, 9, 'Actinide', [2,8,18,32,24,8,2], '[Rn] 5f⁶ 7s²', 1.28, 912.5, 3505, '19.82 g/cm³', 'Pu-238 powers deep-space radioisotope thermoelectric generators (RTGs).'],
  [95, 'Am', 'Americium', 243, 'solid', 10, 10, 'Actinide', [2,8,18,32,25,8,2], '[Rn] 5f⁷ 7s²', 1.30, 1449, 2880, '12 g/cm³', 'Am-241 used in ionization smoke detectors and industrial gauges.'],
  [96, 'Cm', 'Curium', 247, 'solid', 10, 11, 'Actinide', [2,8,18,32,25,9,2], '[Rn] 5f⁷ 6d¹ 7s²', 1.30, 1613, 3383, '13.51 g/cm³', 'Alpha-particle X-ray spectrometers on Mars rovers.'],
  [97, 'Bk', 'Berkelium', 247, 'solid', 10, 12, 'Actinide', [2,8,18,32,27,8,2], '[Rn] 5f⁹ 7s²', 1.30, 1259, 2900, '14.78 g/cm³', 'Synthetic target element for synthesizing superheavy atoms.'],
  [98, 'Cf', 'Californium', 251, 'solid', 10, 13, 'Actinide', [2,8,18,32,28,8,2], '[Rn] 5f¹⁰ 7s²', 1.30, 1173, 1743, '15.1 g/cm³', 'Intense neutron source for reactor startup and coal/mineral analyzers.'],
  [99, 'Es', 'Einsteinium', 252, 'solid', 10, 14, 'Actinide', [2,8,18,32,29,8,2], '[Rn] 5f¹¹ 7s²', 1.30, 1133, 1269, '8.84 g/cm³', 'Synthetic actinide produced in specialized high-flux reactors.'],
  [100, 'Fm', 'Fermium', 257, 'solid', 10, 15, 'Actinide', [2,8,18,32,30,8,2], '[Rn] 5f¹² 7s²', 1.30, 1800, null, null, 'Heaviest element reachable by neutron bombardment of lighter actinides.'],
  [101, 'Md', 'Mendelevium', 258, 'solid', 10, 16, 'Actinide', [2,8,18,32,31,8,2], '[Rn] 5f¹³ 7s²', 1.30, 1100, null, null, 'Named after Dmitri Mendeleev, creator of the periodic table.'],
  [102, 'No', 'Nobelium', 259, 'solid', 10, 17, 'Actinide', [2,8,18,32,32,8,2], '[Rn] 5f¹⁴ 7s²', 1.30, 1100, null, null, 'Rare synthetic actinide produced atom-by-atom in accelerators.'],
  [103, 'Lr', 'Lawrencium', 266, 'solid', 10, 18, 'Actinide', [2,8,18,32,32,8,3], '[Rn] 5f¹⁴ 7s² 7p¹', 1.30, 1900, null, null, 'Final actinide; relativistic effects place its outer electron in 7p.'],

  [104, 'Rf', 'Rutherfordium', 267, 'solid', 7, 4, 'Transition Metal', [2,8,18,32,32,10,2], '[Rn] 5f¹⁴ 6d² 7s²', null, null, null, null, 'First transactinide element; studied via rapid gas-phase chemistry.'],
  [105, 'Db', 'Dubnium', 268, 'solid', 7, 5, 'Transition Metal', [2,8,18,32,32,11,2], '[Rn] 5f¹⁴ 6d³ 7s²', null, null, null, null, 'Superheavy group 5 element synthesized via heavy-ion fusion.'],
  [106, 'Sg', 'Seaborgium', 269, 'solid', 7, 6, 'Transition Metal', [2,8,18,32,32,12,2], '[Rn] 5f¹⁴ 6d⁴ 7s²', null, null, null, null, 'Forms volatile hexacarbonyl Sg(CO)₆ like molybdenum and tungsten.'],
  [107, 'Bh', 'Bohrium', 270, 'solid', 7, 7, 'Transition Metal', [2,8,18,32,32,13,2], '[Rn] 5f¹⁴ 6d⁵ 7s²', null, null, null, null, 'Synthetic group 7 element named after Niels Bohr.'],
  [108, 'Hs', 'Hassium', 277, 'solid', 7, 8, 'Transition Metal', [2,8,18,32,32,14,2], '[Rn] 5f¹⁴ 6d⁶ 7s²', null, null, null, null, 'Predicted to be extraordinarily dense; forms volatile HsO₄.'],
  [109, 'Mt', 'Meitnerium', 278, 'solid', 7, 9, 'Transition Metal', [2,8,18,32,32,15,2], '[Rn] 5f¹⁴ 6d⁷ 7s²', null, null, null, null, 'Named for Lise Meitner, co-discoverer of nuclear fission.'],
  [110, 'Ds', 'Darmstadtium', 281, 'solid', 7, 10, 'Transition Metal', [2,8,18,32,32,17,1], '[Rn] 5f¹⁴ 6d⁹ 7s¹', null, null, null, null, 'Synthetic group 10 element with millisecond half-life.'],
  [111, 'Rg', 'Roentgenium', 282, 'solid', 7, 11, 'Transition Metal', [2,8,18,32,32,18,1], '[Rn] 5f¹⁴ 6d¹⁰ 7s¹', null, null, null, null, 'Group 11 element; relativistic effects shift its chemistry toward gold.'],
  [112, 'Cn', 'Copernicium', 285, 'solid', 7, 12, 'Transition Metal', [2,8,18,32,32,18,2], '[Rn] 5f¹⁴ 6d¹⁰ 7s²', null, null, null, null, 'Extremely volatile group 12 metal due to relativistic orbital contraction.'],
  [113, 'Nh', 'Nihonium', 286, 'solid', 7, 13, 'Post-Transition', [2,8,18,32,32,18,3], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', null, null, null, null, 'First element discovered in Asia; synthetic group 13 metal.'],
  [114, 'Fl', 'Flerovium', 289, 'solid', 7, 14, 'Post-Transition', [2,8,18,32,32,18,4], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', null, null, null, null, 'Near the theoretical island of stability for superheavy nuclei.'],
  [115, 'Mc', 'Moscovium', 290, 'solid', 7, 15, 'Post-Transition', [2,8,18,32,32,18,5], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', null, null, null, null, 'Short-lived superheavy pnictogen synthesized by calcium-48 beams.'],
  [116, 'Lv', 'Livermorium', 293, 'solid', 7, 16, 'Post-Transition', [2,8,18,32,32,18,6], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', null, null, null, null, 'Synthetic superheavy chalcogen with ~50 ms half-life.'],
  [117, 'Ts', 'Tennessine', 294, 'solid', 7, 17, 'Halogen', [2,8,18,32,32,18,7], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', null, null, null, null, 'Second-heaviest known element; predicted metalloid-like halogen.'],
  [118, 'Og', 'Oganesson', 294, 'solid', 7, 18, 'Noble Gas', [2,8,18,32,32,18,8], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', null, null, null, null, 'Heaviest known element; predicted solid semiconductor at STP.'],
];

window.ELEMENTS = RAW_ELEMENTS.map((e) => {
  const Z = e[0];
  const atomicMass = e[3];
  const massNumber = Math.round(atomicMass);
  const neutrons = Math.max(0, massNumber - Z);
  return {
    number: Z,
    symbol: e[1],
    name: e[2],
    mass: atomicMass,
    massNumber,
    protons: Z,
    neutrons,
    phase: e[4], // 'solid' | 'liquid' | 'gas'
    row: e[5],
    col: e[6],
    category: e[7],
    shells: e[8],
    config: e[9],
    eneg: e[10],
    meltK: e[11],
    boilK: e[12],
    density: e[13],
    note: e[14],
  };
});
