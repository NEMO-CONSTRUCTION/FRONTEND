// Built-in package list — used when the admin API is unavailable
const defaultPackages = [
  {
    name: "Basic", price: 2150, unit: "/sq.ft",
    materials: "Grade B+", interiorSupport: "✕", customization: "Limited", warranty: "10 Years", showInCompare: true,
    features: ["Architectural floor plans & drawings", "AAC blocks / Fly ash bricks", "ISI cement & steel", "Vitrified tiles ₹55/sq.ft", "PVC/CPVC plumbing", "Hardware sanitary fittings", "Teak wood main door", "UPVC windows", "Putty + emulsion paint", "1000L water tank"],
  },
  {
    name: "Standard", price: 2300, unit: "/sq.ft", popular: true,
    materials: "Grade A", interiorSupport: "Consultation", customization: "High", warranty: "15 Years", showInCompare: true,
    features: ["All Basic drawings + 3D visualization", "Red bricks (stronger structure)", "Chettinad cement, ARS steel", "Vitrified tiles ₹62/sq.ft", "Granite ₹140/sq.ft", "UPVC/CPVC pipes", "Parryware fittings", "Asian Paints emulsion", "GM switches", "Openable UPVC windows"],
  },
  {
    name: "Premium", price: 2450, unit: "/sq.ft",
    materials: "Grade A++ Luxury", interiorSupport: "Full Execution", customization: "Unlimited", warranty: "25 Years", showInCompare: true,
    features: ["3D viz + elevation details", "Full structural drawings", "Chamber red bricks", "Ramco / UltraTech cement", "Vitrified tiles ₹70/sq.ft", "Astral plumbing", "Teak wood main door", "Birla putty + Tractor paint", "Finolex wires", "Anchor switches"],
  },
  {
    name: "Luxury", price: 2650, unit: "/sq.ft", showInCompare: false,
    features: ["Full drawings + MEP & furniture layouts", "Wire-cut red bricks", "Tata Tiscon steel, UltraTech cement", "Vitrified tiles ₹85/sq.ft", "Granite ₹180/sq.ft", "Jaquar / Kohler fittings", "Malaysian teak main door", "Premium Asian Apex + PU polish", "Havells / Finolex switches", "2000L tank, cooling roof tiles"],
  },
];

export default defaultPackages;
