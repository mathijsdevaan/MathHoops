const players = [
  { name: 'LeBron James', team: 'Lakers', number: 23, fact: 'LeBron James is a 4-time NBA Champion and 4-time MVP!' },
  { name: 'Stephen Curry', team: 'Warriors', number: 30, fact: 'Steph Curry is the all-time leader in 3-pointers made!' },
  { name: 'Kevin Durant', team: 'Suns', number: 35, fact: 'Kevin Durant has won 2 NBA Championships and 2 Finals MVPs!' },
  { name: 'Giannis Antetokounmpo', team: 'Bucks', number: 34, fact: 'Giannis won MVP in back-to-back years: 2019 and 2020!' },
  { name: 'Luka Dončić', team: 'Lakers', number: 77, fact: 'Luka Dončić was named Rookie of the Year in 2019!' },
  { name: 'Nikola Jokić', team: 'Nuggets', number: 15, fact: 'Nikola Jokić is a 3-time MVP and NBA Champion!' },
  { name: 'Jayson Tatum', team: 'Celtics', number: 0, fact: 'Jayson Tatum led the Celtics to the 2024 NBA Championship!' },
  { name: 'Anthony Edwards', team: 'Timberwolves', number: 5, fact: 'Anthony Edwards was the #1 pick in the 2020 NBA Draft!' },
  { name: 'Shai Gilgeous-Alexander', team: 'Thunder', number: 2, fact: 'SGA led the Thunder to the best record in the NBA in 2024-25!' },
  { name: 'Ja Morant', team: 'Grizzlies', number: 12, fact: 'Ja Morant won Rookie of the Year in 2020!' },
  { name: 'Joel Embiid', team: '76ers', number: 21, fact: 'Joel Embiid won the 2023 MVP award!' },
  { name: 'Devin Booker', team: 'Suns', number: 1, fact: 'Devin Booker once scored 70 points in a single game!' },
  { name: 'Jimmy Butler', team: 'Heat', number: 22, fact: 'Jimmy Butler led the Heat to the NBA Finals in 2023!' },
  { name: 'Damian Lillard', team: 'Bucks', number: 0, fact: 'Damian Lillard once scored 71 points in a single game!' },
  { name: 'Victor Wembanyama', team: 'Spurs', number: 1, fact: 'Wembanyama was the #1 pick in 2023 and stands 7\'4" tall!' },
  { name: 'Tyrese Haliburton', team: 'Pacers', number: 0, fact: 'Tyrese Haliburton led the league in assists in 2023-24!' },
];

export function getRandomPlayer() {
  return players[Math.floor(Math.random() * players.length)];
}

export function getRandomPlayers(count) {
  const shuffled = [...players].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getPlayerByName(name) {
  return players.find(p => p.name === name);
}

export default players;
