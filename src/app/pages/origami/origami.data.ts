export interface OrigamiModel {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  paperType: string;
  complexity: 'Intermediate' | 'Complex' | 'Advanced';
  notes: string;
  tags: string[];
}

export const ORIGAMI_MODELS_DATA: OrigamiModel[] = [
  {
    id: 'fiery-dragon-1',
    title: 'Fiery Dragon (Profile)',
    subtitle: 'Geometric crease distribution & tail pleating',
    image: 'assets/crafts/origami/Dragon1.jpg',
    paperType: 'Kraft Duo Paper (25cm)',
    complexity: 'Advanced',
    notes: 'Folded from an uncut square sheet. The staggered accordion pleats along the spine and tail distribute tension evenly, creating natural curvature without wire or glue.',
    tags: ['Mythical', 'Complex Pleating', 'Uncut Square']
  },
  {
    id: 'fiery-dragon-2',
    title: 'Western Dragon',
    subtitle: 'Dynamic stance with curved wings & head crest',
    image: 'assets/crafts/origami/Dragon2.jpg',
    paperType: 'Tant Paper (30cm)',
    complexity: 'Advanced',
    notes: 'Focus on 3D sculptural volume and expressive wing articulation. The head locks with micro mountain folds to hold its aggressive profile independently.',
    tags: ['Sculptural', 'Tant Paper', '3D Volume']
  },
  {
    id: 'shadow-bat',
    title: 'Vampire Bat',
    subtitle: 'Radial pleat wings & pointed ears',
    image: 'assets/crafts/origami/IMG_20170715_165152.jpg',
    paperType: 'Vibrant Duo Square',
    complexity: 'Intermediate',
    notes: 'Clean symmetrical collapse. The ribbed wing membranes rely on repetitive accordion crimping to mimic natural bat anatomy.',
    tags: ['Symmetry', 'Crimping', 'Fauna']
  },
  {
    id: 'loch-ness-dragon',
    title: 'Water Serpent / Plesiosaur',
    subtitle: 'Elongated neck balance & body volume',
    image: 'assets/crafts/origami/IMG_20170710_212406.jpg',
    paperType: 'Sky Blue Origami Paper',
    complexity: 'Intermediate',
    notes: 'A fluid, elegant design requiring sharp inside-reverse folds along the slender neck to maintain equilibrium against the broader aquatic body.',
    tags: ['Minimalist', 'Fluid Geometry', 'Inside-Reverse']
  },
  {
    id: 'pterosaur-cube',
    title: 'Flying Wyvern / Pterosaur',
    subtitle: 'Poised on speedcube pedestal',
    image: 'assets/crafts/origami/IMG_20170720_000524.jpg',
    paperType: 'Crisp Yellow Folding Sheet',
    complexity: 'Complex',
    notes: 'Precise center of gravity balancing on a 3x3 Rubik\'s cube. Wide wing spans formed through precise rabbit-ear folds and paper thinning.',
    tags: ['Kinetic Balance', 'Wingspan', 'Clean Folds']
  },
  {
    id: 'formal-shirt-tie',
    title: 'Formal Shirt & Tie',
    subtitle: 'Miniature folded sartorial geometry',
    image: 'assets/crafts/origami/IMG_20170709_161153.jpg',
    paperType: 'Duo-Color Folding Paper',
    complexity: 'Intermediate',
    notes: 'Two-tone contrast fold. Clean collar tucks lock the necktie securely into place without any cuts or adhesives.',
    tags: ['Modular Lock', 'Duo Color', 'Geometric Tuck']
  },
  {
    id: 'winged-sentinel',
    title: 'Winged Guardian Figure',
    subtitle: 'Sculptural mantle & standing stability',
    image: 'assets/crafts/origami/IMG_20170810_215026.jpg',
    paperType: 'Lilac Washi Sheet',
    complexity: 'Complex',
    notes: 'Exploration of symmetrical cape folds and a stable tripod base. Uses subtle wet-folding touches to gently curve the outer mantle edges.',
    tags: ['Wet Folding', 'Figurative', 'Symmetry']
  }
];
