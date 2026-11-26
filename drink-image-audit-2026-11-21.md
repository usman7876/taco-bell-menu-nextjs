# Taco Bell drinks — image audit, 2026-11-21

Visual audit of all 39 drink images in `public/images/items/` (two contact sheets, 2026-11-21 ~12:40 PKT).
Result: **32 of 39 show an unrelated food bowl / plate next to the drink; 7 are drink-only.**

## Drink-only (clean, keep)
- mtn-dew-baja-blast-zero-sugar.jpg
- mtn-dew-baja-blast-freeze.jpg
- mtn-dew-baja-midnight.jpg
- mtn-dew-baja-midnight-zero-sugar.jpg
- strawberry-dream-refresca.jpg (regenerated 2026-11-20 as a single glass)
- pineapple-dragonfruit-dream-refresca-freeze.jpg
- wild-strawberry-freeze.jpg

## Bad — drink + unrelated food bowl/plate (regenerate drink-only)
- mtn-dew-baja-blast.jpg — chicken salad bowl
- pepsi.jpg — gnocchi bowl
- aquafina-bottled-water.jpg — falafel/hummus bowl (bottle is the item; bowl is extra)
- pineapple-dragonfruit-dream-refresca.jpg — fruit salad bowl
- pineapple-citrus-energy.jpg — bowl
- strawberry-tropics-energy.jpg — bowl
- pineapple-freeze.jpg — pineapple salad bowl
- mountain-dew-baja-blast-dirty-soda-freeze.jpg — bowl
- mountain-dew-baja-blast-dirty-soda.jpg — chicken bowl
- dirty-soda-with-baja-blast-zero-sugar.jpg — bowl
- mountain-dew-baja-midnight-dirty-soda.jpg — bowl
- pepsi-dirty-soda.jpg — pasta carbonara bowl
- tropicana-original-dirty-lemonade.jpg — bowl
- strawberry-passionfruit-agua-refresca.jpg — bowl
- mango-peach-agua-refresca.jpg — salmon bowl
- dragonfruit-berry-agua-refresca.jpg — fruit salad bowl
- diet-pepsi.jpg — sweet-potato bowl
- pepsi-zero-sugar.jpg — bowl
- cherry-pepsi.jpg — plate of food
- mtn-dew.jpg — chicken salad bowl
- mtn-dew-zero.jpg — bowl
- mug-root-beer.jpg — salmon bowl
- starry.jpg — bowl
- g2-gatorade-fruit-punch.jpg — salmon bowl
- tropicana-original-lemonade.jpg — bowl
- brisk-mango-fiesta.jpg — bowl
- lipton-unsweetened-iced-tea.jpg — bowl
- tropicana-orange-juice.jpg — bowl
- premium-hot-coffee.jpg — bowl
- hot-cinnabon-delights-coffee.jpg — bowl (+ cinnamon roll)
- regular-iced-coffee.jpg — bowl
- iced-cinnabon-delights-coffee.jpg — bowl

Note: `drinks-party-pack.jpg` also shows a bowl above the 4-drink carrier; it is not one of the 39 single-drink items, so it is not counted above.

## Fix proposed
Regenerate the 32 as drink-only, single glass/cup on a plain background, same style as the 7 clean ones (no bowl, plate, food, or second dish; no logos/text). Then redeploy the Vercel site and spot-check the Drinks category. Image generation is capped per message (earlier: 4 images per message for Shopify), so this will take several batches — do not promise it in one go.
