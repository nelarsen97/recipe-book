import type { Recipe } from '@/lib/store';

/**
 * Preset recipes seeded into every install (see `ensureSeeded`, which seeds
 * each id once, so presets added in a later version still reach existing
 * installs).
 *
 * Amounts are metric weights. Volume measures from the sources were converted
 * with King Arthur's ingredient weight chart
 * (kingarthurbaking.com/learn/ingredient-weight-chart); ingredients the chart
 * doesn't list (ground spices, fresh herbs) use typical weights. Countable
 * produce (onions, avocados, eggs) stays as a count, since that's how it's
 * bought. Each amount leads the line so provision mode can edit and scale it.
 *
 * The ids are hardcoded on purpose: a stable UUID means the same preset on two
 * phones, or shared between installs, is one recipe rather than duplicates.
 * Never reuse or change an id.
 */
export const DEFAULT_RECIPES: Recipe[] = [
  {
    // spendwithpennies.com/cowboy-caviar
    id: '0a9eb55d-cade-47e6-888d-b28dd12bea9a',
    name: 'Cowboy Caviar',
    ingredients: [
      '3 Roma tomatoes, seeded and diced',
      '2 avocados, diced',
      '47g red onion, diced',
      '1 can (425g) black beans, rinsed and drained',
      '1 can (425g) black-eyed peas, rinsed and drained',
      '228g frozen corn kernels, thawed',
      '1 bell pepper, diced',
      '1 jalapeño, seeded and finely diced',
      '5g fresh cilantro, chopped',
      '67g olive oil',
      '28g fresh lime juice',
      '28g red wine vinegar',
      '4g granulated sugar',
      '3g salt',
      '1g black pepper',
      '1g garlic powder',
      'Tortilla chips, for serving',
    ],
    steps: [
      'In a large bowl, combine the tomatoes, avocado, onion, black beans, black-eyed peas, corn, bell pepper, jalapeño and cilantro.',
      'In a small bowl, whisk the olive oil, lime juice, vinegar, sugar, salt, pepper and garlic powder.',
      'Pour the dressing over the vegetables and toss well.',
      'Refrigerate until serving; toss again just before serving with tortilla chips.',
    ],
    updated_at: 0,
  },
  {
    // recipetineats.com/rogan-josh (Australian cups: 1 cup = 250ml)
    id: '173acc46-85e8-4984-96c5-c42f2ea1df31',
    name: 'Rogan Josh (Lamb Curry)',
    ingredients: [
      '38g ghee (or butter)',
      '1 cinnamon stick',
      '6 green cardamom pods, lightly bruised',
      '4 whole cloves',
      '1 large onion, finely chopped',
      '3 garlic cloves, finely minced',
      '6g fresh ginger, finely grated',
      '75g tomato passata',
      '3g kosher salt',
      '750g boneless lamb shoulder, cut into 3cm cubes',
      '375g reduced-salt chicken stock',
      '14g paprika',
      '2g chilli powder (to taste)',
      '7g ground coriander',
      '8g ground cumin',
      '6g ground turmeric',
      '1g ground nutmeg',
      '2g garam masala',
      '1g ground fennel',
      '125g plain yoghurt',
      '1g garam masala, to finish',
      '1g ground fennel, to finish',
      'Fresh coriander, shredded ginger and yoghurt, to garnish',
      'Basmati rice, to serve',
    ],
    steps: [
      'Melt the ghee in a large heavy pot over medium heat. Add the cinnamon, cardamom and cloves and cook for 1 minute.',
      'Add the onion and cook about 7 minutes, stirring often, until golden. Add the garlic and ginger and cook 1 minute more.',
      'Stir in the paprika, chilli, coriander, cumin, turmeric, nutmeg, garam masala and fennel; cook 30 seconds.',
      'Mix in the passata and salt, then the stock. Add the lamb, stir, and bring to a simmer.',
      'Cover and simmer gently on low for 1 hour 45 minutes, stirring occasionally, until the lamb pulls apart easily with two forks.',
      'Uncover and simmer 15 minutes more to reduce the sauce slightly.',
      'Stir in the yoghurt and the finishing garam masala and fennel; cook a few minutes more.',
      'Serve over basmati rice, garnished with coriander, ginger and yoghurt.',
    ],
    updated_at: 0,
  },
  {
    // delish.com marry-me-gnocchi
    id: 'efdfbfce-8232-4b90-abac-c9afaa6520e5',
    name: 'Marry Me Gnocchi',
    ingredients: [
      '25g extra-virgin olive oil, divided',
      '128g sun-dried tomatoes in oil, finely chopped',
      '4 garlic cloves, finely chopped',
      '3g fresh thyme',
      '1g crushed red pepper flakes',
      '480g gnocchi',
      '284g low-sodium chicken or vegetable broth',
      '113g heavy cream',
      '50g Parmesan, shredded',
      '4g fresh basil, torn',
    ],
    steps: [
      'Heat half the oil in a large skillet over medium heat. Cook the sun-dried tomatoes, stirring occasionally, until just starting to brown, 2–3 minutes. Add the garlic, thyme and pepper flakes and cook until fragrant, 1–2 minutes.',
      'Push the tomato mixture to the edges and add the remaining oil to the centre. Add the gnocchi, toss to coat, and cook undisturbed for 2 minutes.',
      'Stir in the broth and cream, bring to a simmer, and cook, stirring occasionally, until the gnocchi is tender and the sauce has thickened slightly, 4–5 minutes.',
      'Stir in the Parmesan and top with basil.',
    ],
    updated_at: 0,
  },
  {
    // moribyan.com/raising-canes-texas-toast
    id: '07a06b2f-e31d-4a0d-9a16-d912ccfb7ca6',
    name: 'Texas Toast Rolls',
    ingredients: [
      '480g all-purpose flour',
      '284g whole milk, warmed to 43°C',
      '6g active dry yeast',
      '50g granulated sugar',
      '12g salt',
      '2 large eggs, at room temperature',
      '113g unsalted butter, softened',
      '1 egg, for egg wash',
      '14g milk, for egg wash',
      'Toasted sesame seeds, for sprinkling',
      '57g salted butter, melted',
      '2g garlic powder',
    ],
    steps: [
      'Stir the sugar into the warm milk in a large bowl, sprinkle the yeast over, and let it sit 5–10 minutes until foamy.',
      'Add the flour, salt, eggs and softened butter and mix until a dough forms.',
      'Knead on a floured surface 8–10 minutes (or 5–7 minutes in a stand mixer with a dough hook) until smooth and elastic.',
      'Cover in a greased bowl and let rise somewhere warm for 1–2 hours, until doubled.',
      'Punch down and divide into about 10 pieces. Flatten each into a rectangle and roll up tightly into a log.',
      'Arrange the logs side by side, just touching, in a greased pan about 38 × 15 cm. Cover loosely and let rise 30–45 minutes, until puffy.',
      'Heat the oven to 190°C. Whisk the egg with the milk, brush over the rolls, and sprinkle with sesame seeds.',
      'Bake 15–20 minutes until golden. Let cool slightly.',
      'Mix the melted butter with the garlic powder. Pull the rolls apart, brush with the garlic butter, and toast each side in a skillet over medium heat until golden.',
    ],
    updated_at: 0,
  },
];
