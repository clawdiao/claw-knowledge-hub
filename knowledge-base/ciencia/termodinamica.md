# Thermodynamics and Heat Transfer for Engineers

## First Law of Thermodynamics (Conservation of Energy)

ΔU = Q - W

- ΔU: change in internal energy of system
- Q: heat added to system
- W: work done by system

**Sign convention:** Heat added (+) or removed (-); Work done by (+) or on (-)

---

## Second Law of Thermodynamics

**Kelvin-Planck statement:** Impossible to devise a cyclically operating device that converts heat entirely into work without other effect.

→ Heat engines cannot be 100% efficient.

**Carnot efficiency:**
η = 1 - T_cold / T_hot

T in Kelvin. Sets theoretical upper limit.

---

## Systems & Surroundings

- **Open system:** mass + energy cross boundary (ex: turbine)
- **Closed system:** only energy crosses (ex: sealed piston)
- **Isolated system:** neither mass nor energy crosses

---

## Processes

- **Isothermal:** constant temperature (ΔT=0)
- **Isobaric:** constant pressure (ΔP=0)
- **Isochoric/Isometric:** constant volume (ΔV=0)
- **Adiabatic:** no heat transfer (Q=0)
- **Isentropic:** constant entropy (reversible adiabatic)
- **Polytropic:** PV^n = constant

---

## Properties

- **Intensive:** independent of mass (T, P, density)
- **Extensive:** depend on mass (volume, energy, mass)

---

## Ideal Gas Law

PV = mRT = nR_u T

- R: specific gas constant (J/kg·K) = R_u / MolarMass
- R_u = 8.314 J/mol·K
- n = number of moles = m / M

---

## Cycles

### Heat Engines
- Take heat from hot reservoir, produce work, reject heat to cold
- Thermal efficiency: η = W_net / Q_in = 1 - Q_out/Q_in

### Refrigeration/Heat Pumps
- Input work to move heat from cold to hot
- COP (Coefficient of Performance):
  - Refrigeration: COP_R = Q_cold / W_in
  - Heat pump: COP_HP = Q_hot / W_in

---

## Entropy

Measure of disorder, randomness, unavailable energy.

ΔS = ∫ δQ_rev / T (processo reversível)

For ideal gas isothermal expansion: ΔS = nR ln(V2/V1)

Second law: entropy of isolated system always increases (ΔS ≥ 0).

---

## Available Energy (Exergy)

Maximum useful work obtainable as system comes to equilibrium with surroundings.

Exergy destroyed = T0 × ΔS_universe

---

## Heat Transfer Modes

### Conduction
Fourier's law: q = -k ∇T

k: thermal conductivity (W/m·K)

### Convection
Newton's law of cooling: q = h (T_surface - T_fluid)

h: convective heat transfer coefficient

### Radiation
Stefan-Boltzmann: q = ε σ T^4

σ = 5.67×10^-8 W/m²·K⁴
ε = emissivity (0-1)

---

## Psychrometrics (Moist Air)

- Dry bulb temperature (DBT)
- Wet bulb temperature (WBT)
- Relative humidity (RH)
- Dew point
- Humidity ratio (kg water / kg dry air)
- Enthalpy of moist air

Psychrometric chart paraplicações HVAC.

---

## Common Applications

- **Steam power plants** (Rankine cycle): boiler → turbine → condenser → pump
- **Refrigerators/air conditioners** (vapor-compression cycle)
- **Internal combustion engines** (Otto cycle, Diesel cycle, Brayton cycle for gas turbines)
- **Heat exchangers:** Shell-and-tube, plate-fin, air-cooled

---

## Key Equations Summary

| Quantity | Formula |
|----------|---------|
| Ideal gas | PV = mRT |
| Work (constant P) | W = PΔV |
| Work (polytropic) | W = (P2V2 - P1V1)/(1-n) |
| Isothermal ideal gas | W = nRT ln(V2/V1) |
| Heat transfer (conduction) | Q = k A ΔT t / L |
| Heat transfer (convection) | Q = h A ΔT t |
| Radiation (Stefan-Boltzmann) | Q = ε σ A (T1^4 - T2^4) t |

---

## Problem-Solving Steps

1. Draw system boundary, define CV
2. List knowns/unknowns
3. Choose appropriate equations
4. Determine process type
5. Apply 1st/2nd laws
6. Check sign conventions
7. Verify answer reasonable (e.g., efficiencies <100%)

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
