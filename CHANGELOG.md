# Changelog

Newest version first. Each entry says what you can do or see differently.

## 0.23.1 — 2026-12-03

- **References follow two merged claims, and the epidermis lists all its sources.** The papillary-dermis notes now cite the per-group table of Arnal-Forné 2024, which also gives the reticular dermis of each group; the junction density cites both claims of Lagarrigue 2012. No value changes.

## 0.23.0 — 2026-12-03

- **References name the claim they rest on.** A reference such as Fisher 2016 now points at one claim of the paper in the atlas (its number after `#`), and hovering it shows that claim's wording; the References page lists each paper's claims with where they stand in the paper. The wording comes from a new file, `data/claims.js`, which holds only the cited claims; if it is missing, a banner says so and the references still work.
- **Several statements were reworded to what the papers show.** The three TGF-β isoforms bind the signalling receptors with different affinity and betaglycan with similar affinity (Cheifetz 1990, cell lines, not skin), instead of "shared receptor complexes"; aged fibroblasts respond less to TGF-β in tensed matrices but not in relaxed ones (Liao 2026); the uptake in the epidermis notes that no keratinocytes or dermal fibroblasts were measured (Wakefield 1987); the secretion of rejuvenated cells is unknown, with fetal fibroblasts as the nearest proxy (Hanasono 2003). No value changes.
- The epidermis of the skin model now cites the histology study it comes from (Sandby-Møller 2003), and a measured site without an age entry the site table.

## 0.22.0 — 2026-12-02

- **Pooled signal: Total active TGF-β (β1–β3).** Instead of TGF-β3 alone, the signal now pools all three canonical isoforms expressed in skin (1:5:3 transcript ratio and ~20–30 % per-isoform collagen/CTGF maintenance share), multiplying baseline active secretion 3× from 8 to 24 pg/10⁶ cells/day.
- **Layered therapeutic window with danger levels.** Four thresholds replace the single on/off window: young-cell activation floor `c_on = 0.1` ng/mL (scaled by `s_age` → gentle teal), optimal peak rejuvenation band `c_peak = 1` to `c_pre-fib = 5` ng/mL (gold yellow, maximised by **Optimise**), pre-fibrotic warning `c_pre-fib = 5` to `c_fib = 10` ng/mL (orange), and fibrotic ceiling `c_fib = 10` ng/mL (red). Maps, cross-sections, contours, coverage bars, charts and Robustness plots show all five bands.
- **Age-interpolated receptor sensitivity `s_age`.** Step 1 now interpolates relative TβRII surface binding by age (`1.0` at ≤ 26 y to `0.1` at ≥ 83 y, up to 90 % loss), raising `s_age` smoothly from `1×` (young) to `6.79×` (80 y default, aged floor `0.68` ng/mL) and `10×` (83+ y).

## 0.21.0 — 2026-11-30

- **Physical bounds shown in the Coverage panel and step 2.** Step 2 now shows the chemical-only ceiling on the decay length λ (`√(D / k_chem)`), and the Coverage panel warns whenever λ crosses it (where cellular uptake drops to zero). The Coverage panel also reports the geometric **cluster packing** (volume and equivalent spacing per cell inside radius R) and highlights values tighter than 10 µm/cell.

## 0.20.1 — 2026-11-30

- **Fixed: the injection depth slider now reaches deep dermis on thick body sites.** Its upper limit was 1980 µm while dermis thickness and slice depth go up to 4000 µm; it now runs to 3980 µm (still kept 20 µm inside the selected dermis).

## 0.20.0 — 2026-11-19

- **The skin above and below the dermis is now part of the model.** The junction of epidermis and dermis is no longer a wall: as measured, proteins cross it, spread in the viable epidermis and stop at its tight junctions under the stratum corneum, and the epidermis takes some of the signal up. Below, the fat continues the dermis and clears the signal more slowly than the dermis does. Step 1 has new values for both: *Diffusion in the epidermis* (half the dermal value, measured), *Uptake in the epidermis* (per volume against the reticular dermis: 350, from counted cells, which make the epidermis 195 to 622 times as dense as the dermis, with the uptake per cell taken as equal, which nobody has compared directly; so the epidermis clears the signal within a few µm and acts nearly as an absorbing junction), *Stratum corneum* (the epidermis less this is the layer the signal enters), and *Clearance in the fat* (2 to 20 times slower than the dermis, measured for injected proteins). Help › *Above the dermis* and *Below the dermis* give the sources.
- **Below the dermis has two cases instead of three: open or closed.** The absorbing deep side is gone, since the fat clears more slowly than the dermis and nothing makes the interface a sink. A link or a file that asked for it opens with the open side; one with the closed side keeps it.
- The default design gives the same numbers to five digits. Designs with sites close under the junction lose signal to the epidermis, the more the closer; designs with sites close above the fat keep a little more than before.
- The cross-section names the epidermis (its thickness up to the tight junctions and its uptake) at the top and the fat at the bottom; a sealed junction or a closed fat is drawn as a solid line.

## 0.19.1 — 2026-11-19

- **Fixed: the legend beside the skin patch is no longer cut off.** Its longest line, the reticular dermis with its thickness, ran past the right edge of the figure on every body site. The figure is now wider by that much, at the same scale.

## 0.19.0 — 2026-11-19

- **New: the junction of epidermis and dermis.** Under the legend of the skin patch the top of the skin is drawn magnified, in a section through the tips of the dermal papillae: the epidermis, the wavy junction and the papillary dermis following it, with a 100 µm bar, one scale for every selection, and a dashed box on the patch for the part shown. The table lists the junction's height (from the tips of the papillae to the base of the rete ridges) and, unless the junction is flat, its papillae per mm² and how far apart they are, each with its badge and source. The height follows the body site and the age: measured on the forearm and the temple at two ages, around the eyes in women aged 40 to 65, flat on the cheek; every other site takes the nearest of these, an analogue. The papillae follow the skin type and the age, from a count in women of all six types at three ages.
- **The skin type now sets something: the papillae of the junction.** Darker skin has more of them and keeps more with age. It still sets no model value: the model's junction is flat, and a three-dimensional check of the designs with the measured shapes found the coverage barely changed. Help › *The junction* explains the data, the picture and the check.
- **Fixed: the lips and the nasolabial folds of the face now lie where the drawing has them.** The upper lip was a small oval under the nose and the lower lip one under the mouth; each lip now covers the lip itself, the upper from the skin under the nose to the line where the lips meet, the lower from that line to the groove above the chin, with a gap between them. The fold is a band along the drawn line from the wing of the nose towards the corner of the mouth instead of an upright oval beside it, and the corner of the mouth sits just outside it, for a man's and a woman's mouth alike.
- **Fixed: every other area of the face fits the drawing too.** The eyelids follow the drawn eye, the upper from the lid margin up to the brow, the lower from the lid margin down towards the cheek. The forehead fills the space between the brows and the hairline, the temples sit between the end of the brow and the hair rather than on the hair, and the cheeks, the area in front of the ear and the neck are larger. The chin runs from the groove under the lower lip to the drawn chin, so a child's shorter chin is no longer cut off.

## 0.18.1 — 2026-11-18

- **Fixed: skin patches of different sites can now be compared.** Each patch used to be stretched to the full height, so a 0.7 mm eyelid looked as deep as a 3.5 mm back. Every patch is now drawn to one depth scale, the deepest skin the model gives (3.82 mm: a woman's back at 20 years, mean plus one standard deviation), with a millimetre ruler beside it; the line from the body site now enters the patch from above, past the ruler.

## 0.18.0 — 2026-11-18

- **Ethnicity has seven groups, and *unspecified* is gone.** European (the default; most of the model's sources measured European skin), East Asian, Southeast Asian, South Asian, Middle Eastern, African or African-American, Latin American — the groups under which the labels of the sources fall. As with sex *either*, there is no average person: *unspecified* was only the mix the sources happened to measure. A link or file with an earlier choice is read as its group (Caucasian as European, Chinese as East Asian, African American as African or African-American, Mexican as Latin American, unspecified as European).
- **East Asian skin now has the thicker epidermis at the cheek.** One study measured Asian and Caucasian women with the same method and found the cheekbone epidermis 9.6 % (stratum corneum) and 15.4 % (viable epidermis) thicker on average; the cheek's epidermis is multiplied by 1.142 for East Asian skin. It is the one value ethnicity sets: the dermis does not differ between groups measured the same way, the temple and the jaw differ only in one or two of five age groups, and cell density and senescent share were never measured by group. The table says so where it applies.
- **New choice: skin type** (the Fitzpatrick phototype, I to VI, default III), how skin reacts to the sun. Each type is a button in a colour of its own (an illustration), with text that stays readable on it. **Choosing an ethnicity sets the skin type the sources report for that group** — the median of the counted cohorts, else the middle of the reported range: European III, East Asian III, South Asian IV, Middle Eastern IV, African or African-American V, Latin American III; Southeast Asian has no source and leaves the type as it is. A skin type you choose afterwards stays and changes nothing else; the suggested one is underlined. What differs with it is the junction of epidermis and dermis — denser papillae in darker skin, lost more slowly with age — which the model does not have yet, so it sets nothing yet. The figure's skin tone and hair now follow the skin type instead of the ethnicity.
- Help › *The basic model* explains both choices and their sources.
- **The skin patch shows how much people differ.** Beside the figure, the skin of the selected site is a wider patch: its left edge is every layer at the mean minus one standard deviation, its right edge at the mean plus one, and its flat middle third the mean. The legend gives each layer's mean and range, the table gives the range with its source (dermis: the site table's spread by sex, scaled with the age; papillary dermis: the histology donors; epidermis: one imaging study with spreads by site), and step 1's summary names the dermis range. The sources report means and standard deviations, not the thinnest and thickest person, so these are shown; Help › *The figure* says so.

## 0.17.0 — 2026-11-17

- **The epidermis of a body site is no longer the ultrasound value.** Ultrasound reads the epidermis too thick (its entry echo); a meta-analysis of 142 studies says so and gives pooled values by histology, optical coherence tomography and confocal microscopy for a younger and an older group at each skin area. The viewer now takes those, at the age you choose, the same for both sexes: forearm 79 µm at 30 years and 64 µm in the 70+ group, where the ultrasound table read 116 µm. The chest comes from one imaging study; the dorsum of the foot has one pooled value for all ages (170 µm). This replaces the age scaling of 0.16.0. Needle lengths of designs with a body site are 20 to 50 µm shorter (on the foot 55 µm longer); the skin model keeps 75 µm, so the defaults do not change.
- **The forehead has an age regression of its own.** Its dermis was scaled with age by a regression measured on the forearm. On the face the studies disagree — thinner with age in five, unchanged in two, thicker in two, where sunlight adds material to the dermis — so the forehead now follows a regression measured on the forehead itself, from 20 to 70 years (× 0.91 for men and × 0.92 for women in the 70+ group; the forearm line gave × 0.82 and × 0.91).
- **The face, area by area.** Click the head of the figure and it zooms in to a face and neck with 13 areas of their own: forehead, temple, upper and lower eyelid, root of the nose, cheek, nasolabial fold, upper and lower lip, corner of the mouth, chin, the area in front of the ear and the neck. The face is drawn as a man's or a woman's (a child's at a child's age), with hair, shading and, from about 40 years, the lines of age and greying hair — an illustration, like the body. Point at an area for a preview, click to select it, *‹ Body* to go back; under *Body site* in step 1 they are listed as *Face and neck*. The dermis comes by sex from an ultrasound study that measured the head and neck in 20 men and 20 women and agrees with the site table on the forehead (upper eyelid about 0.6 mm, chin about 3 mm), scaled with age by the forehead's or the cheek's own regression. The epidermis is the forehead's or the cheek's at your age times the area's ratio to it (the upper eyelid is half the forehead). Help › *The face* says where each value comes from and what is weak: other ultrasound studies find the facial dermis about half as thick, and no source gives the cells or the papillary dermis by facial area.
- **A new badge, *analogue*:** a value not measured at this site but taken from a related one, such as the epidermis of most facial areas.
- The dermis can now be as thin as 300 µm (it was 500), so that a child's eyelid fits.
- Help › *Age of the skin* and the figure's table name the sources and say which value is measured, interpolated, held, from a regression or an analogue.

## 0.16.0 — 2026-11-17

- **The epidermis of a body site now follows the age.** It is scaled from the median age of the site table's volunteers (men 30, women 45 years) to the age you choose, by the mean thickness that optical coherence tomography finds at 20–40 and at 60–80 years: on the forearm a man's epidermis is 116 µm at 30 years and 99 µm in the 70+ group. Forehead, chest, back, forearm and leg use their own measurement; abdomen, upper arm, thigh and foot were not measured by age and take the mean of the six measured sites, marked as an analogue. The skin model is not a body site and stays at 75 µm, so the defaults do not change. Needle lengths of designs with a body site change by up to 22 µm.
- **Why, although several studies found no change:** what thins is the mean thickness, because the ridges of the junction to the dermis flatten; the layer above the tips of the papillae keeps its thickness, ultrasound cannot resolve a change of 10 µm, and one study that called it constant had two to six cases per decade. Help › *Age of the skin* has the argument and its sources; the figure's table shows the factor, its kind and its source.
- **Fixed: the figure of *Whose skin* no longer jumps** when you point at or select another body site. The panel's header is one line and always names your selection; a preview is marked beside the figure and in the line under it, which is always there.
- The line that repeated sex, age and ethnicity above the body is gone: the header says it once.

## 0.15.0 — 2026-11-17

- **Eleven more studies behind the age and the sex of the skin.** Help › *Age of the skin* now also names the series that were read after the age groups were set, each checked against its full text: ultrasound of the whole skin by age (unchanged from 27 to 70 years, thinner after), children against adults, the forearm and the face of women by decade, the epidermis by optical coherence tomography, collagen types by age, and the transcriptome age clusters of skin fibroblasts. None moves a border or a value. The note on body site and sex adds two ultrasound series that find the whole skin thicker in men, and three that find a woman's skin collagen following the years since the menopause more than her age.
- **Two open points are now stated where they apply:** the epidermis is kept constant with age although one imaging study finds it 9 to 15 µm thinner at 60–80 than at 20–40 years; and the forehead is scaled with age by the forearm line although the studies of facial skin disagree on the direction.
- **Fixed: the dashed body sites were hard to see on the darker skin tones.** On the *African American* tone they are now light, on the *Mexican* tone a darker teal (the usual teal had almost no contrast there); the line from the site to its skin layers has a light edge where it crosses the body.

## 0.14.0 — 2026-11-17

- **Six age groups instead of four:** 0–12, 13–25, 26–39, 40–54, 55–69 and 70+. They follow from where the age-resolved studies set their borders. Each group says what it rests on: 13–25 and 40–54 hold donors that were measured; 0–12, 26–39 and 55–69 lie between measured groups and are interpolated; 70+ is held at the oldest donors. *70+* is the default and gives exactly what *55+* gave. A link or file that names an earlier group still opens (26–54 as 40–54, 55+ as 70+).
- **An exact age in years.** Under the age groups you can type an age from 0 to 100. The values are then taken at that age, on the straight lines between the measured group means; beyond the youngest and oldest donors they are held, never extrapolated. The age travels in the link (`years=62`).
- **The dermis of a body site now follows the age.** The site table was measured in men of a median age of 30 and women of 45 years; a published ultrasound regression scales it to the age you choose (forearm, men: 1 774 µm at 30 years, 1 455 µm in the 70+ group). The skin model is not a body site and stays at 2 mm; the epidermis is not changed with age. Designs with a body site therefore get a different dermis thickness than before.
- **Whose skin, as a figure.** The View column starts with a body, a man's or a woman's, with a child's proportions at a child's age: the body site is tinted on it, the layers of that skin are drawn to scale beside it, and underneath are the tissue data of your selection (dermis, epidermis, papillary dermis, cell counts, senescent share), each with a badge — measured, interpolated, held or regression — and its source. The figure is a control too: the dashed areas are the body sites (the dish is the skin model); pointing at one previews that skin in the panel without changing the model, a click selects it. Size, build and skin tone of the figure are illustration only. The collagen area fraction and two thickness regressions of a second histology series are shown for comparison and set nothing.
- **Changed values.** The senescent share is now placed at the ages of the skin donors actually measured (19–30, 41–46 and 70–90 years): 3.1 % for 26–39, 4.7 % for 40–54 and 10 % for 55–69 (earlier 4.8 % for 26–54). 26–39 and 55–69 have interpolated layers (papillary dermis 73 and 95 µm).
- Help: *Age of the skin* explains how the groups were derived, lists every study that set a border and shows what was measured; *The figure* explains the badges.

## 0.13.0 — 2026-11-11

- **The senescent share of the host cells is now part of *Whose skin*.** It moved from the Robustness panel to the advanced values of step 1, next to the other values of the tissue, and it still follows the **age** you pick (1.9 % up to 25 years, 4.8 % at 26–54, 15 % at 55+). It acts where it did: in the Robustness analysis.
- **Sex is female or male; *either* is gone, and male is the default.** *Either* was the average of the men and women measured, which is nobody's skin. At the nine measured body sites the sex sets the dermis and epidermis thickness as before; the skin model is the same for both, and the step now says so. A link with a measured body site and no sex used to mean *either* and now means male; a saved file keeps its values (they show as custom).
- **What the sex does and does not set** is now in the help (*The basic model*), with its sources: the dermis is thicker in men in three ultrasound studies; dermal cells differed only slightly or negligibly between the sexes, so the cell values, the papillary thickness and the senescent share do not depend on it; women's dermis is denser in fibres, which no value of the model takes yet.

## 0.12.0 — 2026-11-10

- **Variation within the dermis follows the path of the signal.** With *variation of the cell density* or *of the diffusion* switched on (Robustness panel, both off by default), each site's signal at each host cell is now scaled by what the tissue between the two takes up, instead of by an average around the site. Against tissues solved in three dimensions the coverage is within about 2 points for patches of two to four decay lengths (it was 2 to 7 off). The warning now appears for patches finer than two decay lengths, where the new treatment can be 4 to 5 points low, and for patches wider than four in a dermis with depth. Robustness numbers with these two values switched on change, and a run then takes about five times as long at the default patch size; with them off nothing changes.
- **Test the front is nearly twice as fast.** Every design now reuses a tissue's solution wherever it injects at the same depth; the numbers are the same.
- **Clusters cut by the junction are computed more finely** in the depth-resolved model (twice the sideways detail). Designs with a cluster reaching above the junction change slightly; the largest difference from the finite-volume reference there fell from 4 % to 0.7 %.

## 0.11.2 — 2026-11-10

- **Help on a phone** fills the screen: first the list of topics, with the search above it; tap a topic and its text gets all the room, with ‹ to go back to the list and × to close. Search results open in the same space, and an ⓘ next to a value goes straight to its entry. Wide tables scroll sideways. On larger screens the help is unchanged.

## 0.11.1 — 2026-11-10

- The viewer is now called **Dermal Rejuvenation Viewer** and has its own icon — in the browser tab, the header and on a phone's home screen: the epidermis over a dermis in which one implant cluster spreads its signal towards its neighbours.

## 0.11.0 — 2026-11-10

- **A basic model for the tissue.** *Whose skin* now starts with four choices — **age** (0–12, 13–25, 26–54, 55+ years), **sex**, **body site** (the skin model, forehead, chest, abdomen, upper arm, forearm, back, thigh, lower leg, foot) and **ethnicity** — that set the **advanced** values below them from measurements: age the layers, cells, donor spread and senescent share; body site and sex the dermis and epidermis thickness. Ethnicity is kept but sets nothing, as no checked source gives values for it. The age buttons in the header moved here.
- **Custom values:** move an advanced value by hand and it stays yours when you change the basic model; the step marks it *custom*, lists what the basic model would give, and offers to take its values again. ↺ on such a value goes back to the basic model's value. The selection travels with links and Save YAML.
- **One section at a time.** The design steps on the left and the analysis panels on the right each show one section open; click a title to switch. A closed step shows how many of its values you changed.
- The values of *How much it varies* moved from the design steps into the **Robustness** panel, which they feed. The steps are five again.
- On a desktop window the middle column is now exactly as wide as the map, and the **analysis column takes the rest** of the width.
- Finer sliders for the dermis thickness (10 µm) and the epidermis thickness (1 µm), so the measured site values sit on them.
- **Model, View, Analysis.** The three columns now have titles that form one bar, which stays in place while each column scrolls underneath. The page no longer stretches on wide screens: the three columns stay centred, the map grows only up to 960 px and the analysis column up to 560 px.
- **Tabs on smaller screens.** Below 1100 px wide (or 620 px high) the titles become tabs at the top and one of Model, View and Analysis shows at a time instead of one long page; on a phone held upright the tabs sit at the bottom of the screen, with a more compact header.
- The **prototype notice** at the top can be closed (×); it stays closed on that device.

## 0.10.0 — 2026-11-10

- **The dermis is now solved in depth.** New control *Dermis model* (step 1, under *more*) with three choices: **depth-resolved** (new, and the default), **averaged per level** (what the viewer computed up to 0.9) and **uniform**. The depth-resolved model carries the signal through the measured depth profile instead of giving each injection level one average decay length. It matters wherever a site reaches the papillary dermis, which is 5 % of the thickness and holds 37 % of the host cells. Example: a stack at 200 / 500 / 800 µm (hexagonal, 300 µm apart, 10⁵ cells per site secreting 300 pg/10⁶ cells/day) has 36 % of its host cells in the window by three-dimensional finite volumes, 35 % by the depth-resolved model and 60 % by the averaged one. Every number on the page moves; designs deep in the reticular dermis barely change. The Coverage panel shows what the other of the two models would say for your design.
- **Coverage now counts host cells, not dermis volume** — in the Coverage panel, the design curve, the time in the window and the optimiser, as the Robustness panel already did. The share of the dermis volume is shown beside it; in the uniform dermis the two are the same number.
- **The optimiser admits only designs that respect the ceiling:** at most O* of the host cells above it (the overexposure limit of step 4, 5 % by default). Designs that cover more by overexposing more are still drawn as faint dots but are no longer on the front.
- **Old links and files keep working.** The switch *Depth-dependent dermis* (`layers`) became *Dermis model* (`dermis_model`); 0 and 1 mean what they did. A link or a saved YAML with the old name opens as before, the address is rewritten with the new name, and *Save YAML* writes the new name. A link that never set the switch now opens with the depth-resolved model and so shows new numbers; add `dermis_model=1` to it to see the former ones.
- A cluster that the junction or a bounded deep side cuts: in the depth-resolved model the part inside the dermis carries its whole dose.
- Robustness: with the depth-resolved model each random tissue gets its own solution, so differences between donors and in the insertion depth are computed without approximation. Variation *within* the dermis (off by default) still enters through each site's own scaled medium and is indicative only.

## 0.9.1 — 2026-11-10

- Fixed: the **fewer** button that folds a step's extra values away showed as a filled teal block with its text invisible; it is plain text again, like **more**.
- Fixed: **↺** (back to the default) corrected the number but could leave the slider where it was; the slider now moves too.
- Fixed: **overlapping clusters were missed when they sit directly above each other.** A stack repeats its sideways position every third depth (hexagonal) or every second depth (square), and only neighbouring depths were checked. The *Clusters overlap* warning now tests every pair of depths, at the depths the levels actually end up at, and the optimiser no longer proposes such stacks. With the default cluster radius of 150 µm this concerns square stacks of three or more depths spaced under 150 µm and hexagonal stacks of four or more depths spaced under 100 µm.

## 0.9.0 — 2026-11-07

- **The page fits the window on a desktop screen.** The controls on the left and the panels on the right scroll on their own and stay in view; the map in the middle takes the space between them and is as large as the window's height allows, with the cross-section below it. Smaller windows keep the single scrolling column, with the map at most 720 px wide.
- **Robustness now means what the plan means:** a tissue counts as a success when the coverage reaches C* *and* at most O* of the host cells are above the ceiling (new: the overexposure limit O*, 5 % by default). The panel shows both shares, the spread between tissues apart from the sampling noise of the host cells, the coverage if senescent cells are counted as missed, and how many days a host cell spends in the window.
- **Robust ideal density:** after **Optimise**, *Test the front* runs every design on the front over the same random tissues and marks the cheapest one that succeeds in at least P* of them (new: the required robustness P*, 90 % by default).
- New source of variation, **spread of the insertion depth**: from one application to the next the needles enter deeper or shallower (sourced range of 64–90 % of their length), moving all deposits together.
- **+100 tissues** continues a run with the next seeds, until the standard errors are small enough.
- **Show tissue 1 on the map**: the host cells of the first random tissue near the slice depth, coloured by where they are, with the senescent ones.
- Help: what the three-dimensional check found — variation within the dermis on the scale of λ or longer lowers the coverage below the average-tissue prediction, and where the panel's fast method holds.

## 0.8.0 — 2026-11-07

- **Robustness** panel: draws many random tissues and counts, in each, the share of the host cells inside the window. It shows how that coverage spreads, how often the design reaches its target coverage C*, the coverage without any variation, the standard errors, and one tissue from above and in depth, with its senescent cells and, if set, its local cell density. The pipeline's `python -m dermsim mc` draws exactly the same tissues.
- New step 4, **How much it varies**: the senescent share of host cells (an analogue from p21-positive cells in aged dermis, 15 % by default), the spread between donors of cellularity and papillary thickness (measured per age group), and, as placeholders that are off by default, the cell-to-cell spread of the threshold, an effect of senescent cells on their neighbours' threshold (either sign) and random variation of cell density and diffusion within the dermis.
- **Age** buttons in the header (13–25, 26–54, 55+ years) set the tissue of an age group from measured layer values: papillary thickness, how many more cells the papillary dermis holds, the overall cellularity, and the donor spreads. They replace the former *Young / Aged tissue* buttons, which only changed the placeholder aged-cell factor. New parameter **Cellularity**: more cells take up more signal, so λ is shorter in younger skin.
- **Each injection level now has its own decay length.** A stack from the papillary into the reticular dermis no longer shares one average λ: its top level decays faster than its bottom one. The cross-section marks each level's λ on the λ(z) curve, and the Coverage panel lists them. Coverage of multi-depth designs changes accordingly; single-depth designs are unchanged.
- New parameter **Below the dermis**: the dermis continues (open, as before), the signal is cleared at the dermis thickness (absorbing), or nothing passes into the fat (closed). The cross-section draws the boundary.
- The default papillary thickness and density ratio are now the exact measured values for donors aged 55 and over (101.2 µm, 11.01×), equal to the 55+ preset.
- Fixed: **Save YAML** wrote no `groups` section and no `primary` flags, so since 0.7.0 a saved file could not be read by the pipeline (`--params`). It now can, and a test checks it.

## 0.7.2 — 2026-11-06

- The *analogue* badge is explained more precisely: a checked value measured in a related system (other cells, another signal, another set-up) or as a related quantity, such as all nuclei instead of fibroblasts only. The help entry *Limitations of this prototype* now lists all six analogue values, including the decay length λ and the papillary cell density.

## 0.7.1 — 2026-11-06

- Help corrected where 0.7.0 had overtaken it: the cross-section, the limitations and the roadmap no longer describe the dermis as homogeneous or list the depth-dependent dermis as future work.

## 0.7.0 — 2026-11-06

- **Five numbered steps.** The controls now read top down in the order you would decide them: *1 Whose skin*, *2 What the cells make*, *3 How you inject*, *4 The device*, *5 What you look at*. Each step opens with the two to four values that usually matter — 12 sliders instead of 30 — and folds the rest behind *more*. A folded value you or a shared link has moved never stays hidden: its step opens itself.
- **The depth-dependent dermis is now the default.** Slower diffusion under the junction and clearance following the cell density are on from the start; the simpler uniform dermis is one switch away, under *more* in step 1. Every number on the page moves a little: the default design now falls about 15× short of the activation threshold at a cluster centre (17× with the uniform dermis).
- **Optimise scores every layout with the decay length it really sees.** With a depth-dependent dermis a shallow layout meets a shorter λ than a deep one, and the search now accounts for that instead of judging all candidates by your current design's λ. It agrees with the exact re-evaluation of the solutions shown, and takes about three times as long.
- The dose numbers in *Read me first* and in the help are now computed from the model instead of typed, so they follow the parameter file.

## 0.6.0 — 2026-11-06

- **The dose does not add up — and that is the result.** The secretion per cell is now built from checked sources in two steps: fibroblasts release TGF-β almost entirely latent (active is ≤ 2 % of the total at baseline in human dermal fibroblasts, 11 % when they contract), and the total is about 0.4 ng per 10⁶ cells per day. That leaves ~8 pg of *active* signal per 10⁶ cells per day, 45× less than the figure used before, and the default design now peaks 17× below the activation threshold. The panel says how far short you are, and a new help entry sets out the three sourced mechanisms that would close the gap — and why injecting more cells alone cannot.
- A secretion figure that was 2000× higher has been dropped: its paper could not be read past the abstract, so its assay and units are unverified.

- **A dermis with depth.** *Depth-dependent tissue* replaces the single slab: diffusion is slower near the dermal–epidermal junction, and clearance follows the local fibroblast density, which is higher in the papillary dermis. The decay length λ is then short at the top and full-length deeper down — the cross-section draws the real papillary boundary and the λ curve beside it, and Coverage reports the effective λ your design sees.
- **And it says when not to believe it.** The page folds the depth profile into one effective λ; the pipeline solves the layered problem properly and was used to measure the difference. For ordinary injection depths the reduction is within 10 % of the activation threshold (within 1 % below six decay lengths); within one decay length of the junction it is not, and Coverage now warns that the numbers are indicative there.
- Six new tissue values behind it, each with its source or marked as a placeholder: diffusion at the junction, the depth of the slow zone, the papillary thickness and cell density, and the chemical half-life that splits decay into uptake and chemistry — for the default values more than 99 % is uptake by cells.
- **The layer values are measured, and they change the answer.** The papillary dermis is 101 µm thick and holds eleven times the cell density of the reticular dermis in donors over 55. Because the cells that consume the signal are packed into that thin band, the reticular dermis is comparatively empty and the signal there travels about 20 % *further* than the single-slab model says — the opposite of what a "denser tissue, shorter range" intuition suggests.

## 0.5.0 — 2026-11-06

- **Time after implantation.** The implant does not signal forever: a new slider shows the state on any day after implantation, with the source scaled by the surviving share of the cells (*Implant half-life*). Maps, coverage, design curve and optimiser all follow, so you can ask for a design that still works on day 14. The coverage panel reports how much of the dermis is **ever** in the window — including tissue that starts above the ceiling and drops into it as the implant decays — and for how many days.
- **Graded response.** A third colouring, *Response*, shows how strongly the host cells respond rather than only whether they are inside the window, with a new *Hill exponent* slider. Half-maximal at the aged-cell threshold.
- **Injection scaffold.** A new panel turns the design into a device: where the needles meet the skin (one tile with its step vectors, or the whole patch), how long each needle is and at which depths it releases. With four or five injection depths two of them share a surface position, so that needle releases twice along one track. *Download pack* writes a specification, a DXF with one layer per needle length, an SVG at 1:1, a needle list and a JSON — enough to start a conversation with whoever builds it, including what the literature reports about building such an array.
- **Save and load the parameter file.** *Save YAML* downloads everything on screen as a complete `parameters.yaml` that the Python pipeline reads directly (`--params`); *Load YAML* reads one back.
- **Three values are no longer invented.** The secretion per cell, the activation threshold and the fibrotic ceiling now carry measured values from related cell types (badge *analogue*) instead of placeholders, as does the new epidermis thickness (*source*) used by the scaffold. All numbers on the page move accordingly.

## 0.4.0 — 2026-11-05

- **Several injection depths.** Two new sliders, *Injection depths* (1–5) and *Spacing between depths*, stack lattices at several depths, each shifted sideways against its neighbour: seen from above the sites are closer together, in depth they keep their distance, and the volume of the dermis fills up. On the map, the centre dot of each site gives its depth and sites at other depths are dashed; the coverage panel lists the depths and the spacing seen from above. Hand-placed sites keep their own depth (new ones go to the slice depth).
- **Optimise.** *Find designs* searches the layouts (flat, volume or both) that put the most dermis inside the window for your tissue and signal values. A plot shows every design evaluated and the best coverage for each dose; cycle through the solutions with ◀ ▶ (or click a point) and see each one in the maps at once; *Back to my design* restores yours.
- **Cross-section as skin.** The cross-section now shows the epidermis, papillary and reticular dermis and hypodermis with collagen fibres, the host fibroblasts coloured by the signal where they sit (not reached, activated, above the ceiling), implant clusters with their cells, and the injection depths.
- **Smoother.** The design curve and the coverage of the whole dermis are computed in the background, so the sliders stay responsive; the design curve no longer overflows its panel.

## 0.3.0 — 2026-11-05

- Every slider shows its **default** as a small grey tick. A value that differs from its default turns teal and gets a **↺** that puts it back (double-clicking the slider does the same); hovering a value shows its default.

## 0.2.0 — 2026-11-05

- The header shows the **working signal**, TGF-β3; a new help entry, *Which signal*, explains the TGF-β isoforms and why TGF-β3 was chosen for now.
- All values, notes and references now come from the project's single parameter file, the same one the Python model uses; references are formatted from the checked bibliography (full author lists and journal names). The numbers are unchanged.
- Two new references on the TGF-β isoforms (Urban et al. 2023, Lichtman et al. 2016).
- Credits: master thesis of Bernhard Buss, supervised by Nicholas Lawler, in the group of Prof. G.V. Shivashankar.

## 0.1.0 — 2026-11-05

First prototype (minimal model, M1).

- Implant sites as spheres of cells in homogeneous dermis, at steady state, with the signal decaying over a decay length λ; the dermal–epidermal junction lets nothing through.
- En-face map at any depth and a vertical cross-section, coloured by **window** (below the aged-cell threshold / inside / above the fibrotic ceiling) or by **concentration** (log scale), with the threshold lines drawn in.
- Hexagonal, square and random patterns that continue beyond the view; **Edit sites** to place, move and remove sites yourself.
- Coverage of the whole dermis and of the slice, sites and cells per cm², reach of one site, the largest spacing without a gap, and a **design curve** of coverage against spacing.
- **Young / Aged tissue** presets for the threshold of the host cells.
- The address always holds the current view (every changed value, the pattern, the colouring and your own sites); **Copy link** shares it.
- Every value carries a badge (**source**, **analogue**, **placeholder**, **design**) that opens its entry in the help, with the references it rests on.
- Help with search, an ⓘ next to every control, links straight to any entry (`#help/topic/entry`), a references list and this changelog. Press `?` to open it.
