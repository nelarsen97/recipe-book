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
    // rainbowplantlife.com/crispy-black-bean-tacos (recipe card 1 of 3)
    id: 'fb201ef9-44e2-4be8-90f0-8fcdfe16fee0',
    name: 'Crispy Black Bean Tacos',
    ingredients: [
      '56g walnuts, broken into pieces',
      '227g cremini mushrooms, roughly chopped, tough stems removed',
      '20g nutritional yeast',
      '2g porcini mushroom powder (optional)',
      '1 can (425g) black beans',
      '42g olive or avocado oil, plus more for baking',
      '4 fat garlic cloves (20g), finely chopped',
      '8g chili powder (5g for less heat)',
      '6g ground cumin',
      '5g smoked paprika',
      '2g dried oregano (or Mexican oregano)',
      '2g kosher salt',
      '1g black pepper',
      '120g mild salsa, strained of excess liquid',
      '8 taco-sized flour tortillas (8–12)',
      '100g vegan cheese, shredded (100–150g)',
      'Chipotle Crema (see its recipe), or avocado crema',
      'Lime Pickled Onions (see its recipe; optional)',
      '100g lettuce, shredded',
    ],
    steps: [
      'If using the Lime Pickled Onions, make them first so they can sit while you make the tacos.',
      'Heat the oven to 220°C with racks in the top third and at the bottom.',
      'Toast the walnuts in a large dry frying pan over medium-low heat, tossing often, until golden in spots and nutty, about 5 minutes.',
      'Meanwhile, drain and rinse the beans and pat them as dry as you can with a towel (some squashing is fine). Mix the chili powder, cumin, paprika, oregano, salt and pepper in a small bowl.',
      'Pulse the walnuts in a food processor to fine crumbs (not a paste). Add the mushrooms, nutritional yeast and mushroom powder and pulse until finely chopped. Add the beans and pulse about 10 times, leaving some beans whole; the mix should be moist but not sticky.',
      'Heat the pan over medium for 1 minute, add the 42g oil, then the garlic. Stir until just colouring, 2–3 minutes (don\'t brown it). Add the spice mix and stir 20–30 seconds.',
      'Add the bean-mushroom mixture, toss to coat, and cook 5–7 minutes, stirring now and then; deglaze with a splash of water if it sticks.',
      'Lower the heat to medium-low, stir in the salsa, and cook 1 minute until thick and spreadable. Season with salt to taste.',
      'Spread about 56g filling on one half of each tortilla, sprinkle with cheese, fold over, and press the edges to seal.',
      'Brush about 14g oil over a large rimmed sheet pan. Lay the tacos on it without overlapping, pressing them into the oil, and brush their tops lightly with oil.',
      'Bake on the bottom rack 8–12 minutes until golden on top. Flip and bake on the top rack about 5 minutes until crisp underneath.',
      'Let cool briefly (they\'re very hot), then open and fill with crema, pickled onions and lettuce. Serve extra crema for dipping.',
      'To cook only a few: pan-fry in a thin layer of oil over medium heat, 2–3 minutes on the first side and 1–2 on the second.',
    ],
    updated_at: 0,
  },
  {
    // rainbowplantlife.com/crispy-black-bean-tacos (recipe card 2 of 3)
    id: '52be5ac0-b18f-49f4-baa3-11f2a56dcc08',
    name: 'Chipotle Crema',
    ingredients: [
      '3 chipotle peppers in adobo (3–5)',
      '225g vegan sour cream',
      '2g garlic powder',
      '2g agave nectar or cane sugar',
      '5g fresh lime juice, to taste (5–15g; optional)',
    ],
    steps: [
      'Chop the chipotles as finely as you can and add to a bowl with the sour cream, garlic powder and agave. Stir well. (For a smoother crema, blend everything in a mini food processor.)',
      'Taste, then add lime juice as needed (acidic sour creams may not need it). Season with salt, add adobo sauce for more heat and smokiness, and thin with water if it\'s very thick.',
    ],
    updated_at: 0,
  },
  {
    // rainbowplantlife.com/crispy-black-bean-tacos (recipe card 3 of 3)
    id: '95c78980-b84d-4b7d-9214-e3b17e82bfd8',
    name: 'Lime Pickled Onions',
    ingredients: [
      '1/2 small red onion',
      '1g cane sugar',
      '1g kosher salt',
      '30g lime juice (about 1 lime)',
    ],
    steps: [
      'Slice the onion very thinly with a mandoline or sharp knife.',
      'Put it in a shallow bowl, sprinkle with the salt and sugar, and massage to coat. Add the lime juice and toss.',
      'Let sit at least 10 minutes at room temperature, stirring once or twice. Keeps about 1 week in a sealed jar in the fridge.',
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
