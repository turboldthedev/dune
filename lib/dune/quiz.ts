import type { QuizLevel } from './types';

/** Four levels, eight questions each. Finishing a level opens the next. */
export const quiz: { levels: QuizLevel[] } = {
  levels: [
    {
      id: 'pilgrim', name: 'Pilgrim', sub: 'Easy', color: 'sand',
      text: 'Main characters, worlds, the films people have seen.',
      questions: [
        { q: 'On which planet is melange found naturally?', a: ['Arrakis', 'Caladan', 'Giedi Prime', 'Kaitain'], c: 0 },
        { q: 'Which Great House rules from Giedi Prime?', a: ['Atreides', 'Corrino', 'Harkonnen', 'Vernius'], c: 2 },
        { q: 'What do the Fremen call the giant sandworm?', a: ['Muad’Dib', 'Shai-Hulud', 'Usul', 'Sayyadina'], c: 1 },
        { q: 'Paul takes the name Muad’Dib. What is a muad’dib?', a: ['A hawk', 'A sand lizard', 'A desert mouse', 'A sword'], c: 2 },
        { q: 'Who wrote the novel Dune (1965)?', a: ['Isaac Asimov', 'Frank Herbert', 'Brian Herbert', 'Arthur C. Clarke'], c: 1 },
        { q: 'What does the Gom Jabbar test?', a: ['Prescience', 'Loyalty to the Emperor', 'Spice tolerance', 'Whether one is human'], c: 3 },
        { q: 'Who folds space so ships can travel?', a: ['Mentats', 'Guild Navigators', 'Face Dancers', 'Sardaukar'], c: 1 },
        { q: 'What turns Fremen eyes blue-within-blue?', a: ['Long exposure to spice', 'Desert sunlight', 'The Water of Life only', 'Birth on Arrakis'], c: 0 },
      ],
    },
    {
      id: 'fedaykin', name: 'Fedaykin', sub: 'Medium', color: 'spice',
      text: 'Secondary characters, glossary terms, the order of events.',
      questions: [
        { q: 'Who leads Sietch Tabr when Paul and Jessica reach the Fremen?', a: ['Liet-Kynes', 'Jamis', 'Stilgar', 'Otheym'], c: 2 },
        { q: 'A crysknife is made from what?', a: ['Arrakeen glass', 'A sandworm’s tooth', 'Plasteel', 'Fremen bone'], c: 1 },
        { q: 'Who betrays House Atreides by lowering the shields of Arrakeen?', a: ['Thufir Hawat', 'Gurney Halleck', 'Duncan Idaho', 'Dr. Wellington Yueh'], c: 3 },
        { q: 'Whom does Paul kill in his first duel among the Fremen?', a: ['Jamis', 'Feyd-Rautha', 'Rabban', 'Stilgar'], c: 0 },
        { q: 'What happens when a lasgun beam strikes a personal shield?', a: ['The beam reflects back', 'Both shield and gun shut down', 'A blast like an atomic explosion', 'Nothing at all'], c: 2 },
        { q: 'What is a Mentat?', a: ['A Guild pilot', 'A human trained to think like a computer', 'A Bene Gesserit acolyte', 'A Fremen water-seller'], c: 1 },
        { q: 'The imperial planetologist on Arrakis is secretly a Fremen leader. What is his name?', a: ['Pardot Kynes', 'Liet-Kynes', 'Hasimir Fenring', 'Piter De Vries'], c: 1 },
        { q: 'What does a Fremen stillsuit do?', a: ['Hides the wearer from worms', 'Shields against lasguns', 'Recycles the body’s water', 'Lets the wearer fold space'], c: 2 },
      ],
    },
    {
      id: 'sayyadina', name: 'Sayyadina', sub: 'Hard', color: 'ibad',
      text: 'The later novels, the Sisterhood, years After Guild.',
      questions: [
        { q: 'In the Imperial calendar, what does AG stand for?', a: ['After Guild', 'Arrakis Genesis', 'Age of the Great Houses', 'After the Gom Jabbar'], c: 0 },
        { q: 'In which year AG does the first novel begin?', a: ['8,191', '10,191', '10,219', '15,000'], c: 1 },
        { q: 'Which Reverend Mother tests Paul with the gom jabbar?', a: ['Ramallo', 'Gaius Helen Mohiam', 'Anirul', 'Margot Fenring'], c: 1 },
        { q: 'In Dune Messiah, what is Hayt?', a: ['A Face Dancer', 'A Guild Navigator', 'A ghola of Duncan Idaho', 'Irulan’s Mentat'], c: 2 },
        { q: 'In Children of Dune, which ancestor takes over Alia?', a: ['Baron Harkonnen', 'Duke Leto I', 'Shaddam IV', 'Pardot Kynes'], c: 0 },
        { q: 'What is the Bene Gesserit breeding programme trying to produce?', a: ['A Guild Navigator', 'A perfect Mentat', 'The Kwisatz Haderach', 'A new Emperor'], c: 2 },
        { q: 'Who becomes the God Emperor of Dune?', a: ['Paul', 'Leto II', 'Ghanima', 'Farad’n'], c: 1 },
        { q: 'How is the Water of Life made?', a: ['From a drowned sandworm', 'From spice and dew', 'From a Reverend Mother’s blood', 'From Caladan seawater'], c: 0 },
      ],
    },
    {
      id: 'kwisatz', name: 'Kwisatz Haderach', sub: 'Extreme', color: 'gold',
      text: 'Every book, every adaptation, every name.',
      questions: [
        { q: 'Who directed the 1984 film Dune?', a: ['Ridley Scott', 'Alejandro Jodorowsky', 'David Lynch', 'John Harrison'], c: 2 },
        { q: 'Who composed the score for Denis Villeneuve’s Dune films?', a: ['Hans Zimmer', 'Jóhann Jóhannsson', 'Toto', 'Ludwig Göransson'], c: 0 },
        { q: 'Frank Herbert’s Dune, the 2000 miniseries, first aired on which channel?', a: ['HBO', 'BBC Two', 'Sci Fi Channel', 'Showtime'], c: 2 },
        { q: 'What is the last Dune novel Frank Herbert wrote?', a: ['Heretics of Dune', 'Chapterhouse: Dune', 'God Emperor of Dune', 'Sandworms of Dune'], c: 1 },
        { q: 'Roughly how long does Leto II rule as God Emperor?', a: ['300 years', '1,000 years', '3,500 years', '10,000 years'], c: 2 },
        { q: 'In Heretics of Dune, which girl can command the sandworms?', a: ['Sheeana', 'Siona', 'Murbella', 'Odrade'], c: 0 },
        { q: 'Which commandment follows the Butlerian Jihad?', a: ['The spice must flow', 'Thou shalt not make a machine in the likeness of a human mind', 'Fear is the mind-killer', 'He who controls the spice controls the universe'], c: 1 },
        { q: 'About how long before Paul is Dune: Prophecy set?', a: ['100 years', '1,000 years', '10,000 years', '20,000 years'], c: 2 },
      ],
    },
  ],
};
