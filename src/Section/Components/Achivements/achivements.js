import ieee from '../../../Assests/Learning/ieee.png'

  export const summary = [
  { label: 'Competitions', value: '4' },
  { label: 'Best global rank', value: '#315' },
  { label: 'Best national rank', value: '#17' },
  { label: 'Teams beaten at IEEEXtreme', value: '8,600+' }, // 9,000+ teams, rank 315; delete this tile if you'd rather not claim it
];

const competitionsData = [

{
  title: 'IEEEXtreme 18.0',
  organizer: 'IEEE',
  year: '2024',
  format: '24-hour global programming competition',
  rank: '#315',
  rankLabel: 'Global',
  context: 'among 9,000+ teams worldwide',
  secondaryRank: { value: '#17', label: 'Sri Lanka' },
  team: 'NovaX',
  description: 'A 24-hour global competition organised by IEEE, solving algorithmic problems against teams from around the world.',
  image: ieee,
},
  {
    title: 'HaXtreme 3.0',
    organizer: 'IEEE Student Branch, Faculty of Engineering, University of Ruhuna',
    year: '2024',
    format: '4-hour hackathon',
    rank: '#37',
    rankLabel: 'Overall',
    context: 'among 80+ teams',
    team: '',
    description: 'Placed 37th among 80+ teams in a 4-hour hackathon run by the IEEE student branch.',
    image: '',
  },
  {
    title: 'Red Cypher 1.0',
    organizer: 'IEEE Student Branch, Faculty of Engineering, University of Ruhuna',
    year: '2024',
    format: 'Cybersecurity competition',
    rank: '#11',
    rankLabel: 'Overall',
    context: 'among 30+ teams',
    team: 'Powershells',
    description: 'Competed as team Powershells and finished 11th among 30+ teams.',
    image: '',
  },
  {
    title: 'MoraXtreme 9.0',
    organizer: 'University of Moratuwa',
    year: '2024',
    format: '12-hour hackathon',
    rank: '',
    rankLabel: '',
    context: '',
    team: 'NovaX',
    description: 'Took part as a member of team NovaX in a 12-hour hackathon organised by the University of Moratuwa.',
    image: '',
  },
];

export default competitionsData;