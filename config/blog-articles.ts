export type ArticleSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  readTime: string;
  relatedHref: string;
  relatedLabel: string;
  intro: string[];
  sections: ArticleSection[];
  skills: string[];
  benefits: string[];
  comparisonFocus: string;
};

export const nearbyPrograms = [
  { name: "Luna Art Studio", location: "Warren", focus: "Small-group drawing, painting, mixed media, sewing, digital art, private lessons, and teen development", bestFor: "Families seeking a broad studio pathway with individualized guidance", url: "https://lunaart.studio/art-classes" },
  { name: "Earth, Paint and Fire", location: "Warren", focus: "Ceramic painting, clay projects, mosaics, camps, and studio crafts", bestFor: "Children especially interested in ceramics and project-based making", url: "https://earthpaintfire.com/classes/" },
  { name: "Watchung Arts Center", location: "Watchung", focus: "Seasonal children's drawing, painting, teen classes, camps, exhibitions, and community arts", bestFor: "Families who value a nonprofit community arts setting", url: "https://watchungarts.org/" },
  { name: "Hillside Art Studio", location: "Watchung", focus: "Drawing, painting, illustration, comics, crafts, and mixed media for ages 4+", bestFor: "Students seeking a family-style studio with varied media", url: "https://www.hillsideartstudio.com/about" },
  { name: "Farmstead Arts", location: "Basking Ridge", focus: "Rotating classes, workshops, exhibitions, and community arts programming", bestFor: "Families looking for workshop variety in a historic arts setting", url: "https://farmsteadarts.org/" },
] as const;

export const blogArticles: BlogArticle[] = [
  {
    slug: "choose-right-art-class-for-your-child",
    title: "How to Choose the Right Art Class for Your Child",
    description: "A practical guide for choosing a kids art class by age, interests, learning style, skill level, teaching approach, and long-term goals.",
    eyebrow: "Parent guide",
    image: "/images/blog/choose-art-class-cover.jpg",
    imageAlt: "Illustrated progression from children's mark-making to drawing, painting, mixed media, digital art, and a teen portfolio",
    readTime: "7 min read",
    relatedHref: "/kids-art-classes",
    relatedLabel: "Explore kids art classes",
    intro: [
      "The best art class is not simply the one with the most impressive finished projects. It is the class that matches a child’s developmental stage, interests, temperament, and readiness for instruction. A four-year-old who learns through sensory exploration needs a different studio experience from a fourteen-year-old building observational skills or preparing a portfolio.",
      "Parents in Warren, Watchung, Basking Ridge, and Bernards Township can use five practical criteria: age fit, teaching balance, medium, class size, and the kind of growth the program supports. The goal is to find a place where technique and imagination reinforce each other.",
    ],
    sections: [
      { heading: "Start with developmental readiness", paragraphs: ["Young children benefit from short demonstrations, large movements, safe materials, and projects with more than one correct outcome. Elementary students can sustain longer sequences and begin learning proportion, color relationships, and material control. Teens are ready for critique, independent planning, sustained projects, and portfolio decisions."], bullets: ["Ages 4–6: exploration, motor control, color, shape, and confidence", "Ages 7–12: foundations, varied media, observation, and project completion", "Ages 13–18: technique, personal voice, critique, and portfolio development"] },
      { heading: "Look for teaching that balances structure and choice", paragraphs: ["A fully copied teacher sample can look polished but may hide how little decision-making the student practiced. Completely unstructured activity can be enjoyable but may not build transferable skills. Strong instruction demonstrates a technique, defines a meaningful problem, and leaves room for the student to choose subject, composition, color, or narrative."], bullets: ["Ask how instructors adapt one project for different levels", "Look for visible teaching of vocabulary and technique", "Check whether students can explain their artistic choices"] },
      { heading: "Choose a medium that matches motivation", paragraphs: ["Drawing is the foundation for observation and planning. Painting develops color judgment, brush control, and layering. Sewing builds construction logic, patience, and fine-motor precision. Digital art teaches layers, revision, and visual communication. Mixed media is especially useful for children who think through texture and experimentation."], bullets: ["Choose drawing for a child who loves detail", "Choose painting for color and expressive mark-making", "Choose sewing or craft for hands-on builders", "Choose digital art for visual storytellers interested in technology"] },
    ],
    skills: ["Observation and visual analysis", "Material control", "Composition and planning", "Creative decision-making", "Reflection and art vocabulary"],
    benefits: ["Greater confidence without perfectionism", "Longer attention span on multi-step work", "A clearer path to the next appropriate class", "A portfolio that shows authentic growth over time"],
    comparisonFocus: "Compare the actual instructional focus—not only travel time or the appearance of sample projects. Visit or ask about class size, feedback, materials, and how placement decisions are made.",
  },
  {
    slug: "what-age-should-kids-start-art-classes",
    title: "What Age Should Kids Start Art Classes?",
    description: "Learn what children can gain from art classes at ages 4–6, 7–12, and 13–18, and how to recognize readiness for structured instruction.",
    eyebrow: "Child development",
    image: "/images/blog/art-class-starting-age-cover.jpg",
    imageAlt: "Hand-shaped flower sculpture demonstrating creative art and three-dimensional form",
    readTime: "6 min read",
    relatedHref: "/kids-art-classes",
    relatedLabel: "View age-appropriate kids programs",
    intro: ["Children can begin meaningful art learning before they can draw recognizable objects. Early art education is about more than producing a picture: it develops hand strength, visual attention, symbolic thinking, and the confidence to make choices.", "For many children, age four is an appropriate starting point for a small, age-aware studio class. Readiness still matters more than a birthday. A child should be able to separate from a caregiver for the class period, follow a short safety direction, and participate in a shared workspace."],
    sections: [
      { heading: "Ages 4–6: process before polish", paragraphs: ["Preschool and kindergarten artists learn through touching, arranging, mixing, and repeating. The instructor’s job is to introduce safe habits and a visual idea without controlling every result. Large paper, broad brushes, collage pieces, soft modeling materials, and simple printmaking support developing hands."], bullets: ["Name and compare colors, shapes, and textures", "Practice safe tool handling", "Strengthen grip, pressure control, and bilateral coordination", "Tell stories through images"] },
      { heading: "Ages 7–12: foundations become visible", paragraphs: ["Elementary-age students can connect demonstration to outcome. They are ready to study contour, overlap, value, color mixing, foreground and background, and basic construction. They also begin comparing their work to peers, so feedback should reward observation and revision rather than fixed ideas of talent."], bullets: ["Build drawings from simple forms", "Mix colors intentionally", "Plan a composition before starting", "Complete multi-session projects"] },
      { heading: "Ages 13–18: voice, rigor, and portfolio", paragraphs: ["Teen programs should move beyond isolated crafts. Students benefit from longer investigations, artist references, critique, and chances to revise. A portfolio is strongest when it shows curiosity, process, and technical range—not ten versions of the same polished image."], bullets: ["Work from direct observation", "Document sketches and iterations", "Discuss intention and context", "Select and sequence a coherent body of work"] },
    ],
    skills: ["Fine-motor control", "Visual memory", "Color and shape recognition", "Persistence", "Age-appropriate self-expression"],
    benefits: ["A healthy relationship with mistakes", "Stronger readiness for drawing and painting", "Confidence working independently", "A documented record of creative development"],
    comparisonFocus: "When comparing programs, confirm the actual age range and whether projects are adapted developmentally. A class labeled 'all ages' should still provide different expectations and support for a five-year-old and a twelve-year-old.",
  },
  {
    slug: "drawing-vs-painting-classes-for-kids",
    title: "Drawing vs. Painting Classes for Kids: Which Comes First?",
    description: "Compare drawing and painting classes for children, the skills each medium develops, and how both contribute to artistic growth.",
    eyebrow: "Media guide",
    image: "/images/blog/drawing-vs-painting-cover.jpg",
    imageAlt: "Art learning pathway with observational drawing, color study, painting, and portfolio work",
    readTime: "7 min read",
    relatedHref: "/drawing-classes",
    relatedLabel: "Explore drawing classes",
    intro: ["Drawing and painting are closely connected, but they ask students to solve different visual problems. Drawing emphasizes edges, proportion, value, and spatial relationships. Painting adds color temperature, paint consistency, brush pressure, layering, and drying time.", "A child does not need to 'master drawing' before touching paint. However, drawing skills make painting decisions easier because the student can organize shapes and values before managing color."],
    sections: [
      { heading: "What drawing teaches", paragraphs: ["Drawing slows vision down. Students learn that an eye is not an almond symbol and a cup is not a rectangle with a handle; both are relationships of angle, curve, proportion, light, and negative space. Graphite, charcoal, colored pencil, and ink each reveal different kinds of control."], bullets: ["Contour and edge awareness", "Proportion and measurement", "Light, shadow, and value structure", "Perspective and spatial construction"] },
      { heading: "What painting teaches", paragraphs: ["Painting asks students to think in masses rather than outlines. They compare warm and cool color, mix neutrals, control opacity, and decide when an edge should be sharp or soft. Watercolor rewards timing and transparency; acrylic allows faster layering; oil supports slow blending and subtle transitions."], bullets: ["Color mixing and temperature", "Brush shape and pressure", "Layering and surface control", "Expressive mark-making"] },
      { heading: "How to choose", paragraphs: ["Choose drawing when a child enjoys detail, characters, objects, or realistic observation. Choose painting when color and physical mark-making are the strongest motivators. For many students, the best program alternates both: sketch first, test values, create a color plan, then paint."], bullets: ["Beginners can start in either medium", "A combined class offers breadth", "A focused class offers faster technical depth", "Motivation is more important than a rigid sequence"] },
    ],
    skills: ["Proportion", "Value", "Color theory", "Brush control", "Compositional planning"],
    benefits: ["Stronger visual problem-solving", "More confident media choices", "Better preparation for advanced studio work", "A varied portfolio"],
    comparisonFocus: "Ask whether a program teaches foundations explicitly or primarily completes themed projects. Both can be valuable, but families should choose the model that matches the child's current goal.",
  },
  {
    slug: "benefits-of-art-classes-for-child-development",
    title: "How Art Classes Support Child Development",
    description: "A professional look at how studio art supports observation, motor skills, persistence, planning, communication, and aesthetic judgment.",
    eyebrow: "Learning and development",
    image: "/images/blog/art-development-benefits-cover.jpg",
    imageAlt: "Colorful handmade fabric fox dolls showing design, sewing, pattern, and construction skills",
    readTime: "7 min read",
    relatedHref: "/art-classes",
    relatedLabel: "Compare Luna art classes",
    intro: ["Art education is sometimes described as a break from academic learning. In a strong studio, it is a different form of rigorous learning. Students observe evidence, test materials, sequence actions, make predictions, revise decisions, and communicate meaning through visual form.", "The developmental value does not come from keeping children busy. It comes from well-designed problems that are challenging enough to require thought and open enough to permit ownership."],
    sections: [
      { heading: "Art develops executive function", paragraphs: ["A multi-step project requires a student to hold a goal in mind, organize tools, delay impulsive choices, monitor progress, and adjust when something changes. Sewing a form, building a collage, or layering a painting makes planning visible."], bullets: ["Working memory through sequences", "Flexible thinking when materials behave unexpectedly", "Inhibitory control through drying, measuring, and careful tool use"] },
      { heading: "Observation becomes a transferable habit", paragraphs: ["Drawing teaches children to compare rather than assume. Which angle is steeper? Where is the darkest value? How much space sits between two objects? This attention supports scientific observation, visual literacy, and careful reading of diagrams and information."], bullets: ["Notice relationships and patterns", "Separate what is seen from what is assumed", "Use evidence to revise an image"] },
      { heading: "Aesthetic judgment can be taught", paragraphs: ["Aesthetic ability is not merely taste. Students can learn to discuss balance, emphasis, rhythm, contrast, unity, material, and context. They become more able to explain why one visual decision communicates more effectively than another."], bullets: ["Use art vocabulary accurately", "Compare alternatives without declaring one universally correct", "Connect form, feeling, and meaning"] },
    ],
    skills: ["Planning and sequencing", "Fine-motor coordination", "Visual analysis", "Creative risk-taking", "Constructive critique"],
    benefits: ["Persistence through uncertainty", "Stronger communication", "Confidence based on earned skill", "Greater visual and cultural literacy"],
    comparisonFocus: "Look beyond the number of projects completed. A developmental program should be able to explain what students practice, how feedback is given, and how projects become more complex over time.",
  },
  {
    slug: "beginner-art-supplies-for-young-artists",
    title: "Beginner Art Supplies for Young Artists: A Studio Guide",
    description: "A practical guide to pencils, paper, paint, brushes, and mixed-media supplies that support real skill development without unnecessary expense.",
    eyebrow: "Studio materials",
    image: "/images/blog/beginner-art-supplies-cover.jpg",
    imageAlt: "Professional art studio table with drawing, watercolor, mixed media, and portfolio materials",
    readTime: "6 min read",
    relatedHref: "/kids-art-classes",
    relatedLabel: "See how materials are used in class",
    intro: ["Young artists do not need a large box of low-quality supplies. A smaller set of responsive materials teaches more because students can feel the difference between pressure levels, mixtures, edges, and surfaces.", "The right starter kit depends on age and goals. Safety, durability, and ease of control matter for younger children. Older students benefit from artist-grade tools selectively introduced with clear care instructions."],
    sections: [
      { heading: "Drawing essentials", paragraphs: ["Begin with an HB pencil for general drawing, a softer 2B or 4B pencil for value, a white vinyl eraser, and a kneaded eraser. Add a black fineliner only after students understand that permanent lines require planning. Heavy drawing paper tolerates erasing better than thin printer paper."], bullets: ["HB and 2B/4B graphite pencils", "White vinyl and kneaded erasers", "Acid-free sketchbook", "Heavy drawing paper"] },
      { heading: "Painting essentials", paragraphs: ["A limited palette teaches color mixing better than many premixed colors. For children, washable tempera or quality student acrylic can provide opacity and clear mixtures. Watercolor needs suitable paper; otherwise buckling and pilling make control unnecessarily difficult."], bullets: ["Primary colors plus white", "One round and one flat brush", "Watercolor or mixed-media paper", "Palette, water containers, and cloth"] },
      { heading: "Mixed media without clutter", paragraphs: ["Useful collage materials include colored paper, tissue, corrugated card, fabric remnants, yarn, and found textures. The educational value comes from comparing surface, stiffness, transparency, and joining methods—not from accumulating decorations."], bullets: ["Child-safe scissors", "Glue stick and PVA glue", "A small material sorting box", "Apron and table covering"] },
    ],
    skills: ["Tool care", "Pressure control", "Color mixing", "Surface selection", "Safe studio habits"],
    benefits: ["Less frustration from poor materials", "More intentional experimentation", "Lower cost through a focused kit", "Better continuity between home and studio practice"],
    comparisonFocus: "Ask whether core materials are included, whether families must buy a kit, and whether students learn to care for tools. Material access should support instruction rather than become the curriculum itself.",
  },
  {
    slug: "how-drawing-builds-observation-skills",
    title: "How Drawing Builds Observation Skills",
    description: "Learn how contour, negative space, proportion, value, and perspective train students to see accurately and think visually.",
    eyebrow: "Drawing foundations",
    image: "/images/blog/drawing-observation-skills-cover.jpg",
    imageAlt: "Detailed graphite lantern drawing demonstrating proportion, contour, value, and observation",
    readTime: "7 min read",
    relatedHref: "/drawing-classes",
    relatedLabel: "View drawing instruction",
    intro: ["Many beginning students draw a stored symbol: a familiar shorthand for an eye, tree, hand, or house. Observational drawing replaces the symbol with a sequence of comparisons. The student measures angle, length, alignment, shape, and value, then tests the drawing against the subject.", "This process is not mechanical copying. It develops visual intelligence—the ability to notice, organize, and communicate complex information."],
    sections: [
      { heading: "Contour and negative space", paragraphs: ["Contour study follows the direction and character of an edge. Negative-space study shifts attention to the shapes around an object. Together they help students stop naming the subject and start seeing its actual geometry."], bullets: ["Slow contour exercises", "Silhouette comparison", "Drawing spaces between objects", "Checking vertical and horizontal alignments"] },
      { heading: "Proportion and measurement", paragraphs: ["Artists use a pencil or other sighting tool to compare relative widths, heights, and angles. The goal is not a page of numbers; it is a disciplined habit of checking relationships before committing to detail."], bullets: ["Identify the largest enclosing shape", "Compare parts to a shared unit", "Use plumb lines and cross-contours", "Correct structure before shading"] },
      { heading: "Value reveals form", paragraphs: ["Light describes volume. Students group the subject into major light and dark families, locate the core shadow, and distinguish cast shadow from form shadow. Smooth blending is not the main goal; a clear value structure is."], bullets: ["Five-step value scales", "Squinting to simplify", "Edge control between value shapes", "Reflected light without over-lightening shadows"] },
    ],
    skills: ["Contour", "Negative space", "Comparative measurement", "Perspective", "Value structure"],
    benefits: ["More accurate drawing", "Patient attention", "Better visual memory", "Stronger preparation for painting and portfolio work"],
    comparisonFocus: "For serious drawing development, compare how much class time is spent working from observation, receiving individual correction, and revising structure—not only decorating a final image.",
  },
  {
    slug: "digital-art-vs-traditional-art-for-kids",
    title: "Digital Art vs. Traditional Art for Kids",
    description: "Compare digital and traditional art education, including drawing fundamentals, layers, revision, tactile learning, and healthy technology use.",
    eyebrow: "Digital art education",
    image: "/images/blog/digital-vs-traditional-cover.jpg",
    imageAlt: "Digital illustration project for a beginner-friendly children's digital art program",
    readTime: "7 min read",
    relatedHref: "/digital-art-classes",
    relatedLabel: "Explore digital art classes",
    intro: ["Digital art is not a shortcut around drawing, and traditional art is not automatically more authentic. Both are tools for visual thinking. The strongest education teaches transferable foundations—shape, value, color, composition, gesture, and storytelling—then shows how each medium changes the workflow.", "For children ages nine and up, a structured digital program can turn passive screen time into deliberate creative practice. It works best when paired with drawing from observation and experience with physical materials."],
    sections: [
      { heading: "What digital tools teach", paragraphs: ["Layers separate line, color, lighting, and adjustments. Undo encourages experimentation, but students must learn not to erase every imperfect decision. Selection, transform, masking, and brush settings introduce efficient revision and production habits."], bullets: ["Layer organization and naming", "Non-destructive revision", "Brush and opacity control", "Export size, format, and presentation"] },
      { heading: "What physical materials teach", paragraphs: ["Graphite, paint, fabric, and clay provide resistance, scale, texture, and consequence. A brush loaded with water behaves differently from a stylus. These experiences develop touch, material judgment, and the ability to plan before acting."], bullets: ["Pressure and tactile feedback", "Physical color mixing", "Surface preparation", "Care of real tools and materials"] },
      { heading: "A balanced pathway", paragraphs: ["Students can sketch on paper, photograph the sketch, refine it digitally, print it, and add physical media. This hybrid process makes the relationship between tools visible and prevents software tricks from replacing visual understanding."], bullets: ["Begin with thumbnails", "Use references ethically", "Build value before effects", "Keep a process archive"] },
    ],
    skills: ["Digital drawing", "Layers and masking", "Color and lighting", "File organization", "Traditional-to-digital workflow"],
    benefits: ["Purposeful technology use", "Confidence revising work", "Preparation for illustration and design", "A broader portfolio"],
    comparisonFocus: "When comparing digital programs, ask whether students learn art foundations and original ideation—not only software buttons or traced templates. Also confirm device requirements and whether equipment is provided.",
  },
  {
    slug: "what-kids-learn-in-sewing-classes",
    title: "What Kids Learn in Sewing Classes",
    description: "Explore how sewing teaches design, measurement, construction, fine-motor control, patience, and creative problem-solving for children ages 6+.",
    eyebrow: "Textile arts",
    image: "/images/blog/sewing-skills-cover.jpg",
    imageAlt: "Two colorful handmade fabric fox dolls created through sewing and textile design",
    readTime: "6 min read",
    relatedHref: "/sewing-classes",
    relatedLabel: "Explore kids sewing classes",
    intro: ["Sewing is both an art medium and a practical construction system. A child moves from a flat drawing to a pattern, from a pattern to cut fabric, and from separate pieces to a three-dimensional object. Every stage requires prediction and precision.", "Beginner sewing classes for children ages six and up should introduce tools gradually. Hand stitching establishes rhythm and control before machine work adds speed and more complex construction."],
    sections: [
      { heading: "From idea to pattern", paragraphs: ["Students begin by identifying purpose, shape, size, and seam allowance. Even a simple pouch or soft sculpture requires a plan for how pieces meet, turn, close, and hold their form."], bullets: ["Thumbnail and color planning", "Simple pattern reading", "Measuring and marking", "Understanding inside, outside, and seam allowance"] },
      { heading: "Technical foundations", paragraphs: ["Running stitch, backstitch, whip stitch, knotting, threading, pinning, and safe cutting form a foundation. Machine instruction should include posture, speed control, presser-foot awareness, and what to do when a seam goes wrong."], bullets: ["Safe needle and scissor habits", "Consistent stitch length", "Straight and curved seams", "Finishing and repair"] },
      { heading: "Textile design and aesthetics", paragraphs: ["Fabric introduces pattern, scale, grain, texture, drape, and color interaction. Students learn that a design choice affects both appearance and function. A beautiful fabric may be too stiff for one project and ideal for another."], bullets: ["Coordinating color and pattern", "Choosing fabric for function", "Adding appliqué or embroidery", "Evaluating durability and finish"] },
    ],
    skills: ["Pattern planning", "Measurement", "Hand and introductory machine sewing", "Textile design", "Construction and finishing"],
    benefits: ["Fine-motor precision", "Patience with multi-step work", "Practical repair confidence", "Pride in a functional handmade object"],
    comparisonFocus: "Compare age requirements, tool safety, project complexity, and whether the class teaches transferable construction skills. A finished craft is most valuable when the child understands how it was made.",
  },
  {
    slug: "plan-creative-art-birthday-party",
    title: "How to Plan a Creative Art Birthday Party",
    description: "Plan an art birthday party with the right project, timing, group size, materials, setup, and take-home experience for ages 5–16.",
    eyebrow: "Celebration guide",
    image: "/images/blog/art-birthday-party-cover.jpg",
    imageAlt: "Hand-embroidered textile bag showing a polished creative party project",
    readTime: "6 min read",
    relatedHref: "/art-birthday-parties",
    relatedLabel: "View creative birthday party options",
    intro: ["A successful art birthday party gives children enough structure to finish something they value and enough choice to make it personal. The project must fit the age range, time, group size, drying requirements, and attention span—not simply look impressive in a sample photo.", "For ages five through sixteen, the same theme can work at different levels if the instructor adjusts tool use, number of steps, and opportunities for design."],
    sections: [
      { heading: "Choose a project with a clear finish", paragraphs: ["Wearable art, textile accessories, jewelry, decorated mugs, and small functional objects work well because guests understand the goal and can take the result home. Avoid projects with long drying or firing times unless pickup logistics are clear."], bullets: ["One main project rather than many rushed crafts", "Three to five meaningful design choices", "A finished object that travels safely", "A backup step for early finishers"] },
      { heading: "Plan the two-hour rhythm", paragraphs: ["A good flow includes arrival and examples, a short demonstration, the main making period, a break, finishing details, and a group reveal. Food and cake should be separated from active art materials."], bullets: ["10–15 minutes: welcome and demonstration", "60–75 minutes: guided making", "15–20 minutes: break or food", "15 minutes: finishing, photos, and cleanup"] },
      { heading: "Ask practical questions before booking", paragraphs: ["Confirm the guest limit, additional-child price, included materials, setup and cleanup, accessibility, cancellation terms, and whether the host travels. Share allergies and any support needs in advance."], bullets: ["Studio or on-site location", "Age range and group size", "What families must provide", "How completed projects are packaged"] },
    ],
    skills: ["Creative planning", "Material exploration", "Following a demonstration", "Personal design", "Sharing and presenting work"],
    benefits: ["An active, screen-light celebration", "A meaningful take-home object", "A shared creative memory", "Less disposable party entertainment"],
    comparisonFocus: "Compare party providers by project quality, teaching, materials, guest capacity, and logistics. Ceramic studios, community arts centers, and mixed-media studios offer different experiences rather than directly interchangeable packages.",
  },
  {
    slug: "teen-art-portfolio-college-admissions",
    title: "Teen Art Portfolio Preparation for College Admissions",
    description: "A professional guide to building a teen art portfolio with observational work, experimentation, process, personal inquiry, curation, and presentation.",
    eyebrow: "Teen portfolio",
    image: "/images/blog/teen-portfolio-cover.jpg",
    imageAlt: "Progression from foundational drawing and painting to a curated teen art portfolio",
    readTime: "8 min read",
    relatedHref: "/teen-art-programs",
    relatedLabel: "Explore teen art programs",
    intro: ["A college art portfolio is not a stack of the student’s prettiest pictures. It is evidence of how the student observes, investigates, experiments, makes decisions, and develops ideas over time. Admissions reviewers look for technical readiness, but technique alone cannot replace curiosity and personal direction.", "Requirements differ by institution and program, so students must follow each school’s current instructions. A strong studio process begins well before senior-year deadlines and preserves sketches, studies, failures, revisions, and finished work."],
    sections: [
      { heading: "Build breadth without becoming random", paragraphs: ["Breadth can include observational drawing, color work, three-dimensional construction, digital media, textiles, photography, or design. The portfolio should still feel connected by recurring questions, visual interests, or ways of working."], bullets: ["Direct observation rather than only photographs", "More than one scale and medium", "Evidence of both control and experimentation", "Work made inside and outside assignments"] },
      { heading: "Develop a sustained inquiry", paragraphs: ["A sustained investigation starts with a question that can generate multiple outcomes: memory and place, identity and clothing, natural systems, family archives, movement, or the design of everyday objects. Each work should advance the inquiry rather than repeat a formula."], bullets: ["Collect primary references", "Make thumbnails and material tests", "Record decisions and critique notes", "Revise composition and presentation"] },
      { heading: "Curate and document professionally", paragraphs: ["Selection is an editing skill. Students should remove redundant pieces, order work intentionally, and photograph it with even light, square edges, accurate color, and no distracting background. Captions should identify medium, dimensions, date, and a concise idea when requested."], bullets: ["Match every institution's file rules", "Photograph three-dimensional work from multiple views", "Avoid excessive digital filters", "Leave time for technical upload problems"] },
      { heading: "Aesthetic growth beyond admissions", paragraphs: ["Portfolio study also develops aesthetic judgment: the ability to connect material, form, context, and intention. This matters in fine art, architecture, animation, fashion, design, and any field where visual decisions must be explained and defended."], bullets: ["Give and receive specific critique", "Reference artists thoughtfully", "Distinguish influence from imitation", "Write clearly about process"] },
    ],
    skills: ["Observational drawing", "Concept development", "Media experimentation", "Critique and revision", "Curation and documentation"],
    benefits: ["A more coherent admissions portfolio", "Stronger artistic voice", "Confidence discussing work", "Preparation for college-level studio practice"],
    comparisonFocus: "For portfolio preparation, ask whether instruction includes individualized critique, sustained projects, documentation, and application-specific review. A general art class may build skill but not provide the same curation process.",
  },
];

export function getBlogArticle(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}
