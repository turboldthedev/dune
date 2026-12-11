import type { WorldSurface } from './types';

/**
 * Deeper lore for each world, keyed by world id. Summaries in our own words.
 * Star systems follow the novel's Terminology of the Imperium where it names one.
 */
export const worldNotes: Record<
  string,
  {
    surface: WorldSurface;
    system?: string;
    terrain: string;
    climate: string;
    peoples: string;
    knownFor: string;
    places: string[];
    story: string;
    facts: string[];
    works: string[];
    moons?: number;
  }
> = {
  arrakis: {
    surface: 'desert',
    system: 'Canopus III',
    terrain: 'Open erg, rock ridges and the Shield Wall',
    climate: 'Hyper-arid, with Coriolis storms',
    peoples: 'Fremen of the sietches; townsfolk of the basins',
    knownFor: 'Melange, sandworms, stillsuits',
    places: ['Arrakeen', 'Carthag', 'Sietch Tabr', 'The Shield Wall', 'Habbanya Ridge', 'The Funeral Plain'],
    story:
      'A world almost without water, where every drop is measured and the dead give theirs back to the tribe. The sandworms rule the open desert and, without anyone off-world understanding it, make the spice that the whole Imperium runs on. Whoever governs Arrakis controls the supply of melange, which is why the Emperor hands it from house to house as both reward and trap. The Fremen hold the deep desert and a secret plan, passed down from the planetologist Pardot Kynes, to turn it green.',
    facts: [
      'Its storms can carry sand at hundreds of kilometres an hour, enough to strip flesh from bone.',
      'Two moons cross its sky; the Fremen see the shape of the desert mouse, the muad’dib, on one of them.',
      'In the later novels it is renamed Rakis, and the desert slowly returns.',
    ],
    works: ['dune-1965', 'messiah-1969', 'children-1976', 'dune-2021', 'dune-part-two-2024', 'dune-part-three-2026'],
    moons: 2,
  },
  caladan: {
    surface: 'ocean',
    system: 'Delta Pavonis III',
    terrain: 'Seas, sea cliffs and rice paddies',
    climate: 'Wet, temperate, often stormy',
    peoples: 'Atreides retainers and fisherfolk',
    knownFor: 'Pundi rice, the castle above the sea',
    places: ['Castle Caladan', 'Cala City', 'The sea cliffs'],
    story:
      'The Atreides homeworld is everything Arrakis is not: rain, open water and green coast. Paul grows up in Castle Caladan above the sea, trained by Gurney Halleck, Duncan Idaho and Thufir Hawat. The family leaves it in the first act of Dune, and Paul never truly returns.',
    facts: [
      'Paul’s grandfather, the Old Duke, died in the bullring here.',
      'Lady Jessica returns to Caladan in Dune Messiah after Paul takes the throne.',
      'Its main export is pundi rice.',
    ],
    works: ['dune-1965', 'dune-1984', 'miniseries-2000', 'dune-2021'],
  },
  'giedi-prime': {
    surface: 'industrial',
    system: '36 Ophiuchi B',
    terrain: 'Industrial plains, towers and mines',
    climate: 'Smog-heavy and lifeless',
    peoples: 'Harkonnen nobility, soldiers and slaves',
    knownFor: 'Gladiator arenas, cruelty, industry',
    places: ['The Harkonnen Keep', 'Harko City', 'The arena'],
    story:
      'House Harkonnen rules its homeworld through fear and profit, stripping it for resources and filling its arenas with slaves. Baron Vladimir Harkonnen plans the fall of House Atreides from here, and his nephew Feyd-Rautha fights staged duels before the crowd.',
    facts: [
      'Villeneuve’s Part Two shows it under a black sun, filmed in infrared black and white.',
      'Feyd-Rautha’s birthday duel against a slave is held in its arena.',
    ],
    works: ['dune-1965', 'dune-1984', 'dune-2021', 'dune-part-two-2024'],
  },
  kaitain: {
    surface: 'garden',
    terrain: 'Formal gardens, palaces and plazas',
    climate: 'Mild, cultivated',
    peoples: 'The imperial court and House Corrino',
    knownFor: 'The Golden Lion Throne',
    places: ['The imperial palace', 'The throne room'],
    story:
      'The capital of the Imperium and the seat of House Corrino. Ceremony, intrigue and the Sardaukar guard surround the Padishah Emperor. Dune: Prophecy shows its court ten thousand years before Paul, where the Sisterhood first learns to whisper in an emperor’s ear.',
    facts: [
      'The court moved here after Salusa Secundus fell.',
      'Lynch’s 1984 film opens with a Guild Navigator visiting its palace.',
    ],
    works: ['dune-1984', 'prophecy-2024'],
  },
  'salusa-secundus': {
    surface: 'barren',
    system: 'Gamma Waiping III',
    terrain: 'Scorched plains and ruins',
    climate: 'Harsh and blighted',
    peoples: 'Prisoners and their Sardaukar trainers',
    knownFor: 'The imperial prison, the Sardaukar',
    places: ['The prison camps', 'The ruins of the old capital'],
    story:
      'Once the seat of the Emperors, now a ruined world used as the imperial prison. Only the hardest survive it, and from them House Corrino forges the Sardaukar, its feared terror troops. Paul realises the same pressure made the Fremen, and that is why they can beat the Emperor’s army.',
    facts: [
      'After Paul’s victory, the defeated Shaddam IV is exiled here.',
      'In Children of Dune, House Corrino plots its return from Salusa Secundus.',
    ],
    works: ['dune-1965', 'children-1976', 'children-2003'],
  },
  'wallach-ix': {
    surface: 'temperate',
    system: 'Laoujin IX',
    terrain: 'School grounds and quiet country',
    climate: 'Temperate',
    peoples: 'Sisters, acolytes and Reverend Mothers',
    knownFor: 'The Mother School of the Bene Gesserit',
    places: ['The Mother School'],
    story:
      'Home of the Bene Gesserit Mother School. Girls are trained here in body control, the Voice and truthsaying, and the order keeps the records of its breeding program. Lady Jessica learned her craft here before she was sent to Duke Leto.',
    facts: [
      'The Reverend Mother Gaius Helen Mohiam answers to the Sisterhood here.',
      'Jessica’s choice to bear a son, against her orders, upsets the work of generations.',
    ],
    works: ['dune-1965', 'heretics-1984'],
  },
  ix: {
    surface: 'machine',
    system: 'Alkalurops IX',
    terrain: 'Cities built underground',
    climate: 'Controlled, beneath the surface',
    peoples: 'Ixian engineers under House Vernius',
    knownFor: 'Machines that test the Butlerian ban',
    places: ['The underground factories'],
    story:
      'The machine world, whose engineers build right up to the limit the Butlerian Jihad set, and sometimes past it. Everyone in the Imperium uses Ixian devices; nobody is quite sure what else Ix is making.',
    facts: [
      'Its industry hides beneath the surface, out of sight.',
      'Hwi Noree, ambassador to the God Emperor, comes from Ix.',
      'Ixians later build no-ships, invisible even to prescience.',
    ],
    works: ['god-emperor-1981', 'heretics-1984'],
  },
  tleilax: {
    surface: 'jungle',
    system: 'Thalim',
    terrain: 'Closed cities and laboratories',
    climate: 'Temperate',
    peoples: 'The Bene Tleilax and their Face Dancers',
    knownFor: 'Gholas, Face Dancers, axlotl tanks',
    places: ['The axlotl tanks'],
    story:
      'The Bene Tleilax trade in flesh. They grow gholas from the cells of the dead, breed Face Dancers who can copy anyone, and twist Mentats to order. Outsiders are rarely allowed to see their world, or their tanks.',
    facts: [
      'The twisted Mentat Piter de Vries was made by the Tleilaxu.',
      'They give Paul a ghola of Duncan Idaho, called Hayt, in Dune Messiah.',
      'In the later novels they learn to grow spice in their tanks.',
    ],
    works: ['messiah-1969', 'heretics-1984', 'chapterhouse-1985', 'dune-part-three-2026'],
  },
  junction: {
    surface: 'ocean',
    terrain: 'Guild facilities',
    climate: 'Unknown to outsiders',
    peoples: 'Guildsmen and Navigators',
    knownFor: 'Navigator training',
    places: ['The Guild school'],
    story:
      'The Spacing Guild’s stronghold. Navigators, warped by the spice they breathe, learn here to fold space and see a safe path through it. The Guild needs Arrakis more than anyone, and fears any ruler who could cut off the spice.',
    facts: [
      'Without spice, no Navigator can fold space and every ship stops.',
      'In Dune Messiah, a Navigator leaves his tank to join the plot against Paul.',
    ],
    works: ['dune-1984', 'messiah-1969'],
  },
};
