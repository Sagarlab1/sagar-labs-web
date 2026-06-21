export interface EnvironmentSetting {
  id: string;
  name: string;
  category: 'laboratorio' | 'ciudad' | 'naturaleza' | 'espacio' | 'espiritual' | 'futurista';
  description: string;
}

export class WorldBuildingEngine {
  public settings: EnvironmentSetting[] = [];

  constructor() {
    this.initializeSettings();
  }

  private initializeSettings() {
    const categories: EnvironmentSetting['category'][] = [
      'laboratorio', 'ciudad', 'naturaleza', 'espacio', 'espiritual', 'futurista'
    ];

    const settingTemplates: Record<EnvironmentSetting['category'], string[]> = {
      laboratorio: [
        "quantum computing laboratory with glowing laser channels",
        "holographic database server room with flowing fiber optic cables",
        "cybernetic assembly bay with mechanical repair arms static in the shadows",
        "bio-digital synthesis chamber with blue fluid test tubes",
        "particle accelerator ring glowing with micro-electric discharges",
        "neural network diagnostics station with transparent monitors",
        "dark AI training server vault with pulsing server rack arrays",
        "nanotechnology research lab with clean chrome surfaces and blue lights",
        "quantum core calibration room with floating glass screens"
      ],
      ciudad: [
        "neon ciberpunk alleyway with holographic billboards and wet asphalt",
        "high terrace overlooking the giant futuristic metropolis at twilight",
        "underground cyber city market with neon stalls and steam pipes",
        "rooftop garden looking down on endless traffic streams of light",
        "abandoned industrial factory hall with neon graffiti and dust beams",
        "monolithic city square with giant floating glass structures",
        "high-tech skybridge connecting two massive ciberpunk skyscrapers",
        "cyberpunk subway station with glowing grid lines on the tracks",
        "futuristic central station with immense glass arches and solar pillars"
      ],
      naturaleza: [
        "Gran Invernadero conservatory with bio-luminescent plants under massive glass arches",
        "neon moss forest under a canopy of giant glowing trees",
        "quantum waterfall glowing with cyan particles cascading down crystal rocks",
        "underground digital lake reflecting glowing neon vines from the ceiling",
        "canyon of glowing minerals under a starry twilight sky",
        "biomechanical greenhouse dome with mechanical roots wrapping organic flowers",
        "garden of cybernetic flowers pulsing in sync with atmospheric energy",
        "fields of glowing grass waving under an artificial sunset sky",
        "geothermal cave with glowing crystal formations and soft steam rises"
      ],
      espacio: [
        "deep space station observation deck with view of a massive cyan nebula",
        "orbiting spaceship hangar with views of a glowing ringed planet",
        "quantum singularity horizon glowing with golden plasma rings",
        "asteroid mining outpost bridge with dusty solar wind visible outside",
        "abandoned space cruiser bridge with flickering warning lights and stars",
        "stellar observatory deck with giant telescope lenses and cosmic dust",
        "docking bay of a deep space habitat facing a double star system",
        "plasma reactor room of a starship with glowing core chambers",
        "bridge of an explorer vessel navigating a field of sparkling space dust"
      ],
      espiritual: [
        "sanctuary of digital light with infinite pillars of glowing particles",
        "temple of quantum code with glowing runes floating in mid-air",
        "zen garden of digital sand with glowing patterns and floating stones",
        "cathedral of glass arches with warm sunlight filtering onto a central altar",
        "matrix transition void with pure white light lines forming sacred geometry",
        "altar of the digital soul surrounded by rings of gold and cyan sparks",
        "meditation chamber of code with floating golden fractal spheres",
        "infinite digital ocean reflecting a warm golden sky in absolute peace"
      ],
      futurista: [
        "data highway tunnel with streams of cyan light flowing at high speed",
        "monolithic chamber with giant floating structural pillars of code",
        "hyperloop transit station with sleek metallic pods and neon signage",
        "digital grid plane with glowing wireframe mountains on the horizon",
        "holographic control bridge of a massive planetary reactor core",
        "nanotech forge chamber with floating metal liquid formations",
        "infinite network node room with glowing points connected by golden threads",
        "cybernetic archive hall with infinite shelves of glowing digital blocks"
      ]
    };

    let count = 1;
    for (const cat of categories) {
      const templates = settingTemplates[cat];
      for (const desc of templates) {
        this.settings.push({
          id: `SETTING_${count}`,
          name: `${cat.toUpperCase()} Setting ${count}`,
          category: cat,
          description: desc
        });
        count++;
      }
    }
  }

  // Avoid repeating the same setting consecutively
  getDiverseSetting(category: EnvironmentSetting['category'], lastSettingId: string | null): EnvironmentSetting {
    const candidates = this.settings.filter(
      s => s.category === category && s.id !== lastSettingId
    );
    const pool = candidates.length > 0 ? candidates : this.settings.filter(s => s.category === category);
    return pool[Math.floor(Math.random() * pool.length)];
  }
}
