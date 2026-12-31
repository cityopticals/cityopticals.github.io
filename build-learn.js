/* ─────────────────────────────────────────────────────────────
   City Opticals — /learn static blog generator
   Run:  node build-learn.js
   Writes: learn/style.css, learn/index.html, learn/<slug>.html
   Add an article = add an object to ARTICLES, re-run.
   ───────────────────────────────────────────────────────────── */
const fs = require('fs');
const path = require('path');

const SITE = 'https://cityopticals.github.io';
const PHONE = '+91 94490 60045';
const WA = 'https://wa.me/919449060045?text=Hi%20City%20Opticals%2C%20I%27d%20like%20to%20book%20an%20eye%20test.';
const ADDR = 'Shop No 09, GK Complex, Opp Mohan Lodge, MSK Mill Road, SVP Chowk, Kalaburagi, Karnataka 585102';

/* ── helpers for body blocks ── */
const h2 = t => ({ k: 'h2', t });
const p = t => ({ k: 'p', t });
const ul = (...t) => ({ k: 'ul', t });
const call = (t, l) => ({ k: 'call', t, l });
const quote = t => ({ k: 'quote', t });

/* ═══════════════ ARTICLES ═══════════════ */
const ARTICLES = [
{
  slug: 'what-is-actually-on-your-lenses',
  cat: 'Lens Science', read: 4, deck: 'layers',
  title: 'What is actually on your lenses (all 7 layers)',
  dek: 'A modern spectacle lens is not a piece of glass. It is a layered optical instrument, and most people are only paying for half of it.',
  body: [
    p(`When someone hands you a pair of glasses, you see one clear disc. What you are actually holding is a stack of engineered layers, each doing a different job. Understanding them is the difference between buying a lens and being sold one.`),
    h2('The substrate: your prescription lives here'),
    p(`At the core is the lens material itself, surfaced to carry your exact power. This is where the optics happen. Everything else is added on top to protect it or improve how light passes through it.`),
    p(`The material also determines thickness. A higher refractive index bends light more efficiently, which means the same prescription can be cut far thinner. That is a separate topic worth reading on its own.`),
    h2('The hard coat: scratch armour'),
    p(`Modern lenses are plastic, not glass, which makes them lighter and far safer if they break. The trade-off is softness. A hard coat, applied on both sides, gives the surface a quartz-like resistance to everyday abrasion.`),
    call('Without a hard coat, a plastic lens would visibly scratch within weeks of normal handling.'),
    h2('The UV filter'),
    p(`Ultraviolet damage to the eye is cumulative and permanent. A proper UV filter blocks wavelengths up to 400nm. Critically, good lenses also treat the back surface, because UV reflecting off the rear of your lens into your eye is a real and often ignored exposure route.`),
    p(`In Kalaburagi, with well over 300 sunny days a year, this is not a marginal concern.`),
    h2('The anti-reflective stack'),
    p(`This is the layer people notice most once they have it. Light striking a bare lens partly reflects instead of passing through. Those reflections become halos around headlights at night, glare in photographs, and a low-level strain your eyes work to overcome all day.`),
    p(`An anti-reflective coating is not one layer. It is multiple nano-thin layers of differing refractive index, tuned so their reflections cancel each other by interference. The result can transmit up to 99 percent of incoming light.`),
    p(`This is the heart of Essilor Crizal and ZEISS DuraVision Platinum. It is also the single upgrade with the most noticeable day-to-day payoff.`),
    h2('The anti-smudge top coat'),
    p(`Finally, an oleophobic and hydrophobic film. Fingerprints, dust and water bead and slide rather than bonding to the surface. This is why a premium lens wipes clean in one pass and a cheap one smears.`),
    quote('You never look at your frame. You look through your lenses, every waking second.'),
    h2('What this means when you buy'),
    p(`Ask which of these layers your quoted lens actually includes. Many budget lenses ship with a hard coat and nothing else. The jump to a full stack with quality anti-reflective and UV treatment is usually modest in rupees and large in daily experience.`),
    p(`We will walk you through exactly what is on any lens we quote, and tell you where spending more stops making a difference for your prescription.`)
  ],
  faq: [
    { q: 'How can I tell if my lenses have anti-reflective coating?', a: 'Tilt them under a light. A coated lens shows a faint green, blue or purple reflex across the surface. An uncoated lens simply shows a plain white reflection of the light source.' },
    { q: 'Do all lenses block UV?', a: 'No. Some materials such as polycarbonate block UV inherently, but many standard plastic lenses need an added UV treatment. Always ask specifically.' }
  ]
},
{
  slug: 'why-is-my-lens-so-thick',
  cat: 'Lens Science', read: 4, deck: 'thick',
  title: 'Why is my lens so thick? Understanding lens index',
  dek: 'It is not your prescription that makes lenses look heavy. It is one number almost nobody explains at the counter.',
  body: [
    p(`If you have a stronger prescription, you have probably had the experience of choosing a frame you love and then collecting glasses that look nothing like what you imagined, with edges bulging past the rim.`),
    p(`The number responsible is called the refractive index.`),
    h2('What index actually means'),
    p(`Refractive index measures how efficiently a material bends light. A higher index bends light more per millimetre of material, which means less material is needed to achieve the same correction.`),
    p(`Same prescription, same frame, higher index equals a visibly thinner and lighter lens.`),
    h2('The common options'),
    ul(
      '1.50 standard. Good value and perfectly fine up to roughly plus or minus 2.00. Beyond that, edges thicken quickly.',
      '1.60 thin, often MR-8 material. Around 20 percent thinner than standard, tougher, and safe to drill for rimless frames. This is the option we fit most often.',
      '1.67 thinner. A clear step up for prescriptions around plus or minus 4.00 to 6.00.',
      '1.74 thinnest. For strong prescriptions beyond plus or minus 5.00, where the cosmetic difference becomes dramatic.'
    ),
    call('Higher index is not automatically better. For a low prescription it adds cost with little visible benefit.', 'Worth knowing'),
    h2('Your frame choice matters as much as your index'),
    p(`This surprises people. A large frame means the lens must be cut wider, and for a minus prescription the edge thickness grows toward the periphery. Choosing a smaller, well-fitted frame can reduce edge thickness more than paying for a higher index.`),
    p(`Rimless and semi-rimless frames also expose the lens edge completely, which makes index choice more visible.`),
    h2('Minus and plus behave differently'),
    p(`A minus lens for short-sightedness is thin at the centre and thick at the edges. A plus lens for long-sightedness is the reverse, thick in the middle and thin at the rim. High index helps both, but the visual problem it solves looks different.`),
    quote('Same power. Half the thickness. Ask for the index.'),
    h2('What we do'),
    p(`We calculate expected edge thickness for your actual prescription in your actual chosen frame before you commit, so you can see the trade-off between cost and appearance rather than guessing at it.`)
  ],
  faq: [
    { q: 'Is a high index lens more fragile?', a: 'Not meaningfully in normal use. Higher index materials are generally more brittle than mid index but all are far safer than glass, and 1.60 MR-8 in particular is known for good toughness.' },
    { q: 'Does high index affect optical quality?', a: 'Very high index materials can show slightly more chromatic dispersion at the periphery. For most wearers it is unnoticeable, but it is a reason not to over-specify index for a low prescription.' }
  ]
},
{
  slug: 'anti-reflective-coating-night-driving',
  cat: 'Coatings', read: 3, deck: 'ar',
  title: 'Why headlights look like starbursts, and how to fix it',
  dek: 'If night driving feels harder than it should, your lenses are probably missing one layer.',
  body: [
    p(`Streetlights with spikes radiating out of them. Oncoming headlights that bloom into halos. A general sense that you are working harder to see after dark. These are not inevitable, and they are usually not a sign that something is wrong with your eyes.`),
    h2('Where the glare comes from'),
    p(`When light hits a lens surface, some of it passes through and some reflects. On an uncoated lens, several percent of incoming light bounces around instead of forming a clean image. At night, against a dark background, a single bright source makes those stray reflections extremely visible.`),
    p(`You are effectively seeing ghost images of every bright light in your field of view.`),
    h2('How anti-reflective coating works'),
    p(`An anti-reflective coating is a stack of extremely thin layers with alternating refractive indices. Their thickness is tuned so that light reflecting off one layer is cancelled by light reflecting off the next, through wave interference.`),
    p(`The practical result is that far more light passes through to your eye and far less scatters. Premium coatings reach around 99 percent transmission.`),
    call('This is the same principle used on camera lenses and telescope optics. It is not a marketing add-on.', 'The physics'),
    h2('What you notice day to day'),
    ul(
      'Night driving is visibly calmer, with tighter, cleaner light sources.',
      'Less fatigue after long screen or reading sessions.',
      'People can see your eyes in photographs and video calls instead of two white discs.',
      'Lenses look almost invisible, which is why they photograph better.'
    ),
    h2('The names to ask for'),
    p(`Essilor Crizal, including Crizal Sapphire, and ZEISS DuraVision Platinum UV are the two families we fit most. ZEISS DuraVision Platinum is also around three times more scratch resistant than a standard hard coat, so you are buying durability along with clarity.`),
    quote('If you drive at night without anti-reflective coating, you are working harder to see.'),
    h2('A word on cheap coatings'),
    p(`Not all anti-reflective coatings are equal. Low quality coatings can craze or peel within a year, leaving a spider-web haze that cannot be polished out. This is one area where brand-name coating genuinely earns its price.`)
  ],
  faq: [
    { q: 'Does anti-reflective coating scratch more easily?', a: 'Modern coatings are applied over a hard coat and include their own scratch resistance. Older or cheaper coatings had this reputation. Quality branded coatings today are more durable than the lens surface beneath them.' },
    { q: 'Can anti-reflective coating be added to my existing glasses?', a: 'No. Coatings are applied in a vacuum chamber during manufacture. Adding it means new lenses.' }
  ]
},
{
  slug: 'crizal-range-explained',
  cat: 'Coatings', read: 4, deck: 'crizal',
  title: 'The Crizal range explained: which one should you buy?',
  dek: 'There is no single "Crizal". There are several, each tuned for a different job. Here is how to pick the right one without being upsold.',
  body: [
    p(`Crizal, made by Essilor, is the most widely worn anti-reflective coating in the world. When someone says "put a Crizal on it", that is a bit like saying "get a car". There is a range, and the right choice depends entirely on how you use your eyes.`),
    p(`Here is the honest breakdown of the coatings we fit, and who each one actually suits.`),
    h2('Crizal Sapphire HR — the flagship'),
    p(`Sapphire's advantage is that it reduces reflections arriving from multiple angles, not just straight on. In practice that means fewer distracting reflections on video calls, under office lighting, and in photographs. If you want the best all-round clarity and your budget allows, this is the one.`),
    h2('Crizal Drive — for night driving'),
    p(`Drive is tuned specifically to cut the halo and starburst that modern LED and xenon headlights throw at you after dark. If your main complaint is that oncoming traffic and streetlights feel harsh at night, this is designed for exactly that problem.`),
    call('If you drive after dark more than occasionally, start the conversation with Crizal Drive.', 'Our most common recommendation'),
    h2('Crizal Prevencia — selective blue filtering'),
    p(`Prevencia filters part of the blue-violet band while keeping colour rendering natural, with no yellow cast on your face in photos. It suits heavy screen users and students. If you are on screens under a few hours a day, read our honest take on blue light first before spending on it.`),
    h2('Crizal Rock — for the rough handlers'),
    p(`Rock is built around scratch and abrasion resistance. If you tend to toss your glasses in a bag, clean them on your shirt, or are simply hard on them, the extra durability pays for itself in lens life.`),
    h2('Crizal Easy Pro — the honest entry point'),
    p(`Easy Pro delivers genuine anti-reflective performance at the friendliest price in the range. It is not the flagship, but it is dramatically better than a bare lens. If budget is tight, this is a smart, honest choice rather than a compromise.`),
    quote('The gap between no coating and any coating is bigger than the gap between the five Crizals.'),
    h2('The E-SPF rating'),
    p(`One thing that sets the Crizal range apart is E-SPF, Essilor's Eye-Sun Protection Factor. Unlike a simple front-facing UV number, E-SPF accounts for ultraviolet reflecting off the back surface of the lens into your eye, which is a real and usually ignored exposure route. It is the reason a good anti-reflective coating doubles as UV protection.`),
    h2('Crizal or ZEISS?'),
    p(`We fit both houses, and for most prescriptions either flagship serves you well. The meaningful decision is not Crizal versus ZEISS, it is coated versus uncoated. Come in and we will show you both under the shop lights, on your actual chosen frame, before you decide.`)
  ],
  faq: [
    { q: 'Is Crizal worth the extra cost over a basic coating?', a: 'For clarity, durability and UV protection, yes for most wearers. If budget is the constraint, Crizal Easy Pro or a mid-tier coating still beats a bare lens by a wide margin.' },
    { q: 'Can I add Crizal to my current lenses?', a: 'No. Coatings are applied during manufacture in a vacuum chamber, so it means new lenses.' },
    { q: 'Which Crizal is best for night driving?', a: 'Crizal Drive is tuned specifically to reduce headlight glare and halos from LED and xenon lights.' }
  ]
},
{
  slug: 'progressive-vs-bifocal-lenses',
  cat: 'Lens Science', read: 5, deck: 'designs',
  title: 'Single vision, bifocal or progressive: an honest comparison',
  dek: 'After 40 your arms start feeling too short. Here are the three ways to fix it, including the drawbacks nobody mentions.',
  body: [
    p(`Presbyopia is the gradual loss of near focusing ability that begins for most people in their early forties. It is not a disease and it is not preventable. The lens inside your eye simply becomes less flexible.`),
    p(`There are three lens designs that address it, and they suit genuinely different people.`),
    h2('Single vision'),
    p(`One power across the entire lens. Simple, optically clean, and the widest possible field of view for its purpose.`),
    p(`For presbyopia this usually means a dedicated reading pair, or a dedicated computer pair set for arm's length. Many people are happiest with two separate single vision pairs rather than one compromise lens.`),
    ul('Best for: first-time correction, dedicated reading or screen use, anyone who dislikes adaptation.', 'Trade-off: you carry or swap pairs.'),
    h2('Bifocal'),
    p(`Distance power on top, with a visible segment at the bottom carrying the reading power. The boundary is a hard line.`),
    p(`Long-time bifocal wearers often love them, because the reading area is wide, stable and instantly available. The two drawbacks are cosmetic and functional. The line is visible to others, and there is a noticeable image jump as your eye crosses it.`),
    call('Bifocals have no intermediate zone. Anything at arm length, which today means most screens, falls into a blur gap between the two powers.', 'The real limitation'),
    h2('Progressive'),
    p(`Power changes gradually down the lens, flowing from distance at the top, through an intermediate corridor, to full reading power at the bottom. There are no lines and nobody can tell you are wearing them.`),
    p(`Progressives solved the intermediate problem, which is why they are now the default recommendation for most people over 40.`),
    h2('The honest part about progressives'),
    p(`The smooth power change requires some peripheral distortion at the lower sides of the lens. Your brain learns to ignore it, but the learning takes roughly three to seven days. During that week, stairs and kerbs can feel odd.`),
    p(`Design quality matters enormously here. Premium designs such as ZEISS SmartLife and Essilor Varilux use wider corridors and account for how you actually move your eyes and head, which shortens adaptation and widens the usable zones.`),
    quote('We fit, align and re-check free until they feel like your own eyes.'),
    h2('Getting the fit right'),
    p(`Progressives are unforgiving of poor fitting. The corridor must sit exactly where your eye travels, which requires accurate pupillary distance and fitting height measurements taken in the frame you have chosen. This is measurement work, not guesswork, and it is the main reason progressives fail when they fail.`)
  ],
  faq: [
    { q: 'How long do progressives take to get used to?', a: 'Usually three to seven days. If you are still struggling after two weeks, the fitting or the design should be reviewed rather than endured.' },
    { q: 'Can I go straight to progressives without trying bifocals?', a: 'Yes, and most people now do. Adapting is generally easier the earlier you start, ideally with your first reading correction.' }
  ]
},
{
  slug: 'blue-light-glasses-honest-truth',
  cat: 'Myth Busting', read: 4, deck: 'blue',
  title: 'Are blue light glasses a scam? An optician answers honestly',
  dek: 'We sell blue light coatings. We are also going to tell you who should not bother buying one.',
  body: [
    p(`Blue light filtering is the most oversold product in optics right now. It is also not worthless. Both of those things are true, and the gap between them is where most customers get misled.`),
    h2('What is overstated'),
    p(`Blue light from screens will not blind you. It does not cause macular degeneration at the intensities emitted by phones and laptops. The sun delivers vastly more blue light than any screen you own, by orders of magnitude.`),
    p(`Anyone selling blue light coating as protection from imminent retinal damage is overselling, and we will not do that.`),
    h2('What is actually real'),
    p(`Short wavelength light scatters more inside the eye than longer wavelengths. Over a long screen day, that scatter contributes to the general sense of visual fatigue, alongside the much larger factor of reduced blinking.`),
    p(`The stronger evidence concerns sleep. Blue light in the evening suppresses melatonin signalling and can delay sleep onset. This effect is real and reasonably well established.`),
    call('If you use screens late at night and struggle to fall asleep, a blue filter is a sensible small intervention. Night mode on your device does much of the same job for free.', 'Where it genuinely helps'),
    h2('Who should buy it'),
    ul(
      'People on screens more than six hours a day.',
      'Night shift workers and students studying late.',
      'Anyone who already has a blue filter and finds it helps. Subjective comfort is a legitimate reason.'
    ),
    h2('Who should skip it'),
    p(`If you use screens under about three hours a day, put that money into a better anti-reflective coating instead. Reducing glare and reflections delivers more comfort per rupee than filtering blue for a light user.`),
    quote('We would rather sell you the right lens than the expensive one.'),
    h2('If you do want one'),
    p(`Ask for Essilor Crizal Prevencia or ZEISS BlueGuard. Both filter the harsher part of the band while keeping colour rendering natural, without the yellow cast that makes cheaper blue filters obvious in photographs and unpleasant for design or medical work.`),
    h2('The bigger fix is free'),
    p(`Most screen discomfort is dryness from reduced blinking, plus an uncorrected prescription. Apply the 20-20-20 rule, twenty seconds looking twenty feet away every twenty minutes, and get your eyes tested. Those two things outperform any coating.`)
  ],
  faq: [
    { q: 'Do blue light glasses make colours look yellow?', a: 'Cheap ones can. Premium coatings such as Crizal Prevencia and ZEISS BlueGuard are designed to keep colour rendering neutral.' },
    { q: 'Can I get blue light filtering without a prescription?', a: 'Yes, plano blue filter lenses are available with no correction, which is common for heavy screen users who do not otherwise need glasses.' }
  ]
},
{
  slug: 'uv400-sunglasses-guide',
  cat: 'Sunglasses', read: 3, deck: 'uv',
  title: 'Dark lenses without UV protection are worse than nothing',
  dek: 'The most counter-intuitive fact in eyewear, and the reason cheap roadside sunglasses are a genuinely bad idea.',
  body: [
    p(`Most people assume sunglasses are safe because they are dark. The relationship is close to the opposite.`),
    h2('The mechanism'),
    p(`Your pupil size responds to visible brightness. Put a dark lens in front of your eye and your pupil dilates, because your eye believes it is in a dimmer environment.`),
    p(`A wider pupil admits more light, including more ultraviolet, if the lens is not filtering it. So a dark lens with no UV filter delivers more UV to your retina than wearing no sunglasses at all, where your pupil would have constricted naturally in bright sun.`),
    call('Darkness controls comfort. A UV filter controls protection. They are completely independent properties of a lens.', 'The key point'),
    h2('Why this matters here'),
    p(`Kalaburagi sees well over three hundred sunny days a year, with high UV index through much of the summer. Cumulative UV exposure is associated with cataract formation, pterygium growth on the surface of the eye, and long-term retinal change.`),
    p(`None of this is reversible. It is straightforwardly preventable.`),
    h2('What to check when buying'),
    ul(
      'Look for a UV400 marking, which means the lens blocks wavelengths below 400 nanometres.',
      'Ignore price and darkness as indicators. Neither tells you anything about the filter.',
      'Check optical quality by holding the lens up and moving it across a straight line. Distortion means poor manufacturing.',
      'Wraparound or larger frames reduce light entering from the sides.'
    ),
    h2('Polarised is a different feature'),
    p(`Polarisation blocks horizontally reflected glare from roads, water and glass. It is excellent for driving and outdoor sport, and it dramatically improves comfort. But it is a comfort feature, not a protective one.`),
    p(`A lens can be polarised without full UV protection, and can offer full UV protection without being polarised. Ideally you want both.`),
    quote('Tint is fashion. UV400 is medicine.'),
    h2('Prescription sunglasses'),
    p(`If you wear glasses, you do not have to choose between seeing clearly and protecting your eyes. Prescription sunglasses, or photochromic lenses that darken in sunlight, both solve it. We fit both, including genuine Ray-Ban and Oakley frames with prescription lenses.`)
  ],
  faq: [
    { q: 'Do expensive sunglasses always have UV protection?', a: 'Reputable brands do, but price alone is not proof. Always look for an explicit UV400 or 100 percent UV protection marking.' },
    { q: 'Can UV protection wear off over time?', a: 'In quality lenses the UV absorber is built into the material and does not wear off. In cheap lenses where it is a surface treatment, it can degrade.' }
  ]
},
{
  slug: 'childrens-eye-care-parents-guide',
  cat: 'Kids', read: 4, deck: 'kids',
  title: 'Your child will not tell you they cannot see',
  dek: 'Children with poor vision rarely complain, because they have no idea the world is supposed to look different.',
  body: [
    p(`This is the single most important thing we tell parents. A short-sighted child does not know they are short-sighted. They have never seen anything else. Blurry is simply what the world looks like to them, so there is nothing to report.`),
    p(`They do not complain. They adapt, they compensate, and they often fall behind quietly.`),
    h2('Signs worth acting on'),
    ul(
      'Sitting very close to the television, or holding books and tablets near the face.',
      'Squinting, or tilting the head to one side to look at something.',
      'Frequent eye rubbing, especially after school.',
      'Headaches in the afternoon or evening.',
      'Losing place while reading, or avoiding reading altogether.',
      'Marks dropping specifically in subjects that require reading the board.',
      'One eye that drifts or turns, at any age.'
    ),
    call('A child who cannot see the board is often labelled inattentive or slow. Frequently they simply cannot see the board.', 'Worth repeating'),
    h2('When to test'),
    p(`A first comprehensive eye test by around age six is sensible for every child, before or shortly after starting formal schooling. After that, once a year through school years.`),
    p(`If there is a family history of strong prescriptions, squint or lazy eye, test earlier and do not wait for symptoms.`),
    h2('Why early matters so much'),
    p(`Myopia progresses fastest between roughly ages eight and fifteen. The prescription a child ends up with as an adult depends significantly on how early it was identified and managed.`),
    p(`There is also a developmental window. Conditions such as amblyopia, commonly called lazy eye, respond well to treatment when caught young and become far harder to treat after about age eight.`),
    h2('Habits that help'),
    p(`Outdoor time is the best evidenced protective factor against myopia progression. Roughly two hours a day of outdoor light exposure is associated with slower progression. Near work in good light, with breaks, is better than near work in dim light for hours.`),
    quote('A child who cannot see the board is not inattentive. They just cannot see the board.'),
    h2('Choosing frames for children'),
    p(`A children's frame has a different job to an adult one. Look for flexible spring hinges, silicone nose pads that grip, and temples that wrap slightly behind the ear so they stay on during play.`),
    p(`The frame should survive being sat on, because it will be. We stock frames designed exactly for this, and adjustments are free for life, which for a growing child matters more than for anyone else.`)
  ],
  faq: [
    { q: 'Will wearing glasses make my child dependent on them?', a: 'No. Glasses correct vision while worn. They do not weaken the eye or accelerate prescription change. Not wearing needed correction can, however, hinder visual development in young children.' },
    { q: 'My child passed a school vision screening. Is that enough?', a: 'School screenings typically test distance vision only and miss long-sightedness, focusing problems and eye health issues. A full eye test checks considerably more.' }
  ]
},
{
  slug: 'contact-lens-care-rules',
  cat: 'Contact Lenses', read: 4, deck: 'contacts',
  title: 'Four contact lens rules that protect your eyes',
  dek: 'A contact lens is a medical device sitting on your cornea. These four habits prevent almost every serious complication we see.',
  body: [
    p(`Contact lenses are safe when handled properly and genuinely risky when they are not. Almost every serious contact lens complication traces back to one of four avoidable behaviours.`),
    h2('Rule one: never let water touch them'),
    p(`Not tap water, not bottled water, not swimming pools, not the shower. Water carries microorganisms, most notably Acanthamoeba, which can cause a corneal infection that is extremely painful, difficult to treat, and capable of causing permanent vision loss.`),
    call('This is the single most important rule. Rinse and store lenses in contact lens solution only, never water.', 'Non-negotiable'),
    p(`Remove lenses before swimming and before showering. If you must swim in them, wear tight goggles and discard the lenses immediately afterwards.`),
    h2('Rule two: never sleep in them'),
    p(`Unless your specific lens is explicitly approved for overnight wear, take them out. Your cornea has no blood supply and draws oxygen directly from the air. A closed eye already reduces that supply, and adding a lens on top of it substantially raises the risk of infection and corneal swelling.`),
    h2('Rule three: never top up old solution'),
    p(`Solution left in the case overnight has spent its disinfecting capacity. Adding fresh solution to old does not restore it, it just dilutes a contaminated pool.`),
    p(`Empty the case every morning, rinse it with fresh solution, and let it air dry face down. Replace the case itself every three months, because cases develop biofilm regardless of how carefully you clean them.`),
    h2('Rule four: respect the replacement schedule'),
    p(`A monthly lens is thirty days from opening, not thirty days of wear and not until it feels uncomfortable. Protein and lipid deposits build up invisibly and reduce oxygen transmission long before you feel anything.`),
    p(`Mark the date somewhere you will see it. And keep an up-to-date pair of glasses, because your eyes need lens-free hours and you need a fallback when an eye is irritated.`),
    quote('Never water. Never overnight. Never old solution. Never past the date.'),
    h2('Types, briefly'),
    ul(
      'Daily disposables. A fresh sterile pair each morning, discarded at night. No cleaning, no case, no deposits. The lowest risk option and ideal for occasional or sport wear.',
      'Monthlies. One pair per month with nightly cleaning. More economical for full-time wear. Modern silicone hydrogel materials transmit far more oxygen than older ones.',
      'Toric. Built for astigmatism, with a weighted ballast that keeps the lens oriented to the correct axis on every blink. Yes, astigmatism can absolutely wear contacts.'
    ),
    h2('When to stop and come in'),
    p(`Redness that persists, pain, light sensitivity, blurred vision or discharge all mean remove the lens and get the eye examined promptly. Contact lens problems escalate quickly, and an eye that hurts is not an eye to wait on.`),
    p(`Fitting matters as much as power. Corneal curvature, tear film quality and lens diameter all affect whether a lens is comfortable and safe. We fit properly and teach first-time wearers hands-on until they are confident.`)
  ],
  faq: [
    { q: 'Can I wear contact lenses if I have astigmatism?', a: 'Yes. Toric lenses are designed exactly for this and are widely available in both daily and monthly formats.' },
    { q: 'Can a contact lens get lost behind my eye?', a: 'No. A membrane connects the eyelid to the eyeball, making it anatomically impossible. A lens can slide under the upper lid, but it can always be retrieved.' }
  ]
},
{
  slug: 'what-happens-in-an-eye-test',
  cat: 'Eye Health', read: 3, deck: 'eyetest',
  title: 'What actually happens during an eye test',
  dek: 'No drops, no pain, about twenty minutes. Here is every step, so nothing is a surprise.',
  body: [
    p(`A lot of people put off eye tests because they are not sure what is involved. A routine test is straightforward, comfortable and quick. Here is exactly what we do.`),
    h2('Step one: the conversation'),
    p(`Before any equipment, we ask about your daily life. What work you do, how many hours you spend on screens, whether you drive at night, what has changed recently, any headaches, your family history and any medications.`),
    p(`This is not small talk. A large share of the useful answer comes from this conversation, and it determines what we test and what lens we would eventually recommend.`),
    h2('Step two: auto-refraction'),
    p(`You rest your chin on a support and look at a target inside a machine while it takes an objective reading of how your eye focuses light. It is quick, entirely painless, and requires nothing from you but sitting still.`),
    call('This gives a starting point, not the final answer. A machine cannot tell us what you find comfortable.', 'Important'),
    h2('Step three: subjective refinement'),
    p(`This is the part everyone recognises. A trial frame or phoropter, a letter chart, and the question, better with one, or two.`),
    p(`This is where the optometrist's skill lives. The machine gets close, this gets it exact, and it accounts for how your two eyes work together rather than testing each in isolation.`),
    p(`There are no wrong answers, and saying the two options look the same is genuinely useful information.`),
    h2('Step four: eye health check'),
    p(`We examine the front surface of the eye, the lids and the tear film, and look at the internal structures. This is checking for the things that do not announce themselves, such as early cataract, pressure concerns and retinal changes.`),
    p(`This is why regular tests matter even when your vision seems fine. Many eye conditions cause no symptoms until they are advanced.`),
    h2('Step five: measurements for your lenses'),
    p(`If you are getting glasses, we measure your pupillary distance digitally, along with fitting heights in your chosen frame. These determine where the optical centre of each lens sits relative to your eye.`),
    p(`Get this wrong and even a perfect prescription in a beautiful frame will feel subtly off. It is measurement work and we do not estimate it.`),
    quote('Twenty minutes. No drops, no pain. Free with any pair of glasses.'),
    h2('How often'),
    p(`Every one to two years for most adults, annually for children and for anyone over sixty, and annually if you have diabetes or a family history of glaucoma. Do not wait for blur, because blur is a late symptom.`),
    h2('Cost'),
    p(`At City Opticals the eye test is free when you buy glasses with us, and two hundred rupees as a standalone test. Walk-ins are welcome, though booking ahead means no waiting.`)
  ],
  faq: [
    { q: 'Will you put drops in my eyes?', a: 'Not for a routine sight test. Dilating drops are only used for specific detailed retinal examinations, and we would always explain and arrange that in advance.' },
    { q: 'How long does an eye test take?', a: 'About twenty to thirty minutes for a comprehensive test, plus whatever time you want for choosing frames afterwards.' }
  ]
},
{
  slug: 'how-to-clean-your-glasses',
  cat: 'Care', read: 3, deck: 'care',
  title: 'You are cleaning your glasses wrong',
  dek: 'That permanent haze on your old lenses was not wear and tear. Your shirt did that.',
  body: [
    p(`Nearly everyone cleans their glasses the same way, by breathing on them and wiping with whatever cloth is nearest. That method is responsible for most of the coating damage we see.`),
    h2('Why dry wiping destroys lenses'),
    p(`Airborne dust is largely mineral, and mineral particles are harder than any lens coating. When you wipe a dry lens, you are dragging abrasive grit across the coated surface under pressure.`),
    p(`Each wipe leaves microscopic scratches. Individually invisible, they accumulate into the permanent milky haze you see on lenses a year or two old. No polish removes it. The coating is physically gone.`),
    call('If you take one thing from this article, take this: never wipe a dry lens.', 'The main rule'),
    h2('The correct method'),
    ul(
      'Rinse both lenses under lukewarm running water to float the grit off first.',
      'Put one small drop of plain washing-up liquid on your fingertips and gently rub both surfaces, the rims and the nose pads.',
      'Rinse thoroughly.',
      'Shake off excess water and dry with a clean microfibre cloth, using light pressure.'
    ),
    p(`The whole process takes about twenty seconds and, done daily, will keep coatings intact for the life of the lens.`),
    h2('Things that damage lenses'),
    ul(
      'Tissue, paper towel and newspaper. Wood pulp is abrasive.',
      'Shirt corners, which carry both grit and fabric softener residue.',
      'Alcohol based cleaners and hand sanitiser, which attack coating adhesion.',
      'Ammonia based household glass cleaner, which strips anti-reflective coatings permanently.',
      'Hot water, which can craze coatings through thermal stress.',
      'Leaving glasses on a car dashboard, which warps frames and stresses coatings.'
    ),
    h2('Handling and storage'),
    p(`Always remove glasses with two hands. Pulling them off one-handed applies a twisting force that gradually splays the frame, which is why glasses slowly stop sitting straight.`),
    p(`Store them in a case, lenses facing up if you must set them down bare. Never rest them lens-down on any surface.`),
    quote('A two hundred rupee microfibre cloth protects an eight thousand rupee coating.'),
    h2('Wash your microfibre cloth'),
    p(`A microfibre cloth works by trapping particles in its fibres, which means a well-used cloth is full of the grit you have been removing. Wash it regularly in plain water without fabric softener, which coats the fibres and destroys their function.`),
    h2('Bring them in'),
    p(`We clean and adjust glasses free of charge, for life, whether or not you bought them from us. If your frames have drifted out of alignment or the lenses need an ultrasonic clean, just walk in.`)
  ],
  faq: [
    { q: 'Can I use lens cleaning spray?', a: 'Yes, provided it is designed for coated spectacle lenses and is alcohol and ammonia free. Still rinse off loose grit first where you can.' },
    { q: 'Are the scratches on my lenses repairable?', a: 'No. Scratches and coating damage cannot be polished out of a coated lens. Prevention is the only option, which is why cleaning method matters so much.' }
  ]
}
];

/* ═══════════════ TEMPLATE ═══════════════ */
const CSS = `
:root{--void:#05070d;--deep:#0a0f1c;--panel:#0e1626;--line:rgba(140,170,220,.13);--line2:rgba(140,170,220,.24);
--ice:#eaf2ff;--mist:#9fb3cf;--dim:#5a6d8f;--cyan:#5eead4;--gold:#e8c07a;--wa:#25d366;
--serif:'Fraunces',Georgia,serif;--sans:'Outfit',system-ui,-apple-system,sans-serif;--ease:cubic-bezier(.16,1,.3,1)}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--void);color:var(--ice);font-family:var(--sans);line-height:1.75;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{max-width:100%}
::selection{background:var(--cyan);color:#04211b}
::-webkit-scrollbar{width:10px}::-webkit-scrollbar-track{background:var(--void)}::-webkit-scrollbar-thumb{background:#1c2a44;border-radius:9px}
.wrap{max-width:760px;margin:0 auto;padding:0 24px}
.wide{max-width:1100px}
nav{position:sticky;top:0;z-index:50;background:rgba(5,7,13,.86);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
.nav-in{max-width:1100px;margin:0 auto;padding:0 24px;height:70px;display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:11px;font-weight:600;letter-spacing:.05em;font-size:1.02rem}
.nav-r{display:flex;gap:26px;align-items:center}
.nav-r a{font-size:.9rem;color:var(--mist);font-weight:500;transition:.25s}
.nav-r a:hover{color:var(--cyan)}
.btn{display:inline-flex;align-items:center;gap:9px;font-weight:600;font-size:.9rem;padding:12px 24px;border-radius:99px;transition:.3s var(--ease);border:1px solid transparent}
.btn-wa{background:var(--wa);color:#03240f}
.btn-wa:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(37,211,102,.32)}
.btn-line{border-color:var(--line2);color:var(--ice)}
.btn-line:hover{border-color:var(--cyan);color:var(--cyan)}
.crumb{font-size:.8rem;color:var(--dim);letter-spacing:.06em;padding:34px 0 0}
.crumb a:hover{color:var(--cyan)}
header.post{padding:34px 0 44px;border-bottom:1px solid var(--line)}
.cat{display:inline-flex;align-items:center;gap:9px;font-size:.74rem;letter-spacing:.24em;text-transform:uppercase;color:var(--cyan);margin-bottom:20px}
.cat::before{content:"";width:26px;height:1px;background:var(--cyan)}
h1{font-family:var(--serif);font-weight:500;font-size:clamp(2rem,5.4vw,3.1rem);line-height:1.12;letter-spacing:-.015em}
.dek{color:var(--mist);font-size:1.14rem;font-weight:300;margin-top:20px;line-height:1.6}
.meta{margin-top:24px;font-size:.83rem;color:var(--dim);letter-spacing:.05em}
article{padding:44px 0 10px;font-size:1.06rem;color:#cfdcec;font-weight:300}
article h2{font-family:var(--serif);font-weight:500;font-size:1.62rem;color:var(--ice);margin:44px 0 16px;line-height:1.25;letter-spacing:-.01em}
article p{margin-bottom:20px}
article ul{margin:0 0 24px 0;list-style:none}
article li{position:relative;padding-left:26px;margin-bottom:11px}
article li::before{content:"";position:absolute;left:0;top:.72em;width:7px;height:7px;border-radius:50%;background:var(--cyan);opacity:.8}
.call{border-left:2px solid var(--gold);background:linear-gradient(90deg,rgba(232,192,122,.07),transparent);padding:22px 26px;border-radius:0 14px 14px 0;margin:30px 0;color:var(--ice)}
.call b{display:block;font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:var(--gold);margin-bottom:8px;font-weight:600}
blockquote{font-family:var(--serif);font-size:1.5rem;font-weight:500;font-style:italic;color:var(--gold);line-height:1.4;text-align:center;margin:44px 0;padding:0 20px}
.faq{margin-top:54px;border-top:1px solid var(--line);padding-top:40px}
.faq h2{margin-top:0}
details{border:1px solid var(--line);border-radius:14px;margin-bottom:11px;background:var(--panel);overflow:hidden}
details summary{cursor:pointer;padding:19px 22px;font-weight:600;font-size:1rem;color:var(--ice);list-style:none;display:flex;justify-content:space-between;gap:14px;font-family:var(--sans)}
details summary::-webkit-details-marker{display:none}
details summary::after{content:"+";color:var(--cyan);font-size:1.4rem;line-height:1;transition:.25s}
details[open] summary::after{transform:rotate(45deg)}
details p{padding:0 22px 20px;color:var(--mist);margin:0;font-size:.98rem}
.cta{margin:60px 0;padding:44px 34px;border-radius:22px;border:1px solid var(--line2);background:linear-gradient(160deg,var(--panel),var(--deep));text-align:center}
.cta h3{font-family:var(--serif);font-weight:500;font-size:1.75rem;margin-bottom:10px}
.cta p{color:var(--mist);font-weight:300;margin-bottom:24px;font-size:1rem}
.rel{border-top:1px solid var(--line);padding:44px 0 0;margin-top:20px}
.rel h3{font-size:.76rem;letter-spacing:.24em;text-transform:uppercase;color:var(--dim);margin-bottom:20px}
.rel-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:700px){.rel-grid{grid-template-columns:1fr}}
.rcard{border:1px solid var(--line);border-radius:16px;padding:22px;background:rgba(14,22,38,.5);transition:.3s var(--ease)}
.rcard:hover{border-color:var(--cyan);transform:translateY(-3px)}
.rcard span{font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--cyan)}
.rcard b{display:block;font-family:var(--serif);font-weight:500;font-size:1.1rem;margin-top:8px;line-height:1.3;color:var(--ice)}
/* index */
.hero-l{padding:70px 0 50px;text-align:center;border-bottom:1px solid var(--line)}
.hero-l h1{font-size:clamp(2.2rem,6vw,3.6rem)}
.hero-l h1 em{font-style:italic;color:var(--gold)}
.hero-l p{color:var(--mist);font-weight:300;font-size:1.1rem;max-width:560px;margin:20px auto 0}
.filters{display:flex;gap:9px;flex-wrap:wrap;justify-content:center;padding:34px 0 8px}
.filters button{padding:9px 19px;border-radius:99px;border:1px solid var(--line2);background:transparent;color:var(--mist);font:600 .84rem var(--sans);cursor:pointer;transition:.25s}
.filters button.on{background:rgba(94,234,212,.1);border-color:var(--cyan);color:var(--cyan)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:18px;padding:26px 0 70px}
.acard{border:1px solid var(--line);border-radius:20px;padding:30px;background:rgba(14,22,38,.5);transition:.35s var(--ease);display:flex;flex-direction:column;position:relative;overflow:hidden}
.acard::before{content:"";position:absolute;inset:0;background:radial-gradient(400px 180px at 70% 0%,rgba(94,234,212,.08),transparent 65%);opacity:0;transition:.35s}
.acard:hover{transform:translateY(-6px);border-color:var(--line2);box-shadow:0 26px 60px rgba(0,0,0,.42)}
.acard:hover::before{opacity:1}
.acard .c{font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;color:var(--cyan)}
.acard h2{font-family:var(--serif);font-weight:500;font-size:1.33rem;line-height:1.26;margin:12px 0 10px;color:var(--ice)}
.acard p{color:var(--mist);font-size:.94rem;font-weight:300;flex:1;line-height:1.6}
.acard .r{margin-top:18px;font-size:.78rem;color:var(--dim);letter-spacing:.06em}
footer{border-top:1px solid var(--line);background:var(--deep);padding:48px 0 30px;margin-top:40px}
.f-in{max-width:1100px;margin:0 auto;padding:0 24px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:24px;color:var(--dim);font-size:.88rem}
.f-in a:hover{color:var(--cyan)}
.f-in b{color:var(--ice);display:block;margin-bottom:8px;font-size:.95rem}
.fab{position:fixed;right:22px;bottom:22px;z-index:60;width:58px;height:58px;border-radius:50%;background:var(--wa);display:grid;place-items:center;color:#03240f;box-shadow:0 12px 32px rgba(37,211,102,.42);transition:.25s}
.fab:hover{transform:scale(1.09)}
@media(max-width:640px){
  .hide-s{display:none}
  .nav-r{gap:14px}
  .nav-r a{font-size:.84rem}
  .nav-r .btn{padding:9px 14px;font-size:.8rem}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

const FAVICON = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='12' cy='20' r='8' fill='none' stroke='%235eead4' stroke-width='3.5'/%3E%3Ccircle cx='28' cy='20' r='8' fill='none' stroke='%23e8c07a' stroke-width='3.5'/%3E%3C/svg%3E"/><link rel="icon" type="image/png" href="/favicon.png"/><link rel="apple-touch-icon" href="/apple-touch-icon.png"/>`;

const LOGO = `<svg width="28" height="28" viewBox="0 0 40 40" fill="none"><circle cx="12" cy="20" r="8" stroke="#5eead4" stroke-width="2.3"/><circle cx="28" cy="20" r="8" stroke="#e8c07a" stroke-width="2.3"/><path d="M20.3 20h-.6" stroke="#eaf2ff" stroke-width="2.3"/></svg>`;
const WAICON = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.06L2 22l5.06-1.33A10 10 0 1 0 12 2z"/></svg>`;

const head = (title, desc, canonical, extraLd, ogType = 'article') => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${title}</title>
<meta name="description" content="${desc}"/>
<link rel="canonical" href="${canonical}"/>
<meta name="theme-color" content="#05070d"/>
<meta property="og:title" content="${title}"/>
<meta property="og:description" content="${desc}"/>
<meta property="og:url" content="${canonical}"/>
<meta property="og:type" content="${ogType}"/>
<meta property="og:site_name" content="City Opticals"/>
<meta property="og:locale" content="en_IN"/>
<meta property="og:image" content="https://cityopticals.github.io/og-cover.png"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="City Opticals — Optician in Kalaburagi"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${title}"/>
<meta name="twitter:description" content="${desc}"/>
<meta name="twitter:image" content="https://cityopticals.github.io/og-cover.png"/>
${FAVICON}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css"/>
${extraLd || ''}
</head>
<body>
<nav><div class="nav-in">
  <a href="/" class="logo">${LOGO} CITY OPTICALS</a>
  <div class="nav-r">
    <a href="/lenses.html" class="hide-s">Lens Explorer</a>
    <a href="/learn/">Learn</a>
    <a href="/#frames" class="hide-s">Frame Finder</a>
    <a href="/#visit" class="hide-s">Visit</a>
    <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">${WAICON} Book Eye Test</a>
  </div>
</div></nav>`;

const foot = () => `
<footer><div class="f-in">
  <div><b>City Opticals</b>${ADDR}</div>
  <div><b>Reach us</b><a href="tel:+919449060045">${PHONE}</a> · <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a><br>Open 7 days · 10am – 10pm</div>
  <div><b>More</b><a href="/">Main site</a> · <a href="/lenses.html">Lens Explorer</a> · <a href="/insider.html">Insider Club</a> · <a href="/learn/">All articles</a> &middot; <a href="/privacy-policy.html">Privacy</a></div>
</div></footer>
<a class="fab" href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${WAICON}</a>
</body></html>`;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderBody(blocks) {
  return blocks.map(b => {
    if (b.k === 'h2') return `<h2>${b.t}</h2>`;
    if (b.k === 'p') return `<p>${b.t}</p>`;
    if (b.k === 'ul') return `<ul>${b.t.map(x => `<li>${x}</li>`).join('')}</ul>`;
    if (b.k === 'call') return `<div class="call">${b.l ? `<b>${b.l}</b>` : ''}${b.t}</div>`;
    if (b.k === 'quote') return `<blockquote>${b.t}</blockquote>`;
    return '';
  }).join('\n');
}

function articlePage(a, all) {
  const url = `${SITE}/learn/${a.slug}.html`;
  const related = all.filter(x => x.slug !== a.slug)
    .sort((x, y) => (x.cat === a.cat ? -1 : 1) - (y.cat === a.cat ? -1 : 1)).slice(0, 4);

  const ld = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article',
    headline: a.title, description: a.dek, mainEntityOfPage: url,
    image: 'https://cityopticals.github.io/og-cover.png',
    inLanguage: 'en-IN',
    author: { '@type': 'Organization', name: 'City Opticals', url: SITE + '/' },
    publisher: { '@type': 'Organization', name: 'City Opticals', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/favicon.png' } },
    articleSection: a.cat,
    isPartOf: { '@type': 'Blog', '@id': SITE + '/learn/#blog', name: 'City Opticals Learn' }
  })}<\/script>` + `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Learn', item: SITE + '/learn/' },
      { '@type': 'ListItem', position: 3, name: a.title, item: url }
    ]
  })}<\/script>` + (a.faq && a.faq.length ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: a.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  })}<\/script>` : '');

  const t = `${a.title} | City Opticals`;
  const seoTitle = t.length <= 60 ? t : a.title;
  return head(esc(seoTitle), esc(a.dek), url, ld) + `
<div class="wrap">
  <div class="crumb"><a href="/">Home</a> › <a href="/learn/">Learn</a> › ${a.cat}</div>
  <header class="post">
    <div class="cat">${a.cat}</div>
    <h1>${a.title}</h1>
    <p class="dek">${a.dek}</p>
    <div class="meta">${a.read} min read · City Opticals, Kalaburagi</div>
  </header>
  <article>
    ${renderBody(a.body)}
    ${a.faq && a.faq.length ? `<div class="faq"><h2>Common questions</h2>
      ${a.faq.map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}
    </div>` : ''}
    <div class="cta">
      <h3>Have a question about your eyes?</h3>
      <p>Message us on WhatsApp, or walk in any day between 10am and 10pm. Eye test is free with any pair of glasses.</p>
      <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">${WAICON} Book a free eye test</a>
    </div>
    <div class="rel">
      <h3>Keep reading</h3>
      <div class="rel-grid">
        ${related.map(r => `<a class="rcard" href="/learn/${r.slug}.html"><span>${r.cat}</span><b>${r.title}</b></a>`).join('')}
      </div>
    </div>
  </article>
</div>` + foot();
}

function indexPage(all) {
  const cats = [...new Set(all.map(a => a.cat))];
  const ld = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Blog', '@id': SITE + '/learn/#blog',
    name: 'City Opticals Learn',
    description: 'Plain-language guides to lenses, coatings, frames and eye care, from City Opticals in Kalaburagi.',
    url: `${SITE}/learn/`,
    inLanguage: 'en-IN',
    publisher: { '@type': 'Organization', name: 'City Opticals', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/favicon.png' } },
    blogPost: all.map(a => ({ '@type': 'BlogPosting', headline: a.title, description: a.dek, url: `${SITE}/learn/${a.slug}.html` }))
  })}<\/script>` + `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Learn', item: SITE + '/learn/' }
    ]
  })}<\/script>`;

  return head('Eye care & lens guides | City Opticals Kalaburagi',
    'Plain-language guides to lenses, coatings, frames, contact lenses and eye health, from City Opticals in Kalaburagi.',
    `${SITE}/learn/`, ld, 'website') + `
<div class="wrap wide">
  <div class="hero-l">
    <h1>The <em>Learn</em> library</h1>
    <p>Everything we explain across the counter, written down. No sales language, no scare tactics — including the parts that tell you not to spend money.</p>
  </div>
  <div class="filters" id="filters">
    <button class="on" data-c="all">All</button>
    ${cats.map(c => `<button data-c="${c}">${c}</button>`).join('')}
  </div>
  <div class="grid" id="grid">
    ${all.map(a => `<a class="acard" data-c="${a.cat}" href="/learn/${a.slug}.html">
      <span class="c">${a.cat}</span><h2>${a.title}</h2><p>${a.dek}</p><div class="r">${a.read} min read →</div></a>`).join('')}
  </div>
</div>
<script>
document.getElementById('filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  const c=b.dataset.c;
  document.querySelectorAll('#grid .acard').forEach(a=>{a.style.display=(c==='all'||a.dataset.c===c)?'flex':'none'})};
<\/script>` + foot();
}

/* ═══════════════ WRITE ═══════════════ */
const out = path.join(__dirname, 'learn');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(__dirname, 'style.css'), CSS.trim());
fs.writeFileSync(path.join(out, 'index.html'), indexPage(ARTICLES));
ARTICLES.forEach(a => fs.writeFileSync(path.join(out, a.slug + '.html'), articlePage(a, ARTICLES)));

/* sitemap + robots for SEO */
const urls = [`${SITE}/`, `${SITE}/insider.html`, `${SITE}/lenses.html`, `${SITE}/owners-guide.html`, `${SITE}/learn/`, ...ARTICLES.map(a => `${SITE}/learn/${a.slug}.html`)];
const LASTMOD = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod></url>`).join('\n') + `\n</urlset>`);
fs.writeFileSync(path.join(__dirname, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`✓ ${ARTICLES.length} articles + index written to /learn`);
console.log(`✓ style.css, sitemap.xml (${urls.length} urls), robots.txt`);
