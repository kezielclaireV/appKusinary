/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Recipe } from './types';

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'chicken-adobo',
    name: 'Chicken Adobo',
    description: 'A classic Filipino dish with tender chicken braised in a savory sweet sauce of soy sauce, vinegar, garlic, and bay leaves. This comfort food is perfect served over steaming white rice.',
    origin: 'Filipino',
    time: '45 min',
    rating: 4.8,
    isFilipino: true,
    category: 'stew',
    image: 'https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Chicken thighs', amount: '1 kg' },
      { name: 'Soy Sauce', amount: '1/2 cup' },
      { name: 'White Vinegar', amount: '1/3 cup' },
      { name: 'Garlic cloves', amount: '8 cloves' },
      { name: 'Bay leaves', amount: '3 leaves' },
      { name: 'Black peppercorns', amount: '1 tsp' },
      { name: 'Brown sugar', amount: '1 tbsp' }
    ],
    steps: [
      {
        num: 1,
        title: 'Marinate the chicken',
        instruction: 'In a large bowl, combine chicken with soy sauce, vinegar, crushed garlic, bay leaves, and peppercorns. Let it marinate for at least 30 minutes, or overnight for best results.'
      },
      {
        num: 2,
        title: 'Sear the chicken',
        instruction: 'Heat oil in a large pan over medium-high heat. Remove chicken from marinade (reserve the marinade) and sear until golden brown on all sides, about 4 minutes per side.'
      },
      {
        num: 3,
        title: 'Simmer in the sauce',
        instruction: 'Pour the reserved marinade into the pan. Add the bay leaves and brown sugar. Bring to a boil, then lower the heat and let it simmer uncovered for 5 minutes until the sauce thickens slightly.'
      },
      {
        num: 4,
        title: 'Add the peppercorns',
        instruction: 'Stir in the black peppercorns. Continue simmering on low heat for another 20 minutes, turning the chicken occasionally so every piece is well coated in the sauce.'
      },
      {
        num: 5,
        title: 'Reduce the sauce',
        instruction: 'Raise the heat to medium and let the sauce reduce for 5 more minutes, stirring occasionally, until it becomes thick and glossy and clings to the chicken.'
      },
      {
        num: 6,
        title: 'Serve',
        instruction: 'Remove the bay leaves. Transfer the chicken adobo to a serving plate and spoon the remaining sauce on top. Best served hot over steaming white rice. Enjoy!'
      }
    ]
  },
  {
    id: 'sinigang-na-baboy',
    name: 'Sinigang na Baboy',
    description: 'A classic, sour Filipino soup featuring pork belly simmered in a tangy tamarind broth with fresh vegetables like kangkong, radish, and eggplant. The ultimate comfort food for a rainy day.',
    origin: 'Filipino',
    time: '60 min',
    rating: 4.8,
    isFilipino: true,
    category: 'soup',
    image: 'https://images.unsplash.com/photo-1608500218890-c5f139f7a77a?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Pork belly, cut into chunks', amount: '1 kg' },
      { name: 'Tamarind soup mix', amount: '1 pack' },
      { name: 'Kangkong', amount: '2 bunches' },
      { name: 'Radishes, sliced', amount: '1 medium' },
      { name: 'Eggplant, sliced', amount: '1 medium' },
      { name: 'Tomatoes, quartered', amount: '2 medium' },
      { name: 'Onion, chopped', amount: '1 medium' },
      { name: 'Water', amount: '5 cups' },
      { name: 'Patis (Fish sauce)', amount: '1 tbsp' },
      { name: 'Salt', amount: 'to taste' }
    ],
    steps: [
      {
        num: 1,
        title: 'Sear the pork',
        instruction: 'Heat a small amount of oil in a large pot. Sauté the onion and tomatoes until softened. Add the pork belly and cook until browned on all sides. Pour in fish sauce and stir to coat.'
      },
      {
        num: 2,
        title: 'Simmer and stew',
        instruction: 'Pour in water and bring to a boil. Skim off the foam that rises to the top. Reduce heat, cover, and simmer for 45 minutes or until the pork is tender. Stir in the tamarind soup mix.'
      },
      {
        num: 3,
        title: 'Add vegetables',
        instruction: 'Add the radish and eggplant, simmering for about 5 minutes. Finally, add the kangkong, turn off the heat, and cover for 2 minutes to let the leaves wilt in the residual heat. Serve hot.'
      },
      {
        num: 4,
        title: 'Season the broth',
        instruction: 'Taste the broth and season with patis and salt to your liking. Adjust the sourness by adding more tamarind mix if needed. The broth should be tangy, savory, and slightly salty.'
      },
      {
        num: 5,
        title: 'Serve',
        instruction: 'Ladle the sinigang into bowls, making sure each serving has a good mix of pork and vegetables. Serve hot with steamed white rice and extra patis on the side for dipping. Best enjoyed on a rainy day.'
      }
    ]
  },
  {
    id: 'chicken-tinola',
    name: 'Chicken Tinola',
    description: 'A comforting Filipino chicken soup dish with ginger, garlic, green papaya, and nutritious malunggay (moringa) leaves in a clear, heartwarming broth.',
    origin: 'Filipino',
    time: '50 min',
    rating: 4.8,
    isFilipino: true,
    category: 'soup',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Chicken pieces', amount: '1 kg' },
      { name: 'Green papaya, chunks', amount: '2 cups' },
      { name: 'Malunggay leaves', amount: '1 bunch' },
      { name: 'Ginger, sliced', amount: '1 inch' },
      { name: 'Garlic cloves', amount: '5 cloves' },
      { name: 'Onion, chopped', amount: '1 medium' },
      { name: 'Siling haba (green chilies)', amount: '4 pieces' },
      { name: 'Water', amount: '5 cups' },
      { name: 'Patis', amount: '2 tbsp' },
      { name: 'Salt and Pepper', amount: 'to taste' }
    ],
    steps: [
      {
        num: 1,
        title: 'Aromatics and Sear',
        instruction: 'Heat a small amount of oil in a pot over medium heat. Fry the ginger, garlic, and onion until fragrant. Add the chicken pieces and cook until no longer pink. Add fish sauce and black peppercorns. Pour in water and green chilies. Bring to a boil, then simmer until chicken is tender, about 25 minutes.'
      },
      {
        num: 2,
        title: 'Add vegetables',
        instruction: 'Add the green papaya and simmer until cooked through but still slightly firm, about 10 minutes. Stir in the malunggay leaves and cook for another minute until wilted.'
      },
      {
        num: 3,
        title: 'Season the broth',
        instruction: 'Add patis and season with salt and pepper to taste. Stir gently and let the soup simmer for another 5 minutes so all the flavors come together. Taste and adjust seasoning as needed.'
      },
      {
        num: 4,
        title: 'Serve',
        instruction: 'Ladle the tinola into bowls, making sure each serving has chicken, papaya, and malunggay. Serve hot with steamed white rice and a small bowl of patis with siling mahaba on the side for dipping.'
      }
    ]
  },
  {
    id: 'beef-caldereta',
    name: 'Beef Caldereta',
    description: 'A rich, hearty tomato-based beef stew. Tender chunks of beef are slow cooked with potatoes, carrots, and bell peppers, then finished with a savory liver spread for that authentic, creamy depth of flavor.',
    origin: 'Filipino',
    time: '90 min',
    rating: 4.8,
    isFilipino: true,
    category: 'stew',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Beef chuck, cubed', amount: '1 kg' },
      { name: 'Tomato sauce', amount: '2 cups' },
      { name: 'Liver spread', amount: '1/2 cup' },
      { name: 'Potatoes, cubed', amount: '2 large' },
      { name: 'Carrots, cubed', amount: '2 medium' },
      { name: 'Red bell pepper, sliced', amount: '1 large' },
      { name: 'Green peas', amount: '1/2 cup' },
      { name: 'Garlic, minced', amount: '1 head' },
      { name: 'Onion, chopped', amount: '1 large' },
      { name: 'Bay leaves', amount: '3 pieces' },
      { name: 'Patis', amount: '2 tbsp' },
      { name: 'Water', amount: '3 cups' },
      { name: 'Black peppercorns', amount: '1 tsp' }
    ],
    steps: [
      {
        num: 1,
        title: 'Sear and build flavor',
        instruction: 'Heat oil in a heavy-bottomed pot. Brown the beef chunks on all sides until golden. Remove beef, then fry the garlic and onion in the same pot until soft and fragrant. Return the beef to the pot, add fish sauce, bay leaves, and peppercorns.'
      },
      {
        num: 2,
        title: 'Simmer and thicken',
        instruction: 'Pour in the water and tomato sauce. Bring to a boil, then cover and simmer over low heat until the beef is tender (about 60 minutes). Add potatoes and carrots and cook until soft. Stir in the liver spread, bell peppers, and peas. Simmer for 5 more minutes until the sauce thickens to your liking.'
      },
      {
        num: 3,
        title: 'Season and finish',
        instruction: 'Add patis and season with salt and pepper to taste. Stir everything together and let it simmer for another 5 minutes on low heat. The sauce should be rich, thick, and deeply flavored.'
      },
      {
        num: 4,
        title: 'Serve',
        instruction: 'Remove the bay leaves. Transfer the beef caldereta to a serving dish and top with the remaining bell peppers and green peas for color. Serve hot with steamed white rice.'
      }
    ]
  },
  {
    id: 'pancit-bihon',
    name: 'Pancit Bihon',
    description: 'A beloved stir fried noodle dish perfect for celebrations or a quick weeknight dinner. Rice noodles are tossed with tender chicken, crunchy vegetables, and a savory soy citrus sauce.',
    origin: 'Filipino',
    time: '45 min',
    rating: 4.8,
    isFilipino: true,
    category: 'noodle',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Bihon (Rice noodles)', amount: '500 g' },
      { name: 'Chicken breast, sliced', amount: '300 g' },
      { name: 'Carrots, julienned', amount: '1 cup' },
      { name: 'Cabbage, shredded', amount: '2 cups' },
      { name: 'Green beans', amount: '1 cup' },
      { name: 'Soy sauce', amount: '4 tbsp' },
      { name: 'Oyster sauce', amount: '2 tbsp' },
      { name: 'Garlic, minced', amount: '4 cloves' },
      { name: 'Onion, chopped', amount: '1 medium' },
      { name: 'Chicken broth', amount: '3 cups' },
      { name: 'Calamansi', amount: '5 pieces' },
      { name: 'Salt and pepper', amount: 'to taste' }
    ],
    steps: [
      {
        num: 1,
        title: 'Create the stir fry base',
        instruction: 'Soak the noodles in water for 5 minutes, then drain. In a large pan, heat oil. Fry the garlic and onion until golden. Add the chicken strips and cook until browned. Toss in the carrots, green beans, and cabbage, cooking until just tender crisp. Remove vegetables and meat from the pan and set aside.'
      },
      {
        num: 2,
        title: 'Noodle magic',
        instruction: 'In the same pan, pour in the chicken broth, soy sauce, and oyster sauce. Bring to a simmer. Add the soaked noodles and toss continuously until the liquid is absorbed and the noodles are soft. Add the cooked meat and vegetable mixture back in, tossing everything together to combine flavors. Serve with a squeeze of fresh calamansi.'
      }
    ]
  },
  {
    id: 'chicken-inasal',
    name: 'Chicken Inasal',
    description: 'A famous Bacolod-style grilled chicken marinated in a zesty, aromatic blend of calamansi, ginger, and lemongrass. Its smoky, savory flavor is best served with garlic rice and a brush of annatto oil.',
    origin: 'Filipino',
    time: '60 min',
    rating: 4.8,
    isFilipino: true,
    category: 'fried',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Chicken legs and thighs', amount: '1 kg' },
      { name: 'Calamansi juice', amount: '1/4 cup' },
      { name: 'Soy sauce', amount: '1/4 cup' },
      { name: 'Lemongrass stalk', amount: '2 pieces' },
      { name: 'Ginger, minced', amount: '2 tbsp' },
      { name: 'Garlic, minced', amount: '5 cloves' },
      { name: 'Brown sugar', amount: '1 tbsp' },
      { name: 'Salt & Black pepper', amount: '1 tsp each' },
      { name: 'Annatto oil', amount: '3 tbsp' }
    ],
    steps: [
      {
        num: 1,
        title: 'Prepare and marinate',
        instruction: 'In a large bowl, combine calamansi juice, soy sauce, lemongrass, ginger, garlic, sugar, salt, and pepper. Add the chicken, ensuring each piece is well coated. Cover and refrigerate for at least 4 hours (or overnight) to let the flavors soak in.'
      },
      {
        num: 2,
        title: 'Grill and baste',
        instruction: 'Prepare your grill over medium-high heat. Place the chicken on the grill and cook, turning occasionally, until fully cooked through and the skin is slightly charred. Brush generously with annatto oil throughout the grilling process to keep the meat moist and give it that signature golden-red color.'
      },
      {
        num: 3,
        title: 'Rest and slice',
        instruction: 'Once fully cooked, remove the chicken from the grill and let it rest for 5 minutes. This helps the juices settle back into the meat so it stays moist and flavorful when sliced.'
      },
      {
        num: 4,
        title: 'Serve',
        instruction: 'Plate the chicken inasal and drizzle with a little extra annatto oil for color. Serve with garlic rice, a small bowl of calamansi, and spiced vinegar on the side. Best enjoyed fresh off the grill.'
      }
    ]
  },
  {
    id: 'kare-kare',
    name: 'Kare-Kare',
    description: 'A rich, creamy peanut-based stew that is a staple at Filipino fiestas. It features tender meat (oxtail or beef) and colorful vegetables, all brought together by a savory, nutty sauce and served with a side of shrimp paste (bagoong).',
    origin: 'Filipino',
    time: '120 min',
    rating: 4.8,
    isFilipino: true,
    category: 'stew',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Oxtail or beef brisket', amount: '750 g' },
      { name: 'Peanut butter', amount: '1/2 cup' },
      { name: 'Ground roasted peanuts', amount: '1/2 cup' },
      { name: 'Annatto powder', amount: '1 tbsp' },
      { name: 'Pechay or bok choy', amount: '1 bunch' },
      { name: 'Sitaw (string beans)', amount: '1 bundle' },
      { name: 'Eggplant, sliced', amount: '2 medium' },
      { name: 'Water', amount: '4 cups' },
      { name: 'Toasted ground rice', amount: '1/2 cup' },
      { name: 'Salt and pepper', amount: 'to taste' }
    ],
    steps: [
      {
        num: 1,
        title: 'Braise the meat',
        instruction: 'In a large pot, cover the meat with water or broth. Bring to a boil, then reduce heat and simmer until the meat is fork-tender (about 1.5 to 2 hours). Skim any fat from the surface.'
      },
      {
        num: 2,
        title: 'Thicken and simmer',
        instruction: 'Stir in the annatto water for color, followed by the peanut butter and ground peanuts. Mix well until smooth. Add the ground rice to thicken the sauce. Drop in the vegetables (eggplant, string beans, pechay) and simmer for 5-8 minutes until crisp-tender. Season with salt and pepper. Serve hot with a side of shrimp paste.'
      }
    ]
  },
  {
    id: 'chicken-sisig',
    name: 'Chicken Sisig',
    description: 'A lighter twist on the classic pork dish, this Chicken Sisig is spicy, tangy, and incredibly addictive. Finely chopped grilled chicken is tossed with onions, chilies, and a creamy dressing, served best on a hot plate.',
    origin: 'Filipino',
    time: '40 min',
    rating: 4.7,
    isFilipino: true,
    category: 'fried',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Chicken thighs', amount: '500 g' },
      { name: 'Red onion, finely chopped', amount: '1 medium' },
      { name: 'Siling labuyo (red chilies)', amount: '3 pieces' },
      { name: 'Soy sauce', amount: '1 tbsp' },
      { name: 'Calamansi juice', amount: '2 tbsp' },
      { name: 'Mayonnaise', amount: '3 tbsp' },
      { name: 'Butter', amount: '2 tbsp' },
      { name: 'Garlic powder', amount: '1/2 tsp' },
      { name: 'Salt and pepper', amount: 'to taste' }
    ],
    steps: [
      {
        num: 1,
        title: 'Grill and chop',
        instruction: 'Season the chicken with salt and pepper. Grill or pan-sear until fully cooked and slightly charred for a smoky flavor. Remove from heat, let it rest, and chop into small, fine pieces.'
      },
      {
        num: 2,
        title: 'Combine and sizzle',
        instruction: 'In a large pan, melt the butter over medium heat. Add the chopped chicken and cook for 3 minutes. Toss in the onions and chili, then pour in the soy sauce and calamansi juice. Stir in the mayonnaise until well incorporated and creamy. Transfer immediately to a sizzling plate or serving dish.'
      }
    ]
  },
  {
    id: 'beef-mechado',
    name: 'Beef Mechado',
    description: 'A savory tomato-based beef stew that is hearty and comforting. The beef is slow-cooked until tender in a sauce seasoned with soy sauce, calamansi, and spices, resulting in a perfect balance of tangy and savory.',
    origin: 'Filipino',
    time: '75 min',
    rating: 4.8,
    isFilipino: true,
    category: 'stew',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Beef chuck, cubed', amount: '1 kg' },
      { name: 'Soy sauce', amount: '1/4 cup' },
      { name: 'Calamansi juice', amount: '2 tbsp' },
      { name: 'Tomato sauce', amount: '1 cup' },
      { name: 'Potatoes, cubed', amount: '2 large' },
      { name: 'Carrots, cubed', amount: '2 large' },
      { name: 'Red bell pepper, sliced', amount: '1 large' },
      { name: 'Garlic, crushed', amount: '5 cloves' },
      { name: 'Onion, chopped', amount: '1 large' },
      { name: 'Bay leaves', amount: '3 pieces' },
      { name: 'Water', amount: '2 cups' },
      { name: 'Black peppercorns', amount: '1 tsp' }
    ],
    steps: [
      {
        num: 1,
        title: 'Marinate and brown',
        instruction: 'Combine the beef, soy sauce, and calamansi juice in a bowl. Let it sit for 30 minutes. In a heavy pot, heat oil and brown the beef chunks on all sides. Remove the beef and set aside. In the same pot, fry the garlic and onion until softened.'
      },
      {
        num: 2,
        title: 'Braise and tenderize',
        instruction: 'Return the beef to the pot. Add the tomato sauce, water, bay leaves, and peppercorns. Bring to a boil, then cover and simmer over low heat until the meat is tender (about 50 minutes). Add potatoes, carrots, and bell peppers. Cook for another 15 minutes until vegetables are fork-tender.'
      }
    ]
  },
  {
    id: 'tortang-talong',
    name: 'Tortang Talong',
    description: 'A classic Filipino eggplant omelet. Roasted eggplant is mashed and dipped in a savory, seasoned egg mixture, then pan-fried to golden perfection.',
    origin: 'Filipino',
    time: '25 min',
    rating: 4.8,
    isFilipino: true,
    category: 'fried',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600',
    ingredients: [
      { name: 'Eggplants', amount: '2 large' },
      { name: 'Eggs', amount: '3 large' },
      { name: 'Garlic, minced', amount: '3 cloves' },
      { name: 'Onion, finely chopped', amount: '1 small' },
      { name: 'Fish sauce', amount: '1 tsp' },
      { name: 'Salt & Pepper', amount: '1/4 tsp each' },
      { name: 'All-purpose flour', amount: '1 tbsp' },
      { name: 'Green onions, chopped', amount: '2 tbsp' }
    ],
    steps: [
      {
        num: 1,
        title: 'Roast and prepare',
        instruction: 'Roast the eggplants over an open flame or in an oven until the skin is charred and the flesh is soft. Peel off the charred skin, leaving the stem intact. Use a fork to gently flatten the eggplant.'
      },
      {
        num: 2,
        title: 'Mix the batter',
        instruction: 'In a shallow bowl, whisk the eggs with garlic, onion, fish sauce, salt, pepper, and flour. Dip each flattened eggplant into the egg mixture, ensuring it is well-coated.'
      },
      {
        num: 3,
        title: 'Fry to perfection',
        instruction: 'Heat oil in a pan over medium heat. Carefully place the coated eggplant in the pan and cook for 4 minutes per side until golden brown. Garnish with chopped green onions before serving.'
      }
    ]
  }
];
