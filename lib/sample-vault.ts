import type { Vault } from "./model"

type Spec = {
  id: string
  title: string
  folder: string
  content: string
}

export const SAMPLE_HOME_TITLE = "Workshop map"

const SPECS: Spec[] = [
  {
    id: "karta",
    title: SAMPLE_HOME_TITLE,
    folder: "",
    content: `
# Workshop map

Four doors into one vault. I don't split a life across different programs: the garden, the reading, and the jobs point at each other.

- How I write: [[Note method]] and [[Knowledge graph]]
- What grows: [[Forest garden]]
- What I read: [[Bookshelf]]
- The season: [[South wall bed]]

[[Masha]] keeps the compost and the talk with the neighbors. [[Igor]] watches the apple tree and the watering. Anything that is not a note yet sits in [[Open questions]].

#map
`,
  },
  {
    id: "metod",
    title: "Note method",
    folder: "Methods",
    content: `
# Note method

A note is worth writing if I can find it in six months. So I write short pieces and add the link immediately, instead of dropping a diary into one long file.

The base is [[Zettelkasten]]: one idea, in my own words, with a link outward. [[Maps of content]] are the doors into topics. [[Atomic notes]] stop one paragraph from dragging three conversations with it. [[Permanent notes]] stay. Diary drafts do not.

The book this started from: [[How to Take Smart Notes]] [[Sönke Ahrens]]. I look at [[Knowledge graph]] when I want the links as a whole.

#method
`,
  },
  {
    id: "zettel",
    title: "Zettelkasten",
    folder: "Methods",
    content: `
# Zettelkasten

A box of cards, except the card knows who it is talking to. The number used to be the address. Now the address is the title, and the link is written as [[Atomic notes]].

The rule I took from [[Sönke Ahrens]]: don't copy the source. Write why the next note needs this idea. That is why [[Permanent notes]] stay short. [[Note method]] is the same box, in the garden and in projects, not only in reading.

[[How to Take Smart Notes]] is still the manual for the days I start writing sheets again.

#method
`,
  },
  {
    id: "moc",
    title: "Maps of content",
    folder: "Methods",
    content: `
# Maps of content

A map does not replace the notes. It says which door to use.

[[Workshop map]] is the door into the whole vault. Each topic has its own after that: [[Forest garden]], [[Bookshelf]], [[South wall bed]]. If a map grows to two screens, split the topic. Don't pack the list tighter.

[[Note method]] keeps maps rare. A map that links to everything orients you to nothing.

#method
`,
  },
  {
    id: "atom",
    title: "Atomic notes",
    folder: "Methods",
    content: `
# Atomic notes

One note is one claim worth arguing, or one observation you can quote whole.

If the text grows an "and also" and a "separately", that is already two notes. I cut, leave a link, and don't fear a short file. [[Permanent notes]] live that way. [[Backlinks]] later show that the short one was needed in three places.

In a [[Zettelkasten]], a long extract from a book is raw material, not a card.

#method
`,
  },
  {
    id: "backlinks",
    title: "Backlinks",
    folder: "Methods",
    content: `
# Backlinks

A forward link is a promise. A backlink is proof that someone took the promise.

When I write about [[Atomic notes]], I don't have to remember every place the idea already showed up. The incoming list does that. If nothing comes in and nothing goes out, the note is an orphan: either it is early, or it is not needed.

[[Knowledge graph]] shows the same thing as a picture. [[Note method]] without backlinks turns into a folder of files.

#method
`,
  },
  {
    id: "permanent",
    title: "Permanent notes",
    folder: "Methods",
    content: `
# Permanent notes

A permanent note is written as if another person will read it: no "today", no "as I said above".

A season draft can mention the weather. A permanent note takes from it only what will still be true in October. So [[Season journal]] feeds [[Zettelkasten]], and stays a journal.

[[Atomic notes]] are the shape. Permanence is the tone.

#method
`,
  },
  {
    id: "graph",
    title: "Knowledge graph",
    folder: "Methods",
    content: `
# Knowledge graph

The graph is not decoration. A node grows when more conversations pass through it. A cluster is a topic that holds together. A bridge is a note that two topics would drift apart without. A dot off to the side is either a future idea or junk.

I check the vault like this: open the whole graph, then the neighborhood of [[Workshop map]], then the neighborhood of one note I am unsure about. [[Backlinks]] are read as a list. The graph is read as a shape.

[[Orphans and ghosts]] are two holes you can see in the drawing at once. [[Note method]] without that view sinks back into a file list.

#method
`,
  },
  {
    id: "orphans",
    title: "Orphans and ghosts",
    folder: "Methods",
    content: `
# Orphans and ghosts

An orphan links to nobody, and nobody links to it. Sometimes that is a fresh idea. More often it is a note I forgot to weave in.

A ghost is a link to a title that does not exist yet. An honest hole: I already know the idea is needed, and I have not written it. The ghosts in this vault: [[Mycorrhiza]], [[Earthworms]], [[Deep work]].

[[Knowledge graph]] draws a ghost as an empty circle. While the circle is empty, the question is open.

#method
`,
  },
  {
    id: "open",
    title: "Open questions",
    folder: "Methods",
    content: `
# Open questions

This is where things land that already affect the work and are not their own notes yet.

- How the fungi in the soil feed the apple tree: [[Mycorrhiza]]. For now that is a hole next to [[Soil]].
- Who actually turns the compost if I don't: [[Earthworms]].
- Where attention goes after lunch: [[Deep work]]. That is already an argument with [[Attention]].
- Whether I will close the season before the cold: [[South wall bed]].

A question leaves this note on the day it gets its own text.

#method
`,
  },
  {
    id: "forest",
    title: "Forest garden",
    folder: "Garden",
    content: `
# Forest garden

Not beds in a row. Several layers: the apple tree on top, currant under it, mint and mulch at the ground. The point is that the soil does not stay bare, and I don't haul water for nothing.

What holds it up:
- [[Apple tree]], the frame and the shade
- [[Currant]], the layer below
- [[Mint]], what is willing to live in partial shade
- [[Shade and light]], where planting is even possible
- [[Soil]], [[Compost]], [[Crop rotation]]

This season I test the scheme on one strip: [[South wall bed]]. The book cousin of the idea is [[The unfussy garden]].

#garden
`,
  },
  {
    id: "soil",
    title: "Soil",
    folder: "Garden",
    content: `
# Soil

The soil here is clay. In spring it holds water. In July it is stone. I stopped digging every year. Instead I feed from the top: [[Compost]] and [[Mulch]].

I still lack two notes, and without them the talk about soil has holes. Which fungi befriend the roots: [[Mycorrhiza]]. Who mixes the layer if I stay out of it with a spade: [[Earthworms]].

[[Forest garden]] stands on this layer, and [[Crop rotation]] decides who gets fed next.

#soil
`,
  },
  {
    id: "compost",
    title: "Compost",
    folder: "Garden",
    content: `
# Compost

A pile behind the shed. Green, dry, and no more than I am willing to turn once a week. [[Masha]] brings coffee grounds from the library kitchen and watches that the neighbors don't throw bread in.

Finished compost goes into [[Soil]] under the mulch, not into a deep hole. What went in, and when, I write in [[Season journal]]. Otherwise a month later I am sure I turned it, though I never went near it.

[[The unfussy garden]] says the same thing in other words: feed the soil, not the picture of the bed. [[Mulch]] covers what the compost started.

#soil
`,
  },
  {
    id: "mulch",
    title: "Mulch",
    folder: "Garden",
    content: `
# Mulch

Cut grass, cardboard, last year's leaves. A thick layer, kept off the trunk.

What I actually want from it is not a tidy look. I want [[Watering]] that has not evaporated by lunch, and [[Soil]] that has not baked. Under [[Shade and light]] mulch behaves differently. In full shade it shelters slugs. On the south side it simply saves the roots.

[[Compost]] goes under the mulch, not instead of it.

#soil
`,
  },
  {
    id: "apple",
    title: "Apple tree",
    folder: "Garden",
    content: `
# Apple tree

Old and crooked. The south side gives decent fruit. The north side gives leaves and shade. [[Igor]] prunes it in March and argues every year that I leave too many water sprouts.

It sets [[Shade and light]] for the whole strip and stands at the edge of [[South wall bed]]. It drinks with the rest of the [[Watering]]. I don't spoil it on its own. In the [[Forest garden]] scheme this is the top layer: under it you cannot plant what wants a full day of sun.

#garden
`,
  },
  {
    id: "currant",
    title: "Currant",
    folder: "Garden",
    content: `
# Currant

Three bushes along the path. The black one yields more. The red one tastes more honest. They get light until noon. After that the apple tree's shade covers them, and that seems to be for the better.

[[Mint]] keeps pushing in beside them. I leave it as living mulch until it climbs into the center of the bush. Water comes from the shared [[Watering]]. The variety and the year I planted them are in [[Seed list]], so I don't buy a fourth bush of the same kind.

[[Forest garden]] without this middle layer would be a tree over bare ground.

#garden
`,
  },
  {
    id: "mint",
    title: "Mint",
    folder: "Garden",
    content: `
# Mint

Mint is not a plant. It is a policy. Let it in, and it negotiates with every free patch.

I need it in two roles. In the garden it covers the ground by [[Currant]], where [[Shade and light]] is no longer for tomatoes. On [[Neighbors' course]] it is the clearest example: a plant that feeds tea and smothers its neighbors in the bed. Plant it where the takeover is the plan, not an accident.

#garden
`,
  },
  {
    id: "rotation",
    title: "Crop rotation",
    folder: "Garden",
    content: `
# Crop rotation

On a small strip, "crop rotation" sounds grand. In practice it is three rules.

Don't plant nightshades on the same patch two years running. After greedy crops, plant what feeds [[Soil]], not only the basket. Greens that finish quickly are not neutral. They eat too.

[[Seed list]] for this year was written with last year in view. [[South wall bed]] is short, so a mistake shows at once. The overall scheme is in [[Forest garden]], but the perennials there barely need rotation.

#garden
`,
  },
  {
    id: "water",
    title: "Watering",
    folder: "Garden",
    content: `
# Watering

I water rarely and for a long time. Frequent light water grows roots at the surface, and in July the surface is dead.

[[Mulch]] does half the job. [[Apple tree]] and [[Currant]] drink from one barrel, in the morning, before [[Igor]] takes the hose. I stopped watering leaves in the middle of the day after one hot June.

A separate argument is [[Night watering]]: slugs against evaporation. I have not picked a side, so it has its own note instead of a paragraph buried here.

#water
`,
  },
  {
    id: "light",
    title: "Shade and light",
    folder: "Garden",
    content: `
# Shade and light

The plot is small, and light on it matters more than the variety. Until noon the whole [[South wall bed]] is open. After two o'clock [[Apple tree]] splits the strip into a bright edge and a gray middle.

[[Mint]] and [[Currant]] live in the middle. On the bright edge, whatever has to finish its fruit. [[Mulch]] is thicker in the sun than in the shade: there it saves water, here it stays damp underneath.

[[Forest garden]] is about this map. Plant "as it says on the packet" and the packet loses to the fence.

#garden
`,
  },
  {
    id: "night",
    title: "Night watering",
    folder: "Garden",
    content: `
# Night watering

In the evening, water does not burn on the leaves. By morning the path shines, and the slugs have an invitation.

For now I keep the compromise from [[Watering]]: pour under the mulch at the root, not on the leaf and not along the whole path. If summer is dry again at noon, I will come back to this choice, not to the habit of "a little from the can, when I remember".

#water
`,
  },
  {
    id: "rain",
    title: "Smell of rain",
    folder: "Garden",
    content: `
# Smell of rain

After the first May storm, clay smells different from the sand by the river. I want to remember the smell itself, not a conclusion.

This note is attached to nothing on purpose. If a month from now nobody needs it, I will delete it, not sew it into the scheme by force.

#observation
`,
  },
  {
    id: "shelf",
    title: "Bookshelf",
    folder: "Reading",
    content: `
# Bookshelf

The shelf keeps only what has already entered a conversation with other notes. The rest can live in the library and not take space here.

The shelf is short right now:
- [[Four Thousand Weeks]], about time that does not increase
- [[The unfussy garden]], about a garden you don't have to defeat
- [[How to Take Smart Notes]], about how this shelf is built
- [[Attention]], my own extract, not someone else's book

People in the margins: [[Oliver Burkeman]] and [[Sönke Ahrens]]. I often take the physical books from [[Neighborhood library]] instead of buying them.

#reading
`,
  },
  {
    id: "weeks",
    title: "Four Thousand Weeks",
    folder: "Reading",
    content: `
# Four Thousand Weeks

[[Oliver Burkeman]] counts a life in weeks, not goals. Four thousand is generous, if you are lucky. From that arithmetic I got [[Finite time]]: a to-do list is never finished, and that is not a flaw of character.

The book meets [[Attention]] harder than it meets time management. The question is not how to get more done. It is what you will consciously let not happen.

It sits on [[Bookshelf]] next to the garden books for a reason. A season is short too.

#reading #attention
`,
  },
  {
    id: "lazy",
    title: "The unfussy garden",
    folder: "Reading",
    content: `
# The unfussy garden

A book I reread in spring so I don't start "tidying up" where what is needed is [[Compost]]. The main idea is simple: the garden feeds the person who stopped competing with it.

[[Forest garden]] grew out of that, not as a copy of the pictures, but as permission not to dig. [[Masha]] gave me her copy, stuffed with receipts from the seed shop. On [[Neighbors' course]] we read one chapter from it, not the whole book: the chapter about soil you cannot see.

It lives on [[Bookshelf]].

#reading #garden
`,
  },
  {
    id: "how-notes",
    title: "How to Take Smart Notes",
    folder: "Reading",
    content: `
# How to Take Smart Notes

[[Sönke Ahrens]] wrote a book not about an app, but about a note having to be useful to the next note. I come back to it when the vault turns into an archive of quotations again.

[[Zettelkasten]] and almost all of [[Note method]] were pulled out of it. On [[Bookshelf]] it stands as a manual you can open to the chapter you need, not as motivation.

The copy is shared. We take the same one from [[Neighborhood library]] when someone on the course asks for "that book about cards".

#reading #method
`,
  },
  {
    id: "burkeman",
    title: "Oliver Burkeman",
    folder: "Reading",
    content: `
# Oliver Burkeman

Author of [[Four Thousand Weeks]]. I don't need the biography. I need the fork he sets up: either you pretend you will get to everything interesting, or you choose and live with the losses.

That fork shows up again in [[Attention]] and in [[Finite time]]. In the garden it sounds like this: one bed finished, instead of four started in May.

#reading
`,
  },
  {
    id: "ahrens",
    title: "Sönke Ahrens",
    folder: "Reading",
    content: `
# Sönke Ahrens

Author of [[How to Take Smart Notes]]. What I copied from him was not a folder system. It was a ban: don't store someone else's wording where your own decision should stand.

That is why [[Zettelkasten]] in this vault has almost no quotations. [[Note method]] is a local version of his rules, with a rake and with compost, which did not interest him.

#reading #method
`,
  },
  {
    id: "attention",
    title: "Attention",
    folder: "Reading",
    content: `
# Attention

Attention runs out before time does. I mix that up with tiredness and open another tab.

[[Four Thousand Weeks]] and [[Oliver Burkeman]] describe it as a choice, not as a productivity failure. [[Finite time]] is the practical consequence: a day has room for one deep piece, not three.

I still lack a separate note on how to protect that piece, not only how to notice it got eaten. For now that is a hole: [[Deep work]].

#attention
`,
  },
  {
    id: "finite",
    title: "Finite time",
    folder: "Reading",
    content: `
# Finite time

A season, a book, and a day are built the same way: they end, even if the list does not.

From [[Attention]] I take one rule into [[Season journal]]. On Sunday I cross out not what I failed to do, but what I allow not to happen. [[Four Thousand Weeks]] sets the tone. [[Oliver Burkeman]] does not promise that choosing will make it easier. It will make it narrower.

#attention
`,
  },
  {
    id: "bed",
    title: "South wall bed",
    folder: "Projects",
    content: `
# South wall bed

A narrow strip between the shed wall and the path. This is the only project of the season I am allowed to call a project. The rest are wishes.

Here I test [[Forest garden]] at a small size: [[Apple tree]] gives the edge of the shade, [[Shade and light]] decides the planting, [[Crop rotation]] stops me from repeating last year. Seeds are in [[Seed list]]. The work log is [[Season journal]].

[[Masha]] is responsible for what goes to the neighbors. [[Igor]] is responsible for me not tying the apple tree to the fence "for a week".

#project
`,
  },
  {
    id: "course",
    title: "Neighbors' course",
    folder: "Projects",
    content: `
# Neighbors' course

Three evenings in the library, not a school. [[Masha]] lets us into the room after closing. I bring from the bed whatever can be touched.

The first evening is [[Mint]] and a talk about why a "useful plant" can be a weed. The second is a chapter from [[The unfussy garden]] about soil. The third is a walk to [[Forest garden]], if it is not pouring.

Books for the evening come from [[Neighborhood library]]. We don't haul our own copies. The course exists so the notes pass through other people's questions. Otherwise I believe myself too easily.

#project
`,
  },
  {
    id: "journal",
    title: "Season journal",
    folder: "Projects",
    content: `
# Season journal

Short entries: the date, what I planted, what died, what got eaten. These are not [[Permanent notes]]. Here I can write "today" and "I think".

Once a month I reread the journal and pull out what will outlive the season into separate cards. [[Compost]] appeared that way: three entries of "the pile is not heating" became one note with a rule, not a diary of complaints.

The journal belongs to [[South wall bed]] and to [[Seed list]]. [[Finite time]] sets its tone: the season will end even if I don't finish the conclusions.

#project
`,
  },
  {
    id: "seeds",
    title: "Seed list",
    folder: "Projects",
    content: `
# Seed list

I buy less than I want. The list is written after [[Crop rotation]], not before it.

- Dill and lettuce on the bright edge
- Beans where the tomatoes sat last year
- Don't buy a new [[Currant]] until I cut out the old one
- Never buy mint: it already won

Whatever goes into the ground is marked in [[Season journal]] the same day. Otherwise the seed list and reality diverge by June. The planting place is [[South wall bed]], not "somewhere by the fence".

#project
`,
  },
  {
    id: "masha",
    title: "Masha",
    folder: "People",
    content: `
# Masha

She runs [[Neighborhood library]] and the courtyard's compost policy. Without her, [[Compost]] would be my private pile, and [[Neighbors' course]] would be a conversation with a wall.

She brought [[The unfussy garden]] and still asks whether I finished the chapter or only marked it with a currant leaf. On [[South wall bed]] she takes the surplus to people who don't plant themselves.

You can't keep notes around her like a private diary: she reads aloud whatever I phrased badly.

#people
`,
  },
  {
    id: "igor",
    title: "Igor",
    folder: "People",
    content: `
# Igor

The neighbor over the fence. He cuts [[Apple tree]] as if the tree should apologize for every extra shoot. I cut less, and later admit he was right two times out of three.

He watches that [[Watering]] does not run across the path into his basement. So the watering rules are not written only for the plants. His remarks land in [[Season journal]] as their own line: shorter than mine, and usually right.

On [[South wall bed]] he is in charge of the support, and of the sentence "you're doing the week thing again".

#people
`,
  },
  {
    id: "library",
    title: "Neighborhood library",
    folder: "People",
    content: `
# Neighborhood library

A small room on the ground floor. It smells of paper and tea. [[Masha]] holds the key and the shelf labeled "take it and bring it back".

The shared copy of [[How to Take Smart Notes]] lives here, and so does whatever does not have to stand in my house. [[Bookshelf]] in the vault is the meaning. The library is the place where a book can be passed on.

[[Neighbors' course]] happens in this room. If the room is taken by an election or repairs, there is no course. That is a good test: a project that needs someone else's room does not inflate.

#people
`,
  },
  {
    id: "saturday",
    title: "Saturday list",
    folder: "Projects",
    content: `
# Saturday list

- Sharpen the secateurs
- Take the jar to the library
- Don't start a new bed

The list sits apart and links to nothing. On Monday it was either done or crossed out.

#chores
`,
  },
]

export function createSampleVault(): Vault {
  const now = Date.now()
  return {
    version: 1,
    name: "Workshop",
    origin: "sample",
    notes: SPECS.map((spec, index) => ({
      id: `sample-${spec.id}`,
      title: spec.title,
      folder: spec.folder,
      content: spec.content.trim(),
      createdAt: now - (SPECS.length - index) * 3_600_000,
      updatedAt: now - (SPECS.length - index) * 1_200_000,
    })),
  }
}

export function createEmptyVault(): Vault {
  return {
    version: 1,
    name: "My notes",
    origin: "empty",
    notes: [],
  }
}
