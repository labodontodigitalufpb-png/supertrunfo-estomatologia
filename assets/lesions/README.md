# Synthetic clinical illustrations

All 45 cards now have illustrations, with 40 unique images. These are AI-generated simulations, not photographs of patients. They have not been clinically validated and must not be used as diagnostic references. A condition's clinical appearance can overlap with other diagnoses, particularly for submucosal and intraosseous lesions.

## Image origins

- **20 active images generated for this app:** generated with the built-in image generation tool. Their briefs are recorded in `prompts.json`; optimized JPEG copies are used by 23 cards.
- **19 images from the user-supplied atlas:** extracted from `Atlas_lesoes_orais.pdf`, whose document title is “Lesões da cavidade oral | Simulações didáticas por IA”. These complete the remaining 21 cards, including duplicates. The original embedded illustration labels and AI disclosures are preserved. The page footer is outside the extracted image. JPEG copies have been resized to 960 pixels wide for the web.

**1 separately supplied image:** `Epulis Fissuratum in an Edentulous Jaw.png` replaces the inflammatory fibrous hyperplasia image. The supplied PNG is copied intact, including its original label and AI disclosure. Its origin and SHA-256 are recorded in `manifest.json`. The earlier generated JPEG remains as a superseded asset and is not displayed.

`atlas-sources.json` records the source document's SHA-256, page number, original lesion label, and image filename for every imported illustration. The association follows the atlas's printed labels, without inferring a diagnosis from an image. The full 81 MB PDF is not distributed with the app.

`manifest.json` records the current source and file for all 40 unique conditions. The app labels every illustration as AI-generated, credits supplied atlas illustrations with their page number, and only displays an opponent's illustration after the round is revealed. Click a card image to view its optimized copy at full size.

## Generation briefs

The initial image generator produced 21 images and blocked the other 19 conditions. The user subsequently supplied those 19 illustrations in the atlas. `prompts.json` retains the original 40 generation briefs as provenance, including the briefs for requests that did not produce an image for the app.

Clinical appearance references consulted when preparing the original generation briefs:

- [Merck Manual: Oral Growths](https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/oral-growths)
- [DermNet: Oral blistering diseases](https://dermnetnz.org/topics/oral-blistering-diseases)
- [DermNet: Oral lichen planus](https://dermnetnz.org/topics/oral-lichen-planus)

These references do not endorse or validate the generated images.
