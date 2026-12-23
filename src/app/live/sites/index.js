import OptimalLiving from "./OptimalLiving";
import Algosol from "./Algosol";
import InciterSigma from "./InciterSigma";
import Magnetic from "./Magnetic";
import SoftwareAgency from "./SoftwareAgency";
import EventSahulat from "./EventSahulat";

// Coded builds of the Figma client designs, served at /live/<slug>.
export const liveSites = {
  "optimal-living": { name: "Optimal Living", Component: OptimalLiving },
  "inciter-sigma": { name: "Inciter Sigma", Component: InciterSigma },
  "event-sahulat": { name: "Event Sahulat", Component: EventSahulat },
  "software-agency": { name: "Software Agency", Component: SoftwareAgency },
  magnetic: { name: "Magnetic", Component: Magnetic },
  algosol: { name: "ALGOSOL", Component: Algosol },
};
